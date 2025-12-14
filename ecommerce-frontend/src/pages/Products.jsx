import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box
} from "@mui/material";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  const addToCart = async (e, productId) => {
  e.stopPropagation();

  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login", {
      state: { redirectTo: `/product/${productId}` }
    });
    return;
  }

  await api.post("/cart/add", {
    productId,
    quantity: 1
  });

  alert("Added to bag");
};


  return (
    <Box>
      {/* HERO SECTION */}
      <Box
        sx={{
          textAlign: "center",
          py: 8,
          background:
            "linear-gradient(180deg, #faf7f8 0%, #ffffff 100%)"
        }}
      >
        <Typography variant="h3" gutterBottom>
          Natural Beauty, Handmade with Love 🌿
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ maxWidth: 600, mx: "auto" }}
        >
          Discover handcrafted skincare made from natural ingredients,
          gentle on your skin and kind to the planet.
        </Typography>
      </Box>

      {/* PRODUCTS SECTION */}
      <Box sx={{ p: 4 }}>
        <Grid container spacing={4}>
          {products.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p._id}>
              <Card
                onClick={() => navigate(`/product/${p._id}`)}
                sx={{
                  cursor: "pointer",
                  height: "100%",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 6
                  }
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={p.image}
                  alt={p.name}
                />

                <CardContent>
                  {/* Trust Badge */}
                  <Typography
                    variant="caption"
                    color="secondary"
                    sx={{ display: "block", mb: 1 }}
                  >
                    🌿 100% Natural
                  </Typography>

                  <Typography variant="h6">
                    {p.name}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    {p.description.slice(0, 70)}...
                  </Typography>

                  <Typography fontWeight="bold">
                    ₹{p.price}
                  </Typography>

                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={(e) =>
                      addToCart(e, p._id)
                    }
                  >
                    Add to Bag
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
