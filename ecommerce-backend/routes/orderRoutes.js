const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  cancelOrder,
  deleteOrder
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createOrder);
router.get("/", protect, getOrders);
router.put("/:id/cancel", protect, cancelOrder);
router.delete("/:id", protect, deleteOrder);

module.exports = router;
