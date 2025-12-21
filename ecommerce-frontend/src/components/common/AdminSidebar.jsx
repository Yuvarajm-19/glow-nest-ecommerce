import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
  Avatar,
  ListItemButton,
  useTheme,
  useMediaQuery
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  ShoppingCart as ShoppingCartIcon,
  People as PeopleIcon,
  Inventory2 as InventoryIcon,
  Store as StoreIcon,
  Home as HomeIcon,
  Logout as LogoutIcon // ✅ ADD THIS IMPORT
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const drawerWidth = 280;

// Only include routes that have backend support
const menuItems = [
  {
    text: "Dashboard",
    icon: <DashboardIcon />,
    path: "/admin/dashboard"
  },
  {
    text: "Products",
    icon: <InventoryIcon />,
    path: "/admin/products"
  },
  {
    text: "Orders",
    icon: <ShoppingCartIcon />,
    path: "/admin/orders"
  },
  {
    text: "Users",
    icon: <PeopleIcon />,
    path: "/admin/users"
  }
];

export default function AdminSidebar({ mobileOpen, onMobileClose }) {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      onMobileClose();
    }
  };

  const handleLogout = () => {
    logout();
    if (isMobile) {
      onMobileClose();
    }
  };

  const goToMainSite = () => {
    navigate("/");
    if (isMobile) {
      onMobileClose();
    }
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  const drawerContent = (
    <>
      {/* Header Section */}
      <Toolbar sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        py: 3,
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Box sx={{ textAlign: 'center' }}>
          <Avatar
            sx={{
              width: 60,
              height: 60,
              bgcolor: 'white',
              color: '#3b82f6',
              mb: 2,
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}
          >
            <StoreIcon fontSize="large" />
          </Avatar>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Admin Panel
          </Typography>
        </Box>
      </Toolbar>

      {/* Navigation Menu */}
      <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              sx={{
                borderRadius: 2,
                py: 1.5,
                transition: 'all 0.2s ease',
                bgcolor: isActiveRoute(item.path) ? 'rgba(255,255,255,0.2)' : 'transparent',
                '&:hover': {
                  bgcolor: isActiveRoute(item.path) ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)',
                },
                borderLeft: isActiveRoute(item.path) ? '4px solid white' : '4px solid transparent'
              }}
            >
              <ListItemIcon sx={{ 
                minWidth: 40, 
                color: isActiveRoute(item.path) ? 'white' : 'rgba(255,255,255,0.8)'
              }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{
                  fontWeight: isActiveRoute(item.path) ? 'bold' : 'medium',
                  fontSize: '0.95rem'
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Footer Section with Main Site Navigation */}
      <Box sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        {/* Main Site Link */}
        <ListItemButton
          onClick={goToMainSite}
          sx={{
            borderRadius: 2,
            py: 1.25,
            mb: 1.5,
            bgcolor: 'rgba(255,255,255,0.05)',
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.1)'
            }
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'rgba(255,255,255,0.8)' }}>
            <HomeIcon />
          </ListItemIcon>
          <ListItemText 
            primary="Back to Main Site" 
            primaryTypographyProps={{ 
              fontSize: '0.9rem'
            }}
          />
        </ListItemButton>

        {/* Logout */}
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            py: 1.25,
            bgcolor: 'rgba(239,68,68,0.2)',
            '&:hover': {
              bgcolor: 'rgba(239,68,68,0.3)'
            }
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'rgba(255,255,255,0.9)' }}>
            <LogoutIcon /> {/* ✅ NOW DEFINED */}
          </ListItemIcon>
          <ListItemText 
            primary="Logout" 
            primaryTypographyProps={{ 
              fontSize: '0.9rem'
            }}
          />
        </ListItemButton>
      </Box>
    </>
  );

  return (
    <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onMobileClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            background: 'linear-gradient(180deg, #1e3a8a 0%, #3b82f6 100%)',
            color: 'white'
          }
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            background: 'linear-gradient(180deg, #1e3a8a 0%, #3b82f6 100%)',
            color: 'white',
            border: 'none'
          }
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
