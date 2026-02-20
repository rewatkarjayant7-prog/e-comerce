const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
    let { statusCode, message } = err;

    if (!statusCode) {
        statusCode = err.statusCode || 500;
    }

    if (!message) {
        message = err.message || 'Internal Server Error';
    }

    // Handle Mongoose Errors
    if (err.name === 'CastError') {
        message = `Resource not found with id of ${err.value}`;
        statusCode = 404;
    }
    if (err.code === 11000) {
        message = 'Duplicate field value entered';
        statusCode = 400;
    }
    if (err.name === 'ValidationError') {
        const valErrors = Object.values(err.errors).map(val => val.message);
        message = valErrors.join(', ');
        statusCode = 400;
    }

    res.locals.errorMessage = err.message;

    const response = {
        code: statusCode,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    };

    if (statusCode >= 500) {
        logger.error(`${statusCode} - ${message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
    }

    res.status(statusCode).send(response);
};

module.exports = errorHandler;
