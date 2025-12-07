import express from 'express';
import * as orderController from '../controllers/orderController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All order routes require authentication
router.use(verifyToken);

// User and admin routes
router.post('/', orderController.createOrder);
router.get('/', orderController.getOrders);
router.get('/:id', orderController.getOrderById);

// Admin only routes
router.put('/:id/status', requireRole('admin'), orderController.updateOrderStatus);

export default router;


