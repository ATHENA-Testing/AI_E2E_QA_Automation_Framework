# Local Development Setup Guide

This guide will help you set up the AI E2E QA Automation Framework for local development without requiring Manus OAuth credentials.

## Quick Start (5 Minutes)

### 1. Copy Environment File

```bash
cp .env.local.example .env.local
```

### 2. Configure Local Authentication

Edit `.env.local` and set:

```env
# Enable local development authentication (bypass OAuth)
VITE_LOCAL_AUTH_ENABLED=true

# Test credentials
VITE_LOCAL_TEST_USERNAME=Sridhar
VITE_LOCAL_TEST_PASSWORD=Admin

# Database (use local MySQL)
DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework
```

### 3. Setup Database

**Option A: Using Docker (Recommended)**

```bash
# Start MySQL container
docker run -d \
  --name mysql-ai-qa \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=ai_qa_framework \
  mysql:8.0

# Wait for MySQL to start (10-15 seconds)
sleep 15

# Run migrations
pnpm drizzle-kit migrate
```

**Option B: Using Local MySQL**

```bash
# Create database
mysql -u root -p -e "CREATE DATABASE ai_qa_framework;"

# Run migrations
pnpm drizzle-kit migrate
```

### 4. Install Dependencies

```bash
pnpm install
```

### 5. Start Development Server

```bash
pnpm dev
```

The application will start on `http://localhost:3001`

### 6. Login with Test Credentials

- **Username:** `Sridhar`
- **Password:** `Admin`

---

## Detailed Setup Instructions

### Prerequisites

- Node.js 18+ (check with `node --version`)
- pnpm 9+ (check with `pnpm --version`)
- MySQL 8.0+ (local or Docker)
- Git

### Step 1: Clone or Extract Project

```bash
cd /path/to/ai_qa_framework
```

### Step 2: Install Dependencies

```bash
pnpm install
```

This will install all required packages including:
- React 19 + Vite
- Express 4 + tRPC
- Drizzle ORM
- And 100+ other dependencies

### Step 3: Database Setup

#### Option A: Docker (Easiest)

```bash
# Start MySQL
docker run -d \
  --name mysql-ai-qa \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=ai_qa_framework \
  mysql:8.0

# Verify MySQL is running
docker logs mysql-ai-qa
```

#### Option B: Local MySQL Installation

**macOS (using Homebrew):**
```bash
brew install mysql
brew services start mysql
mysql -u root -e "CREATE DATABASE ai_qa_framework;"
```

**Ubuntu/Debian:**
```bash
sudo apt-get install mysql-server
sudo mysql -u root -e "CREATE DATABASE ai_qa_framework;"
```

**Windows:**
- Download MySQL from https://dev.mysql.com/downloads/mysql/
- Install and follow the setup wizard
- Create database: `mysql -u root -p -e "CREATE DATABASE ai_qa_framework;"`

### Step 4: Environment Configuration

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your configuration:

```env
# ============================================================================
# REQUIRED FOR LOCAL DEVELOPMENT
# ============================================================================

# Enable local authentication (bypass OAuth)
VITE_LOCAL_AUTH_ENABLED=true

# Database URL
DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework

# ============================================================================
# OPTIONAL - For Email Notifications
# ============================================================================

# Email Provider (smtp, sendgrid, or gmail)
EMAIL_PROVIDER=smtp

# SMTP Settings (for Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM_EMAIL=your-email@gmail.com
SMTP_FROM_NAME=AI QA Framework

# ============================================================================
# OPTIONAL - For LLM Integration
# ============================================================================

# Ollama Server (if you want to use local LLM)
OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=llama2

# ChromaDB Server (if you want to use local vector DB)
CHROMADB_URL=http://localhost:8000
```

### Step 5: Run Database Migrations

```bash
# Generate migrations (if needed)
pnpm drizzle-kit generate

# Apply migrations
pnpm drizzle-kit migrate
```

### Step 6: Start Development Server

```bash
pnpm dev
```

You should see output like:
```
> ai_qa_framework@1.0.0 dev
> NODE_ENV=development tsx watch server/_core/index.ts

[OAuth] Initialized with baseURL: https://api.manus.im
[Auth] Local authentication enabled (development mode)
Server running on http://localhost:3001/
```

### Step 7: Access Application

Open your browser and navigate to:

```
http://localhost:3001
```

### Step 8: Login

Use the test credentials:

- **Username:** `Sridhar`
- **Password:** `Admin`

---

