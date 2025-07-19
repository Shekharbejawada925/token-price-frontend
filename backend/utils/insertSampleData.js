const { redisClient } = require('./interpolate');

async function insertSampleData() {
  console.log('📦 Starting sample data insertion...');

  const key = 'ETH:ethereum:prices';
  const sampleData = [
    { timestamp: 1689000000, price: 1800.5 },
    { timestamp: 1689086400, price: 1825.0 }, // test timestamp
    { timestamp: 1689172800, price: 1790.3 },
  ];

  try {
    await redisClient.del(key);

    for (const { timestamp, price } of sampleData) {
      console.log(`➡️ Inserting price ${price} at ${timestamp}`);
      await redisClient.zAdd(key, [
        { score: timestamp, value: price.toString() },
      ]);
    }

    console.log('🎉 Sample data inserted successfully!');
  } catch (error) {
    console.error('❌ Error during sample data insertion:', error);
  } finally {
    await redisClient.quit();
  }
}

insertSampleData();
