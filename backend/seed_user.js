// mini-ecommerce/backend/seed_user.js
const connectDB = require('./src/config/db');
const User = require('./src/models/User');
const dotenv = require('dotenv');

dotenv.config({ path: require('path').resolve(__dirname, './.env') });

// Kredensial yang akan dimasukkan
const email = "admin@prod.com"; // Email baru (untuk menghindari konflik dengan admin@gmail.com)
const password = "admin123";

const seedUser = async () => {
    await connectDB();
    try {
        // 1. Hapus user lama (jika ada)
        await User.deleteMany({ email: email });

        // 2. Buat user baru (Password akan di-hash otomatis oleh hook Mongoose)
        const newUser = new User({ email, password });
        await newUser.save();

        console.log(`User ${email} created successfully with hashed password!`);
        process.exit(0);
    } catch (error) {
        console.error("Error inserting user:", error);
        process.exit(1);
    }
};

seedUser();