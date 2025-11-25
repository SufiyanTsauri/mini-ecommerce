const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); 

const Cart = require('../models/Cart'); 
const Product = require('../models/Product');
const User = require('../models/User'); // <-- Diperlukan jika Cart menggunakan User ref

// ---  API Add Ke Keranjang ---
router.post('/add', auth, async (req, res) => {
    const userId = req.user.id; 
    const { productId, quantity } = req.body;

    if (!productId || !quantity || quantity <= 0) {
        return res.status(400).json({ msg: 'Invalid product ID or quantity.' });
    }

    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ msg: 'Product not found.' });
        }

        let cart = await Cart.findOne({ user: userId });

        if (!cart) {
            cart = new Cart({ user: userId, items: [] });
        }

        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += quantity;
        } else {
            cart.items.push({ product: productId, quantity: quantity });
        }

        await cart.save();
        res.json(cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error while adding to cart.');
    }
});


// --- API Daftar Keranjang ---
router.get('/', auth, async (req, res) => {
    const userId = req.user.id;

    try {
        const cart = await Cart.findOne({ user: userId }).populate({
            path: 'items.product',
            model: 'Product',
            select: 'name price'
        });

        if (!cart) {
            return res.status(404).json({ msg: 'Cart not found for this user.' });
        }

        let total = 0;
        cart.items.forEach(item => {
            if (item.product && item.product.price) {
                total += item.product.price * item.quantity;
            }
        });

        res.json({
            items: cart.items,
            totalPrice: total
        });
        
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error while fetching cart.');
    }
});


// --- API Hapus Daftar Keranjang (Item) ---
router.delete('/item/:productId', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const productId = req.params.productId;

        const updatedCart = await Cart.findOneAndUpdate(
            { user: userId },
            { $pull: { items: { product: productId } } }, // Tarik item dari array 'items'
            { new: true } // Mengembalikan dokumen yang diperbarui
        ).populate('items.product');

        if (!updatedCart) {
            return res.status(404).json({ msg: 'Keranjang tidak ditemukan' });
        }
        
        // Periksa apakah item berhasil ditarik (Optional, tapi membantu debugging)
        const itemWasRemoved = updatedCart.items.some(item => item.product.id === productId) === false;

        if (itemWasRemoved) {
             return res.json({ msg: 'Item berhasil dihapus dari keranjang', cart: updatedCart.items });
        } else {
             // Ini akan menangani kasus di mana item tidak ada saat ditarik
             return res.status(404).json({ msg: 'Item not found in cart.' });
        }


    } catch (err) {
        console.error("DELETE CART ERROR:", err.message);
        res.status(500).send('Server Error while removing item from cart.');
    }
});

module.exports = router;