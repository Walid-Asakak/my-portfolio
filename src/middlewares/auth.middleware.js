const jwt = require('jsonwebtoken');

const COOKIE_NAME = 'access_token';

// To check if the admin is authenticated
const isAuthenticated = (req, res, next) => {
    try {
        // Retrieve JWT from authentication cookie
        const token = req.cookies?.[COOKIE_NAME];

        if(!token){
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        if(!process.env.JWT_JETON_PRIVATE){
            console.error('JWT secret is not configured');

            return res.status(500).json({
                message: 'Internal server error'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_JETON_PRIVATE,{algorithms: ['HS256']});

        // Stock admin ID in request
        req.auth = {adminId: decoded.sub};
        next();
    }
    catch (e) {
        return res.status(401).json({
            message: 'Invalid or expired token.'
        });
    }
};

module.exports = {
    isAuthenticated
};