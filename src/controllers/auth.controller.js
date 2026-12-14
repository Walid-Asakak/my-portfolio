const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const Admin = require('../models/admin.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const adminRepository = new BaseRepository(Admin);

const COOKIE_NAME = 'access_token';
const TOKEN_EXPIRES_IN = '15m';
const COOKIE_MAX_AGE = 15 * 60 * 1000;

// Define the options used to configure the authentication cookie
const getCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE,
    path: '/'
});

// Only an admin has an account
const login = async (req, res) => {
    try {
        // Check if JWT_JETON_PRIVATE is filled (env)
        if(!process.env.JWT_JETON_PRIVATE){
            throw new Error('JWT secret jeton is not configured');
        }

        const {email, password} = req.body;

        if(!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required.'
            })
        }

        const admin = await adminRepository.findOne({
            where: { email: email.trim() }
        });

        // Check if Admin exists & password is correct
        if(!admin || !(await bcrypt.compare(password, admin.password))) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Token generation
        const token = jwt.sign(
            {sub: String(admin.id)},
            process.env.JWT_JETON_PRIVATE,
            {algorithm: 'HS256', expiresIn: TOKEN_EXPIRES_IN}
        );

        // Send JWT through an HttpOnly cookie
        res.cookie(COOKIE_NAME, token, getCookieOptions());

        return res.status(200).json({
            message: 'Login successful'
        });
    }
    catch(e) {
        // Login failed
        console.error('Login error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

const logout = (req, res) => {
    res.clearCookie(COOKIE_NAME, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return res.status(200).json({
        message: 'Logout successful'
    })
};

module.exports = {
    login,
    logout
};