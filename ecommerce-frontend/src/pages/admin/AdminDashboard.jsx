import { Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import StatCard from "../../components/admin/StatCard";
import api from "../../api/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/admin/stats").then(res => setStats(res.data));
  }, []);

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <StatCard title="Revenue" value={`₹${stats.revenue || 0}`} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Orders" value={stats.orders || 0} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Users" value={stats.users || 0} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard title="Products" value={stats.products || 0} />
        </Grid>
      </Grid>
    </>
  );
}
