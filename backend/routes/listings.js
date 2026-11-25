import express from 'express';
import {
  createListing,
  getListing,
  getListings,
  updateListing,
  deleteListing,
  getBookedDates,
} from '../controllers/listingController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getListings);
router.get('/:id/booked-dates', getBookedDates);
router.get('/:id', getListing);

router.post('/create', authenticate, authorize('host', 'admin'), createListing);
router.put('/:id', authenticate, authorize('host', 'admin'), updateListing);
router.delete('/:id', authenticate, authorize('host', 'admin'), deleteListing);

export default router;