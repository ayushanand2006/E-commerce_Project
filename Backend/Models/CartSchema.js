const { Schema, model } = require("mongoose");

// Cart Item Schema
const CartItemSchema = new Schema({
    productId: { 
        type: Schema.Types.ObjectId, 
        ref: 'Product', 
        required: true 
    },
    quantity: { 
        type: Number, 
        required: true,
        min: 1 
    },
});

// Cart User Schema
const CartUserSchema = new Schema({
    userId: { 
        type: Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    items: [CartItemSchema]
}, {
    timestamps: true
});

const CartItem = model('CartItem', CartItemSchema); 
const CartUser = model('CartUser', CartUserSchema); 

module.exports = { CartItem, CartUser };
 