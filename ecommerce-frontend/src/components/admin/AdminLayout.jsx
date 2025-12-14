import { Box, Drawer, List, ListItemButton, Typography } from "@mui/material";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function AdminLayout() {
  const { user, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !isAdmin) navigate("/");
  }, [user, isAdmin]);

  return (
    <Box sx={{ display: "flex" }}>
      <Drawer variant="permanent" sx={{ width: 220 }}>
        <Box sx={{ width: 220, p: 2 }}>
          <Typography variant="h6">Admin Panel</Typography>
          <List>
            <ListItemButton component={Link} to="/admin">
              Dashboard
            </ListItemButton>
            <ListItemButton component={Link} to="/admin/orders">
              Orders
            </ListItemButton>
            <ListItemButton component={Link} to="/admin/products">
              Products
            </ListItemButton>
            <ListItemButton component={Link} to="/admin/users">
              Users
            </ListItemButton>
          </List>
        </Box>
      </Drawer>

      <Box sx={{ flexGrow: 1, p: 4 }}>
import AdminOrders from "../../pages/admin/AdminOrders";

        <Outlet />
      </Box>
    </Box>
  );
}
