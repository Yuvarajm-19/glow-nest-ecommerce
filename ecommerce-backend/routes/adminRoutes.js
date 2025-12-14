const express = require("express");
const router = express.Router();

const { protect, admin } = require("../middleware/authMiddleware");

const {
  getAllOrders,
  getAllUsers,
  getDashboardStats,
  getTopProducts
} = require("../controllers/adminController");

// Protect ALL admin routes
router.use(protect);
router.use(admin);

router.get("/orders", getAllOrders);
router.get("/users", getAllUsers);
router.get("/stats", getDashboardStats);
router.get("/top-products", getTopProducts);

module.exports = router;
