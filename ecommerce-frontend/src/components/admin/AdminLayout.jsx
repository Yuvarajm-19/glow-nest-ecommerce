import { Box, Toolbar, useMediaQuery, CircularProgress, Typography, AppBar, IconButton, Avatar, Button } from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Menu as MenuIcon, Logout, Home, ArrowBack } from "@mui/icons-material";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import AdminSidebar from "../common/AdminSidebar";

const drawerWidth = 280;

export default function AdminLayout() {
  const { user, isAdmin, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery('(max-width:900px)');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Admin authentication check
  useEffect(() => {
    const checkAdminAccess = () => {
      if (!user) {
        navigate("/login");
        return;
      }
      
      if (!isAdmin) {
        navigate("/");
        return;
      }
      
      setLoading(false);
    };

    checkAdminAccess();
  }, [user, isAdmin, navigate]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const goToMainSite = () => {
    navigate("/");
  };

  const goBack = () => {
    navigate(-1); // Go back to previous page
  };

  // Get current page title from route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/admin/products')) return 'Products Management';
    if (path.includes('/admin/orders')) return 'Orders Management';
    if (path.includes('/admin/users')) return 'Users Management';
    if (path.includes('/admin/dashboard')) return 'Dashboard';
    return 'Admin Panel';
  };

  // Show loading while checking authentication
  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)'
      }}>
        <Box sx={{ textAlign: 'center', color: 'white' }}>
          <CircularProgress sx={{ color: 'white', mb: 2 }} />
          <Typography variant="h6" fontWeight="bold">
            Loading Admin Panel...
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
            Verifying administrator privileges
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Admin Top Bar - Aligned with Navbar styling */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
          ml: { xs: 0, md: `${drawerWidth}px` },
          background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
          boxShadow: '0 2px 12px rgba(0,0,0,0.15)'
        }}
      >
        <Toolbar sx={{ 
          justifyContent: 'space-between', 
          px: { xs: 2, md: 3 },
          minHeight: { xs: 56, sm: 64 }
        }}>
          {/* Left side - Navigation buttons and title */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              color="inherit"
              onClick={handleDrawerToggle}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            {/* Back button for sub-pages */}
            {location.pathname !== '/admin' && location.pathname !== '/admin/dashboard' && (
              <IconButton color="inherit" onClick={goBack}>
                <ArrowBack />
              </IconButton>
            )}
            
            {/* Home button to main site */}
            <Button 
              color="inherit" 
              onClick={goToMainSite}
              startIcon={<Home />}
              sx={{ 
                display: { xs: 'none', sm: 'flex' },
                border: '1px solid rgba(255,255,255,0.3)',
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              Main Site
            </Button>
            
            <Typography variant="h6" fontWeight="bold" noWrap sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
              {getPageTitle()}
            </Typography>
          </Box>

          {/* Right side - Admin actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* User info */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 1 }}>
              <Avatar 
                sx={{ 
                  width: { xs: 32, sm: 36 }, 
                  height: { xs: 32, sm: 36 }, 
                  bgcolor: 'rgba(255,255,255,0.2)',
                  fontSize: '0.9rem'
                }}
                src={user?.avatar}
              >
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" fontWeight="medium">
                  {user?.name || 'Admin User'}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                  Administrator
                </Typography>
              </Box>
            </Box>
            
            {/* Logout */}
            <IconButton color="inherit" onClick={handleLogout} sx={{ ml: 1 }}>
              <Logout />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Admin-specific sidebar */}
      <AdminSidebar 
        mobileOpen={mobileOpen} 
        onMobileClose={() => setMobileOpen(false)} 
      />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
          ml: { xs: 0, md: `${drawerWidth}px` },
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          transition: 'all 0.3s ease'
        }}
      >
        {/* Spacing for AppBar */}
        <Toolbar sx={{ 
          minHeight: { xs: 56, sm: 64 } 
        }} />
        
        {/* Page Content Container */}
        <Box sx={{ 
          bgcolor: 'white', 
          borderRadius: 2, 
          p: { xs: 2, md: 3 },
          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
          minHeight: 'calc(100vh - 120px)',
          border: '1px solid rgba(0,0,0,0.05)'
        }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
