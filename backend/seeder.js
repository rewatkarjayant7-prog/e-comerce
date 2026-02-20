require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./src/models/Product.model');
const logger = require('./src/utils/logger');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mini-ecommerce';

const products = [
    // Skincare
    {
        name: 'Hydrating Facial Cleanser',
        description: 'A gentle, non-foaming cleanser that removes dirt and makeup without disrupting the skin natural barrier.',
        price: 15.99,
        stock: 50,
        category: 'Skincare',
    },
    {
        name: 'Vitamin C Serum',
        description: 'Antioxidant serum with 15% Vitamin C, ferulic acid, and Vitamin E to brighten skin and reduce fine lines.',
        price: 34.50,
        stock: 30,
        category: 'Skincare',
    },
    {
        name: 'Daily Moisturizing Lotion',
        description: 'Lightweight, oil-free moisturizer with hyaluronic acid to keep skin hydrated all day.',
        price: 18.00,
        stock: 100,
        category: 'Skincare',
    },
    {
        name: 'Mineral Sunscreen SPF 50',
        description: 'Broad-spectrum physical sunscreen suitable for sensitive skin.',
        price: 22.99,
        stock: 80,
        category: 'Skincare',
    },

    // Clothing
    {
        name: 'Classic White T-Shirt',
        description: '100% organic cotton, breathable, and perfect for everyday wear.',
        price: 19.99,
        stock: 150,
        category: 'Clothing',
    },
    {
        name: 'Slim Fit Denim Jeans',
        description: 'Comfortable dark wash jeans with a slight stretch for extreme comfort.',
        price: 49.99,
        stock: 60,
        category: 'Clothing',
    },
    {
        name: 'Winter Puffer Jacket',
        description: 'Water-resistant, insulated jacket with a removable hood. Available in black.',
        price: 89.99,
        stock: 25,
        category: 'Clothing',
    },
    {
        name: 'Graphic Pullover Hoodie',
        description: 'Soft fleece interior with a minimalist graphic print on the front.',
        price: 39.50,
        stock: 45,
        category: 'Clothing',
    },

    // Bags
    {
        name: 'Leather Messenger Bag',
        description: 'Genuine leather bag with multiple compartments, fits up to a 15-inch laptop.',
        price: 110.00,
        stock: 15,
        category: 'Bags',
    },
    {
        name: 'Travel Canvas Backpack',
        description: 'Durable, water-resistant canvas backpack ideal for daily commute or weekend getaways.',
        price: 55.00,
        stock: 40,
        category: 'Bags',
    },
    {
        name: 'Minimalist Crossbody Bag',
        description: 'Compact faux-leather crossbody bag for your daily essentials.',
        price: 32.99,
        stock: 75,
        category: 'Bags',
    },

    // Others/Accessories
    {
        name: 'Polarized Sunglasses',
        description: 'Classic aviator style sunglasses with polarized lenses for UV protection.',
        price: 28.00,
        stock: 90,
        category: 'Accessories',
    },
    {
        name: 'Wireless Ergonomic Mouse',
        description: 'Comfortable bluetooth tracking mouse with customizable buttons.',
        price: 45.99,
        stock: 35,
        category: 'Electronics',
    },
    {
        name: 'Stainless Steel Water Bottle',
        description: 'Insulated 32oz water bottle that keeps drinks cold for 24h or hot for 12h.',
        price: 24.50,
        stock: 120,
        category: 'Lifestyle',
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        logger.info('Connected to MongoDB for seeding');

        await Product.deleteMany(); // Clear existing products
        logger.info('Products cleared');

        await Product.insertMany(products);
        logger.info('Mock products inserted successfully!');

        process.exit();
    } catch (error) {
        logger.error('Error during seeding:', error);
        process.exit(1);
    }
};

seedData();
