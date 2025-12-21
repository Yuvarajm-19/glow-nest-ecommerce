const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

// ================= DASHBOARD STATS =================
exports.getAdminStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const products = await Product.countDocuments();
    const orders = await Order.countDocuments();

    const revenueAgg = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } }
    ]);

    res.json({
      users,
      products,
      orders,
      revenue: revenueAgg[0]?.total || 0
    });
  } catch (err) {
    res.status(500).json({ message: "Admin stats failed" });
  }
};

// ================= ALL USERS =================
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// ================= ALL ORDERS =================
exports.getAllOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email")
    .populate("items.product")
    .sort({ createdAt: -1 });

  res.json(orders);
};

// ================= TOP PRODUCTS =================
exports.getTopProducts = async (req, res) => {
  const products = await Product.find()
    .sort({ sold: -1 })
    .limit(5);

  res.json(products);
};
