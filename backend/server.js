console.log('✅ server.js loaded');
const express = require('express');
const { getPrice } = require('./controllers/priceController');

const app = express();

app.get('/api/price', getPrice);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
