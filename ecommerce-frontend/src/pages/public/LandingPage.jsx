import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Fab,
  Zoom
} from '@mui/material';
import {
  KeyboardArrowUp,
  LocalShipping,
  Security,
  SupportAgent,
  Star
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/api';

// Simple scroll trigger since useScrollTrigger might not be available
const ScrollTop = ({ children }) => {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Zoom in={show}>
      <Box onClick={handleClick} role="presentation" sx={{ position: 'fixed', bottom: 16, right: 16 }}>
        {children}
      </Box>
    </Zoom>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => {
      setFeaturedProducts(res.data.slice(0, 4));
    });
  }, []);

  // Using simple emoji icons instead of Material-UI icons that might not be available
  const features = [
    {
      icon: "🌿",
      title: "100% Natural",
      description: "Pure ingredients from nature, free from harmful chemicals"
    },
    {
      icon: "✨",
      title: "Handcrafted",
      description: "Carefully crafted with love and attention to detail"
    },
    {
      icon: "🚚",
      title: "Free Shipping",
      description: "Free delivery on orders above ₹999"
    },
    {
      icon: "🐇",
      title: "Cruelty Free",
      description: "Never tested on animals, vegan friendly"
    }
  ];

  const benefits = [
    "🌿 Natural ingredients for sensitive skin",
    "💚 Environmentally sustainable packaging",
    "✨ Visible results in just 2 weeks",
    "🌸 Dermatologist tested and approved"
  ];

  const addToCart = async (e, productId) => {
    e.stopPropagation();

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login", { state: { redirectTo: `/product/${productId}` } });
      return;
    }

    await api.post("/cart/add", { productId, quantity: 1 });
    alert("Added to bag");
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc1 100%)',
          color: '#2d6a4f',
          py: 15,
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h1" sx={{ fontSize: '4rem', mb: 3, opacity: 0.8 }}>🌿</Typography>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1b4332' }}>
            Natural Beauty, Handmade with Love
          </Typography>
          <Typography variant="h5" component="p" gutterBottom sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
            Discover handcrafted skincare made from natural ingredients, gentle on your skin and kind to the planet.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: '#2d6a4f',
                color: 'white',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                '&:hover': {
                  bgcolor: '#1b4332'
                }
              }}
              onClick={() => navigate('/products')}
            >
              Shop Now
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: '#2d6a4f',
                color: '#2d6a4f',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem'
              }}
              onClick={() => navigate('/products')}
            >
              Learn More
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1b4332' }}>
          Why Choose Natural Skincare?
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ textAlign: 'center', p: 3, height: '100%', bgcolor: '#f8f9fa' }}>
                <CardContent>
                  <Typography variant="h1" sx={{ fontSize: '3rem', mb: 2, color: '#2d6a4f' }}>
                    {feature.icon}
                  </Typography>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ color: '#1b4332' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Benefits Section */}
      <Box sx={{ bgcolor: '#f1f8e9', py: 8 }}>
        <Container>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#1b4332' }}>
                Experience the Difference
              </Typography>
              {benefits.map((benefit, index) => (
                <Typography key={index} variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                  {benefit}
                </Typography>
              ))}
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h1" sx={{ fontSize: '12rem', color: '#2d6a4f', opacity: 0.3 }}>✨</Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Featured Products Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1b4332' }}>
          Featured Products
        </Typography>
        <Typography variant="h6" component="p" align="center" color="text.secondary" sx={{ mb: 4 }}>
          Our most loved natural skincare products
        </Typography>
        
        <Grid container spacing={4}>
          {featuredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product._id}>
              <Card 
                sx={{ 
                  cursor: 'pointer',
                  height: '100%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: 6
                  }
                }}
                onClick={() => navigate(`/product/${product._id}`)}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={product.image || "/no-image.png"}
                  alt={product.name}
                />
                <CardContent>
                  <Chip label="🌿 100% Natural" size="small" color="success" sx={{ mb: 1 }} />
                  <Typography variant="h6" gutterBottom>{product.name}</Typography>
                  <Typography color="text.secondary" sx={{ mb: 1 }}>
                    {product.description?.slice(0, 70)}...
                  </Typography>
                  <Typography fontWeight="bold" color="#2d6a4f" fontSize="1.2rem">
                    ₹{product.price}
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ 
                      mt: 2,
                      bgcolor: '#2d6a4f',
                      '&:hover': {
                        bgcolor: '#1b4332'
                      }
                    }}
                    onClick={(e) => addToCart(e, product._id)}
                  >
                    Add to Bag
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button
            variant="outlined"
            size="large"
            sx={{
              borderColor: '#2d6a4f',
              color: '#2d6a4f'
            }}
            onClick={() => navigate('/products')}
          >
            View All Products
          </Button>
        </Box>
      </Container>

      {/* CTA Section */}
      <Box sx={{ bgcolor: '#2d6a4f', color: 'white', py: 8, textAlign: 'center' }}>
        <Container>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
            Ready for Healthier Skin?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of customers who have transformed their skincare routine
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'white',
              color: '#2d6a4f',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              '&:hover': {
                bgcolor: '#f5f5f5'
              }
            }}
            onClick={() => navigate(user ? '/products' : '/register')}
          >
            {user ? 'Continue Shopping' : 'Start Your Journey'}
          </Button>
        </Container>
      </Box>

      {/* Scroll to top button */}
      <ScrollTop>
        <Fab sx={{ bgcolor: '#2d6a4f', '&:hover': { bgcolor: '#1b4332' } }} size="medium">
          <KeyboardArrowUp sx={{ color: 'white' }} />
        </Fab>
      </ScrollTop>
    </Box>
  );
};

export default LandingPage;
