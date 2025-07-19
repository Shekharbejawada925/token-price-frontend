// Express app config
const express = require('express');
const cors = require('cors');
const priceRoutes = require('./routes/priceRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/price', priceRoutes);

module.exports = app;
