# Environment Configuration Guide

This document describes all environment variables used by the AI E2E Framework.

## System-Injected Variables (Manus Platform)

These variables are automatically provided by the Manus platform and should not be manually configured:

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | MySQL/TiDB connection string | `mysql://user:pass@host:3306/db` |
| `JWT_SECRET` | Session cookie signing secret | Auto-generated |
| `VITE_APP_ID` | OAuth application identifier | Auto-assigned |
| `OAUTH_SERVER_URL` | Manus OAuth server URL | `https://api.manus.im` |
| `VITE_OAUTH_PORTAL_URL` | OAuth portal for login | `https://manus.im/oauth` |
| `OWNER_OPEN_ID` | Owner's unique identifier | Auto-assigned |
| `OWNER_NAME` | Owner's display name | Your name |
| `BUILT_IN_FORGE_API_URL` | Manus API endpoint | `https://api.manus.im/forge` |
| `BUILT_IN_FORGE_API_KEY` | Server-side API key | Auto-generated |
| `VITE_FRONTEND_FORGE_API_KEY` | Client-side API key | Auto-generated |
| `VITE_FRONTEND_FORGE_API_URL` | Frontend API endpoint | `https://api.manus.im/forge` |
| `VITE_ANALYTICS_ENDPOINT` | Analytics service URL | Auto-configured |
| `VITE_ANALYTICS_WEBSITE_ID` | Analytics tracking ID | Auto-assigned |

## Optional Integration Variables

Configure these variables to enable specific integrations:

### LLM Services

**Ollama (Local)**
```
OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=mistral
```

**OpenAI (Cloud)**
```
OPENAI_API_KEY=sk-your-api-key
OPENAI_MODEL=gpt-4
```

### Repository Management

**JIRA**
```
JIRA_BASE_URL=https://your-instance.atlassian.net
JIRA_USERNAME=your-email@example.com
JIRA_API_TOKEN=your-api-token
```

**GitHub**
```
GITHUB_TOKEN=ghp_your-personal-access-token
GITHUB_WEBHOOK_SECRET=your-webhook-secret
```

**GitLab**
```
GITLAB_BASE_URL=https://gitlab.com
GITLAB_TOKEN=glpat-your-token
```

### Storage

**AWS S3 (Optional)**
```
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_S3_BUCKET=your-bucket
```

## Application Configuration

```
NODE_ENV=production              # development, production, test
PORT=3000                        # Server port
LOG_LEVEL=info                   # debug, info, warn, error
```

## Feature Flags

Enable/disable specific integrations:

```
ENABLE_OLLAMA=true              # Local LLM support
ENABLE_OPENAI=false             # OpenAI integration
ENABLE_JIRA=true                # JIRA integration
ENABLE_GITHUB=true              # GitHub integration
ENABLE_GITLAB=false             # GitLab integration
```

## Branding (Manus Platform)

```
VITE_APP_TITLE=AI E2E Testing Framework
VITE_APP_LOGO=/logo.svg
```

## Configuration Priority

1. **Environment Variables** - Highest priority
2. **System-Injected (Manus)** - Fallback for platform variables
3. **Default Values** - Lowest priority

## Security Best Practices

1. **Never commit secrets** - Use environment variables
2. **Rotate API keys** - Regularly update credentials
3. **Use strong JWT secret** - Minimum 32 characters
4. **Enable HTTPS** - Always use TLS in production
5. **Restrict API access** - Use API keys with minimal permissions
6. **Monitor logs** - Track access and errors

## Development Setup

For local development, create a `.env.local` file:

```bash
# Copy template
cp .env.example .env.local

# Edit with your local values
nano .env.local
```

## Production Deployment

For production on Manus platform:

1. Use the Secrets panel in Management UI
2. Set all required integration variables
3. Enable only needed features
4. Use strong, unique values for all secrets
5. Enable monitoring and alerting

## Troubleshooting

### Database Connection Failed
- Verify `DATABASE_URL` is correct
- Check database server is running
- Ensure user has proper permissions

### OAuth Not Working
- Verify `VITE_APP_ID` is correct
- Check `OAUTH_SERVER_URL` is accessible
- Ensure redirect URLs are configured

### LLM Services Not Available
- Check `OLLAMA_API_URL` or `OPENAI_API_KEY`
- Verify service is running/accessible
- Check feature flag is enabled

### External API Failures
- Verify API credentials are correct
- Check API rate limits
- Ensure network connectivity
- Review API documentation

## References

- [Manus Platform Docs](https://docs.manus.im)
- [OAuth 2.0 Guide](https://oauth.net/2/)
- [Environment Variables Best Practices](https://12factor.net/config)

