const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    stock: {
        type: Number,
        required: true,
        default: 0
    },
    description: {
        type: String
    },
    dateAdded: {
        type: Date,
        default: Date.now
    }
}, {
    // Tambahkan opsi ini:
    toJSON: {
        virtuals: true,
        transform: (doc, ret) => {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v; 
        }
    },
    toObject: { virtuals: true }
});

module.exports = mongoose.model('Product', ProductSchema);