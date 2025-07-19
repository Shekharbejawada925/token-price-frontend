#!/usr/bin/env node
console.log('Test Redis script started');

const Redis = require('ioredis');

const client = new Redis();

async function test() {
  try {
    const pong = await client.ping();
    console.log('Ping response:', pong);

    const res = await client.zadd('TEST:KEY', 123, '456.78');
    console.log('ZADD result:', res);
  } catch (err) {
    console.error('Redis error:', err);
  } finally {
    await client.quit();
    process.exit(0);
  }
}

test();
