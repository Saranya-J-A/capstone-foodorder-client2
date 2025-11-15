// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart"; // <-- import Cart page
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./Admin/AdminLogin";
import AdminDashboard from "./Admin/AdminDashboard";
import AdminItems from "./Admin/AdminItems";
import AdminRestaurants from "./Admin/AdminRestaurants";
import ProtectedRoute from "./components/ProtectedRoute";
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext"; // <-- import CartProvider
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  return (
    <ThemeProvider>
      <CartProvider> {/* <-- wrap with CartProvider */}
        <BrowserRouter>
          <Navbar />

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/restaurant/:id" element={<Menu />} />
            <Route path="/cart" element={<Cart />} /> {/* <-- Cart route */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/Admin/login" element={<AdminLogin />} />

            {/* Protected Admin Routes */}
            <Route
              path="/Admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/Admin/items"
              element={
                <ProtectedRoute>
                  <AdminItems />
                </ProtectedRoute>
              }
            />

            <Route
              path="/Admin/restaurants"
              element={
                <ProtectedRoute>
                  <AdminRestaurants />
                </ProtectedRoute>
              }
            />
          </Routes>

          <Footer />
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
