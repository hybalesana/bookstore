const express = require('express');
const { body, validationResult } = require('express-validator');
const Order = require('../models/order');
const Book = require('../models/book');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Create order
router.post('/', auth, [
    body('items').isArray({ min: 1 }).withMessage('Items array is required'),
    body('shippingAddress').notEmpty().withMessage('Shipping address is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { items, shippingAddress, paymentMethod } = req.body;

        // Validate and calculate total
        let totalAmount = 0;
        const orderItems = [];

        for (let item of items) {
            const book = await Book.findById(item.book);
            if (!book) {
                return res.status(404).json({ message: `Book not found: ${item.book}` });
            }

            if (book.stock < item.quantity) {
                return res.status(400).json({
                    message: `Insufficient stock for ${book.title}. Available: ${book.stock}`
                });
            }

            const itemTotal = book.price * item.quantity;
            totalAmount += itemTotal;

            orderItems.push({
                book: book._id,
                quantity: item.quantity,
                price: book.price
            });

            // Update book stock
            book.stock -= item.quantity;
            await book.save();
        }

        const order = new Order({
            user: req.user._id,
            items: orderItems,
            totalAmount,
            shippingAddress,
            paymentMethod
        });

        await order.save();
        await order.populate('items.book user');

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user orders
router.get('/my-orders', auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .populate('items.book')
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all orders (Admin only)
router.get('/', adminAuth, async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const orders = await Order.find()
            .populate('user', 'name email')
            .populate('items.book', 'title author')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const total = await Order.countDocuments();

        res.json({
            orders,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update order status (Admin only)
router.put('/:id/status', adminAuth, [
    body('status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
        .withMessage('Invalid status')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        ).populate('items.book user');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single order
router.get('/:id', auth, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('items.book')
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
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;