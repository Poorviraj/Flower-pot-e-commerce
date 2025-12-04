const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fileUpload = require("express-fileupload");
const path = require("path");

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const orderRoutes = require('./routes/order');
const paymentRoutes = require('./routes/payment');

dotenv.config();
const app = express();
app.use(express.urlencoded({ extended: true }));

const PORT = 4000 || process.env.PORT;
connectDB();

app.use(express.json());
app.use(cors());

app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: path.join(__dirname, "tmp"),
        createParentPath: true,
    })
);

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/product',productRoutes);
app.use('/api/v1/orders',orderRoutes);
app.use('/api/v1/payments',paymentRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})