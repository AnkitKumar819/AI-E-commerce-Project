# AI Products E-Commerce Platform

A complete full-stack microservices e-commerce platform for selling AI products.

## Features

- 🛍️ **Product Catalog**: Browse and search AI products
- 👤 **User Authentication**: Secure registration and login with JWT
- 🛒 **Shopping Cart**: Add products to cart
- 💳 **Payment Processing**: Stripe integration for secure payments
- 📦 **Order Management**: Track orders and history
- 🏗️ **Microservices Architecture**: Scalable backend services
- 🐳 **Docker & Docker Compose**: Easy deployment and development
- 📱 **Responsive Frontend**: Built with Next.js 16 and Tailwind CSS

## Project Structure

```
.
├── frontend/              # Next.js Frontend (Port 3000)
├── services/
│   ├── api-gateway/       # API Gateway (Port 4000)
│   ├── user-service/      # User & Auth Service (Port 4002)
│   ├── product-service/   # Product Catalog (Port 4001)
│   └── order-service/     # Order & Payment Service (Port 4003)
├── docker-compose.yml     # Container orchestration
└── .env                   # Environment variables
```

## Tech Stack

### Frontend
- Next.js 16 with TypeScript
- React 19
- Tailwind CSS 4
- REST API client

### Backend
- Node.js + Express
- PostgreSQL (User & Order data)
- MongoDB (Product data)
- Redis (Caching)
- JWT Authentication
- Stripe Payment Integration

## Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- Stripe Account (for payment processing)

## Getting Started

### With Docker (Recommended)

1. Clone the repository
2. Configure environment variables:
   ```bash
   cp .env.example .env
   # Update .env with your Stripe keys and configuration
   ```

3. Start all services:
   ```bash
   docker-compose up -d
   ```

4. Access the application:
   - Frontend: http://localhost:3000
   - API Gateway: http://localhost:4000
   - Product Service: http://localhost:4001
   - User Service: http://localhost:4002
   - Order Service: http://localhost:4003

### Local Development

1. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **User Service**:
   ```bash
   cd services/user-service
   npm install
   npm run dev
   ```

3. **Product Service**:
   ```bash
   cd services/product-service
   npm install
   npm run dev
   ```

4. **Order Service**:
   ```bash
   cd services/order-service
   npm install
   npm run dev
   ```

5. **API Gateway**:
   ```bash
   cd services/api-gateway
   npm install
   npm run dev
   ```

## API Endpoints

### User Service (`/api/users`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /profile/:id` - Get user profile
- `POST /verify` - Verify JWT token

### Product Service (`/api/products`)
- `GET /` - List all products
- `GET /:id` - Get product details
- `POST /` - Create product (admin)
- `PUT /:id` - Update product (admin)
- `DELETE /:id` - Delete product (admin)

### Order Service (`/api/orders`)
- `POST /checkout` - Place order
- `POST /create-payment-intent` - Create Stripe payment intent
- `GET /:id` - Get order details
- `GET /user/:userId` - Get user orders

## Environment Variables

```env
# Database
DB_USER=admin
DB_PASSWORD=password
DB_HOST=postgres
DB_PORT=5432
DB_NAME=aiproducts

# JWT
JWT_SECRET=your-secret-key

# Stripe
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_key

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

## Deployment on Railway.app

1. Push code to GitHub
2. Connect repository to Railway.app
3. Railway will detect `docker-compose.yml` and deploy all services
4. Set environment variables in Railway dashboard:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_API_URL` (deployed API URL)

5. Services will be available at:
   - Frontend: `yourapp.up.railway.app`
   - API: `yourapp.up.railway.app/api/*`

## Database Initialization

The project automatically initializes databases and creates tables:
- PostgreSQL: User and Order tables
- MongoDB: Product collection with sample data

## Testing

### Test User Registration
```bash
curl -X POST http://localhost:4000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### Test Product Listing
```bash
curl http://localhost:4000/api/products
```

### Test Checkout
```bash
curl -X POST http://localhost:4000/api/orders/checkout \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"items":[],"totalAmount":29.99}'
```

## Architecture

```
┌─────────────┐
│  Browser    │
└──────┬──────┘
       │
┌──────▼──────────────────┐
│  Frontend (Next.js)     │
│  Port 3000              │
└──────┬──────────────────┘
       │
┌──────▼──────────────────┐
│  API Gateway            │
│  Port 4000              │
└──────┬──────────────────┘
       │
   ┌───┴────┬────────┬─────────┐
   │         │        │         │
┌──▼──┐  ┌──▼──┐  ┌──▼──┐  ┌──▼──┐
│User │  │Prod │  │Order│  │Data │
│Svc  │  │Svc  │  │Svc  │  │     │
└──┬──┘  └──┬──┘  └──┬──┘  └─────┘
   │        │        │
   │    ┌───┴────┬───┴───┐
   │    │        │       │
┌──▼────▼──┐  ┌──▼──┐  ┌──▼──┐
│PostgreSQL │  │Mongo│  │Redis│
└───────────┘  └─────┘  └─────┘
```

## Security Notes

⚠️ **Important for Production:**
- Change JWT_SECRET to a strong, random value
- Use environment-specific Stripe keys
- Enable HTTPS/TLS
- Implement rate limiting
- Add authentication middleware for admin endpoints
- Use managed database services instead of self-hosted

## License

MIT License

## Support

For issues or questions, please create an issue on GitHub.
