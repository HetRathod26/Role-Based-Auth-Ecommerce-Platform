import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
export const createOrder = async (req, res) => {
  try {
    const { items, subtotal, shipping, tax, total, shippingAddress, isWholesaleOrder, wholesaleDiscount } = req.body;

    // Validation
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide order items',
      });
    }

    if (!shippingAddress) {
      return res.status(400).json({
        success: false,
        message: 'Please provide shipping address',
      });
    }

    // Wholesaler validation
    if (req.user.role === 'wholesaler') {
      const minimumWholesalePurchase = 200000; // ₹2,00,000
      
      if (subtotal < minimumWholesalePurchase) {
        return res.status(400).json({
          success: false,
          message: `Wholesaler minimum purchase is ₹${minimumWholesalePurchase.toLocaleString('en-IN')}`,
        });
      }
    }

    // Verify products exist and are in stock (optional validation)
    // Commented out as products are fetched from database and stored with full details
    // for (const item of items) {
    //   const product = await Product.findById(item.productId);
    //   if (!product) {
    //     return res.status(404).json({
    //       success: false,
    //       message: `Product ${item.name} not found`,
    //     });
    //   }
    //   if (!product.inStock) {
    //     return res.status(400).json({
    //       success: false,
    //       message: `Product ${item.name} is out of stock`,
    //     });
    //   }
    // }

    const order = await Order.create({
      userId: req.user.id,
      items,
      subtotal,
      shipping,
      tax,
      total,
      shippingAddress,
      isWholesaleOrder: req.user.role === 'wholesaler' || isWholesaleOrder,
      wholesaleDiscount: wholesaleDiscount || 0,
      paymentStatus: 'paid', // Simplified - in production, integrate payment gateway
      orderStatus: 'processing',
    });

    // Transform _id to id for frontend compatibility
    const orderObj = order.toObject();
    const transformedOrder = {
      ...orderObj,
      id: orderObj._id.toString(),
    };

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: transformedOrder,
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message,
    });
  }
};

// @route   GET /api/orders
// @desc    Get user's orders (or all orders for admin)
// @access  Private
export const getOrders = async (req, res) => {
  try {
    let query = {};
    
    // Non-admin users can only see their own orders
    if (req.user.role !== 'admin') {
      query.userId = req.user.id;
    }

    const orders = await Order.find(query)
      .populate('userId', 'email firstName lastName')
      .sort({ createdAt: -1 });

    // Transform _id to id for frontend compatibility
    const transformedOrders = orders.map(order => {
      const orderObj = order.toObject();
      return {
        ...orderObj,
        id: orderObj._id.toString(),
      };
    });

    res.status(200).json({
      success: true,
      count: transformedOrders.length,
      data: transformedOrders,
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message,
    });
  }
};

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('userId', 'email firstName lastName');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check authorization
    if (req.user.role !== 'admin' && order.userId._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order',
      });
    }

    // Transform _id to id for frontend compatibility
    const orderObj = order.toObject();
    const transformedOrder = {
      ...orderObj,
      id: orderObj._id.toString(),
    };

    res.status(200).json({
      success: true,
      data: transformedOrder,
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order',
      error: error.message,
    });
  }
};

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private (Admin only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    // Transform _id to id for frontend compatibility
    const orderObj = order.toObject();
    const transformedOrder = {
      ...orderObj,
      id: orderObj._id.toString(),
    };

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: transformedOrder,
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating order status',
      error: error.message,
    });
  }
};



