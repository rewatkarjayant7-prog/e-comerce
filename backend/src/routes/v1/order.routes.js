const express = require('express');
const { placeOrder, getMyOrders } = require('../../controllers/order.controller');
const { auth } = require('../../middlewares/auth.middleware');

const router = express.Router();

router.use(auth); // Require auth for all order routes

router.route('/')
    .post(placeOrder)
    .get(getMyOrders);

module.exports = router;
