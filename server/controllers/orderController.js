const { db, pool } = require('../config/db'); // ← destructure fix

// POST /api/orders
const placeOrder = async (req, res) => {
  const userId = req.user.id;
  const conn   = await pool.promise().getConnection();
  try {
    await conn.beginTransaction();

    const [cartItems] = await conn.query(
      `SELECT ci.product_id, ci.quantity, p.price, p.name, p.stock
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ?`,
      [userId]
    );

    if (cartItems.length === 0) {
      await conn.rollback();
      return res.status(400).json({ message: 'Cart is empty.' });
    }

    // Stock check
    for (const item of cartItems) {
      if (item.stock < item.quantity) {
        await conn.rollback();
        return res.status(400).json({
          message: `Insufficient stock for "${item.name}". Available: ${item.stock}.`
        });
      }
    }

    const total = cartItems.reduce(
      (sum, item) => sum + parseFloat(item.price) * item.quantity, 0
    );

    const [order] = await conn.query(
      'INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)',
      [userId, total.toFixed(2), 'pending']
    );
    const orderId = order.insertId;

    for (const item of cartItems) {
      await conn.query(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?,?,?,?)',
        [orderId, item.product_id, item.quantity, item.price]
      );
      await conn.query(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    await conn.query('DELETE FROM cart_items WHERE user_id = ?', [userId]);
    await conn.commit();

    res.status(201).json({
      message: 'Order placed successfully!',
      orderId,
      total: total.toFixed(2),
    });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ message: 'Order failed.', error: err.message });
  } finally {
    conn.release();
  }
};

// GET /api/orders
const getUserOrders = async (req, res) => {
  try {
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    for (const order of orders) {
      const [items] = await db.query(
        `SELECT oi.id, oi.quantity, oi.unit_price, p.name, p.image_url
         FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = ?`,
        [order.id]
      );
      order.items = items;
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

module.exports = { placeOrder, getUserOrders };