const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        return;
    } catch (error) {
        return res.status(401).json({
            message: 'Auth failed'
        });
    }
};