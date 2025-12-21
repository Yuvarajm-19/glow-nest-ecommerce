import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  CircularProgress,
  Alert,
  Snackbar
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/api";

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
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setFetchLoading(true);
        const response = await api.get(`/products/${id}`);
        const product = response.data;
        
        setForm({
          name: product.name || "",
          price: product.price || "",
          category: product.category || "",
          stock: product.stock || "",
          description: product.description || ""
        });
        
        setImagePreview(product.image || "");
      } catch (err) {
        console.error("Failed to load product:", err);
        setError("Failed to load product data");
      } finally {
        setFetchLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError("Please select a valid image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size should be less than 5MB");
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    if (error) setError("");
  };

  const validateForm = () => {
    if (!form.name.trim()) {
      setError("Product name is required");
      return false;
    }
    
    if (!form.price || parseFloat(form.price) <= 0) {
      setError("Valid price is required");
      return false;
    }
    
    if (!form.category.trim()) {
      setError("Category is required");
      return false;
    }
    
    if (!form.stock || parseInt(form.stock) < 0) {
      setError("Valid stock quantity is required");
      return false;
    }
    
    if (!form.description.trim()) {
      setError("Description is required");
      return false;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (loading) return;
    
    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
      const data = new FormData();

      // Append form data
      Object.keys(form).forEach((key) => {
        data.append(key, form[key]);
      });

      // Append image file if changed
      if (imageFile) {
        data.append("image", imageFile);
      }

      await api.put(`/products/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setSuccess("Product updated successfully!");
      
      // Navigate back after a short delay
      setTimeout(() => {
        navigate("/admin/products");
      }, 1500);
      
    } catch (err) {
      console.error("Update product error:", err);
      
      if (err.response) {
        const errorMessage = err.response.data?.message || 
                            err.response.data?.error || 
                            `Server error: ${err.response.status}`;
        setError(errorMessage);
      } else if (err.request) {
        setError("Network error: Could not connect to server.");
      } else {
        setError("An unexpected error occurred: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/admin/products");
  };

  const handleCloseSnackbar = () => {
    setError("");
    setSuccess("");
  };

  if (fetchLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading product data...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Edit Product
      </Typography>

      {/* Error Snackbar */}
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>

      {/* Success Snackbar */}
      <Snackbar
        open={!!success}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {success}
        </Alert>
      </Snackbar>

      {/* Image Preview */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
        {imagePreview ? (
          <Avatar
            src={imagePreview}
            variant="rounded"
            sx={{ width: 150, height: 150, mb: 2, border: '1px dashed #ccc' }}
          />
        ) : (
          <Avatar
            variant="rounded"
            sx={{ width: 150, height: 150, mb: 2, bgcolor: 'grey.200', border: '1px dashed #ccc' }}
          >
            <Typography color="text.secondary">No Image</Typography>
          </Avatar>
        )}

        <Button 
          variant="outlined" 
          component="label" 
          fullWidth 
          sx={{ mb: 2 }}
          disabled={loading}
        >
          Change Image
          <input 
            type="file" 
            hidden 
            accept="image/*" 
            onChange={handleImageChange} 
            disabled={loading}
          />
        </Button>
      </Box>

      <TextField
        fullWidth
        label="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        margin="normal"
        disabled={loading}
        required
      />

      <TextField
        fullWidth
        label="Price"
        name="price"
        type="number"
        value={form.price}
        onChange={handleChange}
        margin="normal"
        disabled={loading}
        inputProps={{ min: "0", step: "0.01" }}
        required
      />

      <TextField
        fullWidth
        label="Category"
        name="category"
        value={form.category}
        onChange={handleChange}
        margin="normal"
        disabled={loading}
        required
      />

      <TextField
        fullWidth
        label="Stock"
        name="stock"
        type="number"
        value={form.stock}
        onChange={handleChange}
        margin="normal"
        disabled={loading}
        inputProps={{ min: "0" }}
        required
      />

      <TextField
        fullWidth
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        margin="normal"
        disabled={loading}
        multiline
        rows={3}
        required
      />

      {/* Action Buttons */}
      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
        <Button
          variant="outlined"
          fullWidth
          onClick={handleCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        
        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : null}
        >
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </Box>
    </Box>
  );
}
