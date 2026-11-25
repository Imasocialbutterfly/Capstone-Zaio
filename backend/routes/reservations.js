import express from 'express';
import Reservation from '../models/ReservationModel.js';
import Listing from '../models/ListingModel.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

const CLEANING_FEE = 45;
const SERVICE_FEE_RATE = 0.12;

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

router.post('/', authenticate, async (req, res) => {
  try {
    const { listingId, startDate, endDate, guests } = req.body;

    if (!listingId || !startDate || !endDate || !guests) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const adults = Number(guests.adults) || 0;
    const children = Number(guests.children) || 0;
    const infants = Number(guests.infants) || 0;

    if (adults < 1) {
      return res.status(400).json({ error: 'At least one adult is required' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: 'Invalid dates' });
    }
    if (start >= end) {
      return res.status(400).json({ error: 'Check-out must be after check-in' });
    }
    if (start < startOfToday()) {
      return res.status(400).json({ error: 'Start date cannot be in the past' });
    }

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    const guestTotal = adults + children + infants;
    if (guestTotal > listing.maxGuests) {
      return res.status(400).json({
        error: `This listing accommodates up to ${listing.maxGuests} guests`,
      });
    }

    const conflict = await Reservation.findOne({
      listingId,
      status: { $ne: 'cancelled' },
      $or: [{ startDate: { $lt: end }, endDate: { $gt: start } }],
    });
    if (conflict) {
      return res.status(409).json({ error: 'Selected dates are not available' });
    }

    const nights = Math.round((end - start) / MS_PER_DAY);
    const subtotal = listing.price * nights;
    const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE * 100) / 100;
    const totalPrice = subtotal + serviceFee + CLEANING_FEE;

    const reservation = new Reservation({
      listingId,
      guestId: req.user.id,
      startDate: start,
      endDate: end,
      guests: { adults, children, infants },
      totalPrice,          // ← computed, not accepted from client
      status: 'confirmed',
    });

    await reservation.save();
    res.status(201).json(reservation);
  } catch (error) {
    console.error('Create reservation error:', error);
    res.status(500).json({ error: 'Failed to create reservation' });
  }
});

router.get('/my-reservations', authenticate, async (req, res) => {
  try {
    const reservations = await Reservation.find({ guestId: req.user.id })
      .populate('listingId')
      .populate('guestId')
      .sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    console.error('Fetch reservations error:', error);
    res.status(500).json({ error: 'Failed to load reservations' });
  }
});

router.get('/host', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'host' && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Only hosts can view host reservations' });
    }

    const listings = await Listing.find({ host: req.user._id }).select('_id');
    const listingIds = listings.map((l) => l._id);

    const reservations = await Reservation.find({ listingId: { $in: listingIds } })
      .populate('listingId', 'title address images price')
      .populate('guestId', 'username email profile')
      .sort({ createdAt: -1 });

    res.json(reservations);
  } catch (error) {
    console.error('Fetch host reservations error:', error);
    res.status(500).json({ error: 'Failed to load host reservations' });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const reservation = await Reservation.findOne({
      _id: req.params.id,
      guestId: req.user.id,
    });

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    if (reservation.status === 'cancelled') {
      return res.status(400).json({ error: 'Reservation is already cancelled' });
    }
    if (new Date(reservation.startDate) < startOfToday()) {
      return res.status(400).json({ error: 'Cannot cancel a stay that has already started' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.json({ message: 'Reservation cancelled', reservation });
  } catch (error) {
    console.error('Cancel reservation error:', error);
    res.status(500).json({ error: 'Failed to cancel reservation' });
  }
});

export default router;