import mongoose from 'mongoose';
import Listing from '../models/ListingModel.js';
import Reservation from '../models/ReservationModel.js';


const VALID_PROPERTY_TYPES = [
  'apartment',
  'house',
  'guesthouse',
  'condo',
  'cabin',
  'other',
];

const MAX_IMAGE_URL_LENGTH = 2_000_000;
const DEFAULT_LIMIT = 24;
const MAX_LIMIT = 100;

const sanitizeListingPayload = (body = {}) => {
  const allowed = [
    'title',
    'description',
    'address',
    'price',
    'amenities',
    'images',
    'propertyType',
    'bedrooms',
    'bathrooms',
    'maxGuests',
    'availability',
    'rules',
  ];
  const out = {};
  for (const key of allowed) {
    if (body[key] !== undefined) out[key] = body[key];
  }
  return out;
};

const validateListing = (data) => {
  const errors = [];

  if (!data.title || !String(data.title).trim()) {
    errors.push('Title is required');
  } else if (String(data.title).length > 100) {
    errors.push('Title must be at most 100 characters');
  }

  if (!data.description || !String(data.description).trim()) {
    errors.push('Description is required');
  } else if (String(data.description).length > 1000) {
    errors.push('Description must be at most 1000 characters');
  }

  const address = data.address || {};
  for (const field of ['street', 'city', 'state', 'zipCode', 'country']) {
    if (!address[field] || !String(address[field]).trim()) {
      errors.push(`Address ${field} is required`);
    }
  }

  if (
    typeof data.price !== 'number' ||
    Number.isNaN(data.price) ||
    data.price < 0
  ) {
    errors.push('Price must be a non-negative number');
  }

  if (!VALID_PROPERTY_TYPES.includes(data.propertyType)) {
    errors.push(
      `Property type must be one of: ${VALID_PROPERTY_TYPES.join(', ')}`,
    );
  }

  if (!Number.isInteger(data.bedrooms) || data.bedrooms < 0) {
    errors.push('Bedrooms must be a non-negative integer');
  }
  if (!Number.isInteger(data.bathrooms) || data.bathrooms < 0) {
    errors.push('Bathrooms must be a non-negative integer');
  }
  if (!Number.isInteger(data.maxGuests) || data.maxGuests < 1) {
    errors.push('Max guests must be at least 1');
  }

  if (!Array.isArray(data.images) || data.images.length === 0) {
    errors.push('At least one image is required');
  } else {
    data.images.forEach((img, i) => {
      if (!img || !img.url) {
        errors.push(`Image ${i + 1} is missing a url`);
      } else if (String(img.url).length > MAX_IMAGE_URL_LENGTH) {
        errors.push(
          `Image "${img.caption || i + 1}" is too large (max 2 MB). Compress it before uploading.`,
        );
      }
    });
  }

  return errors;
};


const isOwnerOrAdmin = (listing, user) => {
  if (!user) return false;
  if (user.role === 'admin') return true;
  const userId = (user._id || user.id)?.toString();
  return listing.host?.toString() === userId;
};

const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};


export const createListing = async (req, res) => {
  try {
    if (!['host', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Only hosts can create listings' });
    }

    const payload = sanitizeListingPayload(req.body);
    const errors = validateListing(payload);
    if (errors.length) {
      return res.status(400).json({ error: errors[0], errors });
    }

    if (!Array.isArray(payload.availability) || payload.availability.length === 0) {
      const start = startOfToday();
      const end = new Date(start);
      end.setFullYear(end.getFullYear() + 1);
      payload.availability = [{ start, end, available: true }];
    }

    const listing = await Listing.create({
      ...payload,
      host: req.user._id, // never trust req.body.host
    });

    const populated = await Listing.findById(listing._id).populate(
      'host',
      'username profile',
    );

    return res.status(201).json(populated);
  } catch (error) {
    console.error('createListing error:', error);
    if (error.name === 'ValidationError') {
      const first = Object.values(error.errors)[0];
      return res.status(400).json({ error: first.message });
    }
    return res.status(500).json({ error: 'Failed to create listing' });
  }
};

export const getListing = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid listing id' });
    }

    const listing = await Listing.findById(req.params.id).populate(
      'host',
      'username profile createdAt',
    );

    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    return res.json(listing);
  } catch (error) {
    console.error('getListing error:', error);
    return res.status(500).json({ error: 'Failed to fetch listing' });
  }
};

