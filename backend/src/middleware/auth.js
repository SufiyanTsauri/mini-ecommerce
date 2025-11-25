// Middleware untuk memverifikasi JWT
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Ambil token dari header Authorization
    const authHeader = req.header('Authorization');
    if (!authHeader) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // 2. Format harus 'Bearer <token>'
    const token = authHeader.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ msg: 'Token format is incorrect' });
    }

    try {
        // 3. Verifikasi token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 4. Masukkan user ID ke request
        req.user = decoded.user; 
        next();
    } catch (e) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};