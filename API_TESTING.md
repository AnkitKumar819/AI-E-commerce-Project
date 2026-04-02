# API Testing Guide

This guide provides curl commands to test all endpoints in the AI Products Platform.

## Base URLs

**Local Development:**
```
API_URL=http://localhost:4000
```

**Railway Production:**
```
API_URL=https://yourapp.up.railway.app
```

---

## 🔐 User Service Tests

### 1. Register New User
```bash
curl -X POST http://localhost:4000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!",
    "name": "John Doe"
  }'

# Expected Response:
# {
#   "token": "eyJhbGciOiJIUzI1NiIs...",
#   "user": {
#     "id": 1,
#     "email": "john@example.com",
#     "name": "John Doe"
#   }
# }
```

### 2. Login User
```bash
curl -X POST http://localhost:4000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'

# Expected Response:
# {
#   "token": "eyJhbGciOiJIUzI1NiIs...",
#   "user": {
#     "id": 1,
#     "email": "john@example.com",
#     "name": "John Doe"
#   }
# }
```

### 3. Get User Profile
```bash
# Replace TOKEN with actual JWT token from login
curl -X GET http://localhost:4000/api/users/profile/1 \
  -H "Authorization: Bearer TOKEN"

# Expected Response:
# {
#   "id": 1,
#   "email": "john@example.com",
#   "name": "John Doe",
#   "created_at": "2024-04-02T10:00:00Z"
# }
```

### 4. Verify Token
```bash
curl -X POST http://localhost:4000/api/users/verify \
  -H "Authorization: Bearer TOKEN"

# Expected Response:
# {
#   "valid": true,
#   "user": {
#     "userId": 1,
#     "email": "john@example.com"
#   }
# }
```

---

## 📦 Product Service Tests

### 1. Get All Products
```bash
curl -X GET http://localhost:4000/api/products

# Expected Response:
# [
#   {
#     "_id": "507f1f77bcf86cd799439011",
#     "name": "AI Writing Assistant",
#     "description": "Advanced AI-powered writing assistance",
#     "price": 15.99,
#     "category": "Writing",
#     "stock": 100,
#     "image": "https://...",
#     "createdAt": "2024-04-02T10:00:00Z"
#   },
#   ...
# ]
```

### 2. Get Product by ID
```bash
# Replace PRODUCT_ID with actual product ID
curl -X GET http://localhost:4000/api/products/507f1f77bcf86cd799439011

# Expected Response:
# {
#   "_id": "507f1f77bcf86cd799439011",
#   "name": "AI Writing Assistant",
#   "description": "Advanced AI-powered writing assistance",
#   "price": 15.99,
#   "category": "Writing",
#   "stock": 100,
#   "image": "https://...",
#   "createdAt": "2024-04-02T10:00:00Z"
# }
```

### 3. Create Product (Admin)
```bash
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New AI Tool",
    "description": "Powerful AI solution",
    "price": 49.99,
    "category": "Development",
    "stock": 50,
    "image": "https://example.com/image.jpg"
  }'

# Expected Response:
# {
#   "_id": "507f1f77bcf86cd799439012",
#   "name": "New AI Tool",
#   "description": "Powerful AI solution",
#   "price": 49.99,
#   "category": "Development",
#   "stock": 50,
#   "image": "https://example.com/image.jpg",
#   "createdAt": "2024-04-02T10:00:00Z"
# }
```

### 4. Update Product
```bash
curl -X PUT http://localhost:4000/api/products/507f1f77bcf86cd799439012 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 39.99,
    "stock": 75
  }'

# Expected Response: Updated product object
```

### 5. Delete Product
```bash
curl -X DELETE http://localhost:4000/api/products/507f1f77bcf86cd799439012

# Expected Response:
# {
#   "message": "Product deleted",
#   "product": { ...product object... }
# }
```

---

## 🛒 Order Service Tests

### 1. Create Payment Intent
```bash
curl -X POST http://localhost:4000/api/orders/create-payment-intent \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 79.98,
    "currency": "usd",
    "userId": 1,
    "items": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "AI Writing Assistant",
        "price": 15.99
      }
    ]
  }'

# Expected Response:
# {
#   "clientSecret": "pi_1234567890_secret_1234567890",
#   "paymentIntentId": "pi_1234567890"
# }
```

### 2. Create Order (Checkout)
```bash
curl -X POST http://localhost:4000/api/orders/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "items": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "AI Writing Assistant",
        "price": 15.99
      }
    ],
    "totalAmount": 15.99,
    "stripePaymentIntentId": "pi_1234567890"
  }'

# Expected Response:
# {
#   "success": true,
#   "orderId": 1,
#   "order": {
#     "id": 1,
#     "user_id": 1,
#     "items": [...],
#     "total_amount": 15.99,
#     "stripe_payment_id": "pi_1234567890",
#     "status": "completed",
#     "created_at": "2024-04-02T10:00:00Z"
#   }
# }
```

### 3. Get Order by ID
```bash
curl -X GET http://localhost:4000/api/orders/1

# Expected Response:
# {
#   "id": 1,
#   "user_id": 1,
#   "items": [...],
#   "total_amount": 15.99,
#   "stripe_payment_id": "pi_1234567890",
#   "status": "completed",
#   "created_at": "2024-04-02T10:00:00Z"
# }
```

### 4. Get User Orders
```bash
curl -X GET http://localhost:4000/api/orders/user/1

# Expected Response:
# [
#   {
#     "id": 1,
#     "user_id": 1,
#     "items": [...],
#     "total_amount": 15.99,
#     "status": "completed",
#     "created_at": "2024-04-02T10:00:00Z"
#   },
#   ...
# ]
```

