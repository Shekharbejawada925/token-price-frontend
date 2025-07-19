const Redis = require('ioredis');

// Initialize Redis client with BullMQ compatible options
const redisClient = new Redis({
  host: '127.0.0.1',          // Change if your Redis is on a different host
  port: 6379,                 // Default Redis port
  maxRetriesPerRequest: null, // Important for BullMQ compatibility
});

/**
 * Get interpolated price for a token at a specific timestamp.
 * The Redis sorted set key format is: TOKEN:NETWORK:prices
 * Score = timestamp, Value = price (string)
 * 
 * @param {string} tokenKey - Redis sorted set key e.g. 'ETH:ethereum:prices'
 * @param {number} targetTimestamp - Unix timestamp (seconds)
 * @returns {Promise<number|null>} - interpolated price or null if no data
 */
async function getInterpolatedPrice(tokenKey, targetTimestamp) {
  // Get closest entry before or equal to timestamp
  const before = await redisClient.zrevrangebyscore(tokenKey, targetTimestamp, '-inf', 'WITHSCORES', 'LIMIT', 0, 1);
  // Get closest entry after or equal to timestamp
  const after = await redisClient.zrangebyscore(tokenKey, targetTimestamp, '+inf', 'WITHSCORES', 'LIMIT', 0, 1);

  // If no data at all
  if (before.length === 0 && after.length === 0) {
    return null;
  }

  // If only after data available, return it
  if (before.length === 0) {
    return parseFloat(after[0]);
  }

  // If only before data available, return it
  if (after.length === 0) {
    return parseFloat(before[0]);
  }

  // Parse values from Redis response (value, score)
  const beforePrice = parseFloat(before[0]);
  const beforeTimestamp = parseInt(before[1], 10);
  const afterPrice = parseFloat(after[0]);
  const afterTimestamp = parseInt(after[1], 10);

  // If exact match (timestamps equal)
  if (beforeTimestamp === afterTimestamp) {
    return beforePrice;
  }

  // Linear interpolation formula
  const interpolatedPrice =
    beforePrice +
    ((afterPrice - beforePrice) * (targetTimestamp - beforeTimestamp)) /
      (afterTimestamp - beforeTimestamp);

  return interpolatedPrice;
}

module.exports = {
  redisClient,
  getInterpolatedPrice,
};
