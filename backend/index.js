const express = require('express');
const cors = require('cors');
const axios = require('axios');
const client = require('prom-client'); 

const app = express();
const PORT = 5050;

app.use(cors());

client.collectDefaultMetrics();

const requestCounter = new client.Counter({
  name: 'api_requests_total',
  help: 'Total number of API requests',
  labelNames: ['route']
});

app.use((req, res, next) => {
  requestCounter.labels(req.path).inc();
  next();
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.get('/predict', async (req, res) => {
  const category = req.query.category;
  const book = req.query.book;
  console.log("GET /predict hit with", { category, book });

  let url = 'http://ml_model:6060/predict';
  if (category) url += `?category=${category}`;
  else if (book) url += `?book=${encodeURIComponent(book)}`;

  try {
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching predictions:", error.message);
    res.status(500).json({ error: 'ML service not available' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
