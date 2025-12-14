import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, isAdmin } = useContext(AuthContext);

  return (
    <AppBar position="static" elevation={0}>
      <Toolbar>
        {/* BRAND */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          GlowNest 🌿
        </Typography>

        {/* PUBLIC */}
        <Button color="inherit" component={Link} to="/">
          Products
        </Button>

        {/* USER LOGGED IN */}
        {user && (
          <>
            <Button color="inherit" component={Link} to="/cart">
              Cart
            </Button>

            <Button color="inherit" component={Link} to="/orders">
              Orders
            </Button>

            <Button color="inherit" component={Link} to="/profile">
              Profile
            </Button>
          </>
        )}

        {/* ADMIN */}
        {isAdmin && (
          <Button color="inherit" component={Link} to="/admin">
            Admin
          </Button>
        )}

        {/* AUTH */}
        {!user ? (
          <>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>

            <Button color="inherit" component={Link} to="/register">
              Register
            </Button>
          </>
        ) : (
          <Button color="inherit" onClick={logout}>
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
