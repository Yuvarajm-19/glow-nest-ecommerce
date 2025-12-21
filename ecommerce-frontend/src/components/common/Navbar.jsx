import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  IconButton, 
  Badge, 
  Menu, 
  MenuItem, 
  Divider,
  Chip,
  Avatar
} from "@mui/material";
import { 
  ShoppingCart, 
  Person, 
  AdminPanelSettings, 
  ExitToApp, 
  Menu as MenuIcon,
  Store,
  AccountCircle,
  ShoppingBag,
  History
} from "@mui/icons-material";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);

  const handleUserMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleLogout = () => {
    handleUserMenuClose();
    logout();
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  // Mock cart items count - replace with actual cart context
  const cartItemsCount = 3;

  return (
    <AppBar 
      position="static" 
      elevation={2}
      sx={{ 
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        borderBottom: '3px solid rgba(255,255,255,0.1)'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Left Section - Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            onClick={handleMobileMenuOpen}
            sx={{ display: { xs: 'block', md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Brand Logo */}
          <Box 
            component={Link} 
            to="/" 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1, 
              textDecoration: 'none',
              color: 'inherit'
            }}
          >
            <Store sx={{ fontSize: 32 }} />
            <Typography 
              variant="h5" 
              fontWeight="bold"
              sx={{ 
                background: 'linear-gradient(45deg, #fff 30%, #e0f7fa 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent'
              }}
            >
              GlowNest
            </Typography>
            <Chip 
              label="🌿 Organic" 
              size="small" 
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.2)', 
                color: 'white',
                fontSize: '0.7rem'
              }} 
            />
          </Box>
        </Box>

        {/* Center Section - Navigation (Desktop) */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
          <Button 
            color="inherit" 
            component={Link} 
            to="/"
            sx={{ 
              fontWeight: isActiveRoute('/') ? 'bold' : 'normal',
              borderBottom: isActiveRoute('/') ? '2px solid white' : 'none',
              borderRadius: 0
            }}
          >
            Products
          </Button>

          {user && (
            <>
              <Button 
                color="inherit" 
                component={Link} 
                to="/cart"
                sx={{ 
                  fontWeight: isActiveRoute('/cart') ? 'bold' : 'normal',
                  borderBottom: isActiveRoute('/cart') ? '2px solid white' : 'none',
                  borderRadius: 0
                }}
              >
                <Badge badgeContent={cartItemsCount} color="error" sx={{ mr: 1 }}>
                  <ShoppingCart />
                </Badge>
                Cart
              </Button>

              <Button 
                color="inherit" 
                component={Link} 
                to="/orders"
                sx={{ 
                  fontWeight: isActiveRoute('/orders') ? 'bold' : 'normal',
                  borderBottom: isActiveRoute('/orders') ? '2px solid white' : 'none',
                  borderRadius: 0
                }}
              >
                <History sx={{ mr: 1 }} />
                Orders
              </Button>
            </>
          )}

          {isAdmin && (
            <Button 
              color="inherit" 
              component={Link} 
              to="/admin"
              sx={{ 
                fontWeight: isActiveRoute('/admin') ? 'bold' : 'normal',
                borderBottom: isActiveRoute('/admin') ? '2px solid white' : 'none',
                borderRadius: 0,
                bgcolor: 'rgba(255,255,255,0.1)'
              }}
            >
              <AdminPanelSettings sx={{ mr: 1 }} />
              Admin
            </Button>
          )}
        </Box>

        {/* Right Section - Auth & User Menu */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {!user ? (
            // Not logged in - render buttons directly without fragment
            <>
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                variant="outlined"
                sx={{ 
                  borderColor: 'rgba(255,255,255,0.3)',
                  '&:hover': { borderColor: 'white' }
                }}
              >
                Login
              </Button>
              <Button 
                color="inherit" 
                component={Link} 
                to="/register"
                variant="contained"
                sx={{ 
                  bgcolor: 'rgba(255,255,255,0.2)',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
                }}
              >
                Register
              </Button>
            </>
          ) : (
            // Logged in - User Menu
            <>
              <IconButton color="inherit" onClick={handleUserMenuOpen}>
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32, 
                    bgcolor: 'rgba(255,255,255,0.2)',
                    fontSize: '0.8rem'
                  }}
                >
                  {user.name ? user.name.charAt(0).toUpperCase() : <Person />}
                </Avatar>
              </IconButton>
              
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleUserMenuClose}
                sx={{ 
                  '& .MuiPaper-root': { 
                    bgcolor: 'primary.main',
                    color: 'white',
                    mt: 1
                  } 
                }}
              >
                <MenuItem onClick={handleUserMenuClose}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person />
                    <Box>
                      <Typography variant="body1" fontWeight="bold">
                        {user.name || 'User'}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        {user.email}
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>
                
                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                
                <MenuItem 
                  onClick={() => { handleUserMenuClose(); navigate('/profile'); }}
                >
                  <AccountCircle sx={{ mr: 1 }} />
                  Profile
                </MenuItem>
                
                <MenuItem 
                  onClick={() => { handleUserMenuClose(); navigate('/orders'); }}
                >
                  <ShoppingBag sx={{ mr: 1 }} />
                  My Orders
                </MenuItem>

                {isAdmin && (
                  <MenuItem 
                    onClick={() => { handleUserMenuClose(); navigate('/admin'); }}
                  >
                    <AdminPanelSettings sx={{ mr: 1 }} />
                    Admin Panel
                  </MenuItem>
                )}
                
                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                
                <MenuItem onClick={handleLogout}>
                  <ExitToApp sx={{ mr: 1 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>

        {/* Mobile Menu - Fixed: Remove Fragment wrapper */}
        <Menu
          anchorEl={mobileMenuAnchor}
          open={Boolean(mobileMenuAnchor)}
          onClose={handleMobileMenuClose}
          sx={{ 
            display: { xs: 'block', md: 'none' },
            '& .MuiPaper-root': { 
              bgcolor: 'primary.main',
              color: 'white'
            } 
          }}
        >
          {/* Products Menu Item */}
          <MenuItem 
            onClick={() => { handleMobileMenuClose(); navigate('/'); }}
          >
            Products
          </MenuItem>

          {/* User-specific menu items */}
          {user && [
            <MenuItem 
              key="cart"
              onClick={() => { handleMobileMenuClose(); navigate('/cart'); }}
            >
              <Badge badgeContent={cartItemsCount} color="error" sx={{ mr: 1 }}>
                <ShoppingCart />
              </Badge>
              Cart
            </MenuItem>,
            <MenuItem 
              key="orders"
              onClick={() => { handleMobileMenuClose(); navigate('/orders'); }}
            >
              Orders
            </MenuItem>
          ]}

          {/* Admin menu item */}
          {isAdmin && (
            <MenuItem 
              onClick={() => { handleMobileMenuClose(); navigate('/admin'); }}
            >
              Admin Panel
            </MenuItem>
          )}

          <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />

          {/* Auth menu items - Fixed: Use array instead of Fragment */}
          {!user ? [
            <MenuItem 
              key="login"
              onClick={() => { handleMobileMenuClose(); navigate('/login'); }}
            >
              Login
            </MenuItem>,
            <MenuItem 
              key="register"
              onClick={() => { handleMobileMenuClose(); navigate('/register'); }}
            >
              Register
            </MenuItem>
          ] : (
            <MenuItem onClick={handleLogout}>
              Logout
            </MenuItem>
          )}
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
