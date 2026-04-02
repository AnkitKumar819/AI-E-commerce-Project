const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'API Gateway' });
});

// Proxy routes to services
app.use('/api/products', createProxyMiddleware({
  target: process.env.PRODUCT_SERVICE_URL || 'http://product-service:4001',
  changeOrigin: true,
  pathRewrite: { '^/api/products': '' },
  logLevel: 'info'
}));

app.use('/api/users', createProxyMiddleware({
  target: process.env.USER_SERVICE_URL || 'http://user-service:4002',
  changeOrigin: true,
  pathRewrite: { '^/api/users': '' },
  logLevel: 'info'
}));

app.use('/api/orders', createProxyMiddleware({
  target: process.env.ORDER_SERVICE_URL || 'http://order-service:4003',
  changeOrigin: true,
  pathRewrite: { '^/api/orders': '' },
  logLevel: 'info'
}));

// Default route
app.get('/', (req, res) => {
  res.json({
    message: 'API Gateway is running',
    endpoints: {
      products: '/api/products',
      users: '/api/users',
      orders: '/api/orders',
      health: '/health'
    }
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway is running on port ${PORT}`);
});
