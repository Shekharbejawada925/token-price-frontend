const express = require('express');
const router = express.Router();
const { getPrice } = require('../controllers/priceController');

// POST /price
router.post('/', getPrice);

module.exports = router;
