# AI QA Framework - Setup Guide

## System Requirements

- **Node.js**: 22.13.0 or higher
- **pnpm**: 10.4.1 or higher
- **MySQL/TiDB**: 8.0 or higher
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 2GB minimum

## Installation Steps

### 1. Prerequisites Installation

#### macOS
```bash
# Install Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node@22

# Install pnpm
npm install -g pnpm

# Install MySQL
brew install mysql
brew services start mysql
```

#### Ubuntu/Debian
```bash
# Update package list
sudo apt-get update

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install pnpm
npm install -g pnpm

# Install MySQL
sudo apt-get install -y mysql-server
sudo service mysql start
```

#### Windows
```powershell
# Install Node.js from https://nodejs.org/
# Install pnpm
npm install -g pnpm

# Install MySQL from https://dev.mysql.com/downloads/mysql/
```

### 2. Clone Repository

```bash
git clone <repository-url>
cd ai_qa_framework
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Database Setup

#### Create Database

```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE ai_qa_framework;
CREATE USER 'qa_user'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON ai_qa_framework.* TO 'qa_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### Generate Migrations

```bash
pnpm drizzle-kit generate
```

#### Apply Migrations

```bash
pnpm drizzle-kit migrate
```

### 5. Environment Configuration

Create `.env` file in project root:

```env
# Database Configuration
DATABASE_URL=mysql://qa_user:secure_password@localhost:3306/ai_qa_framework

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Application
NODE_ENV=development
PORT=3000

# OAuth (Manus - if using)
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
OWNER_OPEN_ID=owner-id
OWNER_NAME=Owner Name

# LLM Integration (Ollama)
OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=llama2

# Vector Database (ChromaDB)
CHROMADB_URL=http://localhost:8000
CHROMADB_API_KEY=optional-api-key

# JIRA Integration (Optional)
JIRA_INSTANCE_URL=https://jira.example.com
JIRA_API_TOKEN=your-jira-api-token
JIRA_EMAIL=your-email@example.com
```

### 6. Optional: Install Ollama for LLM Features

#### macOS
```bash
# Download from https://ollama.ai
# Or use Homebrew
brew install ollama

# Start Ollama service
ollama serve

# In another terminal, pull a model
ollama pull llama2
```

#### Ubuntu/Debian
```bash
# Download from https://ollama.ai
curl -fsSL https://ollama.ai/install.sh | sh

# Start service
systemctl start ollama

# Pull model
ollama pull llama2
```

### 7. Optional: Install ChromaDB for Vector Storage

```bash
# Using Docker (recommended)
docker run -p 8000:8000 chromadb/chroma:latest

# Or install locally
pip install chromadb
chroma run --host 0.0.0.0 --port 8000
```

### 8. Start Development Server

```bash
pnpm dev
```

Server will start at `http://localhost:3000`

## Verification

### Check Installation

```bash
# Verify Node.js
node --version

# Verify pnpm
pnpm --version

# Verify database connection
mysql -u qa_user -p ai_qa_framework -e "SELECT 1;"

# Run tests
pnpm test
```

### Login

1. Open http://localhost:3000
2. Use demo credentials:
   - **Username**: Sridhar
   - **Password**: Admin

## Troubleshooting

### Database Connection Error

```bash
# Check MySQL service
sudo service mysql status

# Restart MySQL
sudo service mysql restart

# Verify credentials
mysql -u qa_user -p -h localhost
```

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 pnpm dev
```

### Module Not Found Error

```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Database Migration Failed

```bash
# Check migration status
pnpm drizzle-kit status

# Reset database (WARNING: deletes all data)
mysql -u qa_user -p ai_qa_framework -e "DROP DATABASE ai_qa_framework; CREATE DATABASE ai_qa_framework;"
pnpm drizzle-kit migrate
```

### Ollama Connection Error

```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# Start Ollama if not running
ollama serve

# Verify model is installed
ollama list
```

## Production Deployment

### Build for Production

```bash
pnpm build
```

### Environment for Production

Update `.env` for production:

```env
NODE_ENV=production
DATABASE_URL=mysql://prod_user:prod_password@prod-host:3306/ai_qa_framework
JWT_SECRET=very-long-random-secret-key-min-32-chars
OLLAMA_API_URL=https://ollama.example.com
CHROMADB_URL=https://chromadb.example.com
```

### Start Production Server

```bash
pnpm start
```

### Docker Deployment

```bash
# Build Docker image
docker build -t ai-qa-framework:latest .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=mysql://user:pass@db:3306/ai_qa_framework \
  -e JWT_SECRET=your-secret \
  ai-qa-framework:latest
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: mysql://qa_user:password@db:3306/ai_qa_framework
      JWT_SECRET: your-secret
    depends_on:
      - db
      - ollama

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root_password
      MYSQL_DATABASE: ai_qa_framework
      MYSQL_USER: qa_user
      MYSQL_PASSWORD: password
    ports:
      - "3306:3306"
    volumes:
      - db_data:/var/lib/mysql

  ollama:
    image: ollama/ollama:latest
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama

  chromadb:
    image: chromadb/chroma:latest
    ports:
      - "8000:8000"
    volumes:
      - chromadb_data:/chroma

volumes:
  db_data:
  ollama_data:
  chromadb_data:
```

Start with:
```bash
docker-compose up -d
```

## Performance Tuning

### Database Optimization

```sql
-- Create indexes for better query performance
CREATE INDEX idx_embeddings_user_id ON embeddings(userId);
CREATE INDEX idx_embeddings_document_type ON embeddings(documentType);
CREATE INDEX idx_test_cases_user_id ON testCases(userId);
CREATE INDEX idx_test_cases_status ON testCases(status);
```

### Memory Configuration

```bash
# Increase Node.js heap size
NODE_OPTIONS="--max-old-space-size=4096" pnpm start
```

### Caching

Enable Redis for session caching (optional):

```env
REDIS_URL=redis://localhost:6379
```

## Security Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Use HTTPS in production
- [ ] Enable database user authentication
- [ ] Set up firewall rules
- [ ] Enable CORS only for trusted domains
- [ ] Rotate API keys regularly
- [ ] Enable database backups
- [ ] Set up monitoring and logging
- [ ] Enable rate limiting
- [ ] Use environment variables for secrets

## Monitoring

### Health Check

```bash
curl http://localhost:3000/health
```

### Logs

```bash
# View application logs
tail -f .manus-logs/devserver.log

# View database logs
tail -f /var/log/mysql/error.log
```

### Metrics

Enable application metrics:

```env
ENABLE_METRICS=true
METRICS_PORT=9090
```

Access metrics at `http://localhost:9090/metrics`

## Support

For issues:
1. Check logs: `.manus-logs/devserver.log`
2. Review test results: `pnpm test`
3. Check database: `mysql -u qa_user -p ai_qa_framework`
4. Contact: p.sridhar557@gmail.com

---

**Last Updated**: March 3, 2026  
**Version**: 1.0.0
