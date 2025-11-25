// backend/seed_data.js
const connectDB = require('./src/config/db');
const Product = require('./src/models/Product'); 
const dotenv = require('dotenv');

dotenv.config({ path: require('path').resolve(__dirname, './.env') });

const seedProducts = async () => {
    await connectDB();
    try {
        await Product.deleteMany({}); 
        await Product.insertMany([
            { name: "Tangzu waner sg2 BnW", price: 350000, stock: 45 },
            { name: "Tangzu waner sg2 Jade Dragon", price: 400000, stock: 80 },
            { name: "Tangzu waner sg2 X Headphone Zone", price: 350000, stock: 60 }
        ]);
        console.log("Product data successfully seeded!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding products:", error);
        process.exit(1);
    }
};
seedProducts();