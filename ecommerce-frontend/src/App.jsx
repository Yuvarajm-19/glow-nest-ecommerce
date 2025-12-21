// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/common/Navbar"; // Fixed path

// Public pages
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/public/ProductDetails";
import LandingPage from "./pages/public/LandingPage";

// User protected pages
import Cart from "./pages/user/Cart";
import Orders from "./pages/user/Orders";
import Checkout from "./pages/user/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Profile from "./pages/user/Profile";
import AddressBook from "./pages/AddressBook";

// Admin pages
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminProducts from "./pages/admin/Products/AdminProducts";
import AddProduct from "./pages/admin/Products/AddProduct";
import EditProduct from "./pages/admin/Products/EditProduct";

import { PrivateRoute } from "./routes/ProtectedRoute"; // Only need PrivateRoute

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Navbar shows on all non-admin pages */}
        <Navbar />

        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* User protected routes */}
          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <Orders />
              </PrivateRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            }
          />
          <Route
            path="/order-success"
            element={
              <PrivateRoute>
                <OrderSuccess />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/addresses"
            element={
              <PrivateRoute>
                <AddressBook />
              </PrivateRoute>
            }
          />

          {/* ✅ ADMIN ROUTES - Remove AdminRoute wrapper since AdminLayout handles auth */}
          <Route path="/admin/*" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="products/edit/:id" element={<EditProduct />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>

          {/* Optional: 404 page */}
          <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;