const express = require('express');
const bodyParser = require('body-parser');
const userRoute = require('./routes/userRoute');
const connectDB = require('./config/db');
const marketPriceRoute = require('./routes/marketPriceRoute');
const tipsRoute = require('./routes/tipsRoute');
const notificationRoute = require('./routes/notificationRoute');
const bannerRoutes = require('./routes/bannerRoutes');
const plantingAdviceRoutes = require('./routes/plantingAdviceRoutes');
const path = require('path');

require('dotenv').config();

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(bodyParser.json());



//routes
app.use('/api/auth', userRoute);
app.use('/api',marketPriceRoute);
app.use('/api', tipsRoute);
app.use('/api',notificationRoute);
app.use('/api', bannerRoutes);
app.use('/api/', plantingAdviceRoutes);
// serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));




module.exports = app;
