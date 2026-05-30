import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/CartItem';
import './Cart.css';

const Cart = () => {
  const { cartItems, totalPrice } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  if (!isLoggedIn) return (
    <div className="cart-empty">
      <p>Please <span onClick={() => navigate('/login')}>login</span> to view your cart.</p>
    </div>
  );

  if (cartItems.length === 0) return (
    <div className="cart-empty">
      <h2>Your cart is empty 🛒</h2>
      <button onClick={() => navigate('/products')}>Shop Now</button>
    </div>
  );

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(item => <CartItem key={item.id} item={item} />)}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
          <div className="summary-row"><span>Shipping</span><span className="free">FREE</span></div>
          <div className="summary-row total"><span>Total</span><span>₹{totalPrice.toLocaleString()}</span></div>
          <button className="btn-checkout" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;