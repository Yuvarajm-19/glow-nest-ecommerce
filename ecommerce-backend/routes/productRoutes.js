const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const { protect, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// ================= PUBLIC ROUTES =================
router.get("/", getProducts);
router.get("/:id", getProductById);

// ================= ADMIN ROUTES =================
router.post(
  "/",
  protect,
  admin,
  upload.single("image"), // ✅ REQUIRED
  createProduct
);

router.put(
  "/:id",
  protect,
  admin,
  upload.single("image"), // ✅ REQUIRED
  updateProduct
);

router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;
