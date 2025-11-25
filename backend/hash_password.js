// mini-ecommerce/backend/hash_password.js
const bcrypt = require('bcryptjs');

const password_plain = "admin123";
const salt_rounds = 10;

bcrypt.genSalt(salt_rounds, (err, salt) => {
    if (err) {
        console.error(err);
        return;
    }
    bcrypt.hash(password_plain, salt, (err, hash) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log("Password Plain:", password_plain);
        console.log("Hashed Password (COPY INI):", hash);
    });
});