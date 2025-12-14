import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider
} from "@mui/material";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    api.get("/auth/me").then((res) => {
      setUser(res.data);
      setName(res.data.name);
    });
  }, []);

  const updateProfile = async () => {
    await api.put("/auth/update-profile", { name });
    alert("Profile updated");
  };

  const changePassword = async () => {
    await api.put("/auth/change-password", { password });
    alert("Password updated");
    setPassword("");
  };

  if (!user) return null;

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Profile Settings
      </Typography>

      <Typography color="text.secondary" gutterBottom>
        Manage your account details
      </Typography>

      <Divider sx={{ my: 3 }} />

      {/* BASIC INFO */}
      <Typography variant="h6" gutterBottom>
        Personal Information
      </Typography>

      <TextField
        fullWidth
        label="Full Name"
        margin="normal"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <TextField
        fullWidth
        label="Email"
        margin="normal"
        value={user.email}
        disabled
      />

      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={updateProfile}
      >
        Save Changes
      </Button>
<Button
  variant="outlined"
  sx={{ mt: 3 }}
  onClick={() => navigate("/addresses")}
>
  Manage Addresses
</Button>

      <Divider sx={{ my: 4 }} />

      {/* PASSWORD */}
      <Typography variant="h6" gutterBottom>
        Change Password
      </Typography>

      <TextField
        fullWidth
        type="password"
        label="New Password"
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        variant="outlined"
        sx={{ mt: 2 }}
        onClick={changePassword}
        disabled={!password}
      >
        Update Password
      </Button>
    </Box>
  );
}
