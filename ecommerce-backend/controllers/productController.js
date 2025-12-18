const Product = require("../models/Product");

// ================= GET ALL PRODUCTS =================
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET SINGLE PRODUCT =================
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= CREATE PRODUCT (ADMIN) =================
exports.createProduct = async (req, res) => {
  try {
    // Multer + multipart => req.body fields are STRINGS
    const name = req.body?.name;
    const price = req.body?.price;
    const category = req.body?.category;
    const stock = req.body?.stock;
    const description = req.body?.description;

    if (!name || !price) {
      return res.status(400).json({
        message: "Name and price are required"
      });
    }

    let imageUrl = "";

    // Cloudinary image
    if (req.file) {
      imageUrl = req.file.path;
    }

    const product = await Product.create({
      name,
      price,
      category,
      stock,
      description,
      image: imageUrl
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);
    res.status(500).json({
      message: "Failed to create product"
    });
  }
};





// ================= UPDATE PRODUCT (ADMIN) =================
exports.updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  Object.assign(product, req.body);

  if (req.file) {
    product.image = req.file.path;
  }

  await product.save();
  res.json(product);
};


// ================= DELETE PRODUCT (ADMIN) =================
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
