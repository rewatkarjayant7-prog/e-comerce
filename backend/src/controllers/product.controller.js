const Product = require('../models/Product.model');

const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find({});
        res.json({ code: 200, message: 'Products retrieved successfully', data: products });
    } catch (error) {
        next(error);
    }
};

const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ code: 404, message: 'Product not found' });
        }
        res.json({ code: 200, message: 'Product retrieved successfully', data: product });
    } catch (error) {
        next(error);
    }
};

const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ code: 201, message: 'Product created successfully', data: product });
    } catch (error) {
        next(error);
    }
};

const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!product) {
            return res.status(404).json({ code: 404, message: 'Product not found' });
        }
        res.json({ code: 200, message: 'Product updated successfully', data: product });
    } catch (error) {
        next(error);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ code: 404, message: 'Product not found' });
        }
        res.json({ code: 200, message: 'Product deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
