const mongoose = require('mongoose');

// Skema untuk setiap item di dalam keranjang
const CartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1']
    }
}, { _id: false });

const CartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    items: [CartItemSchema],
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    // START PERBAIKAN: Tambahkan opsi toJSON untuk serialisasi
    toJSON: {
        virtuals: true,
        transform: (doc, ret) => {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
        }
    },
    toObject: { virtuals: true }
    // END PERBAIKAN
});

module.exports = mongoose.model('Cart', CartSchema);