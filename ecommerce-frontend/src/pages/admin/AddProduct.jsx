import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

export default function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    try {
      const data = new FormData();

      Object.keys(form).forEach((key) => {
        data.append(key, form[key]);
      });

      if (imageFile) {
        data.append("image", imageFile);
      }

      await api.post("/products", data, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Product added successfully");
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  return (
    <Box sx={{ maxWidth: 500 }}>
      <Typography variant="h4" gutterBottom>
        Add Product
      </Typography>

      {/* Image Preview */}
      {imagePreview && (
        <Avatar
          src={imagePreview}
          variant="rounded"
          sx={{ width: 120, height: 120, mb: 2 }}
        />
      )}

      <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
        Upload Product Image
        <input type="file" hidden accept="image/*" onChange={handleImageChange} />
      </Button>

      <TextField
        fullWidth
        label="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Price"
        name="price"
        type="number"
        value={form.price}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Category"
        name="category"
        value={form.category}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Stock"
        name="stock"
        type="number"
        value={form.stock}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        margin="normal"
        multiline
        rows={3}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={handleSubmit}
      >
        Add Product
      </Button>
    </Box>
  );
}
