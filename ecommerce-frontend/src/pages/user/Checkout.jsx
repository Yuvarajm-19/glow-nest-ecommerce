import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Typography,
  Button,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel
} from "@mui/material";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [cart, setCart] = useState(null);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [showNewAddress, setShowNewAddress] = useState(false);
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
    api.get("/addresses").then((res) => setSavedAddresses(res.data));
  }, []);

  const handleChange = (e) =>
    setAddress({ ...address, [e.target.name]: e.target.value });

  const handleAddressSelect = (addressId) => {
    setSelectedAddressId(addressId);
    setShowNewAddress(false);
    
    // If selecting a saved address, populate the form with its data
    if (addressId && addressId !== "new") {
      const selectedAddress = savedAddresses.find(addr => addr._id === addressId);
      if (selectedAddress) {
        setAddress(selectedAddress);
      }
    } else if (addressId === "new") {
      setShowNewAddress(true);
      // Reset form for new address
      setAddress({
        fullName: "",
        phone: "",
        street: "",
        city: "",
        pincode: ""
      });
    }
  };

  const placeOrder = async () => {
    let orderAddress = address;
    
    // If a saved address is selected, use that address data
    if (selectedAddressId && selectedAddressId !== "new") {
      const selectedAddress = savedAddresses.find(addr => addr._id === selectedAddressId);
      orderAddress = selectedAddress;
    }
    
    await api.post("/orders", {
      address: orderAddress
    });
    navigate("/order-success");
  };

  if (!cart) return null;

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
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

          {savedAddresses.length > 0 && (
            <FormControl component="fieldset" sx={{ mb: 3 }}>
              <FormLabel component="legend">Select Saved Address</FormLabel>
              <RadioGroup
                value={selectedAddressId}
                onChange={(e) => handleAddressSelect(e.target.value)}
              >
                {savedAddresses.map((addr) => (
                  <FormControlLabel
                    key={addr._id}
                    value={addr._id}
                    control={<Radio />}
                    label={
                      <Box sx={{ ml: 1 }}>
                        <Typography variant="body1" fontWeight="bold">
                          {addr.fullName}
                        </Typography>
                        <Typography variant="body2">
                          {addr.street}, {addr.city} - {addr.pincode}
                        </Typography>
                        <Typography variant="body2">Phone: {addr.phone}</Typography>
                      </Box>
                    }
                  />
                ))}
                <FormControlLabel
                  value="new"
                  control={<Radio />}
                  label="Add new address"
                />
              </RadioGroup>
            </FormControl>
          )}

          {/* Show address form when no saved addresses or when "Add new address" is selected */}
          {(savedAddresses.length === 0 || showNewAddress || !selectedAddressId) && (
            <>
              <TextField
                fullWidth
                label="Full Name"
                name="fullName"
                value={address.fullName}
                margin="normal"
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                value={address.phone}
                margin="normal"
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                label="Street Address"
                name="street"
                value={address.street}
                margin="normal"
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                label="City"
                name="city"
                value={address.city}
                margin="normal"
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                label="Pincode"
                name="pincode"
                value={address.pincode}
                margin="normal"
                onChange={handleChange}
                required
              />
            </>
          )}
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
            disabled={
              !address.fullName || 
              !address.phone || 
              !address.street || 
              !address.city || 
              !address.pincode
            }
          >
            Place Order
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
