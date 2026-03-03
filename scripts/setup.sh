#!/bin/bash

# AI E2E Framework Setup Script
# This script sets up the development environment

set -e

echo "🚀 AI E2E Framework Setup"
echo "========================="
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "✗ Node.js is not installed. Please install Node.js 22+"
    exit 1
fi
NODE_VERSION=$(node -v)
echo "  Found: $NODE_VERSION"

# Check pnpm
echo "✓ Checking pnpm..."
if ! command -v pnpm &> /dev/null; then
    echo "  Installing pnpm..."
    npm install -g pnpm
fi
PNPM_VERSION=$(pnpm -v)
echo "  Found: $PNPM_VERSION"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
pnpm install --frozen-lockfile

# Setup environment
echo ""
echo "⚙️  Setting up environment..."
if [ ! -f .env.local ]; then
    echo "  Creating .env.local from template..."
    cp docs/ENVIRONMENT_CONFIGURATION.md .env.local.example
    echo "  ⚠️  Please configure .env.local with your settings"
else
    echo "  .env.local already exists"
fi

# Database setup
echo ""
echo "🗄️  Setting up database..."
if command -v mysql &> /dev/null; then
    echo "  MySQL found, ready for migrations"
else
    echo "  ⚠️  MySQL not found. Install MySQL or use Docker:"
    echo "     docker-compose up -d db"
fi

# Generate database types
echo ""
echo "🔧 Generating database types..."
pnpm drizzle-kit generate

# Run tests
echo ""
echo "🧪 Running tests..."
pnpm test

# Build check
echo ""
echo "🏗️  Checking build..."
pnpm check

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Configure .env.local with your settings"
echo "2. Start development server: pnpm dev"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "For Docker setup:"
echo "  docker-compose up -d"
echo ""
