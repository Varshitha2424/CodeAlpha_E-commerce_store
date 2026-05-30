import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/products').then(res => setFeatured(res.data.slice(0, 3)));
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Shop the Best Deals Online</h1>
          <p>Discover thousands of products at unbeatable prices</p>
          <button onClick={() => navigate('/products')}>Shop Now →</button>
        </div>
      </section>
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <button className="view-all" onClick={() => navigate('/products')}>View All Products</button>
      </section>
    </div>
  );
};

export default Home;