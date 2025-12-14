import { Box, Typography, Button } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        p: 4
      }}
    >
      <CheckCircleOutlineIcon
        sx={{
          fontSize: 90,
          color: "success.main",
          mb: 2,
          animation: "pop 0.5s ease-out"
        }}
      />

      <Typography variant="h4" gutterBottom>
        Order Placed Successfully!
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Thank you for choosing our handmade beauty products.
        Your order is being prepared with care 🌿
      </Typography>

      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant="contained"
          onClick={() => navigate("/orders")}
        >
          View My Orders
        </Button>

        <Button
          variant="outlined"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </Button>
      </Box>

      {/* Simple animation */}
      <style>
        {`
          @keyframes pop {
            0% {
              transform: scale(0.5);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </Box>
  );
}
