@echo off
REM ============================================================================
REM AI E2E QA Automation Framework - Windows Setup Script
REM ============================================================================
REM This script automates the setup process for Windows machines
REM ============================================================================

setlocal enabledelayedexpansion

echo.
echo ============================================================================
echo AI E2E QA Automation Framework - Windows Setup
echo ============================================================================
echo.

REM Check if Node.js is installed
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please download and install Node.js from https://nodejs.org/
    echo Then restart this script
    pause
    exit /b 1
)
echo ✓ Node.js found: 
node --version

REM Check if pnpm is installed
echo Checking pnpm installation...
pnpm --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: pnpm is not installed globally
    echo Installing pnpm...
    npm install -g pnpm
)
echo ✓ pnpm found: 
pnpm --version

REM Create .env.local from template
echo.
echo Creating .env.local configuration file...
if exist ".env.local" (
    echo .env.local already exists, skipping...
) else (
    if exist ".env.local.example" (
        copy ".env.local.example" ".env.local" >nul
        echo ✓ Created .env.local from template
        echo.
        echo IMPORTANT: Edit .env.local with your configuration:
        echo   - DATABASE_URL: MySQL connection string
        echo   - VITE_LOCAL_AUTH_ENABLED: Set to 'true' for local development
        echo.
    ) else (
        echo ERROR: .env.local.example not found
        pause
        exit /b 1
    )
)

REM Install dependencies
echo.
echo Installing dependencies...
echo This may take 2-3 minutes...
call pnpm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed

REM Check for MySQL
echo.
echo Checking MySQL installation...
mysql --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: MySQL is not installed or not in PATH
    echo.
    echo You have two options:
    echo 1. Install MySQL: https://dev.mysql.com/downloads/mysql/
    echo 2. Use Docker: docker run -d --name mysql-ai-qa -p 3306:3306 -e MYSQL_ROOT_PASSWORD=password -e MYSQL_DATABASE=ai_qa_framework mysql:8.0
    echo.
    echo After setting up MySQL/Docker, run:
    echo   pnpm drizzle-kit migrate
    echo.
) else (
    echo ✓ MySQL found: 
    mysql --version
    
    REM Run migrations
    echo.
    echo Running database migrations...
    call pnpm drizzle-kit migrate
    if errorlevel 1 (
        echo WARNING: Database migration may have failed
        echo Make sure MySQL is running and DATABASE_URL is correct in .env.local
    ) else (
        echo ✓ Database migrations completed
    )
)

REM Summary
echo.
echo ============================================================================
echo Setup Complete!
echo ============================================================================
echo.
echo Next steps:
echo 1. Edit .env.local with your configuration (if not already done)
echo 2. Ensure MySQL is running (or use Docker)
echo 3. Run: pnpm dev
echo 4. Open browser: http://localhost:3001
echo 5. Login with credentials: Sridhar / Admin
echo.
echo For detailed setup instructions, see LOCAL_SETUP_GUIDE.md
echo.
pause
