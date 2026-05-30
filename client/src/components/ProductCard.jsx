import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!isLoggedIn) return navigate('/login');
    addToCart(product.id);
  };

  return (
    <div className="product-card">
      <img src={product.image_url} alt={product.name} onClick={() => navigate(`/products/${product.id}`)} />
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h3 onClick={() => navigate(`/products/${product.id}`)}>{product.name}</h3>
        <p className="card-price">₹{product.price.toLocaleString()}</p>
        <button className="btn-add-cart" onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;