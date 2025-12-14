const Product = require("../models/Product");

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
};

// CREATE PRODUCT (ADMIN)
const createProduct = async (req, res) => {
  const {
    name,
    description,
    price,
    category,
    image,
    stock
  } = req.body;

  const product = await Product.create({
    name,
    description,
    price,
    category,
    image,
    stock
  });

  res.status(201).json(product);
};

module.exports = {
  getProducts,
  getProductById,
  createProduct
};
