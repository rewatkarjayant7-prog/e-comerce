const express = require('express');
const authRoute = require('./auth.routes');
const productRoute = require('./product.routes');
const orderRoute = require('./order.routes');

const router = express.Router();

const defaultRoutes = [
    {
        path: '/auth',
        route: authRoute,
    },
    {
        path: '/products',
        route: productRoute,
    },
    {
        path: '/orders',
        route: orderRoute,
    },
];

defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});

module.exports = router;
