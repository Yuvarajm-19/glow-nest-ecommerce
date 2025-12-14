import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Typography,
  Button,
  Divider
} from "@mui/material";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [cart, setCart] = useState(null);
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    pincode: ""
  });

  const navigate = useNavigate();

  useEffect(() => {
    api.get("/cart").then((res) => setCart(res.data));
  }, []);

  const handleChange = (e) =>
    setAddress({ ...address, [e.target.name]: e.target.value });

  const placeOrder = async () => {
  await api.post("/orders", {
    address
  });
  navigate("/order-success");
};


  if (!cart) return null;

  const total = cart.items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      <Grid container spacing={6}>
        {/* ADDRESS */}
        <Grid item xs={12} md={7}>
          <Typography variant="h6" gutterBottom>
            Delivery Address
          </Typography>

          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            margin="normal"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            margin="normal"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Street Address"
            name="street"
            margin="normal"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="City"
            name="city"
            margin="normal"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Pincode"
            name="pincode"
            margin="normal"
            onChange={handleChange}
          />
        </Grid>

        {/* SUMMARY */}
        <Grid item xs={12} md={5}>
          <Typography variant="h6" gutterBottom>
            Order Summary
          </Typography>

          {cart.items.map((item) => (
            <Box
              key={item.product._id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1
              }}
            >
              <Typography>
                {item.product.name} × {item.quantity}
              </Typography>
              <Typography>
                ₹{item.product.price * item.quantity}
              </Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6">
            Total: ₹{total}
          </Typography>

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 3 }}
            onClick={placeOrder}
          >
            Place Order
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
