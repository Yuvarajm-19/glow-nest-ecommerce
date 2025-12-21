import { 
  Box, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableRow, 
  Chip, 
  Avatar, 
  IconButton, 
  Button, 
  TextField, 
  InputAdornment, 
  Paper, 
  Card, 
  Grid, 
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Switch,
  FormControlLabel
} from "@mui/material";
import { 
  Edit, 
  Delete, 
  Search, 
  FilterList, 
  Block, 
  CheckCircle,
  Email,
  Phone,
  CalendarToday,
  AdminPanelSettings,
  Person
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import api from "../../api/api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      // Try different endpoints
      const endpoints = ['/admin/users', '/users'];
      let usersData = [];
      
      for (const endpoint of endpoints) {
        try {
          const res = await api.get(endpoint);
          usersData = res.data;
          break;
        } catch (err) {
          console.log(`Endpoint ${endpoint} not available`);
        }
      }
      
      // If no endpoint works, use mock data for demo
      if (usersData.length === 0) {
        usersData = [
          {
            _id: "1",
            name: "Admin User",
            email: "admin@example.com",
            role: "admin",
            status: "active",
            avatar: "",
            phone: "+1234567890",
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString()
          },
          {
            _id: "2",
            name: "John Doe",
            email: "john@example.com",
            role: "user",
            status: "active",
            avatar: "",
            phone: "+1234567891",
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString()
          }
        ];
      }
      
      setUsers(usersData);
      setFilteredUsers(usersData);
    } catch (err) {
      console.error("Failed to load users", err);
      setError("Failed to load users. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // Filter users based on search and filters
  useEffect(() => {
    let filtered = users;
    
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (roleFilter !== "All") {
      filtered = filtered.filter(user => user.role === roleFilter);
    }
    
    if (statusFilter !== "All") {
      filtered = filtered.filter(user => user.status === statusFilter);
    }
    
    setFilteredUsers(filtered);
  }, [searchTerm, roleFilter, statusFilter, users]);

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setEditDialogOpen(true);
  };

  const handleSaveUser = async () => {
    try {
      // Update user logic here
      await api.put(`/users/${selectedUser._id}`, selectedUser);
      setEditDialogOpen(false);
      fetchUsers(); // Refresh the list
    } catch (err) {
      console.error("Failed to update user", err);
    }
  };

  const handleToggleStatus = async (user) => {
    try {
      const newStatus = user.status === 'active' ? 'blocked' : 'active';
      await api.put(`/users/${user._id}`, { ...user, status: newStatus });
      fetchUsers(); // Refresh the list
    } catch (err) {
      console.error("Failed to update user status", err);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      try {
        await api.delete(`/users/${userId}`);
        fetchUsers(); // Refresh the list
      } catch (err) {
        console.error("Failed to delete user", err);
      }
    }
  };

  const UserStatsCard = ({ title, count, color, icon }) => (
    <Card sx={{ p: 2, textAlign: 'center', bgcolor: `${color}.light` }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
        {icon}
      </Box>
      <Typography variant="h4" fontWeight="bold" color={`${color}.main`}>
        {count}
      </Typography>
      <Typography variant="body2" color={`${color}.dark`}>
        {title}
      </Typography>
    </Card>
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading users...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Users Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage all registered users and their permissions
          </Typography>
        </Box>
        <Typography variant="body1" color="text.secondary">
          {filteredUsers.length} users found
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <UserStatsCard 
            title="Total Users" 
            count={users.length} 
            color="primary" 
            icon={<Person sx={{ fontSize: 30, color: 'primary.main' }} />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <UserStatsCard 
            title="Active Users" 
            count={users.filter(u => u.status === 'active').length} 
            color="success" 
            icon={<CheckCircle sx={{ fontSize: 30, color: 'success.main' }} />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <UserStatsCard 
            title="Admin Users" 
            count={users.filter(u => u.role === 'admin').length} 
            color="warning" 
            icon={<AdminPanelSettings sx={{ fontSize: 30, color: 'warning.main' }} />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <UserStatsCard 
            title="Blocked Users" 
            count={users.filter(u => u.status === 'blocked').length} 
            color="error" 
            icon={<Block sx={{ fontSize: 30, color: 'error.main' }} />}
          />
        </Grid>
      </Grid>

      {/* Search and Filter */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              select
              label="Filter by Role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <MenuItem value="All">All Roles</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="user">User</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              select
              label="Filter by Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="blocked">Blocked</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button 
              fullWidth 
              variant="outlined" 
              startIcon={<FilterList />}
              onClick={() => {
                setSearchTerm("");
                setRoleFilter("All");
                setStatusFilter("All");
              }}
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} action={
          <Button color="inherit" size="small" onClick={fetchUsers}>
            Retry
          </Button>
        }>
          {error}
        </Alert>
      )}

      {/* Users Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>User</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Contact</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Role</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Last Login</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" color="text.secondary">
                    No users found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {searchTerm || roleFilter !== "All" || statusFilter !== "All" 
                      ? "Try adjusting your filters" 
                      : "No users registered yet"}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user._id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar 
                        src={user.avatar} 
                        sx={{ width: 40, height: 40 }}
                      >
                        {user.name?.charAt(0) || 'U'}
                      </Avatar>
                      <Box>
                        <Typography variant="body1" fontWeight="medium">
                          {user.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Joined {new Date(user.createdAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Email fontSize="small" />
                        {user.email}
                      </Typography>
                      {user.phone && (
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Phone fontSize="small" />
                          {user.phone}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  
                  <TableCell>
                    <Chip 
                      label={user.role} 
                      color={user.role === 'admin' ? 'warning' : 'primary'} 
                      size="small"
                      icon={user.role === 'admin' ? <AdminPanelSettings /> : <Person />}
                    />
                  </TableCell>
                  
                  <TableCell>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={user.status === 'active'}
                          onChange={() => handleToggleStatus(user)}
                          color={user.status === 'active' ? 'success' : 'error'}
                        />
                      }
                      label={
                        <Chip 
                          label={user.status} 
                          color={user.status === 'active' ? 'success' : 'error'} 
                          size="small"
                        />
                      }
                    />
                  </TableCell>
                  
                  <TableCell>
                    <Typography variant="body2">
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.lastLogin && new Date(user.lastLogin).toLocaleTimeString()}
                    </Typography>
                  </TableCell>
                  
                  <TableCell>
                    <IconButton 
                      color="primary" 
                      onClick={() => handleEditUser(user)}
                      title="Edit User"
                    >
                      <Edit />
                    </IconButton>
                    <IconButton 
                      color="error" 
                      onClick={() => handleDeleteUser(user._id)}
                      title="Delete User"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          {selectedUser && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Name"
                  value={selectedUser.name}
                  onChange={(e) => setSelectedUser({...selectedUser, name: e.target.value})}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  value={selectedUser.email}
                  onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  label="Role"
                  value={selectedUser.role}
                  onChange={(e) => setSelectedUser({...selectedUser, role: e.target.value})}
                >
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveUser} variant="contained">Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
