import { Grid, Typography, Card, CardContent, Box, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { ShoppingBag, People, Inventory, AttachMoney } from "@mui/icons-material";
import api from "../../api/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setError("");
      
      // Fetch products count
      const productsRes = await api.get("/products");
      const productsCount = productsRes.data.length || 0;

      // Try to fetch orders (if endpoint exists)
      let ordersCount = 0;
      let revenue = 0;
      try {
        const ordersRes = await api.get("/orders");
        ordersCount = ordersRes.data.length || 0;
        // Calculate revenue from orders
        revenue = ordersRes.data.reduce((sum, order) => sum + (order.total || 0), 0);
      } catch (error) {
        console.log("Orders endpoint not available yet");
      }

      // Try to fetch users (if endpoint exists)
      let usersCount = 0;
      try {
        const usersRes = await api.get("/users");
        usersCount = usersRes.data.length || 0;
      } catch (error) {
        console.log("Users endpoint not available yet");
      }

      setStats({
        products: productsCount,
        orders: ordersCount,
        users: usersCount,
        revenue: revenue
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color = "primary" }) => (
    <Card sx={{ minWidth: 200, height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <Typography color="textSecondary" gutterBottom variant="h6">
              {title}
            </Typography>
            <Typography variant="h4" component="div">
              {value}
            </Typography>
          </div>
          <Box sx={{ color: `${color}.main` }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading dashboard...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 5 }}>
        <Typography color="error" gutterBottom>{error}</Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Make sure your backend endpoints are available
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Products" 
            value={stats.products} 
            icon={<Inventory sx={{ fontSize: 40 }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Orders" 
            value={stats.orders} 
            icon={<ShoppingBag sx={{ fontSize: 40 }} />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Users" 
            value={stats.users} 
            icon={<People sx={{ fontSize: 40 }} />}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Revenue" 
            value={`₹${stats.revenue}`} 
            icon={<AttachMoney sx={{ fontSize: 40 }} />}
            color="warning"
          />
        </Grid>
      </Grid>

      {/* Additional Stats or Charts can be added here */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, textAlign: 'center', bgcolor: 'primary.light', color: 'primary.contrastText' }}>
              <Typography variant="h6">Manage Products</Typography>
              <Typography variant="body2">Add, edit, or remove products</Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, textAlign: 'center', bgcolor: 'success.light', color: 'success.contrastText' }}>
              <Typography variant="h6">View Orders</Typography>
              <Typography variant="body2">Process and track orders</Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, textAlign: 'center', bgcolor: 'warning.light', color: 'warning.contrastText' }}>
              <Typography variant="h6">User Management</Typography>
              <Typography variant="body2">Manage customer accounts</Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
