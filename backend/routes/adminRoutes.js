import express from "express";
import {
    getStats,
    getUsers,
    updateUserRole,
    deleteUser,
    getAllListings,
    deleteListingAsAdmin,
} from "../controllers/adminController.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticate, authorize("admin"));

router.get("/stats", getStats);
router.get("/users", getUsers);
router.put("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);
router.get("/listings", getAllListings);
router.delete("/listings/:id", deleteListingAsAdmin);

export default router;