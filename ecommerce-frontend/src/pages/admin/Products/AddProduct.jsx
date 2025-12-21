import { useState } from "react";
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
import { useNavigate } from "react-router-dom";
import api from "../../../api/api";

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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError("Please select a valid image file");
      return;
    }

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
    
    if (!imageFile) {
      setError("Product image is required");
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
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      
      if (!token) {
        setError("Authentication required. Please login again.");
        setLoading(false);
        return;
      }

      const data = new FormData();

      // Convert price and stock to numbers
      const productData = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock)
      };

      Object.keys(productData).forEach((key) => {
        data.append(key, productData[key]);
      });

      if (imageFile) {
        data.append("image", imageFile);
      }

      // Log the data being sent for debugging
      console.log("Form data:", productData);
      console.log("Image file:", imageFile);

      const response = await api.post("/products", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        },
        timeout: 10000 // 10 second timeout
      });

      console.log("Response:", response);

      if (response.status === 201 || response.status === 200) {
        setSuccess("Product added successfully!");
        
        // Reset form
        setForm({
          name: "",
          price: "",
          category: "",
          stock: "",
          description: ""
        });
        setImageFile(null);
        setImagePreview("");
        
        setTimeout(() => {
          navigate("/admin/products");
        }, 2000);
      }
    } catch (err) {
      console.error("Full error object:", err);
      console.error("Error response:", err.response);
      console.error("Error message:", err.message);
      console.error("Error code:", err.code);
      
      // More detailed error handling
      if (err.code === 'NETWORK_ERROR') {
        setError("Network error: Cannot connect to server. Check your internet connection.");
      } else if (err.code === 'TIMEOUT_ERROR') {
        setError("Request timeout: Server is taking too long to respond.");
      } else if (err.response) {
        // Server responded with error status
        const status = err.response.status;
        const serverMessage = err.response.data?.message || 
                            err.response.data?.error || 
                            err.response.data?.details ||
                            "Unknown server error";
        
        switch (status) {
          case 500:
            setError(`Server Error (500): ${serverMessage}. Please contact support.`);
            break;
          case 413:
            setError("File too large: Please choose a smaller image.");
            break;
          case 415:
            setError("Unsupported media type: Please choose a different image format.");
            break;
          case 401:
            setError("Unauthorized: Please login again.");
            break;
          case 403:
            setError("Forbidden: You don't have permission to add products.");
            break;
          default:
            setError(`Error ${status}: ${serverMessage}`);
        }
      } else if (err.request) {
        setError("Network error: Could not connect to server. Please check your connection.");
      } else {
        setError("An unexpected error occurred: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setError("");
    setSuccess("");
  };

  const handleCancel = () => {
    navigate("/admin/products");
  };

  // Test with minimal data function
  const testWithMinimalData = async () => {
    setLoading(true);
    setError("");
    
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      const testData = new FormData();
      
      // Minimal test data
      testData.append('name', 'Test Product');
      testData.append('price', '10.99');
      testData.append('category', 'Test');
      testData.append('stock', '10');
      testData.append('description', 'Test description');
      
      // Create a minimal test image
      const blob = new Blob([''], { type: 'image/png' });
      testData.append('image', blob, 'test.png');
      
      const response = await api.post("/products", testData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }
      });
      
      console.log("Test response:", response);
      setSuccess("Test product added successfully!");
    } catch (err) {
      console.error("Test error:", err);
      setError(`Test failed: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Add New Product
      </Typography>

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

      {/* Debug section */}
      <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>Debug Tools</Typography>
        <Button 
          variant="outlined" 
          onClick={testWithMinimalData}
          disabled={loading}
          size="small"
        >
          Test with Minimal Data
        </Button>
      </Box>

      {/* Image Upload Section */}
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
          {imageFile ? "Change Image" : "Upload Product Image"}
          <input 
            type="file" 
            hidden 
            accept="image/*" 
            onChange={handleImageChange} 
            disabled={loading}
          />
        </Button>
      </Box>

      {/* Form Fields */}
      <TextField
        fullWidth
        label="Product Name"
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
        label="Stock Quantity"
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
        rows={4}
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
          {loading ? "Adding Product..." : "Add Product"}
        </Button>
      </Box>
    </Box>
  );
}
