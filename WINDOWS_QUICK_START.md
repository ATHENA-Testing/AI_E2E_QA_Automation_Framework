# Windows Quick Start Guide (5 Minutes)

This guide will get you up and running on Windows in 5 minutes.

## Prerequisites (Install First)

### 1. Node.js
- Download: https://nodejs.org/ (LTS version)
- Run installer and follow setup wizard
- Verify: Open PowerShell and run `node --version`

### 2. pnpm
- Open PowerShell as Administrator
- Run: `npm install -g pnpm`
- Verify: `pnpm --version`

### 3. MySQL (Choose One)

**Option A: MySQL Community Server**
- Download: https://dev.mysql.com/downloads/mysql/
- Install and remember the root password
- Verify: `mysql --version`

**Option B: Docker (Easier)**
- Download: https://www.docker.com/products/docker-desktop
- Install and start Docker
- Run in PowerShell:
```powershell
docker run -d `
  --name mysql-ai-qa `
  -p 3306:3306 `
  -e MYSQL_ROOT_PASSWORD=password `
  -e MYSQL_DATABASE=ai_qa_framework `
  mysql:8.0
```

## Setup (5 Steps)

### Step 1: Extract Project
Extract the zip file to your desired location:
```
C:\Users\YourName\Documents\AI_E2E_Framework
```

### Step 2: Open PowerShell in Project Directory
```powershell
cd C:\Users\YourName\Documents\AI_E2E_Framework\AI_E2E_QA_Automation_Framework
```

### Step 3: Create .env.local File
Copy the example environment file:
```powershell
copy .env.local.example .env.local
```

Edit `.env.local` and add:
```env
VITE_LOCAL_AUTH_ENABLED=true
DATABASE_URL=mysql://root:Sridhar557@localhost:3306/ai_qa_framework
```

### Step 4: Install Dependencies
```powershell
pnpm install
```

Wait 2-3 minutes for installation to complete.

### Step 5: Run Development Server

**Option A: Using PowerShell Script (Recommended)**
```powershell
.\run-dev-windows.ps1
```

**Option B: Manual Command**
```powershell
$env:NODE_ENV = "development"
pnpm dev
```

**Option C: Using npm/pnpm directly**
```powershell
pnpm dev
```

## Access Application

1. Open your browser
2. Go to: `http://localhost:3001`
3. Login with:
   - Username: `Sridhar`
   - Password: `Admin`

## Common Issues & Fixes

### Issue: "DATABASE_URL is required"

**Solution:**
1. Make sure `.env.local` file exists in the project root
2. Check that it contains: `DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework`
3. Verify MySQL is running
4. Restart the dev server

### Issue: "Cannot find module '@shared/const'"

**Solution:**
```powershell
# Delete cache and reinstall
rm -r node_modules
rm pnpm-lock.yaml
pnpm install
pnpm dev
```

### Issue: "Port 3001 already in use"

**Solution:**
```powershell
# Find process using port 3001
netstat -ano | findstr :3001

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or use different port
$env:PORT = 3002
pnpm dev
```

### Issue: "Cannot connect to database"

**Solution:**
1. Verify MySQL is running:
   - **Windows Services:** Press `Win+R`, type `services.msc`, look for MySQL
   - **Docker:** Run `docker ps` to check container status
2. Test connection:
   ```powershell
   mysql -u root -p -e "SELECT 1;"
   ```
3. Create database if needed:
   ```powershell
   mysql -u root -p -e "CREATE DATABASE ai_qa_framework;"
   ```

### Issue: "pnpm: The term 'pnpm' is not recognized"

**Solution:**
1. Close PowerShell completely
2. Reopen PowerShell
3. Run: `npm install -g pnpm` again if needed

## Verify Everything Works

### Run Tests
```powershell
pnpm test
```

All 66 tests should pass.

### Check All Modules
1. Login to application
2. Check sidebar for all 11 modules
3. Click each module to verify it loads

## Next Steps

1. **Read the documentation:**
   - README.md - Feature overview
   - EMAIL_NOTIFICATIONS.md - Email setup
   - BREADCRUMB_NAVIGATION.md - Navigation guide

2. **Explore the modules:**
   - Try Embedding Section
   - Try Ask Your Query
   - Try Prompt Generation
   - Try Test Case Authoring

3. **Customize for your needs:**
   - Modify components
   - Add your own features
   - Integrate with your systems

## Development Commands

```powershell
# Start dev server
pnpm dev

# Run tests
pnpm test

# Type check
pnpm check

# Format code
pnpm format

# Build for production
pnpm build

# Database migrations
pnpm drizzle-kit migrate
```

## Production Deployment

When ready for production:

1. Build the application:
   ```powershell
   pnpm build
   ```

2. Start production server:
   ```powershell
   pnpm start
   ```

3. See SETUP.md for full deployment instructions

## Need Help?

1. Check WINDOWS_SETUP.md for detailed instructions
2. Check WINDOWS_CHECKLIST.md for verification steps
3. Check LOCAL_SETUP_GUIDE.md for troubleshooting
4. Review the code comments in source files

---

**You're all set! Start developing with the AI E2E QA Framework!**
