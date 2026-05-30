import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [address, setAddress] = useState({
    street: '', city: '', state: '', pincode: '', phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const navigate = useNavigate();

  const handleChange = e => setAddress({ ...address, [e.target.name]: e.target.value });

  const handleOrder = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/orders');
      clearCart();
      navigate('/order-success');
    } catch (err) {
      setError(err.response?.data?.message || 'Order failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <div className="checkout-layout">

        <form className="address-form" onSubmit={handleOrder}>
          <h3>Delivery Address</h3>
          <input
            name="street" placeholder="Street Address / House No."
            value={address.street} onChange={handleChange} required
          />
          <div className="form-row">
            <input name="city"  placeholder="City"  value={address.city}  onChange={handleChange} required />
            <input name="state" placeholder="State" value={address.state} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <input name="pincode" placeholder="Pincode" value={address.pincode} onChange={handleChange} required />
            <input name="phone"   placeholder="Phone Number" value={address.phone}   onChange={handleChange} required />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" disabled={loading || cartItems.length === 0}>
            {loading ? '⏳ Placing Order...' : '🛒 Place Order'}
          </button>
        </form>

        <div className="order-summary">
          <h3>Order Summary</h3>
          {cartItems.map(i => (
            <div className="summary-item" key={i.id}>
              <span>{i.name} × {i.quantity}</span>
              <span>₹{(i.price * i.quantity).toLocaleString()}</span>
            </div>
          ))}
          <hr className="summary-divider" />
          <div className="summary-item">
            <span>Shipping</span><span style={{color:'#27ae60',fontWeight:700}}>FREE</span>
          </div>
          <div className="summary-total">
            <strong>Total</strong>
            <strong>₹{totalPrice.toLocaleString()}</strong>
          </div>
          <p className="secure-badge">🔒 Secure checkout</p>
        </div>

      </div>
    </div>
  );
};

export default Checkout;