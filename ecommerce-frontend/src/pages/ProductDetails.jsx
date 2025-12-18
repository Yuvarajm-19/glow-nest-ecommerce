import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Paper,
  Divider,
  Snackbar
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { addToCart } from "../api/cartApi";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product._id, quantity);
      setOpen(true);
    } catch (err) {
      navigate("/login");
    }
  };

  if (!product) {
    return (
      <Box textAlign="center" py={8}>
        <Typography>Loading product...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Grid container spacing={5}>
        {/* IMAGE */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 2 }}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                borderRadius: 12,
                objectFit: "cover"
              }}
            />
          </Paper>
        </Grid>

        {/* DETAILS */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>

          <Typography variant="h6" color="primary" gutterBottom>
            ₹{product.price}
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          {/* QUANTITY */}
          <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
            <Button
              variant="outlined"
              onClick={() =>
                setQuantity((q) => Math.max(1, q - 1))
              }
            >
              −
            </Button>

            <Typography
              sx={{ px: 2, display: "flex", alignItems: "center" }}
            >
              {quantity}
            </Typography>

            <Button
              variant="outlined"
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </Button>
          </Box>

          <Button
            variant="contained"
            size="large"
            fullWidth
            disabled={product.stock === 0}
            onClick={handleAddToCart}
          >
            {product.stock === 0 ? "Out of Stock" : "Add to Bag"}
          </Button>

          {/* TRUST BADGES */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="caption">
              🌿 100% Natural • 🧼 Handmade • 🐰 Cruelty-Free
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* EXTRA INFO */}
      <Divider sx={{ my: 5 }} />

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>
            Ingredients
          </Typography>
          <Typography color="text.secondary">
            Aloe Vera, Coconut Oil, Shea Butter, Essential Oils
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>
            How to Use
          </Typography>
          <Typography color="text.secondary">
            Apply a small amount to clean skin and gently massage
            until absorbed. Use daily for best results.
          </Typography>
        </Grid>
      </Grid>

      {/* SUCCESS SNACKBAR */}
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
        message="Added to your beauty bag 🌸"
      />
    </Box>
  );
}
