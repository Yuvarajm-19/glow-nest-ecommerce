import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import api from "../api/api";

export default function AddressBook() {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    pincode: ""
  });

  const fetchAddresses = async () => {
    const res = await api.get("/addresses");
    setAddresses(res.data);
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const addAddress = async () => {
    await api.post("/addresses", form);
    setForm({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      pincode: ""
    });
    fetchAddresses();
  };

  const deleteAddress = async (id) => {
    await api.delete(`/addresses/${id}`);
    fetchAddresses();
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Address Book
      </Typography>

      <Divider sx={{ my: 3 }} />

      {/* ADD ADDRESS */}
      <Typography variant="h6">Add New Address</Typography>

      {Object.keys(form).map((field) => (
        <TextField
          key={field}
          fullWidth
          margin="normal"
          label={field}
          name={field}
          value={form[field]}
          onChange={handleChange}
        />
      ))}

      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={addAddress}
      >
        Save Address
      </Button>

      <Divider sx={{ my: 4 }} />

      {/* SAVED ADDRESSES */}
      <Typography variant="h6">Saved Addresses</Typography>

      {addresses.map((addr) => (
        <Box
          key={addr._id}
          sx={{
            p: 2,
            border: "1px solid #eee",
            borderRadius: 2,
            mt: 2
          }}
        >
          <Typography>
            {addr.fullName}, {addr.street}, {addr.city} -{" "}
            {addr.pincode}
          </Typography>

          <IconButton
            onClick={() => deleteAddress(addr._id)}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}
    </Box>
  );
}
