const express = require('express');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const categoryRoutes = require('./routes/category.routes');

const app = express();

// Middlewares :
app.use(express.json());
app.use(cookieParser());

// Routes :
app.use('/auth', authRoutes);
app.use('/categories', categoryRoutes);

module.exports = app;