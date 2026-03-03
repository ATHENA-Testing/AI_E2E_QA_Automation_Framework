# Windows Installation Checklist

Use this checklist to ensure all steps are completed correctly.

## Pre-Installation

- [ ] Download and extract the project zip file
- [ ] Note the project location (e.g., `C:\Users\YourName\Documents\AI_E2E_Framework`)

## Prerequisites Installation

### Node.js

- [ ] Download Node.js LTS from https://nodejs.org/
- [ ] Run the installer
- [ ] Accept the license agreement
- [ ] Choose "Install for all users" (recommended)
- [ ] Keep default installation path
- [ ] Check "Add to PATH"
- [ ] Verify installation:
  ```bash
  node --version
  npm --version
  ```

### pnpm

- [ ] Open PowerShell as Administrator
- [ ] Run: `npm install -g pnpm`
- [ ] Verify installation:
  ```bash
  pnpm --version
  ```

### MySQL

Choose ONE option:

**Option A: MySQL Community Server**
- [ ] Download from https://dev.mysql.com/downloads/mysql/
- [ ] Run installer
- [ ] Choose "Development Default"
- [ ] Set port to 3306
- [ ] Set root password (e.g., "password")
- [ ] Configure as Windows Service
- [ ] Verify installation:
  ```bash
  mysql --version
  ```

**Option B: Docker**
- [ ] Install Docker Desktop from https://www.docker.com/products/docker-desktop
- [ ] Open PowerShell and run:
  ```bash
  docker run -d `
    --name mysql-ai-qa `
    -p 3306:3306 `
    -e MYSQL_ROOT_PASSWORD=password `
    -e MYSQL_DATABASE=ai_qa_framework `
    mysql:8.0
  ```
- [ ] Wait 15-20 seconds
- [ ] Verify: `docker ps`

## Project Setup

### Step 1: Navigate to Project

- [ ] Open PowerShell or Command Prompt
- [ ] Navigate to project directory:
  ```bash
  cd C:\path\to\AI_E2E_QA_Automation_Framework
  ```

### Step 2: Install Dependencies

- [ ] Run: `pnpm install`
- [ ] Wait for completion (2-3 minutes)
- [ ] Verify no errors in output

### Step 3: Configure Environment

- [ ] Copy `.env.local.example` to `.env.local`:
  ```bash
  copy .env.local.example .env.local
  ```
- [ ] Edit `.env.local` with your configuration:
  - [ ] Set `VITE_LOCAL_AUTH_ENABLED=true`
  - [ ] Set `DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework`
  - [ ] (Optional) Configure email settings

### Step 4: Setup Database

- [ ] Create database (if using MySQL locally):
  ```bash
  mysql -u root -p -e "CREATE DATABASE ai_qa_framework;"
  ```
- [ ] Run migrations:
  ```bash
  pnpm drizzle-kit migrate
  ```
- [ ] Verify no errors

## Running the Application

### Start Development Server

- [ ] Run: `pnpm dev`
- [ ] Wait for "Server running on http://localhost:3001/" message
- [ ] Verify no errors in console

### Access Application

- [ ] Open browser
- [ ] Navigate to: `http://localhost:3001`
- [ ] Page should load without errors

### Login

- [ ] Click "Sign In" button
- [ ] Enter username: `Sridhar`
- [ ] Enter password: `Admin`
- [ ] Click "Login"
- [ ] Verify dashboard loads successfully

## Verification

### Check All Modules

- [ ] Dashboard loads with metrics
- [ ] Sidebar shows all 11 modules:
  - [ ] Module 1: Login & Dashboard
  - [ ] Module 2: Embedding Section
  - [ ] Module 3: Ask Your Query
  - [ ] Module 4: Prompt Generation
  - [ ] Module 5: Test Case Authoring
  - [ ] Module 6: Test Script Generator
  - [ ] Module 7: Script Executor
  - [ ] Module 8: Execution Report
  - [ ] Module 9: Git Integration
  - [ ] Module 10: AI PR Review
  - [ ] Module 11: Pipeline Integration
  - [ ] Email Notifications

### Test Navigation

- [ ] Click on each module
- [ ] Verify breadcrumb navigation appears
- [ ] Verify module content loads
- [ ] Click breadcrumb to navigate back

### Run Tests

- [ ] Open new PowerShell window
- [ ] Navigate to project directory
- [ ] Run: `pnpm test`
- [ ] Verify all tests pass (66 tests)

## Troubleshooting

If you encounter issues:

1. [ ] Check WINDOWS_SETUP.md troubleshooting section
2. [ ] Check LOCAL_SETUP_GUIDE.md troubleshooting section
3. [ ] Verify all prerequisites are installed
4. [ ] Verify `.env.local` is configured correctly
5. [ ] Verify MySQL is running
6. [ ] Check console for error messages
7. [ ] Try clearing cache:
   ```bash
   rm -r node_modules
   rm pnpm-lock.yaml
   pnpm install
   pnpm dev
   ```

## Optional: Email Notifications

To enable email notifications:

- [ ] Update `.env.local` with email provider settings
- [ ] Test email sending from Email Notifications module
- [ ] Verify emails are received

## Optional: LLM Integration

To enable AI features:

- [ ] Install Ollama from https://ollama.ai
- [ ] Run: `ollama serve`
- [ ] In another terminal: `ollama pull llama2`
- [ ] Update `.env.local`:
  ```env
  OLLAMA_API_URL=http://localhost:11434
  OLLAMA_MODEL=llama2
  ```

## Success!

- [ ] All steps completed
- [ ] Application running successfully
- [ ] All modules accessible
- [ ] Tests passing
- [ ] Ready to use the framework!

## Next Steps

1. [ ] Read README.md for feature overview
2. [ ] Read EMAIL_NOTIFICATIONS.md for email setup
3. [ ] Read BREADCRUMB_NAVIGATION.md for navigation guide
4. [ ] Explore each module
5. [ ] Customize for your needs

## Support

If you need help:

1. Check the documentation files
2. Review the troubleshooting sections
3. Check the code comments
4. Review the test files for usage examples

---

**Congratulations! Your AI E2E QA Automation Framework is ready to use!**
