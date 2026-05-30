import { useCart } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image_url} alt={item.name} />
      <div className="item-info">
        <h4>{item.name}</h4>
        <p>₹{item.price.toLocaleString()}</p>
      </div>
      <div className="qty-controls">
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
      </div>
      <p className="item-total">₹{(item.price * item.quantity).toLocaleString()}</p>
      <button className="btn-remove" onClick={() => removeFromCart(item.id)}>✕</button>
    </div>
  );
};

export default CartItem;