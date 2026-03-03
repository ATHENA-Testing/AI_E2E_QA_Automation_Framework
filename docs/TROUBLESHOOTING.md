# Troubleshooting Guide

This document provides solutions for common issues encountered when using the AI E2E Framework.

## Table of Contents

1. [Installation & Setup Issues](#installation--setup-issues)
2. [Database Issues](#database-issues)
3. [Authentication Issues](#authentication-issues)
4. [API & Integration Issues](#api--integration-issues)
5. [Frontend Issues](#frontend-issues)
6. [Performance Issues](#performance-issues)
7. [Deployment Issues](#deployment-issues)

---

## Installation & Setup Issues

### Issue: `pnpm install` fails with dependency conflicts

**Symptoms:**
```
ERR! ERESOLVE unable to resolve dependency tree
```

**Solution:**
```bash
# Clear cache and reinstall
pnpm store prune
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Issue: Node.js version incompatibility

**Symptoms:**
```
The engine "node" is incompatible with this package
```

**Solution:**
```bash
# Check Node.js version
node -v

# Install Node.js 22+
# Using nvm:
nvm install 22
nvm use 22

# Or download from https://nodejs.org
```

### Issue: TypeScript compilation errors

**Symptoms:**
```
error TS2307: Cannot find module
```

**Solution:**
```bash
# Regenerate types
pnpm check

# Clear TypeScript cache
rm -rf .tsbuildinfo

# Rebuild
pnpm build
```

---

## Database Issues

### Issue: Database connection refused

**Symptoms:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution:**
```bash
# Check if MySQL is running
mysql -u root -p

# If not running, start it:
# macOS (Homebrew)
brew services start mysql

# Linux (systemd)
sudo systemctl start mysql

# Docker
docker-compose up -d db

# Verify connection string in .env.local
DATABASE_URL=mysql://user:password@localhost:3306/database
```

### Issue: Database migration fails

**Symptoms:**
```
Error: Migration failed
```

**Solution:**
```bash
# Check migration status
pnpm drizzle-kit status

# Regenerate migrations
pnpm drizzle-kit generate

# Review generated SQL before applying
cat drizzle/migrations/*.sql

# Apply migrations manually if needed
mysql -u user -p database < drizzle/migrations/0001.sql
```

### Issue: Permission denied errors

**Symptoms:**
```
Access denied for user 'app'@'localhost'
```

**Solution:**
```sql
-- Connect as root
mysql -u root -p

-- Grant permissions
GRANT ALL PRIVILEGES ON ai_e2e_framework.* TO 'app'@'localhost';
FLUSH PRIVILEGES;
```

---

## Authentication Issues

### Issue: OAuth login not working

**Symptoms:**
- Redirect loop
- "Invalid client" error
- Blank login page

**Solution:**
```bash
# Verify OAuth configuration
echo $VITE_APP_ID
echo $OAUTH_SERVER_URL
echo $VITE_OAUTH_PORTAL_URL

# Check if using correct URLs
# Development: http://localhost:3000
# Production: https://your-domain.com

# Verify redirect URLs are registered in Manus OAuth settings
```

### Issue: Session cookie not persisting

**Symptoms:**
- User logged out after page refresh
- "Not authenticated" errors

**Solution:**
```bash
# Check JWT_SECRET is set
echo $JWT_SECRET

# Verify cookie settings in browser DevTools
# Should see: HttpOnly, Secure (production), SameSite=None

# Clear browser cookies and try again
# Or use incognito/private window
```

### Issue: "Invalid token" errors

**Symptoms:**
```
Error: Invalid or expired token
```

**Solution:**
```bash
# Regenerate JWT_SECRET
# This will invalidate all existing sessions

# Restart server
pnpm dev

# Clear browser cookies
# Try logging in again
```

---

## API & Integration Issues

### Issue: Ollama connection failed

**Symptoms:**
```
Error: connect ECONNREFUSED 127.0.0.1:11434
```

**Solution:**
```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# If not running, start it:
ollama serve

# Or using Docker:
docker run -d -p 11434:11434 ollama/ollama

# Verify OLLAMA_API_URL in .env.local
OLLAMA_API_URL=http://localhost:11434

# Pull a model if needed
ollama pull mistral
```

### Issue: OpenAI API key invalid

**Symptoms:**
```
Error: 401 Unauthorized
```

**Solution:**
```bash
# Verify API key format
# Should start with: sk-

# Check API key is not expired
# Generate new key at: https://platform.openai.com/api-keys

# Verify in .env.local
OPENAI_API_KEY=sk-your-actual-key

# Test connection
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```

### Issue: JIRA integration not working

**Symptoms:**
```
Error: 401 Unauthorized or 403 Forbidden
```

**Solution:**
```bash
# Verify JIRA credentials
JIRA_BASE_URL=https://your-instance.atlassian.net
JIRA_USERNAME=your-email@example.com
JIRA_API_TOKEN=your-api-token

# Generate new API token:
# 1. Go to https://id.atlassian.com/manage-profile/security/api-tokens
# 2. Create new token
# 3. Copy and paste into .env.local

# Test connection
curl -u email@example.com:api-token \
  https://your-instance.atlassian.net/rest/api/3/projects
```

### Issue: GitHub webhook not triggering

**Symptoms:**
- No webhook deliveries in GitHub
- Events not processed

**Solution:**
```bash
# Verify webhook URL is accessible
curl https://your-domain.com/api/webhooks/github

# Check webhook configuration in GitHub:
# 1. Go to repository Settings > Webhooks
# 2. Verify Payload URL is correct
# 3. Check Recent Deliveries for errors

# Verify webhook secret matches
GITHUB_WEBHOOK_SECRET=your-secret

# Check logs for webhook processing
tail -f logs/webhook.log
```

---

## Frontend Issues

### Issue: Blank page or white screen

**Symptoms:**
- No content visible
- Browser console shows errors

**Solution:**
```bash
# Clear browser cache
# Ctrl+Shift+Delete (Windows/Linux)
# Cmd+Shift+Delete (macOS)

# Check browser console for errors
# F12 > Console tab

# Restart dev server
pnpm dev

# Check if port 3000 is in use
lsof -i :3000

# Kill process if needed
kill -9 <PID>
```

### Issue: Module not found errors

**Symptoms:**
```
Cannot find module '@/components/...'
```

**Solution:**
```bash
# Verify path alias in tsconfig.json
# Should have: "@": "client/src"

# Clear Vite cache
rm -rf .vite

# Restart dev server
pnpm dev
```

### Issue: Styles not applying

**Symptoms:**
- No colors or styling visible
- Components look broken

**Solution:**
```bash
# Check Tailwind CSS is imported
# In client/src/index.css should have:
# @import "tailwindcss";

# Rebuild Tailwind
pnpm dev

# Clear browser cache
# Check if dark/light theme is applied correctly
```

### Issue: Hot Module Replacement (HMR) not working

**Symptoms:**
- Changes don't reflect without full page reload
- "Failed to fetch source map"

**Solution:**
```bash
# Restart dev server
pnpm dev

# Check Vite config
# vite.config.ts should have HMR configured

# If using Docker, add to vite.config.ts:
# server: {
#   hmr: { host: 'localhost', port: 3000 }
# }
```

---

## Performance Issues

### Issue: Slow API responses

**Symptoms:**
- API calls take > 5 seconds
- Timeout errors

**Solution:**
```bash
# Check database performance
# Enable slow query log in MySQL

# Check if indexes exist
SHOW INDEX FROM test_cases;

# Add missing indexes if needed
CREATE INDEX idx_user_id ON test_cases(user_id);

# Monitor database connections
SHOW PROCESSLIST;

# Check server logs for errors
tail -f logs/server.log
```

### Issue: High memory usage

**Symptoms:**
- Server crashes with OOM error
- Memory usage keeps increasing

**Solution:**
```bash
# Check for memory leaks
node --inspect dist/index.js

# Monitor with top/Activity Monitor
top -p $(pgrep -f "node dist/index.js")

# Restart server
pm2 restart app

# Check for large data structures in memory
# Review code for circular references
```

### Issue: Slow frontend rendering

**Symptoms:**
- Page takes long to load
- Interactions are sluggish

**Solution:**
```bash
# Check bundle size
pnpm build

# Analyze bundle
npm install -g source-map-explorer
source-map-explorer 'dist/client/**/*.js'

# Implement code splitting
# Use React.lazy() for route components

# Check for unnecessary re-renders
# Use React DevTools Profiler
```

---

## Deployment Issues

### Issue: Docker build fails

**Symptoms:**
```
Error: failed to build
```

**Solution:**
```bash
# Check Dockerfile syntax
docker build --no-cache -t ai-e2e:test .

# Check for missing files
# Verify all COPY commands reference existing files

# Check Docker daemon is running
docker ps

# Build with verbose output
docker build --progress=plain -t ai-e2e:test .
```

### Issue: Container won't start

**Symptoms:**
```
Container exited with code 1
```

**Solution:**
```bash
# Check container logs
docker logs <container-id>

# Run container interactively
docker run -it ai-e2e:test /bin/sh

# Check environment variables
docker run -e DEBUG=* ai-e2e:test

# Verify health check
docker inspect <container-id>
```

### Issue: Database connection in container fails

**Symptoms:**
```
Error: connect ECONNREFUSED db:3306
```

**Solution:**
```bash
# Verify docker-compose networking
docker network ls
docker network inspect ai-e2e-network

# Check database container is running
docker ps | grep db

# Verify DATABASE_URL uses container name
# Should be: mysql://user:pass@db:3306/database

# Test connectivity
docker exec <app-container> ping db
```

---

## Getting Help

If you encounter an issue not listed here:

1. **Check logs** - Review application logs for error messages
2. **Search documentation** - Look for similar issues in docs/
3. **Check GitHub Issues** - Search for known issues
4. **Enable debug mode** - Set LOG_LEVEL=debug for verbose output
5. **Create an issue** - Report the problem with:
   - Error message
   - Steps to reproduce
   - Environment details
   - Logs/screenshots

## Debug Mode

Enable detailed logging:

```bash
# Set debug level
LOG_LEVEL=debug pnpm dev

# Or in .env.local
LOG_LEVEL=debug

# Check logs
tail -f logs/server.log
tail -f logs/browser.log
```

## Common Log Locations

```
logs/
├── server.log          # Backend logs
├── browser.log         # Frontend console logs
├── network.log         # API requests/responses
└── session.log         # User session events
```

