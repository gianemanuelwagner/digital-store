const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Create payment intent
router.post('/create-payment-intent', auth, async (req, res) => {
  try {
    const { products } = req.body;
    
    if (!products || products.length === 0) {
      return res.status(400).json({ message: 'No products in cart' });
    }
    
    // Calculate total and get product details
    let totalAmount = 0;
    const productDetails = [];
    
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product || !product.active) {
        return res.status(400).json({ message: `Product ${item.productId} not found or inactive` });
      }
      
      totalAmount += product.price * item.quantity;
      productDetails.push({
        product,
        quantity: item.quantity,
        price: product.price
      });
    }
    
    // Create payment intent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        userId: req.user._id.toString(),
        products: JSON.stringify(products.map(p => p.productId))
      }
    });
    
    res.json({
      clientSecret: paymentIntent.client_secret,
      totalAmount
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating payment intent' });
  }
});

// Create order after successful payment
router.post('/', auth, async (req, res) => {
  try {
    const { products, paymentId, shippingAddress } = req.body;
    
    if (!products || products.length === 0) {
      return res.status(400).json({ message: 'No products in order' });
    }
    
    // Calculate total and prepare order items
    let totalAmount = 0;
    const orderItems = [];
    const downloadLinks = [];
    
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product || !product.active) {
        return res.status(400).json({ message: `Product ${item.productId} not found or inactive` });
      }
      
      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;
      
      orderItems.push({
        product: item.productId,
        quantity: item.quantity,
        price: product.price
      });
      
      downloadLinks.push({
        productId: item.productId,
        downloadUrl: product.downloadUrl,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
      });
    }
    
    // Create order
    const order = new Order({
      user: req.user._id,
      products: orderItems,
      totalAmount,
      paymentMethod: 'stripe',
      paymentId,
      shippingAddress,
      downloadLinks,
      status: 'completed'
    });
    
    await order.save();
    
    // Update product sales count
    for (const item of products) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { salesCount: item.quantity }
      });
    }
    
    // Add purchases to user profile
    const purchaseUpdates = products.map(item => ({
      productId: item.productId,
      purchaseDate: new Date(),
      downloadUrl: downloadLinks.find(link => link.productId.toString() === item.productId)?.downloadUrl
    }));
    
    await User.findByIdAndUpdate(req.user._id, {
      $push: { purchases: { $each: purchaseUpdates } }
    });
    
    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating order' });
  }
});

// Get user orders
router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('products.product')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single order
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('products.product')
      .populate('user', 'name email');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Check if user owns this order or is admin
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
