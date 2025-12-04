const mongoose = require('mongoose');

const ProductCategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    image:{
        type: String,
        required: true
    },
    description: {
        type: String
    }
},{timestamps: true});

const ProductCategory = mongoose.model("ProductCategory", ProductCategorySchema);
module.exports = ProductCategory;