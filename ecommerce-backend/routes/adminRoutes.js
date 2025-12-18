const express = require("express");
const router = express.Router();

const { protect, admin } = require("../middleware/authMiddleware");
const {
  getAdminStats,
  getAllOrders,
  getAllUsers,
  getTopProducts
} = require("../controllers/adminController");

router.use(protect);
router.use(admin);

router.get("/stats", getAdminStats);
router.get("/orders", getAllOrders);
router.get("/users", getAllUsers);
router.get("/top-products", getTopProducts);

module.exports = router;
