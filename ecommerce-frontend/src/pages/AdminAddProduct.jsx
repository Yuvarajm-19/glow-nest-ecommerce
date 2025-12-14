import {
  Box,
  Button,
  Container,
  TextField,
  Typography
} from "@mui/material";
import { useState } from "react";
import api from "../api/api";

export default function AdminAddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: ""
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach((key) =>
      data.append(key, form[key])
    );
    data.append("image", image);

    await api.post("/products", data);
    alert("Product added successfully");
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5">Add Beauty Product</Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField fullWidth margin="normal" label="Name" name="name" onChange={handleChange} />
          <TextField fullWidth margin="normal" label="Description" name="description" onChange={handleChange} />
          <TextField fullWidth margin="normal" label="Price" name="price" onChange={handleChange} />
          <TextField fullWidth margin="normal" label="Category" name="category" onChange={handleChange} />
          <TextField fullWidth margin="normal" label="Stock" name="stock" onChange={handleChange} />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            required
          />

          <Button variant="contained" fullWidth sx={{ mt: 2 }} type="submit">
            Upload Product
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
