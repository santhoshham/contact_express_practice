const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');

const validateToken = asyncHandler(async (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];
        jwt.verify(token, process.env.Access_Token_Secret, (err, decoded) => {
            if (err) {
                res.status(401);
                throw new Error('Unauthorized: Invalid token');
            }
    
            
            req.user = decoded.user;
            console.log(req.user);
            next();
        });
    }
    if (!token) {
        res.status(401);
        throw new Error('Unauthorized: No token provided');
    }
});

module.exports = validateToken;
