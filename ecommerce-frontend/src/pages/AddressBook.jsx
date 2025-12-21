import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
  TextField,
  Button,
  Divider,
  IconButton,
  CircularProgress,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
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
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({
    open: false,
    addressId: ""
  });
  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  const showToast = (severity, message) => {
    setToast({ open: true, severity, message });
  };

  const fetchAddresses = async () => {
    setLoading(true);
    setPageError("");

    try {
      const res = await api.get("/addresses");
      setAddresses(res.data);
    } catch {
      setPageError("Failed to load addresses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      pincode: ""
    });
  };

  const addAddress = async (e) => {
    e.preventDefault();
    if (adding) return;
    setAdding(true);

    try {
      await api.post("/addresses", form);
      showToast("success", "Address saved.");
      resetForm();
      setAddOpen(false);
      fetchAddresses();
    } catch {
      showToast("error", "Failed to save address. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  const confirmDelete = (addressId) => {
    setDeleteConfirm({ open: true, addressId });
  };

  const deleteAddress = async () => {
    if (!deleteConfirm.addressId) return;
    setDeletingId(deleteConfirm.addressId);

    try {
      await api.delete(`/addresses/${deleteConfirm.addressId}`);
      showToast("success", "Address removed.");
      setDeleteConfirm({ open: false, addressId: "" });
      fetchAddresses();
    } catch {
      showToast("error", "Failed to remove address. Please try again.");
    } finally {
      setDeletingId("");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Your Addresses
        </Typography>
        <Typography color="text.secondary">
          Add, remove, and manage delivery addresses.
        </Typography>
      </Box>

      {pageError ? (
        <Paper sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Alert severity="error">{pageError}</Alert>
            <Box>
              <Button variant="contained" onClick={fetchAddresses}>
                Retry
              </Button>
            </Box>
          </Stack>
        </Paper>
      ) : (
        <>
          <Grid container spacing={2.5}>
            <Grid item xs={12} sm={6} md={4}>
              <Paper
                role="button"
                tabIndex={0}
                onClick={() => setAddOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setAddOpen(true);
                }}
                sx={{
                  p: 2.5,
                  height: "100%",
                  border: "2px dashed",
                  borderColor: "divider",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Stack spacing={1} alignItems="center">
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 999,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "action.hover"
                    }}
                  >
                    <AddIcon />
                  </Box>
                  <Typography variant="subtitle1">Add Address</Typography>
                </Stack>
              </Paper>
            </Grid>

            {addresses.map((addr) => (
              <Grid item xs={12} sm={6} md={4} key={addr._id}>
                <Paper sx={{ p: 2.5, height: "100%" }}>
                  <Stack spacing={1}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {addr.fullName}
                    </Typography>

                    <Typography color="text.secondary">
                      {addr.street}
                    </Typography>

                    <Typography color="text.secondary">
                      {addr.city} - {addr.pincode}
                    </Typography>

                    {addr.phone && (
                      <Typography color="text.secondary">
                        Phone: {addr.phone}
                      </Typography>
                    )}

                    <Divider sx={{ my: 0.5 }} />

                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                      <IconButton onClick={() => confirmDelete(addr._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {addresses.length === 0 && (
            <Box sx={{ mt: 3 }}>
              <Typography color="text.secondary">
                No addresses saved yet. Add one to speed up checkout.
              </Typography>
            </Box>
          )}
        </>
      )}

      <Dialog
        open={addOpen}
        onClose={() => {
          if (adding) return;
          setAddOpen(false);
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Add Address</DialogTitle>
        <DialogContent dividers>
          <Stack component="form" onSubmit={addAddress} spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Full Name"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              autoComplete="name"
            />
            <TextField
              fullWidth
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
            />
            <TextField
              fullWidth
              label="Street Address"
              name="street"
              value={form.street}
              onChange={handleChange}
              autoComplete="street-address"
            />
            <TextField
              fullWidth
              label="City"
              name="city"
              value={form.city}
              onChange={handleChange}
              autoComplete="address-level2"
            />
            <TextField
              fullWidth
              label="Pincode"
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              autoComplete="postal-code"
            />
            <button type="submit" style={{ display: "none" }} />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              if (adding) return;
              resetForm();
              setAddOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button variant="contained" onClick={addAddress} disabled={adding}>
            {adding ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CircularProgress size={18} color="inherit" />
                Saving
              </Box>
            ) : (
              "Save"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={deleteConfirm.open}
        onClose={() => {
          if (deletingId) return;
          setDeleteConfirm({ open: false, addressId: "" });
        }}
      >
        <DialogTitle>Remove address?</DialogTitle>
        <DialogContent dividers>
          <Typography color="text.secondary">
            This address will be removed from your account.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteConfirm({ open: false, addressId: "" })}
            disabled={!!deletingId}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={deleteAddress}
            disabled={!!deletingId}
          >
            {deletingId ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CircularProgress size={18} color="inherit" />
                Removing
              </Box>
            ) : (
              "Remove"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