---

## 🏥 Health Check Tests

### User Service Health
```bash
curl http://localhost:4000/api/users/health

# Expected Response:
# { "status": "OK", "service": "User Service" }
```

### Product Service Health
```bash
curl http://localhost:4000/api/products/health

# Expected Response:
# { "status": "OK", "service": "Product Service" }
```

### Order Service Health
```bash
curl http://localhost:4000/api/orders/health

# Expected Response:
# { "status": "OK", "service": "Order Service" }
```

### API Gateway Health
```bash
curl http://localhost:4000/health

# Expected Response:
# { "status": "OK", "service": "API Gateway" }
```

---

## 🧪 Complete Test Workflow

Here's a complete user journey to test:

```bash
# 1. Register
REGISTER_RESPONSE=$(curl -s -X POST http://localhost:4000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"testuser@example.com","password":"Test123!","name":"Test User"}')

echo "1. Registration Response:"
echo $REGISTER_RESPONSE | jq .

# Extract token
TOKEN=$(echo $REGISTER_RESPONSE | jq -r '.token')
USER_ID=$(echo $REGISTER_RESPONSE | jq -r '.user.id')

# 2. Get Products
echo -e "\n2. Products:"
curl -s http://localhost:4000/api/products | jq .

# 3. Get User Profile
echo -e "\n3. User Profile:"
curl -s -X GET http://localhost:4000/api/users/profile/$USER_ID | jq .

# 4. Create Payment Intent
echo -e "\n4. Payment Intent:"
PAYMENT_RESPONSE=$(curl -s -X POST http://localhost:4000/api/orders/create-payment-intent \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 15.99,
    "userId": '$USER_ID',
    "items": [{"name":"AI Tool","price":15.99}]
  }')

echo $PAYMENT_RESPONSE | jq .

# 5. Create Order
echo -e "\n5. Create Order:"
curl -s -X POST http://localhost:4000/api/orders/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "userId": '$USER_ID',
    "items": [{"name":"AI Tool","price":15.99}],
    "totalAmount": 15.99
  }' | jq .

# 6. Get User Orders
echo -e "\n6. User Orders:"
curl -s http://localhost:4000/api/orders/user/$USER_ID | jq .
```

---

## 🔧 Using Postman

Import this collection JSON into Postman:

```json
{
  "info": {
    "name": "AI Products API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Users",
      "item": [
        {"name": "Register", "request": {"method": "POST", "url": "{{base_url}}/api/users/register"}},
        {"name": "Login", "request": {"method": "POST", "url": "{{base_url}}/api/users/login"}},
        {"name": "Profile", "request": {"method": "GET", "url": "{{base_url}}/api/users/profile/:id"}},
        {"name": "Verify", "request": {"method": "POST", "url": "{{base_url}}/api/users/verify"}}
      ]
    },
    {
      "name": "Products",
      "item": [
        {"name": "List", "request": {"method": "GET", "url": "{{base_url}}/api/products"}},
        {"name": "Get One", "request": {"method": "GET", "url": "{{base_url}}/api/products/:id"}},
        {"name": "Create", "request": {"method": "POST", "url": "{{base_url}}/api/products"}},
        {"name": "Update", "request": {"method": "PUT", "url": "{{base_url}}/api/products/:id"}},
        {"name": "Delete", "request": {"method": "DELETE", "url": "{{base_url}}/api/products/:id"}}
      ]
    },
    {
      "name": "Orders",
      "item": [
        {"name": "Create", "request": {"method": "POST", "url": "{{base_url}}/api/orders/checkout"}},
        {"name": "Payment Intent", "request": {"method": "POST", "url": "{{base_url}}/api/orders/create-payment-intent"}},
        {"name": "Get", "request": {"method": "GET", "url": "{{base_url}}/api/orders/:id"}},
        {"name": "User Orders", "request": {"method": "GET", "url": "{{base_url}}/api/orders/user/:userId"}}
      ]
    }
  ],
  "variable": [
    {"key": "base_url", "value": "http://localhost:4000"}
  ]
}
```

---

## ✅ Expected Responses Summary

| Endpoint | Method | Status | Content |
|----------|--------|--------|---------|
| /api/users/register | POST | 201 | { token, user } |
| /api/users/login | POST | 200 | { token, user } |
| /api/users/profile/:id | GET | 200 | user object |
| /api/users/verify | POST | 200 | { valid, user } |
| /api/products | GET | 200 | array of products |
| /api/products/:id | GET | 200 | single product |
| /api/products | POST | 201 | created product |
| /api/products/:id | PUT | 200 | updated product |
| /api/products/:id | DELETE | 200 | { message, product } |
| /api/orders/checkout | POST | 201 | { success, orderId, order } |
| /api/orders/:id | GET | 200 | order object |
| /api/orders/user/:userId | GET | 200 | array of orders |

---

## 🐛 Common Test Errors

### Error: "Service not running"
- Ensure Docker Compose is running: `docker-compose up -d`
- Check service logs: `docker-compose logs <service-name>`

### Error: "Database connection failed"
- Wait 10 seconds after starting services
- Verify PostgreSQL and MongoDB are running
- Check environment variables are correct

### Error: "Invalid token"
- Use token from register/login response
- Ensure token is passed in Authorization header
- Check token hasn't expired

### Error: "Product not found"
- Verify MongoDB is running
- Wait for sample data to be inserted (2-3 seconds)
- Check product ID is correct (MongoDB ObjectId format)

---

This guide provides comprehensive testing for all API endpoints!
