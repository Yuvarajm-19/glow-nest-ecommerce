import { Box, Typography } from "@mui/material";

export default function AdminUsers() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Users Management
      </Typography>

      <Typography color="text.secondary">
        Manage all registered users here.
      </Typography>
    </Box>
  );
}
