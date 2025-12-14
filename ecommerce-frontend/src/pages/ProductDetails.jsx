import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Divider
} from "@mui/material";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product) return null;

  const addToCart = async () => {
    await api.post("/cart/add", {
      productId: product._id,
      quantity
    });
    alert("Added to bag");
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", p: 4 }}>
      <Grid container spacing={6}>
        {/* IMAGE */}
        <Grid item xs={12} md={6}>
          <img
            src={product.image}
            alt={product.name}
            width="100%"
            style={{ borderRadius: 16 }}
          />
        </Grid>

        {/* DETAILS */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>

          <Typography
            variant="h5"
            color="primary"
            gutterBottom
          >
            ₹{product.price}
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          {/* Quantity */}
          <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
            <Button
              variant="outlined"
              onClick={() =>
                setQuantity(Math.max(1, quantity - 1))
              }
            >
              −
            </Button>

            <Typography sx={{ mt: 1 }}>
              {quantity}
            </Typography>

            <Button
              variant="outlined"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </Button>
          </Box>

          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={addToCart}
          >
            Add to Bag
          </Button>
        </Grid>
      </Grid>

      {/* BEAUTY INFO */}
      <Divider sx={{ my: 6 }} />

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Typography variant="h6">🌿 Ingredients</Typography>
          <Typography color="text.secondary">
            Aloe Vera, Coconut Oil, Shea Butter
          </Typography>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6">🧴 How to Use</Typography>
          <Typography color="text.secondary">
            Apply gently on clean skin twice daily.
          </Typography>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography variant="h6">✨ Why You’ll Love It</Typography>
          <Typography color="text.secondary">
            100% natural, handmade, cruelty-free.
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}
