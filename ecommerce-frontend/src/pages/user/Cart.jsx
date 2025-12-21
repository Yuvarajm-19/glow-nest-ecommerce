import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Grid,
  IconButton,
  Paper,
  Snackbar,
  Stack,
  Typography
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import api from "../../api/api";
import { useNavigate, Link } from "react-router-dom";

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [busyItemId, setBusyItemId] = useState("");
  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    message: ""
  });
  const navigate = useNavigate();

  const fetchCart = async () => {
    setLoading(true);
    setPageError("");

    try {
      const res = await api.get("/cart");
      setCart(res.data);
    } catch {
      setPageError("Failed to load cart. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    if (!cart?.items?.length) return;
    const item = cart.items.find((i) => i.product?._id === productId);
    if (!item) return;

    const stock = item.product?.stock ?? Infinity;
    const nextQuantity = Math.max(1, Math.min(quantity, stock));
    if (nextQuantity === item.quantity) return;

    setBusyItemId(productId);
    try {
      const res = await api.put("/cart/update", {
        productId,
        quantity: nextQuantity
      });
      setCart(res.data);
    } catch {
      setToast({
        open: true,
        severity: "error",
        message: "Failed to update quantity."
      });
    } finally {
      setBusyItemId("");
    }
  };

  const removeItem = async (productId) => {
    setBusyItemId(productId);
    try {
      const res = await api.delete(`/cart/remove/${productId}`);
      setCart(res.data);
      setToast({
        open: true,
        severity: "success",
        message: "Item removed from cart."
      });
    } catch {
      setToast({
        open: true,
        severity: "error",
        message: "Failed to remove item."
      });
    } finally {
      setBusyItemId("");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (pageError) {
    return (
      <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
        <Paper sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Alert severity="error">{pageError}</Alert>
            <Box>
              <Button variant="contained" onClick={fetchCart}>
                Retry
              </Button>
            </Box>
          </Stack>
        </Paper>
      </Container>
    );
  }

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

  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  const total = cart.items.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Box sx={{ mb: 3 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={1.5}
        >
          <Box>
            <Typography variant="h4" gutterBottom>
              Your Cart
            </Typography>
            <Typography color="text.secondary">
              Review your items before checkout.
            </Typography>
          </Box>

          <Chip size="small" label={`${itemCount} item${itemCount === 1 ? "" : "s"}`} />
        </Stack>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Stack spacing={2}>
            {cart.items.map((item) => {
              const productId = item.product?._id;
              const stock = item.product?.stock ?? 0;
              const lineTotal = (item.product?.price || 0) * item.quantity;
              const busy = busyItemId === productId;

              return (
                <Paper
                  key={productId}
                  sx={{
                    p: 2,
                    display: "flex",
                    gap: 2,
                    alignItems: "center"
                  }}
                >
                  <Box
                    component="img"
                    src={item.product?.image}
                    alt={item.product?.name}
                    sx={{
                      width: 92,
                      height: 92,
                      borderRadius: 2,
                      objectFit: "cover",
                      flexShrink: 0,
                      bgcolor: "action.hover"
                    }}
                  />

                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 700 }} noWrap>
                      {item.product?.name}
                    </Typography>

                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={{ xs: 0.5, sm: 2 }}
                      sx={{ mt: 0.25 }}
                    >
                      <Typography color="text.secondary" variant="body2">
                        Unit: {formatCurrency(item.product?.price)}
                      </Typography>
                      <Typography color="text.secondary" variant="body2">
                        Total: {formatCurrency(lineTotal)}
                      </Typography>
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      sx={{ mt: 1.25 }}
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        disabled={busy || item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(productId, item.quantity - 1)
                        }
                      >
                        −
                      </Button>

                      <Typography sx={{ minWidth: 28, textAlign: "center" }}>
                        {item.quantity}
                      </Typography>

                      <Button
                        size="small"
                        variant="outlined"
                        disabled={busy || item.quantity >= stock}
                        onClick={() =>
                          updateQuantity(productId, item.quantity + 1)
                        }
                      >
                        +
                      </Button>

                      {stock > 0 && item.quantity >= stock && (
                        <Typography color="text.secondary" variant="caption">
                          Max stock reached
                        </Typography>
                      )}
                    </Stack>
                  </Box>

                  <Stack spacing={1} alignItems="flex-end">
                    <IconButton
                      color="error"
                      disabled={busy}
                      onClick={() => removeItem(productId)}
                      aria-label="Remove item"
                    >
                      <DeleteIcon />
                    </IconButton>
                    {busy && <CircularProgress size={18} />}
                  </Stack>
                </Paper>
              );
            })}

            <Box>
              <Button component={Link} to="/" variant="text">
                Continue shopping
              </Button>
            </Box>
          </Stack>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              position: "sticky",
              top: 24
            }}
          >
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>

            <Stack spacing={1}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography color="text.secondary">Subtotal</Typography>
                <Typography>{formatCurrency(total)}</Typography>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography color="text.secondary">Delivery</Typography>
                <Typography color="success.main">Free</Typography>
              </Box>

              <Divider />

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  Total
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  {formatCurrency(total)}
                </Typography>
              </Box>
            </Stack>

            <Button
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 2 }}
              onClick={() => navigate("/checkout")}
              disabled={busyItemId !== ""}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={toast.open}
        autoHideDuration={2500}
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
