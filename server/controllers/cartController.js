const { db } = require('../config/db'); // ← destructure fix

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const [items] = await db.query(
      `SELECT ci.id, ci.quantity,
              p.id   AS product_id,
              p.name, p.price,
              p.image_url, p.stock
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ?`,
      [req.user.id]
    );
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// POST /api/cart
const addToCart = async (req, res) => {
  const { product_id, quantity = 1 } = req.body;
  if (!product_id)
    return res.status(400).json({ message: 'product_id is required.' });

  try {
    // Stock check
    const [product] = await db.query(
      'SELECT id, stock FROM products WHERE id = ?', [product_id]
    );
    if (product.length === 0)
      return res.status(404).json({ message: 'Product not found.' });
    if (product[0].stock === 0)
      return res.status(400).json({ message: 'Product is out of stock.' });
    if (product[0].stock < quantity)
      return res.status(400).json({ message: `Only ${product[0].stock} unit(s) available.` });

    // Add or increment
    const [existing] = await db.query(
      'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?',
      [req.user.id, product_id]
    );
    if (existing.length > 0) {
      await db.query(
        'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
        [quantity, existing[0].id]
      );
    } else {
      await db.query(
        'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
        [req.user.id, product_id, quantity]
      );
    }
    res.json({ message: 'Item added to cart.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// PUT /api/cart/:id
const updateQty = async (req, res) => {
  const { quantity } = req.body;
  if (quantity === undefined)
    return res.status(400).json({ message: 'quantity is required.' });
  try {
    if (quantity <= 0) {
      await db.query(
        'DELETE FROM cart_items WHERE id = ? AND user_id = ?',
        [req.params.id, req.user.id]
      );
    } else {
      await db.query(
        'UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?',
        [quantity, req.params.id, req.user.id]
      );
    }
    res.json({ message: 'Cart updated.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// DELETE /api/cart/:id
const removeItem = async (req, res) => {
  try {
    await db.query(
      'DELETE FROM cart_items WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    res.json({ message: 'Item removed from cart.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { getCart, addToCart, updateQty, removeItem };