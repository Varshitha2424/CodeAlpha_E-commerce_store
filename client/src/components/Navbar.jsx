import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { isLoggedIn, logout, user } = useAuth();
  const { totalItems, fetchCart }    = useCart();
  const navigate = useNavigate();

  // Fetch cart whenever login state changes
  const loadCart = async () => {
    await fetchCart();
  };

  useEffect(() => {
    loadCart();
  }, [isLoggedIn]); // eslint-disable-line

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">🛒 ShopApp</Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>

        <Link to="/cart" className="cart-link">
          Cart
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </Link>

        {isLoggedIn ? (
          <>
            <span className="nav-user">Hi, {user?.name}</span>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;