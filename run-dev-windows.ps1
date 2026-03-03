# Windows PowerShell Script to Run Development Server
# This script sets up the environment and starts the development server

param(
    [switch]$SkipInstall = $false
)

Write-Host "================================" -ForegroundColor Cyan
Write-Host "AI E2E QA Framework - Windows Dev Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env.local exists
if (-not (Test-Path ".env.local")) {
    Write-Host "ERROR: .env.local file not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please create .env.local with the following content:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "VITE_LOCAL_AUTH_ENABLED=true" -ForegroundColor Green
    Write-Host "DATABASE_URL=mysql://root:password@localhost:3306/ai_qa_framework" -ForegroundColor Green
    Write-Host ""
    Write-Host "Then run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ .env.local found" -ForegroundColor Green

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host ""
    Write-Host "Installing dependencies..." -ForegroundColor Cyan
    pnpm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
}

Write-Host "✓ Dependencies installed" -ForegroundColor Green
Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Cyan
Write-Host ""

# Set environment variable for Windows
$env:NODE_ENV = "development"

# Run the development server
pnpm dev
