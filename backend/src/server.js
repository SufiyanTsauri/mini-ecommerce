const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config({ path: '../.env' }); // Muat .env
connectDB(); // Koneksi DB

const app = express();

app.use(express.json()); // Body Parser
app.use(cors()); // Izinkan CORS dari Frontend (port 3000)

// Definisikan Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));