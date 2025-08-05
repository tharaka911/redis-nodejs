import express from 'express';
import { createClient } from 'redis';

const app = express();
const port = process.env.PORT || 3000;

const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST || 'master.redist-test-elastcache.80lrdm.use1.cache.amazonaws.com',
    port: parseInt(process.env.REDIS_PORT || '6379')
  }
});
redisClient.on('error', (err) => console.error('Redis Client Error', err));

// Generate a dummy USD/LKR rate
function generateDummyUSDLKRRate(): string {
  const min = 300;
  const max = 350;
  return (Math.random() * (max - min) + min).toFixed(2);
}

// POST /api/fetch-usd-rate: Generate/store a new dummy rate with today's date as key
app.post('/api/fetch-usd-rate', async (_req, res) => {
  try {
    const date = new Date().toISOString().slice(0, 10);
    const rate = generateDummyUSDLKRRate();
    // Set the rate for the date in the Redis set
    await redisClient.hSet('usd_rates', date, rate);
    res.json({ date, rate, message: 'Dummy rate generated and stored' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/usd-rates: Get all stored rates (as array of {date, rate})
app.get('/api/usd-rates', async (_req, res) => {
  try {
    const data = await redisClient.hGetAll('usd_rates');
    const result = Object.entries(data).map(([date, rate]) => ({ date, rate }));
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
(async () => {
  await redisClient.connect();
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
})();