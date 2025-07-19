const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const connection = new IORedis(); // Connects to Redis at localhost:6379

const priceQueue = new Queue('price-queue', { connection });

module.exports = priceQueue;
