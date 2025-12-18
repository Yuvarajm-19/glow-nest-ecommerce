import {
  Box,
  Typography,
  Paper,
  Button,
  Divider,
  Stack
} from "@mui/material";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 4, maxWidth: 600, mx: "auto" }}>
      {/* HEADER */}
      <Typography variant="h4" gutterBottom>
        My Profile
      </Typography>

      {/* USER CARD */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6">
          {user?.name}
        </Typography>

        <Typography color="text.secondary">
          {user?.email}
        </Typography>
      </Paper>

      {/* ACCOUNT ACTIONS */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Account Settings
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Stack spacing={2}>
          <Button
            variant="outlined"
            onClick={() => navigate("/addresses")}
          >
            Manage Addresses
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate("/orders")}
          >
            View Orders
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={logout}
          >
            Logout
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
