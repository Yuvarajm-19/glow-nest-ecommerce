import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Button,
  Divider
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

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
    if (quantity < 1) return;
    await api.put("/cart/update", { productId, quantity });
    fetchCart();
  };

  const removeItem = async (productId) => {
    await api.delete(`/cart/remove/${productId}`);
    fetchCart();
  };

  if (!cart || cart.items.length === 0) {
    return (
      <Box textAlign="center" mt={8}>
        <Typography variant="h5">
          Your beauty bag is empty 🌸
        </Typography>
        <Typography color="text.secondary">
          Add some self-care essentials
        </Typography>
      </Box>
    );
  }

  const total = cart.items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Your Bag
      </Typography>

      {cart.items.map((item) => (
        <Box key={item.product._id}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              py: 2
            }}
          >
            <img
              src={item.product.image}
              alt={item.product.name}
              width="80"
              style={{ borderRadius: 8 }}
            />

            <Box sx={{ flexGrow: 1 }}>
              <Typography>
                {item.product.name}
              </Typography>
              <Typography color="text.secondary">
                ₹{item.product.price}
              </Typography>
            </Box>

            <Box>
              <Button
                size="small"
                onClick={() =>
                  updateQuantity(
                    item.product._id,
                    item.quantity - 1
                  )
                }
              >
                −
              </Button>
              {item.quantity}
              <Button
                size="small"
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

            <IconButton
              onClick={() =>
                removeItem(item.product._id)
              }
            >
              <DeleteIcon />
            </IconButton>
          </Box>

          <Divider />
        </Box>
      ))}

      {/* ORDER SUMMARY */}
      <Box
        sx={{
          mt: 4,
          p: 3,
          borderRadius: 2,
          backgroundColor: "#faf7f8"
        }}
      >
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
      </Box>
    </Box>
  );
}
