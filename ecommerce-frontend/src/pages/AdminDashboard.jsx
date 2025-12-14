import { useEffect, useState } from "react";
import { Grid, Paper, Typography } from "@mui/material";
import AdminLayout from "../layouts/AdminLayout";
import api from "../api/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data));
  }, []);

  if (!stats) return null;

  return (
    <AdminLayout>
      <Grid container spacing={3}>
        {[
          { label: "Total Orders", value: stats.totalOrders },
          { label: "Total Users", value: stats.totalUsers },
          { label: "Total Revenue", value: `₹${stats.totalRevenue}` }
        ].map((item) => (
          <Grid item xs={12} md={4} key={item.label}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2">
                {item.label}
              </Typography>
              <Typography variant="h5">
                {item.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </AdminLayout>
  );
}
