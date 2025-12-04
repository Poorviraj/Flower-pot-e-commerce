const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ProductCategory"
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String
    },
    images: [{
        type: String
    }],
    stock: {
        type: Number,
        default: 0
    }
}, { timestamps: true});

const Product = mongoose.model('Product',productSchema);
module.exports = Product;