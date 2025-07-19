const Redis = require('ioredis');
const { Queue } = require('bullmq');

const connection = new Redis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: null,  // Important fix for BullMQ
});

const priceQueue = new Queue('priceQueue', { connection });

module.exports = priceQueue;
