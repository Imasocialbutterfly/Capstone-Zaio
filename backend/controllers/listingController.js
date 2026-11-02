import Listing from "../models/ListingModel.js";
import Reservation from '../models/ReservationModel.js';

export const createListing = async (req, res) => {
    try {
        console.log('Creating listing with data:', req.body);
        console.log('User ID:', req.user._id);

        if (!req.user || !req.user._id) {
            return res.status(401).json({ error: 'User not authenticated' });
        }

        const listingData = {
            ...req.body,
            host: req.user._id
        };

        const requiredFields = ['title', 'description', 'address', 'price', 'propertyType', 'bedrooms', 'bathrooms', 'maxGuests'];
        for (const field of requiredFields) {
            if (!listingData[field]) {
                return res.status(400).json({ error: `${field} is required` });
            }
        }

        if (!listingData.address.street || !listingData.address.city || !listingData.address.country) {
            return res.status(400).json({ error: 'Address must include street, city, and country' });
        }

        if (!listingData.images || listingData.images.length === 0) {
            return res.status(400).json({ error: 'At least one image is required' });
        }

        listingData.price = parseFloat(listingData.price);
        listingData.bedrooms = parseInt(listingData.bedrooms);
        listingData.bathrooms = parseInt(listingData.bathrooms);
        listingData.maxGuests = parseInt(listingData.maxGuests);

        if (isNaN(listingData.price) || listingData.price <= 0) {
            return res.status(400).json({ error: 'Price must be a positive number' });
        }

        const listing = new Listing(listingData);
        await listing.save();

        await listing.populate('host', 'username email');

        console.log('Listing created successfully:', listing._id);

        res.status(201).json(listing);
    } catch (error) {
        console.error('Error creating listing:', error);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ error: messages.join(', ') });
        }

        if (error.code === 11000) {
            return res.status(400).json({ error: 'Duplicate listing found' });
        }

        res.status(500).json({
            error: error.message || 'Failed to create listing'
        });
    }
};

export const getListings = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 24,
            city,
            country,
            minPrice,
            maxPrice,
            propertyType,
            bedrooms,
            bedroomsMin,
            checkIn,
            checkOut,
            adults,
            children,
            q,
        } = req.query;

        const filter = {};

        if (q && q.trim()) {
            const rx = new RegExp(q.trim(), 'i');
            filter.$or = [
                { title: rx },
                { description: rx },
                { 'address.city': rx },
                { 'address.country': rx },
            ];
        }

        if (city)    filter['address.city']    = new RegExp(city, 'i');
        if (country) filter['address.country'] = new RegExp(country, 'i');
        if (propertyType && propertyType !== 'all') filter.propertyType = propertyType;

        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = parseFloat(minPrice);
            if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
        }

        if (bedrooms && bedrooms !== 'all') {
            filter.bedrooms = parseInt(bedrooms);
        } else if (bedroomsMin) {
            filter.bedrooms = { $gte: parseInt(bedroomsMin) };
        }

        const guestTotal = (parseInt(adults) || 0) + (parseInt(children) || 0);
        if (guestTotal > 0) {
            filter.maxGuests = { $gte: guestTotal };
        }

        if (checkIn && checkOut) {
            const start = new Date(checkIn);
            const end   = new Date(checkOut);
            if (!isNaN(start) && !isNaN(end) && start < end) {
                const conflicts = await Reservation.find({
                    status: { $ne: 'cancelled' },
                    startDate: { $lt: end },
                    endDate:   { $gt: start },
                }).select('listingId').lean();

                const busyIds = conflicts.map((c) => c.listingId);
                if (busyIds.length) {
                    filter._id = { $nin: busyIds };
                }
            }
        }

        const pageNum  = Math.max(1, parseInt(page) || 1);
        const limitNum = Math.max(1, Math.min(50, parseInt(limit) || 24));

        const listings = await Listing.find(filter)
            .populate('host', 'username email')
            .limit(limitNum)
            .skip((pageNum - 1) * limitNum)
            .sort({ createdAt: -1 });

        const total = await Listing.countDocuments(filter);

        res.json({
            listings,
            totalPages: Math.max(1, Math.ceil(total / limitNum)),
            currentPage: pageNum,
            total,
        });
    } catch (error) {
        console.error('Error fetching listings:', error);
        res.status(500).json({
            error: error.message || 'Failed to fetch listings',
        });
    }
};

export const getListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id)
            .populate('host', 'username email');

        if (!listing) {
            return res.status(404).json({
                error: 'Listing not found'
            });
        }

        res.json(listing);
    } catch (error) {
        console.error('Error fetching listing:', error);
        res.status(500).json({
            error: error.message || 'Failed to fetch listing'
        });
    }
};

export const updateListing = async (req, res) => {
    try {
        console.log('Update request received:', req.params.id);
        console.log('User ID:', req.user._id);
        console.log('Request body:', req.body);

        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                error: 'Listing not found'
            });
        }

        if (listing.host.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                error: 'Unauthorized to update this listing'
            });
        }

        const updateData = { ...req.body };

        if (updateData.images && updateData.images.length > 0) {
            updateData.images = updateData.images;
        }

        if (updateData.price) updateData.price = parseFloat(updateData.price);
        if (updateData.bedrooms) updateData.bedrooms = parseInt(updateData.bedrooms);
        if (updateData.bathrooms) updateData.bathrooms = parseInt(updateData.bathrooms);
        if (updateData.maxGuests) updateData.maxGuests = parseInt(updateData.maxGuests);

        if (updateData.address && typeof updateData.address === 'object') {
            updateData.address = {
                ...listing.address,
                ...updateData.address
            };
        }

        const updatedListing = await Listing.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        ).populate('host', 'username email');

        if (!updatedListing) {
            return res.status(404).json({ error: 'Listing not found after update' });
        }

        console.log('Listing updated successfully:', updatedListing._id);
        res.json(updatedListing);
    } catch (error) {
        console.error('Error updating listing:', error);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ error: messages.join(', ') });
        }

        res.status(400).json({
            error: error.message || 'Failed to update listing'
        });
    }
};

export const getBookedDates = async (req, res) => {
    try {
        const reservations = await Reservation.find({
            listingId: req.params.id,
            status: { $ne: "cancelled"},
        });

        res.json(reservations);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        })
    }
}

export const deleteListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                error: 'Listing not found'
            });
        }

        if (listing.host.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                error: 'Unauthorized to delete this listing'
            });
        }

        await Listing.findByIdAndDelete(req.params.id);
        res.json({
            message: 'Listing deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting listing:', error);
        res.status(500).json({
            error: error.message || 'Failed to delete listing'
        });
    }
};