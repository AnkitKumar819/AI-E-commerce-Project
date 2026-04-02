# Quick Start Guide

## For Local Development

### Option 1: Docker Compose (Recommended)
```bash
docker-compose up -d
```

Services will be available at:
- Frontend: http://localhost:3000
- API Gateway: http://localhost:4000
- Product Service: http://localhost:4001
- User Service: http://localhost:4002
- Order Service: http://localhost:4003

### Option 2: Local Node.js

**Terminal 1 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Terminal 2 - API Gateway:**
```bash
cd services/api-gateway
npm install
npm run dev
```

**Terminal 3 - User Service:**
```bash
cd services/user-service
npm install
npm run dev
```

**Terminal 4 - Product Service:**
```bash
cd services/product-service
npm install
npm run dev
```

**Terminal 5 - Order Service:**
```bash
cd services/order-service
npm install
npm run dev
```

Make sure PostgreSQL and MongoDB are running locally.

## For Railway Deployment

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/ai-products.git
git push -u origin main
```

### Step 2: Deploy on Railway
1. Go to railway.app
2. Click "Create a new project"
3. Select "Deploy from GitHub repo"
4. Select your repository
5. Set environment variables:
   - JWT_SECRET
   - STRIPE_SECRET_KEY
   - STRIPE_WEBHOOK_SECRET
6. Wait for deployment (5-10 minutes)

### Step 3: Access Your App
Your app will be live at: `https://yourapp.up.railway.app`

## Testing the API

### Register User
```bash
curl -X POST http://localhost:4000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:4000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Get Products
```bash
curl http://localhost:4000/api/products
```

### Create Order
```bash
curl -X POST http://localhost:4000/api/orders/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "items": [{"_id": "123", "name": "Product", "price": 29.99}],
    "totalAmount": 29.99
  }'
```

## Troubleshooting

**Services Won't Start**
- Check if ports 3000-4003 are available
- Ensure Docker Daemon is running
- Check logs: `docker-compose logs <service-name>`

**Database Connection Error**
- Make sure PostgreSQL and MongoDB are running
- Check DB credentials in .env
- Verify database names exist

**Frontend Won't Load**
- Check if NEXT_PUBLIC_API_URL is set correctly
- Ensure API Gateway is running
- Clear browser cache

## File Structure

```
project/
├── frontend/                 # Next.js Frontend
│   ├── src/app/
│   │   ├── page.tsx         # Home page with products
│   │   ├── login/           # Login page
│   │   ├── register/        # Register page
│   │   └── checkout/        # Checkout page
│   └── Dockerfile
├── services/
│   ├── api-gateway/         # Express API Gateway
│   ├── user-service/        # User service with PostgreSQL
│   ├── product-service/     # Product service with MongoDB
│   └── order-service/       # Order service with Stripe
├── docker-compose.yml       # Container orchestration
├── .env                     # Environment variables
└── README.md
```

## Features Implemented

✅ User authentication with JWT
✅ Product catalog with filtering
✅ Shopping cart functionality
✅ Order checkoutProcess
✅ Stripe payment integration
✅ Microservices architecture
✅ Docker containerization
✅ PostgreSQL & MongoDB integration
✅ API Gateway routing
✅ Responsive UI with Tailwind CSS

## Next Steps

1. Add product search and filtering
2. Implement order history
3. Add admin dashboard
4. Implement email notifications
5. Add payment status tracking
6. Implement cart persistence
7. Add product reviews
8. Implement wishlist

## Support
See README.md and RAILWAY_DEPLOYMENT.md for detailed documentation.
