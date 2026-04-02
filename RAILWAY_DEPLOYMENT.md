# Railway.app Deployment Guide

## What is Railway?

Railway is a modern deployment platform that simplifies infrastructure, making it easy to build and deploy applications. It supports Docker Compose out of the box, which makes deploying our microservices architecture straightforward.

## Prerequisites

1. GitHub Account (code repository)
2. Railway.app Account (free tier available)
3. Stripe Account (for payment processing)

## Deployment Steps

### 1. Prepare Your Repository

Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: AI Products E-commerce Platform"
git branch -M main
git remote add origin https://github.com/yourusername/ai-products.git
git push -u origin main
```

### 2. Create Railway Project

1. Go to [railway.app](https://railway.app)
2. Click "Create a new project"
3. Select "Deploy from GitHub repo"
4. Authorize GitHub access
5. Select your repository
6. Railway will automatically detect the `docker-compose.yml`

### 3. Configure Environment Variables

In the Railway dashboard:

1. Go to Project Settings
2. Add Environment Variables:
   ```
   NODE_ENV=production
   JWT_SECRET=your-very-secret-key-here-change-this
   STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   NEXT_PUBLIC_API_URL=https://yourapp.up.railway.app
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_public_key
   DB_USER=admin
   DB_PASSWORD=your_secure_password_here
   DB_NAME=aiproducts
   ```

### 4. Wait for Deployment

Rail way will:
- Build all Docker images
- Create PostgreSQL and MongoDB instances
- Deploy all services
- Set up Redis
- Configure networking

Estimated deployment time: 5-10 minutes

### 5. Access Your Application

Your application will be available at:
- Frontend: `https://yourapp.up.railway.app`
- API Gateway: `https://yourapp.up.railway.app/api/*`

Individual services are not exposed publicly; they communicate internally.

### 6. Configure Stripe Webhook

1. Go to Stripe Dashboard → Webhooks
2. Add endpoint: `https://yourapp.up.railway.app/api/orders/webhook`
3. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
4. Copy the Webhook Secret and add to Railway environment variables

### 7. Test Your Deployment

```bash
# Test health check
curl https://yourapp.up.railway.app/api/health

# Test product listing
curl https://yourapp.up.railway.app/api/products

# Test user registration
curl -X POST https://yourapp.up.railway.app/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test"}'
```

## Monitoring and Logs

### View Logs
In Railway Dashboard:
1. Click on a service
2. Open the "Logs" tab
3. Monitor real-time output

### Monitor Performance
- CPU and Memory usage
- Request rates
- Error rates
- Database connections

## Updating Your Application

### Simple Update
```bash
git add .
git commit -m "Update: add new features"
git push origin main
```

Railway will automatically:
1. Pull latest code
2. Rebuild Docker images
3. Redeploy services
4. Zero-downtime updates

### Database Migrations
If you modify database schemas, connect via Railway:
```bash
# Get connection info from Railway dashboard
psql -h <host> -U admin -d aiproducts
```

## Scaling

### Auto-scaling
In Railway Settings:
1. Go to "Deployment"
2. Enable "Auto Deploy"
3. Configure scaling policies

### Manual Scaling
- Increase RAM/CPU for services
- Use managed database tiers
- Add Redis caching

## Cost Estimates (Free Tier)

Railway offers:
- 5GB storage total
- 100GB monthly bandwidth
- Limited compute resources
- Perfect for testing/development

For production:
- Estimated: $10-50/month (depending on traffic)
- Includes database hosting
- Automatic backups

## Troubleshooting

### Services Not Connecting
- Check environment variables
- Verify Docker image builds
- View service logs in dashboard

### Database Connection Issues
- Ensure DB credentials are set
- Wait for database initialization
- Check network configuration

### Performance Issues
- Monitor resource usage
- Increase service RAM
- Enable Redis caching

## Common Issues & Solutions

### Issue: 502 Bad Gateway
**Solution**: 
- Wait for services to fully initialize
- Check service health endpoints
- Review logs for errors

### Issue: Payment Failures
**Solution**:
- Verify Stripe keys are correct
- Check webhook secret configuration
- Use Stripe test cards: 4242 4242 4242 4242

### Issue: Database Connection Timeout
**Solution**:
- Increase database pool size
- Check network policies
- Verify credentials

## Support & Resources

- [Railway Documentation](https://docs.railway.app)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Stripe API Docs](https://stripe.com/docs/api)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)

## Next Steps

1. Set up CI/CD with GitHub Actions
2. Implement automated testing
3. Add APM monitoring
4. Set up error tracking (Sentry)
5. Configure backups and disaster recovery

---

Your application is now live! 🎉
