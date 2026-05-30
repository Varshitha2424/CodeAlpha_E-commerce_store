const { db } = require('../config/db'); // ← destructure fix

// GET /api/products — get all products
const getAllProducts = async (req, res) => {
  try {
    const [products] = await db.query(
      'SELECT * FROM products ORDER BY created_at DESC'
    );
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// GET /api/products/:id — get single product
const getProduct = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM products WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: 'Product not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// POST /api/products — add new product
const addProduct = async (req, res) => {
  const { name, description, price, image_url, stock, category } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO products (name, description, price, image_url, stock, category) VALUES (?,?,?,?,?,?)',
      [name, description, price, image_url, stock, category]
    );
    res.status(201).json({ message: 'Product added.', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// PUT /api/products/:id — update product
const updateProduct = async (req, res) => {
  const { name, description, price, image_url, stock, category } = req.body;
  try {
    await db.query(
      'UPDATE products SET name=?, description=?, price=?, image_url=?, stock=?, category=? WHERE id=?',
      [name, description, price, image_url, stock, category, req.params.id]
    );
    res.json({ message: 'Product updated.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// DELETE /api/products/:id — delete product
const deleteProduct = async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { getAllProducts, getProduct, addProduct, updateProduct, deleteProduct };