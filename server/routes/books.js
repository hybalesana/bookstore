const express = require('express');
const { body, validationResult } = require('express-validator');
const Book = require('../models/book');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all books
router.get('/', async (req, res) => {
    try {
        const { category, search, page = 1, limit = 12 } = req.query;
        let query = {};

        if (category && category !== 'All') {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { author: { $regex: search, $options: 'i' } }
            ];
        }

        const books = await Book.find(query)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const total = await Book.countDocuments(query);

        res.json({
            books,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single book
router.get('/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id).populate('reviews.user', 'name');
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Create book (Admin only)
router.post('/', adminAuth, [
    body('title').notEmpty().withMessage('Title is required'),
    body('author').notEmpty().withMessage('Author is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
    // body('category').notEmpty().withMessage('Category is required'),
    body('coverUrl').notEmpty().withMessage('Image is required'),
    body('genre').notEmpty().withMessage('genre is required'),
    body('publishedYear').notEmpty().withMessage('publishedYear must be a number'),
    body('stock').isNumeric().withMessage('Stock must be a number')
], async (req, res) => {
    // console.log(`requested book -${req.body}`)
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const book = new Book(req.body);
        await book.save();
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ message: error });
    }
});

// Update book (Admin only)
router.put('/:id', adminAuth, async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete book (Admin only)
router.delete('/:id', adminAuth, async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Add review
router.post('/:id/reviews', auth, [
    body('comment').notEmpty().withMessage('Comment is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const { comment, rating } = req.body;

        // Check if user already reviewed this book
        const existingReview = book.reviews.find(
            review => review.user.toString() === req.user._id.toString()
        );

        if (existingReview) {
            return res.status(400).json({ message: 'You have already reviewed this book' });
        }

        book.reviews.push({
            user: req.user._id,
            comment,
            rating
        });

        // Update book rating
        const totalRating = book.reviews.reduce((sum, review) => sum + review.rating, 0);
        book.rating = totalRating / book.reviews.length;

        await book.save();
        res.status(201).json({ message: 'Review added successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;