// BullMQ worker logic
const { Worker } = require('bullmq');
const Redis = require('ioredis');
const redis = new Redis();
const { interpolate } = require('../services/priceService');

// Define worker for processing scheduled jobs
const worker = new Worker('price-history-queue', async job => {
  const { token, network, timestamps } = job.data;

  for (let ts of timestamps) {
    const price = await interpolate(token, network, ts);
    const key = `${network}:${token}:${ts}`;
    await redis.set(key, price, 'EX', 60 * 60 * 24); // 1-day TTL
  }

}, {
  connection: redis
});

worker.on('completed', job => {
  console.log(`✅ Job ${job.id} completed`);
});

worker.on('failed', (job, err) => {
  console.error(`❌ Job ${job.id} failed:`, err);
});
