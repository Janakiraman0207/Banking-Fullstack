
const express = require('express');
const client = require('prom-client');

const app = express();
const register = new client.Registry();
client.collectDefaultMetrics({ register });

const requestCounter = new client.Counter({
  name: 'bank_api_requests_total',
  help: 'Total API requests'
});
register.registerMetric(requestCounter);

app.get('/api/status', (req, res) => {
  requestCounter.inc();
  res.json({ status: "Service Running", bank: "SecureBank" });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
