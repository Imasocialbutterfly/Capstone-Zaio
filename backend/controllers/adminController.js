import User from "../models/User.js";
import Listing from "../models/ListingModel.js";
import Reservation from "../models/ReservationModel.js";

export const getStats = async (req, res) => {
    try {
        const [users, hosts, listings, reservations] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: "host" }),
            Listing.countDocuments(),
            Reservation.countDocuments(),
        ]);
        res.json({ users, hosts, listings, reservations });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        if (!["user", "host", "admin"].includes(role)) {
            return res.status(400).json({ error: "Invalid role" });
        }
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role },
            { new: true, runValidators: true }
        ).select("-password");
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        if (req.params.id === req.user._id.toString()) {
            return res.status(400).json({ error: "Cannot delete your own account" });
        }
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getAllListings = async (req, res) => {
    try {
        const listings = await Listing.find()
            .populate("host", "username email")
            .sort({ createdAt: -1 });
        res.json(listings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteListingAsAdmin = async (req, res) => {
    try {
        const listing = await Listing.findByIdAndDelete(req.params.id);
        if (!listing) return res.status(404).json({ error: "Listing not found" });
        res.json({ message: "Listing deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};