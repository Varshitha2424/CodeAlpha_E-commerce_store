const express     = require('express');
const router      = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const { getCart, addToCart, updateQty, removeItem } = require('../controllers/cartController');

router.get('/',       verifyToken, getCart);
router.post('/',      verifyToken, addToCart);
router.put('/:id',    verifyToken, updateQty);
router.delete('/:id', verifyToken, removeItem);

module.exports = router;