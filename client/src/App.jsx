import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider }          from './context/CartContext';
import Navbar        from './components/Navbar';
import Footer        from './components/Footer';
import Home          from './pages/Home';
import Login         from './pages/Login';
import Register      from './pages/Register';
import ProductList   from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart          from './pages/Cart';
import Checkout      from './pages/Checkout';
import OrderSuccess  from './pages/OrderSuccess';
import './App.css';

// ── Private Route Guard ───────────────────────────────────
const PrivateRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn
    ? children
    : <Navigate to="/login" replace />;
};

// ── All Routes ────────────────────────────────────────────
function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>

          {/* ── Public Routes ── */}
          <Route path="/"             element={<Home />} />
          <Route path="/login"        element={<Login />} />
          <Route path="/register"     element={<Register />} />  {/* ← must be Register not Login */}
          <Route path="/products"     element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />

          {/* ── Protected Routes ── */}
          <Route path="/cart" element={
            <PrivateRoute><Cart /></PrivateRoute>
          } />
          <Route path="/checkout" element={
            <PrivateRoute><Checkout /></PrivateRoute>
          } />
          <Route path="/order-success" element={
            <PrivateRoute><OrderSuccess /></PrivateRoute>
          } />

          {/* ── Catch-all ── */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

// ── Root ─────────────────────────────────────────────────
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;