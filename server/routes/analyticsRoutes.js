import express from 'express';
import * as analyticsController from '../controllers/analyticsController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All analytics routes require admin authentication
router.use(verifyToken);
router.use(requireRole('admin'));

router.get('/sales', analyticsController.getSalesAnalytics);
router.get('/revenue-chart', analyticsController.getRevenueChart);
router.get('/top-products', analyticsController.getTopProducts);
router.get('/user-stats', analyticsController.getUserStats);

export default router;


