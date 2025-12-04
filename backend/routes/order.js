const express = require('express');
const router = express.Router();

const {
    createOrder,
    getAllOrders,
    getUserOrders,
    updateOrderStatus
}  = require('../controllers/Order');

const {
    authMiddleware,
    isAdmin
} = require('../middlewares/auth');

router.post('/create',authMiddleware, createOrder);
router.get('/my-orders',authMiddleware, getUserOrders);
router.get('/all',authMiddleware, isAdmin, getAllOrders)
router.put('/:orderId/status',authMiddleware, isAdmin, updateOrderStatus)

module.exports = router;