import express from 'express';
import * as productController from '../controllers/productController.js';
import { verifyToken, requireRole, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Public routes (with optional auth for personalization)
router.get('/', optionalAuth, productController.getAllProducts);
router.get('/:id', optionalAuth, productController.getProductById);

// Protected routes - Admin and Staff only
router.post(
  '/',
  verifyToken,
  requireRole('admin', 'staff'),
  productController.createProduct
);

router.put(
  '/:id',
  verifyToken,
  requireRole('admin', 'staff'),
  productController.updateProduct
);

router.delete(
  '/:id',
  verifyToken,
  requireRole('admin', 'staff'),
  productController.deleteProduct
);

// Bulk operations - Admin only
router.post(
  '/bulk',
  verifyToken,
  requireRole('admin'),
  productController.bulkCreateProducts
);

export default router;


