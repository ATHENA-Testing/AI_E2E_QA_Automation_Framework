# Windows Setup Guide - AI E2E QA Automation Framework

This guide provides step-by-step instructions for setting up the AI E2E QA Automation Framework on Windows machines.

## Quick Start (Automated)

### 1. Run Setup Script

Double-click `setup-windows.bat` in the project root directory. This will automatically:
- Check Node.js and pnpm installation
- Install dependencies
- Create `.env.local` configuration file
- Run database migrations

### 2. Configure Database

Edit `.env.local` and set your database connection:

```env
DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework
VITE_LOCAL_AUTH_ENABLED=true
```

### 3. Start Development Server

Open PowerShell or Command Prompt in the project directory and run:

```bash
pnpm dev
```

### 4. Access Application

Open your browser and navigate to:

```
http://localhost:3001
```

Login with:
- **Username:** Sridhar
- **Password:** Admin

---

## Detailed Setup Instructions

### Prerequisites

#### 1. Install Node.js

1. Download Node.js from https://nodejs.org/
2. Choose the LTS version (18.x or higher)
3. Run the installer and follow the setup wizard
4. Check installation:

```bash
node --version
npm --version
```

#### 2. Install pnpm

Open PowerShell as Administrator and run:

```bash
npm install -g pnpm
```

Verify installation:

```bash
pnpm --version
```

#### 3. Install MySQL

**Option A: MySQL Community Server (Recommended)**

1. Download from https://dev.mysql.com/downloads/mysql/
2. Choose MySQL 8.0 Community Server
3. Run the installer
4. During setup:
   - Choose "Development Default"
   - Set port to 3306
   - Create root password (e.g., "password")
   - Configure MySQL as Windows Service

**Option B: Docker (Easier)**

1. Install Docker Desktop from https://www.docker.com/products/docker-desktop
2. Open PowerShell and run:

```bash
docker run -d `
  --name mysql-ai-qa `
  -p 3306:3306 `
  -e MYSQL_ROOT_PASSWORD=password `
  -e MYSQL_DATABASE=ai_qa_framework `
  mysql:8.0
```

Wait 15-20 seconds for MySQL to start.

### Step 1: Extract Project

Extract the zip file to your desired location:

```
C:\Users\YourName\Documents\AI_E2E_Framework
```

### Step 2: Open Project in Terminal

Open PowerShell or Command Prompt:

```bash
cd C:\Users\YourName\Documents\AI_E2E_Framework\AI_E2E_QA_Automation_Framework
```

### Step 3: Install Dependencies

```bash
pnpm install
```

This will install all required packages (takes 2-3 minutes).

### Step 4: Configure Environment

Copy the example environment file:

```bash
copy .env.local.example .env.local
```

Edit `.env.local` with your configuration:

```env
# ============================================================================
# REQUIRED FOR LOCAL DEVELOPMENT
# ============================================================================

# Enable local authentication (bypass OAuth)
VITE_LOCAL_AUTH_ENABLED=true

# Database URL (adjust password if different)
DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework

# ============================================================================
# OPTIONAL - For Email Notifications
# ============================================================================

# Email Provider (smtp, sendgrid, or gmail)
EMAIL_PROVIDER=smtp

# Gmail SMTP Settings
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM_EMAIL=your-email@gmail.com
SMTP_FROM_NAME=AI QA Framework
```

### Step 5: Create Database

**If using MySQL locally:**

```bash
mysql -u root -p -e "CREATE DATABASE ai_qa_framework;"
```

**If using Docker:**

The database is created automatically.

### Step 6: Run Database Migrations

```bash
pnpm drizzle-kit migrate
```

This creates all necessary tables in the database.

### Step 7: Start Development Server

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

### Step 8: Access Application

Open your browser and go to:

```
http://localhost:3001
```

### Step 9: Login

Use test credentials:
- **Username:** Sridhar
- **Password:** Admin

---

## Troubleshooting

### "pnpm: The term 'pnpm' is not recognized"

**Solution:**
1. Close and reopen PowerShell/Command Prompt
2. If still not working, install pnpm again:

```bash
npm install -g pnpm
```

### "Cannot find module '@shared/const'"

**Solution:**
1. Delete `node_modules` folder
2. Delete `pnpm-lock.yaml` file
3. Run `pnpm install` again
4. Run `pnpm dev`

### "Error: connect ECONNREFUSED 127.0.0.1:3306"

**MySQL Connection Error**

**Solution:**
1. Verify MySQL is running:
   - **Windows Services:** Press `Win+R`, type `services.msc`, look for "MySQL80" (or similar)
   - **Docker:** Run `docker ps` to check if container is running

2. Check DATABASE_URL in `.env.local`:
   ```env
   DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework
   ```

3. Verify credentials:
   ```bash
   mysql -u root -p -e "SELECT 1;"
   ```

### "Port 3001 already in use"

**Solution:**
1. Find process using port 3001:

```bash
netstat -ano | findstr :3001
```

2. Kill the process (replace PID with actual process ID):

```bash
taskkill /PID <PID> /F
```

3. Or use a different port:

```bash
$env:PORT=3002; pnpm dev
```

### "Database migration errors"

**Solution:**
1. Ensure MySQL is running
2. Verify DATABASE_URL is correct
3. Check if database exists:

```bash
mysql -u root -p -e "SHOW DATABASES;"
```

4. If database doesn't exist, create it:

```bash
mysql -u root -p -e "CREATE DATABASE ai_qa_framework;"
```

5. Try migrations again:

```bash
pnpm drizzle-kit migrate
```

### "TypeScript errors in console"

**Solution:**
These are pre-existing template errors and don't affect functionality. The dev server will still work correctly.

To suppress them:
1. Open `vite.config.ts`
2. Find the `server` section
3. Add:

```typescript
server: {
  middlewareMode: true,
  // ... rest of config
}
```

### "Cannot access http://localhost:3001"

**Solution:**
1. Verify dev server is running (check terminal output)
2. Try `http://127.0.0.1:3001` instead
3. Check if port 3001 is blocked by firewall:
   - Open Windows Defender Firewall
   - Click "Allow an app through firewall"
   - Find Node.js and ensure it's allowed

---

## Optional: Setup Email Notifications

### Gmail Setup

1. Enable 2-Factor Authentication on Gmail account
2. Generate App Password:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the generated password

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
AI_E2E_QA_Automation_Framework/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components (11 modules)
│   │   ├── components/    # Reusable UI components
│   │   ├── lib/           # Utilities and hooks
│   │   └── App.tsx        # Main app component
│   └── index.html         # HTML template
├── server/                 # Express backend
│   ├── _core/             # Core infrastructure
│   ├── modules/           # Feature modules (6 modules)
│   ├── services/          # Business logic
│   ├── routers.ts         # tRPC routes
│   └── db.ts              # Database queries
├── drizzle/               # Database schema
│   ├── schema.ts          # Table definitions
│   └── migrations/        # SQL migrations
├── shared/                # Shared types and constants
├── .env.local.example     # Environment template
├── .env.local             # Your local configuration
├── setup-windows.bat      # Windows setup script
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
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
3. Check module-specific documentation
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
