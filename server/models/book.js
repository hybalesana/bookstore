const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    // category: {
    //     type: String,
    //     required: true,
    //     enum: ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Romance', 'Mystery', 'Fantasy', 'Self-Help']
    // },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    },
    coverUrl: {
        type: String,
        default: 'https://via.placeholder.com/300x400?text=Book+Cover'
    },
    isbn: {
        type: String,
        unique: true,
        sparse: true
    },
    genre: {
        type: String,

    },
    publishedYear: {
        type: Number
    },

    publishedDate: {
        type: Date
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    reviews: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        comment: String,
        rating: {
            type: Number,
            min: 1,
            max: 5
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);

