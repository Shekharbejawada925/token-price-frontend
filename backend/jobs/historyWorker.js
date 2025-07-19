const { Worker } = require('bullmq');
const Redis = require('ioredis');
const priceQueue = require('./priceQueue'); // Optional: import if needed

const connection = new Redis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: null,
});

const priceWorker = new Worker('priceQueue', async job => {
  console.log('Processing job:', job.id, job.data);
  // Your processing logic here, e.g. fetching data from Alchemy and saving to Redis
}, { connection });

process.on('SIGINT', async () => {
  await priceWorker.close();
  await connection.quit();
  process.exit(0);
});

console.log('History worker started');
