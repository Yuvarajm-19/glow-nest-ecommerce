const Order = require("../models/Order");
const Cart = require("../models/Cart");

// CREATE ORDER
const createOrder = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id })
    .populate("items.product");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({
      message: "Cart is empty"
    });
  }

  const items = cart.items.map((item) => ({
    product: item.product._id,
    quantity: item.quantity,
    price: item.product.price
  }));

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = await Order.create({
    user: req.user._id,
    items,
    address: req.body.address,
    totalAmount
  });

  // Clear cart
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};

// GET USER ORDERS
const getOrders = async (req, res) => {
  const orders = await Order.find({
    user: req.user._id
  })
    .populate("items.product")
    .sort({ createdAt: -1 });

  res.json(orders);
};

const cancelOrder = async (req, res) => {
  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (order.orderStatus === "Delivered") {
    return res.status(400).json({ message: "Delivered orders cannot be cancelled" });
  }

  if (order.orderStatus === "Cancelled") {
    return res.status(200).json(order);
  }

  order.orderStatus = "Cancelled";
  await order.save();

  res.json(order);
};

const deleteOrder = async (req, res) => {
  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (order.orderStatus !== "Cancelled") {
    return res.status(400).json({ message: "Only cancelled orders can be removed" });
  }

  await order.deleteOne();
  res.json({ message: "Order removed" });
};

module.exports = {
  createOrder,
  getOrders,
  cancelOrder,
  deleteOrder
};
