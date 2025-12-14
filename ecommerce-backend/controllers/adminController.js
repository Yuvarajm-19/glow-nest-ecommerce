const Order = require("../models/Order");
const User = require("../models/User");
const Product = require("../models/Product");

// GET all orders
exports.getAllOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email")
    .populate("items.product", "name price");

  res.json(orders);
};

// GET all users
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// DASHBOARD ANALYTICS
exports.getDashboardStats = async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const totalUsers = await User.countDocuments();

  const revenueData = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: "$totalAmount" }
      }
    }
  ]);

  const totalRevenue =
    revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

  res.json({
    totalOrders,
    totalUsers,
    totalRevenue
  });
};

// TOP SELLING PRODUCTS
exports.getTopProducts = async (req, res) => {
  const topProducts = await Order.aggregate([
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.product",
        totalSold: { $sum: "$items.quantity" }
      }
    },
    { $sort: { totalSold: -1 } },
    { $limit: 5 }
  ]);

  const products = await Product.populate(topProducts, {
    path: "_id",
    select: "name price"
  });

  res.json(products);
};
