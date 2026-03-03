# Setup and Deployment Guide - AI E2E Testing Framework

Complete guide for setting up the development environment, configuring the application, and deploying to production.

## Table of Contents

1. [Development Setup](#development-setup)
2. [Configuration](#configuration)
3. [Database Setup](#database-setup)
4. [Running the Application](#running-the-application)
5. [Production Deployment](#production-deployment)
6. [Docker Deployment](#docker-deployment)
7. [Troubleshooting](#troubleshooting)

---

## Development Setup

### Prerequisites

Ensure you have the following installed on your system:

- **Node.js**: 22.13.0 or later (download from [nodejs.org](https://nodejs.org/))
- **pnpm**: 10.4.1 or later (install with `npm install -g pnpm`)
- **MySQL**: 8.0 or later (download from [mysql.com](https://www.mysql.com/downloads/))
- **Git**: For version control (download from [git-scm.com](https://git-scm.com/))

### Step 1: Clone the Repository

```bash
git clone https://github.com/ATHENA-Testing/AI_E2E_Framework.git
cd ai_e2e_framework_react
```

### Step 2: Install Dependencies

```bash
pnpm install
```

This command installs all dependencies listed in `package.json` for both frontend and backend.

### Step 3: Create Environment File

Create a `.env` file in the project root with the following variables:

```bash
# Database Configuration
DATABASE_URL=mysql://user:password@localhost:3306/ai_e2e_framework

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
VITE_APP_ID=your-manus-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Owner Information
OWNER_NAME=Your Name
OWNER_OPEN_ID=your-open-id

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your-backend-api-key
VITE_FRONTEND_FORGE_API_KEY=your-frontend-api-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im

# Analytics (Optional)
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=your-website-id

# App Branding
VITE_APP_TITLE=AI E2E Framework
VITE_APP_LOGO=https://example.com/logo.png
```

### Step 4: Set Up MySQL Database

Create a new MySQL database for the application:

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE ai_e2e_framework CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Create user (optional but recommended)
CREATE USER 'ai_e2e_user'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON ai_e2e_framework.* TO 'ai_e2e_user'@'localhost';
FLUSH PRIVILEGES;

# Exit MySQL
EXIT;
```

Update the `DATABASE_URL` in your `.env` file:

```bash
DATABASE_URL=mysql://ai_e2e_user:secure_password@localhost:3306/ai_e2e_framework
```

---

## Configuration

### Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | MySQL connection string |
| `JWT_SECRET` | Yes | Secret key for JWT signing |
| `VITE_APP_ID` | Yes | Manus OAuth application ID |
| `OAUTH_SERVER_URL` | Yes | Manus OAuth server URL |
| `VITE_OAUTH_PORTAL_URL` | Yes | Manus login portal URL |
| `OWNER_NAME` | Yes | Project owner name |
| `OWNER_OPEN_ID` | Yes | Project owner's Manus open ID |
| `BUILT_IN_FORGE_API_URL` | Yes | Manus API base URL |
| `BUILT_IN_FORGE_API_KEY` | Yes | Backend API key |
| `VITE_FRONTEND_FORGE_API_KEY` | Yes | Frontend API key |
| `VITE_FRONTEND_FORGE_API_URL` | Yes | Frontend API URL |
| `VITE_ANALYTICS_ENDPOINT` | No | Analytics service endpoint |
| `VITE_ANALYTICS_WEBSITE_ID` | No | Analytics website ID |
| `VITE_APP_TITLE` | No | Application title |
| `VITE_APP_LOGO` | No | Application logo URL |

### Obtaining Manus Credentials

1. **Create Manus Account**: Visit [manus.im](https://manus.im) and sign up
2. **Create Application**: In the Manus dashboard, create a new application
3. **Get Credentials**: Copy the application ID and API keys
4. **Configure OAuth**: Set the OAuth callback URL to `http://localhost:3000/api/oauth/callback` for development

---

## Database Setup

### Generate Database Migrations

The database schema is defined in `drizzle/schema.ts`. To generate migrations:

```bash
pnpm drizzle-kit generate
```

This creates SQL migration files in `drizzle/migrations/`.

### Apply Migrations

```bash
pnpm drizzle-kit migrate
```

This applies all pending migrations to your MySQL database.

### Verify Database Setup

```bash
# Connect to MySQL and verify tables
mysql -u ai_e2e_user -p ai_e2e_framework

# List tables
SHOW TABLES;

# Verify schema
DESCRIBE users;
DESCRIBE embeddings;
DESCRIBE testCases;
```

### Database Tables

The application creates the following tables:

| Table | Purpose |
|-------|---------|
| `users` | User accounts and authentication |
| `embeddings` | Document embeddings for RAG |
| `testCases` | Test case definitions |
| `testScripts` | Generated test scripts |
| `executionRecords` | Test execution history |
| `executionReports` | Generated reports |
| `jiraConfigs` | JIRA integration settings |
| `gitConfigs` | Git repository configurations |
| `prReviews` | PR review results |
| `cicdConfigs` | CI/CD pipeline configurations |

---

## Running the Application

### Development Mode

Start the development server with hot module replacement:

```bash
pnpm dev
```

The application will be available at:
- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:3000 (Express server)

### Building for Production

Create optimized production builds:

```bash
# Build frontend
pnpm build

# Build backend
pnpm build
```

This generates:
- `dist/` - Bundled backend code
- `client/dist/` - Optimized frontend assets

### Running Production Build

```bash
pnpm start
```

The application will run on http://localhost:3000

### Running Tests

Execute the test suite:

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run specific test file
pnpm test server/api.test.ts
```

---

## Production Deployment

### Pre-Deployment Checklist

Before deploying to production, ensure:

- [ ] All tests pass (`pnpm test`)
- [ ] No TypeScript errors (`pnpm check`)
- [ ] Environment variables are set correctly
- [ ] Database is backed up
- [ ] SSL certificates are configured
- [ ] Firewall rules are updated

### Manus Hosting (Recommended)

The easiest way to deploy is using Manus built-in hosting:

1. **Create Checkpoint**: Save your current state
   ```bash
   # This is done through the Manus UI
   ```

2. **Publish**: Click the Publish button in the Manus dashboard

3. **Configure Domain**: Set up custom domain in Settings → Domains

4. **Enable SSL**: Automatic SSL certificates are provided

### Traditional Hosting

For deploying to external hosting providers:

#### Step 1: Prepare Production Build

```bash
# Install dependencies
pnpm install --prod

# Build application
pnpm build

# Test production build locally
pnpm start
```

#### Step 2: Set Production Environment Variables

Create a production `.env` file with:

```bash
NODE_ENV=production
DATABASE_URL=mysql://prod_user:prod_password@prod_host:3306/ai_e2e_framework
JWT_SECRET=production-secret-key-change-this
# ... other variables
```

#### Step 3: Deploy Backend

**Option A: Railway**

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up
```

**Option B: Render**

```bash
# Connect GitHub repository to Render
# Set environment variables in Render dashboard
# Deploy from GitHub
```

**Option C: Traditional VPS**

```bash
# Upload files to server
scp -r dist/* user@server:/app/

# Install dependencies on server
ssh user@server "cd /app && npm install --prod"

# Start application with PM2
ssh user@server "pm2 start dist/index.js --name ai-e2e-framework"
```

#### Step 4: Deploy Frontend

**Option A: Vercel**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel deploy client/dist
```

**Option B: Netlify**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=client/dist
```

**Option C: CDN (CloudFlare, AWS S3)**

```bash
# Upload frontend build to CDN
aws s3 sync client/dist s3://your-bucket-name --delete
```

#### Step 5: Configure Database

For production, use a managed database service:

- **AWS RDS**: https://aws.amazon.com/rds/
- **Google Cloud SQL**: https://cloud.google.com/sql
- **Azure Database**: https://azure.microsoft.com/services/mysql/
- **DigitalOcean Managed Databases**: https://www.digitalocean.com/products/managed-databases/

### Environment Configuration for Production

```bash
# Security
JWT_SECRET=<generate-strong-random-key>
NODE_ENV=production

# Database (use managed service)
DATABASE_URL=mysql://prod_user:strong_password@prod_db_host:3306/ai_e2e_framework

# HTTPS/SSL
PROTOCOL=https
PORT=443

# CORS
CORS_ORIGIN=https://yourdomain.com

# Logging
LOG_LEVEL=info

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100
```

---

## Docker Deployment

### Create Dockerfile

```dockerfile
# Build stage
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build

# Runtime stage
FROM node:22-alpine
WORKDIR /app
COPY package*.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --prod
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/client/dist ./client/dist

EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=mysql://user:password@db:3306/ai_e2e_framework
      - JWT_SECRET=${JWT_SECRET}
      - VITE_APP_ID=${VITE_APP_ID}
      # ... other environment variables
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: mysql:8.0
    environment:
      - MYSQL_DATABASE=ai_e2e_framework
      - MYSQL_USER=user
      - MYSQL_PASSWORD=password
      - MYSQL_ROOT_PASSWORD=root_password
    volumes:
      - db_data:/var/lib/mysql
    restart: unless-stopped

volumes:
  db_data:
```

### Build and Run Docker Image

```bash
# Build image
docker build -t ai-e2e-framework:latest .

# Run container
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL="mysql://user:password@db:3306/ai_e2e_framework" \
  -e JWT_SECRET="your-secret" \
  --name ai-e2e-framework \
  ai-e2e-framework:latest

# Using docker-compose
docker-compose up -d
```

---

## Monitoring and Maintenance

### Health Checks

Monitor application health:

```bash
# Check if application is running
curl http://localhost:3000/health

# Check database connection
curl http://localhost:3000/api/health/db
```

### Logs

View application logs:

```bash
# Docker logs
docker logs ai-e2e-framework

# PM2 logs
pm2 logs ai-e2e-framework

# Application logs directory
tail -f logs/app.log
```

### Database Backups

Regular backups are essential:

```bash
# MySQL backup
mysqldump -u user -p ai_e2e_framework > backup_$(date +%Y%m%d).sql

# Restore from backup
mysql -u user -p ai_e2e_framework < backup_20260221.sql
```

### Performance Monitoring

Monitor key metrics:

- **CPU Usage**: Should be < 70% under normal load
- **Memory Usage**: Should be < 80% of available RAM
- **Database Connections**: Should be < 80 of max connections
- **Response Time**: Should be < 200ms for 95th percentile

---

## Troubleshooting

### Common Issues

#### Issue: Database Connection Failed

**Error**: `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Solution**:
1. Verify MySQL is running: `mysql -u root -p`
2. Check `DATABASE_URL` in `.env` file
3. Verify database exists: `SHOW DATABASES;`
4. Check user permissions: `SHOW GRANTS FOR 'user'@'localhost';`

#### Issue: Port Already in Use

**Error**: `Error: listen EADDRINUSE :::3000`

**Solution**:
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 pnpm dev
```

#### Issue: OAuth Callback Fails

**Error**: `Invalid redirect_uri`

**Solution**:
1. Verify callback URL in Manus dashboard matches: `http://localhost:3000/api/oauth/callback`
2. For production, use HTTPS: `https://yourdomain.com/api/oauth/callback`
3. Ensure `VITE_APP_ID` is correct in `.env`

#### Issue: Build Fails

**Error**: `TypeScript compilation error`

**Solution**:
```bash
# Check for TypeScript errors
pnpm check

# Fix errors
pnpm format

# Try clean build
rm -rf node_modules dist
pnpm install
pnpm build
```

#### Issue: Tests Fail

**Error**: `Test failed: Cannot find module`

**Solution**:
```bash
# Reinstall dependencies
pnpm install

# Clear test cache
pnpm test --clearCache

# Run tests again
pnpm test
```

### Getting Help

If you encounter issues:

1. **Check Logs**: Review application logs for error messages
2. **GitHub Issues**: Search existing issues or create a new one
3. **Documentation**: Review relevant documentation files
4. **Community**: Ask in the project's community channels

---

## Performance Optimization

### Frontend Optimization

1. **Enable Gzip Compression**:
   ```nginx
   gzip on;
   gzip_types text/plain text/css text/javascript application/json;
   ```

2. **Set Cache Headers**:
   ```nginx
   location ~* \.(js|css|png|jpg)$ {
     expires 1y;
     add_header Cache-Control "public, immutable";
   }
   ```

3. **Use CDN**: Serve static assets from a CDN for faster delivery

### Backend Optimization

1. **Enable Database Connection Pooling**:
   ```typescript
   const pool = mysql.createPool({
     connectionLimit: 10,
     host: process.env.DB_HOST,
     user: process.env.DB_USER,
     password: process.env.DB_PASSWORD,
     database: process.env.DB_NAME
   });
   ```

2. **Implement Caching**:
   ```typescript
   import Redis from 'redis';
   const cache = Redis.createClient();
   ```

3. **Use Load Balancing**: Distribute traffic across multiple instances

---

## Security Hardening

### Before Production Deployment

1. **Change Default Secrets**:
   ```bash
   JWT_SECRET=<generate-with-openssl-rand-hex-32>
   ```

2. **Enable HTTPS**: Use SSL/TLS certificates
3. **Set Security Headers**:
   ```typescript
   app.use(helmet());
   ```

4. **Enable CORS Properly**:
   ```typescript
   app.use(cors({
     origin: process.env.CORS_ORIGIN,
     credentials: true
   }));
   ```

5. **Rate Limiting**:
   ```typescript
   import rateLimit from 'express-rate-limit';
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   app.use(limiter);
   ```

---

**For more information, see the main [README.md](../README.md) and [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**
