const express = require('express');
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../../controllers/product.controller');
const { auth, authorize } = require('../../middlewares/auth.middleware');
const validate = require('../../middlewares/validate.middleware');
const { createProduct: createSchema, updateProduct: updateSchema } = require('../../validations/product.validation');

const router = express.Router();

router.route('/')
    .get(getProducts)
    .post(auth, authorize('ADMIN'), validate(createSchema), createProduct);

router.route('/:id')
    .get(getProductById)
    .put(auth, authorize('ADMIN'), validate(updateSchema), updateProduct)
    .delete(auth, authorize('ADMIN'), deleteProduct);

module.exports = router;
