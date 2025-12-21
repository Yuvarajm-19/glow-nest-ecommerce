import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Snackbar,
  Stack,
  Typography
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import api from "../../api/api";

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const statusChipColor = (status) => {
  if (status === "Delivered") return "success";
  if (status === "Cancelled") return "default";
  if (status === "Shipped") return "info";
  if (status === "Processing") return "warning";
  return "primary";
};

function OrderCard({
  order,
  onCancel,
  onRemove,
  busyAction
}) {
  const [open, setOpen] = useState(false);

  const status = order.orderStatus || order.status || "Placed";
  const paymentStatus =
    order.paymentStatus ||
    order.payment ||
    (order.isPaid ? "Paid" : "Pending");
  const totalAmount =
    order.totalAmount ?? order.total ?? order.totalPrice ?? 0;

  const canCancel =
    status !== "Delivered" && status !== "Cancelled";

  const canRemove = status === "Cancelled";

  return (
    <Paper sx={{ p: 2.5 }}>
      <Stack spacing={1.5}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          gap={2}
        >
          <Stack spacing={0.25}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Order #{String(order._id || "").slice(-8).toUpperCase()}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              Placed on{" "}
              {order.createdAt
                ? new Date(order.createdAt).toLocaleDateString()
                : "—"}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              size="small"
              label={status}
              color={statusChipColor(status)}
            />
            <Chip
              size="small"
              variant="outlined"
              label={`Payment: ${paymentStatus}`}
            />
          </Stack>
        </Stack>

        <Divider />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          gap={2}
        >
          <Typography>
            Total: <b>{formatCurrency(totalAmount)}</b>
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center">
            {canCancel && (
              <Button
                size="small"
                variant="outlined"
                startIcon={<CancelOutlinedIcon />}
                onClick={() => onCancel(order)}
                disabled={busyAction === `cancel:${order._id}`}
              >
                Cancel
              </Button>
            )}

            {canRemove && (
              <Button
                size="small"
                variant="outlined"
                color="error"
                startIcon={<DeleteOutlineIcon />}
                onClick={() => onRemove(order)}
                disabled={busyAction === `remove:${order._id}`}
              >
                Remove
              </Button>
            )}

            <IconButton
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Collapse order details" : "Expand order details"}
            >
              {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </IconButton>
          </Stack>
        </Stack>

        <Collapse in={open} timeout="auto" unmountOnExit>
          <Divider sx={{ my: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} md={7}>
              <Typography variant="subtitle2" gutterBottom>
                Items
              </Typography>
              <Stack spacing={1}>
                {(order.items || []).map((item) => (
                  <Box
                    key={item._id || `${item.product?._id}-${item.quantity}`}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 2
                    }}
                  >
                    <Typography color="text.secondary">
                      {item.product?.name || "Product"} × {item.quantity}
                    </Typography>
                    <Typography color="text.secondary">
                      {formatCurrency((item.price || item.product?.price || 0) * item.quantity)}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>

            <Grid item xs={12} md={5}>
              <Typography variant="subtitle2" gutterBottom>
                Delivery Address
              </Typography>

              {order.address ? (
                <Stack spacing={0.5}>
                  <Typography color="text.secondary">
                    {order.address.fullName || "—"}
                  </Typography>
                  <Typography color="text.secondary">
                    {order.address.street || "—"}
                  </Typography>
                  <Typography color="text.secondary">
                    {order.address.city || "—"}{" "}
                    {order.address.pincode ? `- ${order.address.pincode}` : ""}
                  </Typography>
                  {order.address.phone && (
                    <Typography color="text.secondary">
                      Phone: {order.address.phone}
                    </Typography>
                  )}
                </Stack>
              ) : (
                <Typography color="text.secondary">—</Typography>
              )}
            </Grid>
          </Grid>
        </Collapse>
      </Stack>
    </Paper>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [busyAction, setBusyAction] = useState("");
  const [confirm, setConfirm] = useState({
    open: false,
    type: "",
    order: null
  });
  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  const showToast = (severity, message) => {
    setToast({ open: true, severity, message });
  };

  const fetchOrders = async () => {
    setLoading(true);
    setPageError("");
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch {
      setPageError("Failed to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const totals = useMemo(() => {
    const placed = orders.filter((o) => o.orderStatus !== "Cancelled").length;
    const cancelled = orders.filter((o) => o.orderStatus === "Cancelled").length;
    return { placed, cancelled };
  }, [orders]);

  const requestCancel = (order) => {
    setConfirm({ open: true, type: "cancel", order });
  };

  const requestRemove = (order) => {
    setConfirm({ open: true, type: "remove", order });
  };

  const runConfirmAction = async () => {
    const order = confirm.order;
    if (!order?._id) return;

    if (confirm.type === "cancel") {
      setBusyAction(`cancel:${order._id}`);
      try {
        const res = await api.put(`/orders/${order._id}/cancel`);
        setOrders((prev) =>
          prev.map((o) => (o._id === order._id ? res.data : o))
        );
        showToast("success", "Order cancelled.");
      } catch (e) {
        showToast("error", e?.response?.data?.message || "Cancel failed.");
      } finally {
        setBusyAction("");
        setConfirm({ open: false, type: "", order: null });
      }
      return;
    }

    if (confirm.type === "remove") {
      setBusyAction(`remove:${order._id}`);
      try {
        await api.delete(`/orders/${order._id}`);
        setOrders((prev) => prev.filter((o) => o._id !== order._id));
        showToast("success", "Order removed.");
      } catch (e) {
        showToast("error", e?.response?.data?.message || "Remove failed.");
      } finally {
        setBusyAction("");
        setConfirm({ open: false, type: "", order: null });
      }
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
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={1.5}
        >
          <Box>
            <Typography variant="h4" gutterBottom>
              Your Orders
            </Typography>
            <Typography color="text.secondary">
              Track, cancel, and review your recent orders.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} alignItems="center">
            <Chip size="small" label={`Active: ${totals.placed}`} />
            <Chip size="small" variant="outlined" label={`Cancelled: ${totals.cancelled}`} />
          </Stack>
        </Stack>
      </Box>

      {pageError ? (
        <Paper sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Alert severity="error">{pageError}</Alert>
            <Box>
              <Button variant="contained" onClick={fetchOrders}>
                Retry
              </Button>
            </Box>
          </Stack>
        </Paper>
      ) : orders.length === 0 ? (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6">No orders yet</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Once you place an order, it will show up here.
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {orders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              onCancel={requestCancel}
              onRemove={requestRemove}
              busyAction={busyAction}
            />
          ))}
        </Stack>
      )}

      <Dialog
        open={confirm.open}
        onClose={() => {
          if (busyAction) return;
          setConfirm({ open: false, type: "", order: null });
        }}
      >
        <DialogTitle>
          {confirm.type === "cancel" ? "Cancel this order?" : "Remove this order?"}
        </DialogTitle>
        <DialogContent dividers>
          <Typography color="text.secondary">
            Order #{String(confirm.order?._id || "").slice(-8).toUpperCase()}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {confirm.type === "cancel"
              ? "You can cancel until the order is delivered."
              : "Only cancelled orders can be removed from your list."}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setConfirm({ open: false, type: "", order: null })}
            disabled={!!busyAction}
          >
            Close
          </Button>
          <Button
            variant="contained"
            color={confirm.type === "remove" ? "error" : "primary"}
            onClick={runConfirmAction}
            disabled={!!busyAction}
          >
            {busyAction ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CircularProgress size={18} color="inherit" />
                Working
              </Box>
            ) : confirm.type === "cancel" ? (
              "Cancel Order"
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
