import { useNavigate } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">🎉</div>
        <h1>Order Placed Successfully!</h1>
        <p>
          Thank you for shopping with ShopApp!<br />
          Your order is confirmed and being prepared for shipping.
        </p>
        <div className="order-id">Estimated delivery: 3–5 business days</div>
        <br />
        <button onClick={() => navigate('/products')}>
          🛒 Continue Shopping
        </button>
        <button className="btn-secondary" onClick={() => navigate('/')}>
          🏠 Go Home
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;