const mongoose = require('mongoose');
const { ProductModel } = require('./Models/ProductSchema');
require('dotenv').config();

const sampleProducts = [
    {
        title: "Wireless Bluetooth Headphones",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
        price: 89.99,
        category: "Electronics",
        image: "headphones.jpg",
        rating: 4.5,
        stock: 50
    },
    {
        title: "Smart Fitness Watch",
        description: "Advanced fitness tracker with heart rate monitor, GPS, and water resistance. Track your workouts and health metrics.",
        price: 199.99,
        category: "Electronics",
        image: "smartwatch.jpg",
        rating: 4.3,
        stock: 30
    },
    {
        title: "Organic Cotton T-Shirt",
        description: "Comfortable and eco-friendly cotton t-shirt. Available in multiple colors and sizes. Perfect for everyday wear.",
        price: 24.99,
        category: "Clothing",
        image: "tshirt.jpg",
        rating: 4.7,
        stock: 100
    },
    {
        title: "Stainless Steel Water Bottle",
        description: "Insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and eco-friendly.",
        price: 34.99,
        category: "Home & Garden",
        image: "waterbottle.jpg",
        rating: 4.6,
        stock: 75
    },
    {
        title: "Wireless Charging Pad",
        description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.",
        price: 49.99,
        category: "Electronics",
        image: "charger.jpg",
        rating: 4.4,
        stock: 40
    },
    {
        title: "Yoga Mat",
        description: "Non-slip yoga mat made from eco-friendly materials. Perfect thickness for comfort and stability during workouts.",
        price: 39.99,
        category: "Sports",
        image: "yogamat.jpg",
        rating: 4.8,
        stock: 60
    },
    {
        title: "Coffee Maker",
        description: "Programmable coffee maker with built-in grinder. Makes up to 12 cups of coffee with customizable strength.",
        price: 129.99,
        category: "Home & Garden",
        image: "coffeemaker.jpg",
        rating: 4.2,
        stock: 25
    },
    {
        title: "Backpack",
        description: "Durable backpack with laptop compartment and multiple pockets. Water-resistant material for daily use.",
        price: 59.99,
        category: "Clothing",
        image: "backpack.jpg",
        rating: 4.5,
        stock: 45
    }
];

async function addSampleProducts() {
    try {
        // Connect to MongoDB
        await mongoose.connect('mongodb://127.0.0.1:27017/jwt');
        console.log('Connected to MongoDB');

        // Check if products already exist
        const existingProducts = await ProductModel.countDocuments();
        if (existingProducts > 0) {
            console.log(`Database already has ${existingProducts} products. Skipping sample data.`);
            return;
        }

        // Add sample products
        const savedProducts = await ProductModel.insertMany(sampleProducts);
        console.log(`✅ Successfully added ${savedProducts.length} sample products!`);
        
        console.log('\n📦 Sample Products Added:');
        savedProducts.forEach(product => {
            console.log(`- ${product.title} ($${product.price})`);
        });

    } catch (error) {
        console.error('❌ Error adding sample products:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
}

addSampleProducts();