## Troubleshooting

### "Cannot connect to database"

**Error:** `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Solution:**
1. Verify MySQL is running: `mysql -u root -p -e "SELECT 1;"`
2. Check DATABASE_URL in `.env.local`
3. Ensure database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### "Port 3001 already in use"

**Error:** `Error: listen EADDRINUSE: address already in use :::3001`

**Solution:**
```bash
# Find process using port 3001
lsof -i :3001

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=3002 pnpm dev
```

### "Missing environment variables"

**Error:** `Error: Missing required environment variable: DATABASE_URL`

**Solution:**
1. Copy `.env.local.example` to `.env.local`
2. Fill in all required variables
3. Restart the dev server

### "OAuth redirect error"

**Error:** `Site can't be reached` when clicking Sign In

**Solution:**
1. Ensure `VITE_LOCAL_AUTH_ENABLED=true` in `.env.local`
2. Restart the dev server: `pnpm dev`
3. Try logging in again

### "TypeScript errors"

**Error:** `Found 69 errors` in console

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Restart dev server
pnpm dev
```

### "Database migration errors"

**Error:** `Error: ENOENT: no such file or directory`

**Solution:**
```bash
# Ensure migrations are generated
pnpm drizzle-kit generate

# Then apply them
pnpm drizzle-kit migrate

# If still failing, check database connection
mysql -u root -p ai_qa_framework
```

---

## Optional: Setup LLM Integration

### Install and Run Ollama (Optional)

For full AI capabilities, install Ollama for local LLM:

```bash
# Install Ollama from https://ollama.ai

# Start Ollama
ollama serve

# In another terminal, pull a model
ollama pull llama2

# Update .env.local
OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=llama2
```

### Setup ChromaDB (Optional)

For vector database:

```bash
# Install ChromaDB
pip install chromadb

# Start ChromaDB server
chroma run --host localhost --port 8000

# Update .env.local
CHROMADB_URL=http://localhost:8000
```

---

## Optional: Setup Email Notifications

### Gmail Setup

1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Update `.env.local`:

```env
EMAIL_PROVIDER=smtp
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM_EMAIL=your-email@gmail.com
SMTP_FROM_NAME=AI QA Framework
```

### SendGrid Setup

1. Create SendGrid account: https://sendgrid.com
2. Generate API key from Settings > API Keys
3. Update `.env.local`:

```env
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=your-api-key
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
```

---

## Development Commands

```bash
# Start development server
pnpm dev

# Run tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Type check
pnpm check

# Format code
pnpm format

# Generate database migrations
pnpm drizzle-kit generate

# Apply database migrations
pnpm drizzle-kit migrate

# Build for production
pnpm build

# Start production server
pnpm start
```

---

## Project Structure

```
ai_qa_framework/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components (modules)
│   │   ├── components/    # Reusable UI components
│   │   ├── lib/           # Utilities and hooks
│   │   └── App.tsx        # Main app component
│   └── index.html         # HTML template
├── server/                 # Express backend
│   ├── _core/             # Core infrastructure
│   ├── modules/           # Feature modules
│   ├── services/          # Business logic
│   ├── routers.ts         # tRPC routes
│   └── db.ts              # Database queries
├── drizzle/               # Database schema
│   ├── schema.ts          # Table definitions
│   └── migrations/        # SQL migrations
├── shared/                # Shared types and constants
├── .env.local.example     # Environment template
├── .env.local             # Your local configuration (create from template)
├── package.json           # Dependencies
└── README.md              # Documentation
```

---

## Next Steps

1. **Explore the Dashboard** - Check out all 11 modules
2. **Try the Critical Modules** - Test Embedding, Query, Prompt, Test Cases
3. **Read the Documentation** - Check README.md and module-specific guides
4. **Run Tests** - Execute `pnpm test` to verify everything works
5. **Customize** - Modify components and add your own features

---

## Support

For issues or questions:

1. Check the troubleshooting section above
2. Review the main README.md
3. Check module-specific documentation (EMAIL_NOTIFICATIONS.md, BREADCRUMB_NAVIGATION.md)
4. Review the code comments in source files

---

## Production Deployment

When ready for production:

1. Remove `VITE_LOCAL_AUTH_ENABLED=true`
2. Configure proper Manus OAuth credentials
3. Use a production database (AWS RDS, etc.)
4. Set up proper email service (SendGrid, AWS SES, etc.)
5. Deploy using `pnpm build && pnpm start`

See SETUP.md for production deployment instructions.
