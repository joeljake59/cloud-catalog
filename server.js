const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Serves public/index.html at "/"
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/services', (req, res) => {
  res.json([
    { serviceId: 1, serviceName: 'Amazon EC2', category: 'IaaS', pricingModel: 'Pay-as-you-go (per second)' },
    { serviceId: 2, serviceName: 'AWS Lambda', category: 'PaaS', pricingModel: 'Pay-per-invocation' },
    { serviceId: 3, serviceName: 'Amazon S3', category: 'IaaS', pricingModel: 'Pay-per-GB stored' },
    { serviceId: 4, serviceName: 'Google Cloud Run', category: 'PaaS', pricingModel: 'Pay-per-request and CPU time' },
    { serviceId: 5, serviceName: 'Google Workspace', category: 'SaaS', pricingModel: 'Monthly subscription per user' }
  ]);
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'Operational',
    developer: 'Joel Jake Thomas',
    environment: 'Cloud PaaS'
  });
});

// Local run: node server.js -> http://localhost:8080
if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

// Vercel imports the app instead of calling listen()
module.exports = app;