export const getListings = async (req, res) => {
  try {
    const {
      q,
      city,
      checkIn,
      checkOut,
      adults,
      children,
      propertyType,
      bedrooms,
      bedroomsMin,
      minPrice,
      maxPrice,
      limit,
    } = req.query;

    const filter = {};

    if (q) {
      const rx = new RegExp(escapeRegex(q), 'i');
      filter.$or = [
        { title: rx },
        { description: rx },
        { 'address.city': rx },
        { 'address.country': rx },
        { amenities: rx },
      ];
    }

    if (city) {
      filter['address.city'] = new RegExp(`^${escapeRegex(city)}$`, 'i');
    }

    if (propertyType) {
      filter.propertyType = String(propertyType).toLowerCase();
    }

    if (bedroomsMin) {
      filter.bedrooms = { $gte: Number(bedroomsMin) };
    } else if (bedrooms && bedrooms !== 'all') {
      filter.bedrooms = Number(bedrooms);
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice && !Number.isNaN(Number(minPrice))) {
        filter.price.$gte = Number(minPrice);
      }
      if (maxPrice && !Number.isNaN(Number(maxPrice))) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    const guestTotal = (Number(adults) || 0) + (Number(children) || 0);
    if (guestTotal > 0) {
      filter.maxGuests = { $gte: guestTotal };
    }

    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      if (!Number.isNaN(start.valueOf()) && !Number.isNaN(end.valueOf()) && start < end) {
        const conflictingIds = await Reservation.find({
          status: { $ne: 'cancelled' },
          $or: [{ startDate: { $lt: end }, endDate: { $gt: start } }],
        }).distinct('listingId');

        filter._id = { $nin: conflictingIds };
      }
    }

    const safeLimit = Math.min(Number(limit) || DEFAULT_LIMIT, MAX_LIMIT);

    const listings = await Listing.find(filter)
      .populate('host', 'username profile')
      .sort({ createdAt: -1 })
      .limit(safeLimit)
      .lean();

    return res.json({ listings, count: listings.length });
  } catch (error) {
    console.error('getListings error:', error);
    return res.status(500).json({ error: 'Failed to fetch listings' });
  }
};

export const updateListing = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid listing id' });
    }

    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    if (!isOwnerOrAdmin(listing, req.user)) {
      return res
        .status(403)
        .json({ error: 'Not authorized to modify this listing' });
    }

    const payload = sanitizeListingPayload(req.body);
    const errors = validateListing(payload);
    if (errors.length) {
      return res.status(400).json({ error: errors[0], errors });
    }

    Object.assign(listing, payload);
    await listing.save();

    const populated = await Listing.findById(listing._id).populate(
      'host',
      'username profile',
    );

    return res.json(populated);
  } catch (error) {
    console.error('updateListing error:', error);
    if (error.name === 'ValidationError') {
      const first = Object.values(error.errors)[0];
      return res.status(400).json({ error: first.message });
    }
    return res.status(500).json({ error: 'Failed to update listing' });
  }
};

export const deleteListing = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid listing id' });
    }

    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    if (!isOwnerOrAdmin(listing, req.user)) {
      return res
        .status(403)
        .json({ error: 'Not authorized to delete this listing' });
    }

    const today = startOfToday();
    const activeBookings = await Reservation.countDocuments({
      listingId: listing._id,
      status: { $in: ['pending', 'confirmed'] },
      endDate: { $gte: today },
    });

    if (activeBookings > 0) {
      return res.status(400).json({
        error: `Cannot delete: ${activeBookings} active or upcoming reservation(s) still exist on this listing. Cancel them first.`,
      });
    }

    await listing.deleteOne();
    return res.json({ message: 'Listing deleted' });
  } catch (error) {
    console.error('deleteListing error:', error);
    return res.status(500).json({ error: 'Failed to delete listing' });
  }
};

export const getBookedDates = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid listing id' });
    }

    const reservations = await Reservation.find({
      listingId: req.params.id,
      status: { $ne: 'cancelled' },
    })
      .select('startDate endDate -_id')
      .lean();

    return res.json(reservations);
  } catch (error) {
    console.error('getBookedDates error:', error);
    return res.status(500).json({ error: 'Failed to load booked dates' });
  }
};