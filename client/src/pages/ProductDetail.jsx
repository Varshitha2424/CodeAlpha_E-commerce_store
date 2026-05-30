import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id }             = useParams();
  const [product,  setProduct] = useState(null);
  const [loading,  setLoading] = useState(true);
  const [added,    setAdded]   = useState(false);
  const [error,    setError]   = useState('');
  const { addToCart }          = useCart();
  const { isLoggedIn }         = useAuth();
  const navigate               = useNavigate();

  useEffect(() => {
    // All setState calls live inside this async function —
    // not directly in the useEffect body — fixes set-state-in-effect
    const loadProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isLoggedIn) return navigate('/login');
    try {
      await addToCart(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add to cart.');
    }
  };

  if (loading)           return <div className="loading">Loading product...</div>;
  if (error && !product) return <div className="error">{error}</div>;
  if (!product)          return <div className="error">Product not found.</div>;

  const outOfStock = product.stock === 0;

  return (
    <div className="product-detail">

      <img src={product.image_url} alt={product.name} />

      <div className="detail-info">

        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back to products
        </button>

        <span className="detail-category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="detail-price">
          ₹{parseFloat(product.price).toLocaleString()}
        </p>
        <p className="detail-desc">{product.description}</p>

        {outOfStock ? (
          <p className="detail-stock" style={{ color: '#e74c3c' }}>
            ✕ Out of stock
          </p>
        ) : (
          <p className="detail-stock">
            In stock — {product.stock} units available
          </p>
        )}

        {error && <p className="error-msg">{error}</p>}

        <button
          className="btn-add-cart"
          onClick={handleAddToCart}
          disabled={outOfStock}
          style={outOfStock ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
        >
          {outOfStock ? 'Out of Stock' : added ? '✓ Added to Cart!' : 'Add to Cart'}
        </button>

      </div>
    </div>
  );
};

export default ProductDetail;