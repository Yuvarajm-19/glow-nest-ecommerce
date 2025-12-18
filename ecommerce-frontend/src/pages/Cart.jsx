import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
  Grid,
  Paper
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import api from "../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const fetchCart = async () => {
    const res = await api.get("/cart");
    setCart(res.data);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    await api.put("/cart/update", { productId, quantity });
    fetchCart();
  };

  const removeItem = async (productId) => {
    await api.delete(`/cart/remove/${productId}`);
    fetchCart();
  };

  if (!cart || cart.items.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h5">
          Your beauty bag is empty 🌸
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Add some self-care essentials
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/"
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  const total = cart.items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Your Beauty Bag
      </Typography>

      <Grid container spacing={4}>
        {/* CART ITEMS */}
        {/* CART ITEMS */}
<Grid item xs={12} md={8}>
  {cart.items.map((item) => {
    return (
      <Paper
        key={item.product._id}
        sx={{
          p: 2,
          mb: 2,
          display: "flex",
          gap: 2,
          alignItems: "center"
        }}
      >
        {/* IMAGE */}
        <img
          src={item.product.image}
          alt={item.product.name}
          style={{
            width: 90,
            height: 90,
            borderRadius: 8,
            objectFit: "cover"
          }}
        />

        {/* DETAILS */}
        <Box sx={{ flexGrow: 1 }}>
          <Typography fontWeight={600}>
            {item.product.name}
          </Typography>

          <Typography color="text.secondary">
            ₹{item.product.price}
          </Typography>

          {/* QUANTITY */}
          <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
            <Button
              size="small"
              variant="outlined"
              onClick={() =>
                updateQuantity(
                  item.product._id,
                  item.quantity - 1
                )
              }
            >
              −
            </Button>

            <Typography sx={{ px: 1 }}>
              {item.quantity}
            </Typography>

            <Button
              size="small"
              variant="outlined"
              onClick={() =>
                updateQuantity(
                  item.product._id,
                  item.quantity + 1
                )
              }
            >
              +
            </Button>
          </Box>
        </Box>

        {/* REMOVE */}
        <IconButton
          color="error"
          onClick={() =>
            removeItem(item.product._id)
          }
        >
          <DeleteIcon />
        </IconButton>
      </Paper>
    );
  })}
</Grid>


        {/* ORDER SUMMARY */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              backgroundColor: "#faf7f8"
            }}
          >
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1
              }}
            >
              <Typography>Subtotal</Typography>
              <Typography>₹{total}</Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1
              }}
            >
              <Typography>Delivery</Typography>
              <Typography color="secondary">
                Free
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2
              }}
            >
              <Typography variant="h6">
                Total
              </Typography>
              <Typography variant="h6">
                ₹{total}
              </Typography>
            </Box>

            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
