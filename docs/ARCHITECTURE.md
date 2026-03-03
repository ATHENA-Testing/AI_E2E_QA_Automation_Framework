# AI E2E Framework - System Architecture

This document provides a comprehensive overview of the system architecture, design patterns, and technical decisions made in the AI E2E Framework.

## Table of Contents

1. [High-Level Architecture](#high-level-architecture)
2. [Component Overview](#component-overview)
3. [Data Flow](#data-flow)
4. [Technology Stack](#technology-stack)
5. [Design Patterns](#design-patterns)
6. [Security Architecture](#security-architecture)
7. [Scalability Considerations](#scalability-considerations)

---

## High-Level Architecture

The AI E2E Framework follows a modern three-tier architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────────┐
│                     Client Layer (React)                         │
│  - Dashboard, Modules, Components                               │
│  - Real-time UI updates                                         │
│  - tRPC client for type-safe API calls                          │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                    tRPC API Layer
                           │
┌──────────────────────────┴──────────────────────────────────────┐
│                  Server Layer (Express)                          │
│  - 9 tRPC Routers (embedding, jira, testCase, etc.)            │
│  - Business Logic Implementation                                │
│  - External Service Integration                                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │
┌──────────────────────────┴──────────────────────────────────────┐
│                   Data Layer (MySQL)                             │
│  - User Management                                              │
│  - Test Data Storage                                            │
│  - Execution History                                            │
│  - Report Archival                                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Overview

### 1. Frontend Layer

**React 19 + Vite**
- Single Page Application (SPA) for optimal performance
- Hot Module Replacement (HMR) for development
- Tailwind CSS 4 for responsive design
- shadcn/ui for consistent component library

**Key Components:**
- **DashboardLayout**: Main layout with sidebar navigation
- **Module Pages**: 9 feature modules for different testing aspects
- **Shared Components**: Reusable UI elements (buttons, forms, dialogs)

### 2. Backend Layer

**Express 4 + tRPC 11**
- Type-safe API with automatic TypeScript inference
- Middleware for authentication and error handling
- Modular router structure for scalability

**9 Core Routers:**
1. **Embedding Router** - RAG and semantic search
2. **JIRA Router** - Requirement management
3. **Test Case Router** - Test case generation
4. **Test Script Router** - Script generation
5. **Execution Router** - Test execution
6. **Report Router** - Report generation
7. **Git Router** - Version control
8. **PR Review Router** - Code analysis
9. **CI/CD Router** - Pipeline management

### 3. Data Layer

**Drizzle ORM + MySQL**
- Type-safe database queries
- Automatic migrations
- Relationship management

**Core Tables:**
- `users` - User accounts and roles
- `embeddings` - Document embeddings for RAG
- `testCases` - Generated test cases
- `testScripts` - Generated test scripts
- `executions` - Execution history
- `reports` - Generated reports
- `gitRepositories` - Git connections
- `prReviews` - PR analysis results

### 4. Integration Layer

**External Service Clients:**
- **Ollama** - Local LLM inference
- **OpenAI** - Cloud-based LLM
- **JIRA** - Requirement management
- **GitHub** - Repository management
- **GitLab** - Alternative Git hosting

---

## Data Flow

### Test Case Generation Flow

```
User Input (Requirement)
        ↓
Embedding Module
  - Embed requirement
  - Search similar cases
        ↓
AI Generation (Ollama/OpenAI)
  - Generate test cases
  - Add acceptance criteria
        ↓
Test Case Storage
  - Save to database
  - Index for search
        ↓
Frontend Display
  - Show generated cases
  - Allow editing
```

### Test Script Generation Flow

```
Selected Test Case
        ↓
Script Generator
  - Parse test case
  - Select framework
  - Generate POM
        ↓
AI Enhancement (Ollama/OpenAI)
  - Add error handling
  - Optimize code
  - Add comments
        ↓
Script Storage
  - Save to database
  - Version control
        ↓
Download/Execute
  - Export to file
  - Run in executor
```

### Execution Flow

```
Test Script
        ↓
Execution Engine
  - Setup environment
  - Initialize browser
        ↓
Test Execution
  - Run test steps
  - Capture results
  - Log output
        ↓
Result Collection
  - Pass/Fail status
  - Screenshots
  - Logs
        ↓
Report Generation
  - Analyze results
  - Generate metrics
  - Create visualizations
```

---

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19.2 | UI framework |
| Vite | 7.1 | Build tool |
| TypeScript | 5.9 | Type safety |
| Tailwind CSS | 4.1 | Styling |
| shadcn/ui | Latest | Component library |
| tRPC | 11.6 | Type-safe API |
| Wouter | 3.3 | Routing |
| React Query | 5.90 | Data fetching |
| Recharts | 2.15 | Charts |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | 22.13 | Runtime |
| Express | 4.21 | Web framework |
| tRPC | 11.6 | RPC framework |
| TypeScript | 5.9 | Type safety |
| Drizzle ORM | 0.44 | Database ORM |
| MySQL2 | 3.15 | Database driver |
| Jose | 6.1 | JWT handling |
| Axios | 1.12 | HTTP client |

### Database
| Technology | Purpose |
|-----------|---------|
| MySQL 8+ | Primary database |
| TiDB | Alternative (compatible) |
| Drizzle Kit | Migration management |

### Testing
| Technology | Purpose |
|-----------|---------|
| Vitest | Unit testing |
| TypeScript | Type checking |

---

## Design Patterns

### 1. tRPC Procedures

**Public Procedures** - No authentication required
```typescript
publicProcedure
  .input(z.object({ query: z.string() }))
  .query(({ input }) => {
    // Implementation
  })
```

**Protected Procedures** - Authentication required
```typescript
protectedProcedure
  .input(z.object({ data: z.string() }))
  .mutation(({ ctx, input }) => {
    // ctx.user is guaranteed
  })
```

### 2. Page Object Model (POM)

Test scripts use POM pattern for maintainability:
```python
class ATMPage:
    def __init__(self, driver):
        self.driver = driver
    
    def insert_card(self, card_number):
        # Page-specific actions
        pass
```

### 3. Repository Pattern

Database queries encapsulated in `server/db.ts`:
```typescript
export async function getUserByOpenId(openId: string) {
  return db.select().from(users).where(eq(users.openId, openId));
}
```

### 4. Factory Pattern

Integration clients created through factory:
```typescript
const ollamaClient = new OllamaClient(config);
const openaiClient = new OpenAIClient(config);
```

---

## Security Architecture

### Authentication
- **OAuth 2.0** via Manus platform
- **JWT** for session management
- **Secure cookies** with HttpOnly flag

### Authorization
- **Role-based access control** (admin/user)
- **Protected procedures** for sensitive operations
- **User context** injected in every request

### Data Protection
- **TLS/SSL** for all communications
- **Environment variables** for secrets
- **S3 encryption** for file storage

### API Security
- **CORS** configuration
- **Rate limiting** on endpoints
- **Input validation** with Zod schemas
- **SQL injection prevention** via ORM

---

## Scalability Considerations

### Horizontal Scaling
- **Stateless design** - Any server can handle requests
- **Database connection pooling** - Efficient resource usage
- **Load balancing** - Distribute traffic across instances

### Vertical Scaling
- **Caching layer** - Redis for frequently accessed data
- **Database indexing** - Optimized queries
- **Async processing** - Background jobs for heavy tasks

### Performance Optimization
- **Frontend code splitting** - Lazy load modules
- **API response caching** - Reduce database queries
- **Compression** - Gzip for API responses
- **CDN** - Static asset delivery

### Monitoring & Observability
- **Structured logging** - JSON format for analysis
- **Metrics collection** - Performance tracking
- **Error tracking** - Centralized error logging
- **Health checks** - Service availability monitoring

---

## Deployment Architecture

### Development
```
Local Machine
  ├── React Dev Server (Vite)
  ├── Express Dev Server
  └── MySQL Local Database
```

### Production (Manus Platform)
```
Manus Infrastructure
  ├── React SPA (CDN)
  ├── Express Server (Node.js)
  ├── MySQL Database (Managed)
  └── S3 Storage (File uploads)
```

### CI/CD Pipeline
```
GitHub/GitLab
  ├── Commit Push
  ├── Run Tests (Vitest)
  ├── Build (Vite + esbuild)
  ├── Deploy to Staging
  └── Deploy to Production
```

---

## Extension Points

### Adding New Modules
1. Create new router in `server/routers.ts`
2. Add database tables in `drizzle/schema.ts`
3. Create frontend page in `client/src/pages/modules/`
4. Add navigation link in `DashboardLayout`

### Adding New Integrations
1. Create client in `integrations/[service]/client.ts`
2. Add configuration in environment variables
3. Use in appropriate router
4. Add tests in `server/routers/[service].test.ts`

### Adding New Test Frameworks
1. Create generator in script generation router
2. Add framework-specific templates
3. Update test script module UI
4. Add execution support

---

## References

- [tRPC Documentation](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [React Best Practices](https://react.dev)
- [Express.js Guide](https://expressjs.com)

