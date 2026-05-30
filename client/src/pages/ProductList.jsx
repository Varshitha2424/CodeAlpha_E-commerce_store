import { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import './ProductList.css';

const ProductList = () => {
  const [products,  setProducts]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [search,    setSearch]    = useState('');
  const [category,  setCategory]  = useState('All');

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        (p.category || '').toLowerCase().includes(search.toLowerCase());
    const matchCat    = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="product-list-page">
      <h1>All Products</h1>
      <p>Discover our wide range of products</p>

      <input
        className="search-bar"
        placeholder="🔍  Search products or categories..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="filter-row">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="results-count">Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>

      <div className="product-grid">
        {filtered.length > 0
          ? filtered.map(p => <ProductCard key={p.id} product={p} />)
          : <div className="no-results"><span>😕</span>No products found.</div>
        }
      </div>
    </div>
  );
};

export default ProductList;