import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState(null);

  // Load product
  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setForm(res.data);
      setImagePreview(res.data.image);
    });
  }, [id]);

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
    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (imageFile) {
      data.append("image", imageFile);
    }

    await api.put(`/products/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    navigate("/admin/products");
  };

  return (
    <Box sx={{ maxWidth: 500 }}>
      <Typography variant="h4" gutterBottom>
        Edit Product
      </Typography>

      {/* Image Preview */}
  <Avatar src={imagePreview} variant="rounded" />




      <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
        Change Image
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
        Save Changes
      </Button>
    </Box>
  );
}
