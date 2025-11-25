// backend/test/auth.test.js
const request = require('supertest');
const app = require('../src/server'); // Asumsikan server.js di-export
const jwt = require('jsonwebtoken');

describe('Authorization Middleware Test', () => {
    it('should return 401 if no token is provided', async () => {
        const res = await request(app).get('/api/products'); // Route yang dilindungi
        expect(res.statusCode).toBe(401);
        expect(res.body.msg).toBe('No token, authorization denied');
    });

    it('should return 401 if token is invalid', async () => {
        const res = await request(app)
            .get('/api/products')
            .set('Authorization', 'Bearer invalidtokenxyz');
            
        expect(res.statusCode).toBe(401);
        // ... Cek pesan error dari verifikasi JWT
    });
    
    // Test case untuk token yang valid (membutuhkan mock user/db)
});
