const express     = require('express');
const router      = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const {
  getAllProducts,
  getProduct,
  addProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// ── Public routes (no login required) ────────────────────
router.get('/',    getAllProducts); // browse products page
router.get('/:id', getProduct);    // product detail page

// ── Protected routes (login required) ────────────────────
// In a real app you'd also check req.user.role === 'admin'
// but for this project any logged-in user is treated as admin
router.post('/',      verifyToken, addProduct);
router.put('/:id',    verifyToken, updateProduct);
router.delete('/:id', verifyToken, deleteProduct);

module.exports = router;