const { Schema, model } = require("mongoose");

// Reusable field config
const commonField = {
    type: String,
    trim: true,
};

// Product schema
const Product = new Schema({
    title: {
        ...commonField,
        required: true
    },
    description: {
        ...commonField,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        required: true,
        default: 'General'
    },
    image: { 
        ...commonField, 
        required: true 
    },
    rating: {
        type: Number,
        default: 4.5,
        min: 0,
        max: 5
    },
    stock: {
        type: Number,
        default: 100,
        min: 0
    }
}, { 
    timestamps: true 
});

// Models
const ProductModel = model('Product', Product); // Use 'Product' as model name for collection
module.exports = { ProductModel };
