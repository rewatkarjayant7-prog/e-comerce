const { z } = require('zod');

const createProduct = z.object({
    body: z.object({
        name: z.string().min(2, 'Name is required'),
        description: z.string().min(10, 'Description must be at least 10 characters'),
        price: z.number().min(0, 'Price must be a positive number'),
        stock: z.number().min(0, 'Stock must be a positive number').optional(),
        category: z.string().min(2, 'Category is required'),
    }),
});

const updateProduct = z.object({
    body: z.object({
        name: z.string().min(2, 'Name is required').optional(),
        description: z.string().min(10, 'Description must be at least 10 characters').optional(),
        price: z.number().min(0, 'Price must be a positive number').optional(),
        stock: z.number().min(0, 'Stock must be a positive number').optional(),
        category: z.string().min(2, 'Category is required').optional(),
    }),
    params: z.object({
        productId: z.string(),
    }),
});

module.exports = {
    createProduct,
    updateProduct,
};
