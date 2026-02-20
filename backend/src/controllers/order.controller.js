const Order = require('../models/Order.model');
const Product = require('../models/Product.model');

const placeOrder = async (req, res, next) => {
    try {
        const { products } = req.body; // Array of { product: productId, quantity }

        if (!products || products.length === 0) {
            return res.status(400).json({ code: 400, message: 'No order items' });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (let i = 0; i < products.length; i++) {
            const item = products[i];
            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({ code: 404, message: `Product ${item.product} not found` });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({ code: 400, message: `Insufficient stock for product ${product.name}` });
            }

            totalAmount += product.price * item.quantity;
            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price
            });

            // Update product stock
            product.stock -= item.quantity;
            await product.save();
        }

        const order = await Order.create({
            user: req.user._id,
            products: orderItems,
            totalAmount
        });

        res.status(201).json({ code: 201, message: 'Order placed successfully', data: order });
    } catch (error) {
        next(error);
    }
};

const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id }).populate('products.product', 'name price');
        res.json({ code: 200, message: 'Orders retrieved successfully', data: orders });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    placeOrder,
    getMyOrders,
};
