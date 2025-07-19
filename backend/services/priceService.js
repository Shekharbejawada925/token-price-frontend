const Redis = require('ioredis');
const redis = new Redis(); // Use Redis connection string in .env if needed
const interpolate = require('../utils/interpolate');

async function getPriceFromCache(token, network, timestamp) {
  const key = `${network}:${token}:${timestamp}`;
  const value = await redis.get(key);
  return value ? parseFloat(value) : null;
}

async function queryAlchemy(token, network, timestamp) {
  // Placeholder for actual Alchemy SDK logic
  // Return null to simulate missing data
  return null;
}

async function interpolatePrice(token, network, timestamp) {
  const ts_before = timestamp - 86400; // 1 day before
  const ts_after = timestamp + 86400;  // 1 day after
  const price_before = 0.98;
  const price_after = 1.02;
  return interpolate(timestamp, ts_before, price_before, ts_after, price_after);
}

module.exports = {
  getPriceFromCache,
  queryAlchemy,
  interpolate: interpolatePrice
};
