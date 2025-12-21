import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Collapse,
  Paper,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  InputAdornment,
  CircularProgress,
  Alert,
  Avatar,
  Stack
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import CancelIcon from "@mui/icons-material/Cancel";
import { useEffect, useState } from "react";
import api from "../../api/api";

// Status configuration with colors and icons
const statusConfig = {
  'Pending': { color: 'warning', icon: <PendingIcon /> },
  'Processing': { color: 'info', icon: <LocalShippingIcon /> },
  'Shipped': { color: 'primary', icon: <LocalShippingIcon /> },
  'Delivered': { color: 'success', icon: <CheckCircleIcon /> },
  'Cancelled': { color: 'error', icon: <CancelIcon /> },
  'Placed': { color: 'secondary', icon: <PendingIcon /> }
};

function OrderRow({ order }) {
  const [open, setOpen] = useState(false);
  const status = order.orderStatus || order.status || "Placed";
  const statusInfo = statusConfig[status] || statusConfig['Pending'];

  return (
    <>
      <TableRow hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
        <TableCell>
          <IconButton 
            size="small" 
            onClick={() => setOpen(!open)}
            sx={{ 
              transition: 'transform 0.3s',
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)'
            }}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>

        <TableCell>
          <Typography variant="body2" fontWeight="bold" color="primary">
            #{order._id.slice(-8).toUpperCase()}
          </Typography>
        </TableCell>
        
        <TableCell>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar 
              sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}
              src={order.user?.avatar}
            >
              {order.user?.name?.charAt(0) || 'U'}
            </Avatar>
            <Box>
              <Typography variant="body2" fontWeight="medium">
                {order.user?.name || 'Guest User'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {order.user?.email || 'No email'}
              </Typography>
            </Box>
          </Box>
        </TableCell>
        
        <TableCell>
          <Typography variant="body1" fontWeight="bold" color="success.main">
            ₹{order.totalAmount ?? order.total ?? 0}
          </Typography>
        </TableCell>
        
        <TableCell>
          <Chip
            label={status}
            color={statusInfo.color}
            icon={statusInfo.icon}
            size="small"
            variant="filled"
            sx={{ fontWeight: 'bold' }}
          />
        </TableCell>
        
        <TableCell>
          <Box>
            <Typography variant="body2" fontWeight="medium">
              {new Date(order.createdAt).toLocaleDateString()}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(order.createdAt).toLocaleTimeString()}
            </Typography>
          </Box>
        </TableCell>
        
        <TableCell>
          <Button 
            size="small" 
            variant="outlined"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Hide' : 'View'} Details
          </Button>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={7} sx={{ p: 0, border: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Card sx={{ m: 1, bgcolor: 'grey.50' }}>
              <CardContent>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      Order Items
                    </Typography>
                    <Stack spacing={1}>
                      {order.items?.map((item, index) => (
                        <Box key={item._id || index} sx={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: 2,
                          p: 1,
                          bgcolor: 'white',
                          borderRadius: 1
                        }}>
                          <Avatar 
                            src={item.product?.image} 
                            variant="rounded" 
                            sx={{ width: 50, height: 50 }}
                          />
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="body1" fontWeight="medium">
                              {item.product?.name || 'Product'}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Quantity: {item.quantity} × ₹{item.price || 0}
                            </Typography>
                          </Box>
                          <Typography variant="body1" fontWeight="bold">
                            ₹{(item.quantity * (item.price || 0)).toFixed(2)}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      Order Summary
                    </Typography>
                    <Box sx={{ p: 2, bgcolor: 'white', borderRadius: 1 }}>
                      <Stack spacing={1}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography>Subtotal:</Typography>
                          <Typography>₹{order.totalAmount ?? order.total ?? 0}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography>Shipping:</Typography>
                          <Typography>₹{order.shippingFee || 0}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography>Tax:</Typography>
                          <Typography>₹{order.tax || 0}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', borderTop: 1, borderColor: 'divider', pt: 1 }}>
                          <Typography variant="body1" fontWeight="bold">Total:</Typography>
                          <Typography variant="body1" fontWeight="bold" color="success.main">
                            ₹{order.totalAmount ?? order.total ?? 0}
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>
                    
                    {order.shippingAddress && (
                      <Box sx={{ mt: 2, p: 2, bgcolor: 'white', borderRadius: 1 }}>
                        <Typography variant="subtitle2" gutterBottom>
                          Shipping Address
                        </Typography>
                        <Typography variant="body2">
                          {order.shippingAddress.street}<br />
                          {order.shippingAddress.city}, {order.shippingAddress.state}<br />
                          {order.shippingAddress.zipCode}
                        </Typography>
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/admin/orders");
      setOrders(res.data);
      setFilteredOrders(res.data);
    } catch (err) {
      console.error("Failed to load orders", err);
      setError("Failed to load orders. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // Filter orders based on search and status
  useEffect(() => {
    let filtered = orders;
    
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (statusFilter !== "All") {
      filtered = filtered.filter(order => 
        (order.orderStatus || order.status) === statusFilter
      );
    }
    
    setFilteredOrders(filtered);
  }, [searchTerm, statusFilter, orders]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading orders...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Orders Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {filteredOrders.length} orders found
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {Object.entries(statusConfig).map(([status, config]) => {
          const count = orders.filter(order => 
            (order.orderStatus || order.status) === status
          ).length;
          
          return (
            <Grid item xs={12} sm={6} md={2} key={status}>
              <Card sx={{ textAlign: 'center', p: 2, bgcolor: `${config.color}.light` }}>
                <Typography variant="h4" fontWeight="bold" color={`${config.color}.main`}>
                  {count}
                </Typography>
                <Typography variant="body2" color={`${config.color}.dark`}>
                  {status}
                </Typography>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Search and Filter */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search by order ID, customer name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              select
              label="Filter by Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              SelectProps={{
                native: true,
              }}
            >
              <option value="All">All Statuses</option>
              {Object.keys(statusConfig).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button 
              fullWidth 
              variant="outlined" 
              startIcon={<FilterListIcon />}
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
              }}
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} action={
          <Button color="inherit" size="small" onClick={fetchOrders}>
            Retry
          </Button>
        }>
          {error}
        </Alert>
      )}

      {/* Orders Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white' }}></TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Order ID</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Customer</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Total</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Date</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" color="text.secondary">
                    No orders found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {searchTerm || statusFilter !== "All" ? "Try adjusting your filters" : "No orders have been placed yet"}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order) => (
                <OrderRow key={order._id} order={order} />
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
