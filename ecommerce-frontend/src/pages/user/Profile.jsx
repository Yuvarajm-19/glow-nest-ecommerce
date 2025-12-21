import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Avatar,
  Stack,
  Divider,
  Chip,
  CircularProgress,
  Snackbar,
  Alert
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import api from "../../api/api";
import { Link as RouterLink } from "react-router-dom";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", avatar: "" });

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageError, setPageError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressesError, setAddressesError] = useState("");
  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  const showToast = (severity, message) => {
    setToast({ open: true, severity, message });
  };

  const fetchProfile = async () => {
    setLoading(true);
    setPageError("");

    try {
      const res = await api.get("/auth/profile");
      setProfile(res.data);
      setForm({
        name: res.data.name || "",
        email: res.data.email || "",
        avatar: res.data.avatar || ""
      });
    } catch {
      setPageError("Failed to load profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAddresses = async () => {
    setAddressesLoading(true);
    setAddressesError("");

    try {
      const res = await api.get("/addresses");
      setAddresses(res.data);
    } catch {
      setAddressesError("Failed to load addresses.");
    } finally {
      setAddressesLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchAddresses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return false;
    setSaving(true);

    try {
      const res = await api.put("/auth/profile", {
        name: form.name,
        email: form.email,
        avatar: form.avatar,
        password: password || undefined
      });

      setProfile((prev) => ({ ...(prev || {}), ...res.data }));
      setForm({
        name: res.data.name || "",
        email: res.data.email || "",
        avatar: res.data.avatar || ""
      });
      showToast("success", "Profile updated successfully.");
      setPassword("");
      return true;
    } catch {
      showToast("error", "Profile update failed. Please try again.");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const startEdit = () => {
    setForm({
      name: profile?.name || "",
      email: profile?.email || "",
      avatar: profile?.avatar || ""
    });
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setForm({
      name: profile?.name || "",
      email: profile?.email || "",
      avatar: profile?.avatar || ""
    });
    setPassword("");
    setIsEditing(false);
  };

  const initials = (form.name || profile?.name || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");

  const handleAvatarFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";

    if (!file.type.startsWith("image/")) {
      showToast("error", "Please select an image file.");
      return;
    }

    const maxBytes = 1_500_000;
    if (file.size > maxBytes) {
      showToast("error", "Image is too large. Please use a smaller file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: String(reader.result || "") }));
    };
    reader.onerror = () => {
      showToast("error", "Failed to read image. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Account
        </Typography>
        <Typography color="text.secondary">
          Manage your profile details and security settings.
        </Typography>
      </Box>

      {pageError ? (
        <Paper sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Alert severity="error">{pageError}</Alert>
            <Box>
              <Button variant="contained" onClick={fetchProfile}>
                Retry
              </Button>
            </Box>
          </Stack>
        </Paper>
      ) : (
        <Grid container spacing={3} alignItems="flex-start">
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Stack spacing={2} alignItems="center">
                <Avatar src={profile?.avatar || ""} sx={{ width: 72, height: 72 }}>
                  {initials || "U"}
                </Avatar>

                <Stack spacing={0.5} alignItems="center">
                  <Typography variant="h6">{profile?.name}</Typography>
                  <Typography color="text.secondary">
                    {profile?.email}
                  </Typography>
                </Stack>

                {profile?.createdAt && (
                  <Chip
                    size="small"
                    variant="outlined"
                    label={`Member since ${new Date(profile.createdAt).toLocaleDateString()}`}
                  />
                )}
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={8}>
            {isEditing ? (
              <Paper sx={{ p: { xs: 2.5, md: 3 } }}>
                <Stack
                  component="form"
                  onSubmit={async (e) => {
                    const ok = await handleSubmit(e);
                    if (ok) setIsEditing(false);
                  }}
                  spacing={2.25}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <PersonOutlineIcon color="action" />
                    <Typography variant="h6">Edit Profile</Typography>
                  </Stack>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    alignItems={{ xs: "stretch", sm: "center" }}
                  >
                    <Avatar
                      src={form.avatar || ""}
                      sx={{ width: 72, height: 72 }}
                    >
                      {initials || "U"}
                    </Avatar>

                    <Stack spacing={1} flexGrow={1}>
                      <Typography color="text.secondary">
                        Profile picture
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        <Button variant="outlined" component="label">
                          Upload
                          <input
                            hidden
                            accept="image/*"
                            type="file"
                            onChange={handleAvatarFileChange}
                          />
                        </Button>
                        <Button
                          variant="text"
                          disabled={!form.avatar}
                          onClick={() => setForm((prev) => ({ ...prev, avatar: "" }))}
                        >
                          Remove
                        </Button>
                      </Stack>
                    </Stack>
                  </Stack>

                  <TextField
                    fullWidth
                    label="Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    autoComplete="name"
                  />

                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    autoComplete="email"
                  />

                  <Divider sx={{ my: 0.5 }} />

                  <Typography variant="h6">Security</Typography>

                  <TextField
                    fullWidth
                    label="New Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    helperText="Leave blank to keep your current password"
                    autoComplete="new-password"
                  />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 1
                    }}
                  >
                    <Button variant="text" onClick={cancelEdit}>
                      Cancel
                    </Button>

                    <Button
                      type="submit"
                      variant="contained"
                      disabled={saving}
                      sx={{ minWidth: 170 }}
                    >
                      {saving ? (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1
                          }}
                        >
                          <CircularProgress size={18} color="inherit" />
                          Saving
                        </Box>
                      ) : (
                        "Save Changes"
                      )}
                    </Button>
                  </Box>
                </Stack>
              </Paper>
            ) : (
              <Paper sx={{ p: { xs: 2.5, md: 3 } }}>
                <Stack spacing={2.5}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={2}
                  >
                    <Typography variant="h6">Your Profile</Typography>
                    <Button variant="contained" onClick={startEdit}>
                      Edit Profile
                    </Button>
                  </Stack>

                  <Divider />

                  <Stack spacing={0}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 2,
                        py: 1
                      }}
                    >
                      <Typography color="text.secondary">Name</Typography>
                      <Typography>{profile?.name || "—"}</Typography>
                    </Box>
                    <Divider />
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 2,
                        py: 1
                      }}
                    >
                      <Typography color="text.secondary">Email</Typography>
                      <Typography>{profile?.email || "—"}</Typography>
                    </Box>
                  </Stack>

                  <Divider sx={{ mt: 1 }} />

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={2}
                  >
                    <Typography variant="h6">Addresses</Typography>
                    <Button
                      component={RouterLink}
                      to="/addresses"
                      variant="text"
                    >
                      Manage
                    </Button>
                  </Stack>

                  {addressesLoading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                      <CircularProgress size={20} />
                    </Box>
                  ) : addressesError ? (
                    <Stack spacing={1}>
                      <Typography color="error">{addressesError}</Typography>
                      <Box>
                        <Button size="small" variant="outlined" onClick={fetchAddresses}>
                          Retry
                        </Button>
                      </Box>
                    </Stack>
                  ) : addresses.length === 0 ? (
                    <Typography color="text.secondary">
                      No addresses saved yet.
                    </Typography>
                  ) : (
                    <Stack spacing={1.25}>
                      {addresses.slice(0, 2).map((addr) => (
                        <Paper
                          key={addr._id}
                          variant="outlined"
                          sx={{ p: 1.5, bgcolor: "background.default" }}
                        >
                          <Typography sx={{ fontWeight: 600 }}>
                            {addr.fullName}
                          </Typography>
                          <Typography color="text.secondary">
                            {addr.street}
                          </Typography>
                          <Typography color="text.secondary">
                            {addr.city} - {addr.pincode}
                          </Typography>
                        </Paper>
                      ))}

                      {addresses.length > 2 && (
                        <Box>
                          <Button
                            component={RouterLink}
                            to="/addresses"
                            size="small"
                          >
                            View all addresses
                          </Button>
                        </Box>
                      )}
                    </Stack>
                  )}
                </Stack>
              </Paper>
            )}
          </Grid>
        </Grid>
      )}

      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
