console.log('✅ priceController.js loaded');

const { getInterpolatedPrice } = require('../utils/interpolate');

async function getPrice(req, res) {
  console.log('🔁 getPrice called with:', req.query);

  const { token, network, timestamp } = req.query;

  if (!token || !network || !timestamp) {
    return res.status(400).json({ error: 'Missing required query parameters' });
  }

  try {
    const key = `${token.toUpperCase()}:${network.toLowerCase()}:prices`;
    const price = await getInterpolatedPrice(key, Number(timestamp));

    if (price === null) {
      return res.status(404).json({ error: 'Price data not found for given timestamp' });
    }

    res.status(200).json({ price });
  } catch (error) {
    console.error('❌ Error in getPrice:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
}

module.exports = { getPrice };
