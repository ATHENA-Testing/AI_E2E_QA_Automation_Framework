# AI E2E Framework - Project Folder Structure

This document provides a comprehensive overview of the project folder structure, explaining the purpose and contents of each directory and key files.

## Root Level Structure

```
ai_e2e_framework_react/
├── client/                    # React frontend application
├── server/                    # Express backend API
├── drizzle/                   # Database schema and migrations
├── shared/                    # Shared types and constants
├── storage/                   # S3 storage helpers
├── docs/                      # Documentation files
├── examples/                  # Example implementations (ATM workflow)
├── .manus/                    # Manus platform metadata
├── package.json               # Project dependencies
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
├── drizzle.config.ts          # Drizzle ORM configuration
├── README.md                  # Main project README
├── PROJECT_STRUCTURE.md       # This file
└── todo.md                    # Development tracking
```

---

## Frontend Structure (`client/`)

### Overview
The React frontend is built with Vite, TypeScript, and Tailwind CSS. It uses tRPC for type-safe API communication and shadcn/ui for UI components.

### Directory Structure

```
client/
├── public/                    # Static assets
│   ├── favicon.ico
│   ├── robots.txt
│   └── [other static files]
│
├── src/
│   ├── _core/                 # Core framework code (do not edit)
│   │   ├── hooks/
│   │   │   └── useAuth.ts     # Authentication hook
│   │   └── [other core files]
│   │
│   ├── components/            # Reusable UI components
│   │   ├── DashboardLayout.tsx        # Main dashboard layout with sidebar
│   │   ├── DashboardLayoutSkeleton.tsx # Loading skeleton
│   │   ├── AIChatBox.tsx              # AI chat interface
│   │   ├── Map.tsx                    # Google Maps integration
│   │   ├── ErrorBoundary.tsx          # Error handling
│   │   ├── ManusDialog.tsx            # Dialog component
│   │   │
│   │   └── ui/                # shadcn/ui components (auto-generated)
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       ├── badge.tsx
│   │       ├── tabs.tsx
│   │       ├── table.tsx
│   │       ├── form.tsx
│   │       └── [50+ more UI components]
│   │
│   ├── pages/                 # Page-level components
│   │   ├── Home.tsx           # Landing page with sign-in
│   │   ├── Dashboard.tsx      # Main dashboard with workflow overview
│   │   ├── NotFound.tsx       # 404 page
│   │   ├── ComponentShowcase.tsx # UI component showcase
│   │   │
│   │   └── modules/           # Feature modules
│   │       ├── EmbeddingModule.tsx      # Embedding & RAG
│   │       ├── JiraModule.tsx           # JIRA integration
│   │       ├── TestCaseModule.tsx       # Test case authoring
│   │       ├── TestScriptModule.tsx     # Test script generation
│   │       ├── ExecutionModule.tsx      # Script execution
│   │       ├── ReportModule.tsx         # Report generation
│   │       ├── GitModule.tsx            # Git integration
│   │       ├── PRReviewModule.tsx       # PR review analysis
│   │       └── CICDModule.tsx           # CI/CD integration
│   │
│   ├── contexts/              # React contexts
│   │   └── ThemeContext.tsx   # Theme management (dark/light)
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useComposition.ts
│   │   ├── useMobile.tsx
│   │   └── usePersistFn.ts
│   │
│   ├── lib/                   # Utility libraries
│   │   ├── trpc.ts            # tRPC client setup
│   │   └── utils.ts           # Helper utilities
│   │
│   ├── App.tsx                # Main app component with routing
│   ├── main.tsx               # React entry point
│   ├── index.css              # Global styles and Tailwind
│   ├── const.ts               # Frontend constants
│   └── vite-env.d.ts          # Vite type definitions
│
├── index.html                 # HTML template
├── tsconfig.json              # TypeScript config for frontend
└── vite.config.ts             # Vite build config (at root)
```

### Key Frontend Files

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main routing and layout wrapper |
| `src/pages/Dashboard.tsx` | Central hub showing all 9 modules and ATM workflow |
| `src/pages/Home.tsx` | Landing page with authentication |
| `src/components/DashboardLayout.tsx` | Sidebar navigation with all module links |
| `src/lib/trpc.ts` | tRPC client configuration |
| `src/contexts/ThemeContext.tsx` | Dark/light theme management |

---

## Backend Structure (`server/`)

### Overview
The Express backend provides tRPC API endpoints for all 9 modules. It handles authentication, database operations, and integrations with external services.

### Directory Structure

```
server/
├── _core/                     # Core framework code (do not edit)
│   ├── index.ts               # Server entry point
│   ├── context.ts             # tRPC context setup
│   ├── trpc.ts                # tRPC router and procedures
│   ├── auth.ts                # OAuth authentication
│   ├── cookies.ts             # Session cookie management
│   ├── env.ts                 # Environment variables
│   ├── llm.ts                 # LLM integration (Ollama/OpenAI)
│   ├── voiceTranscription.ts  # Speech-to-text
│   ├── imageGeneration.ts     # Image generation
│   ├── map.ts                 # Google Maps integration
│   ├── notification.ts        # Owner notifications
│   ├── oauth.ts               # OAuth flow handling
│   └── systemRouter.ts        # System-level procedures
│
├── db.ts                      # Database query helpers
│   ├── getDb()                # Database connection
│   ├── upsertUser()           # User management
│   ├── getUserByOpenId()      # User lookup
│   └── [feature-specific queries]
│
├── routers.ts                 # Main API router with all endpoints
│   ├── auth router            # Authentication (login/logout)
│   ├── embedding router       # Embedding & RAG operations
│   ├── jira router            # JIRA integration
│   ├── testCase router        # Test case generation
│   ├── testScript router      # Test script generation
│   ├── execution router       # Script execution
│   ├── report router          # Report generation
│   ├── git router             # Git operations
│   ├── prReview router        # PR review analysis
│   └── cicd router            # CI/CD integration
│
├── storage.ts                 # S3 file storage helpers
│   ├── storagePut()           # Upload files
│   └── storageGet()           # Retrieve files
│
├── auth.logout.test.ts        # Authentication tests
├── api.test.ts                # API endpoint tests (25 tests)
└── [other test files]
```

### Key Backend Files

| File | Purpose |
|------|---------|
| `server/routers.ts` | All 9 module API endpoints (1,500+ lines) |
| `server/db.ts` | Database query helpers |
| `server/_core/index.ts` | Server startup and configuration |
| `server/api.test.ts` | Comprehensive API tests (25 tests) |
| `server/_core/llm.ts` | LLM integration for AI features |

### API Endpoints

The backend exposes 9 main routers:

1. **embedding** - Embedding creation, RAG queries, knowledge base management
2. **jira** - JIRA connection, issue import, requirement sync
3. **testCase** - Test case generation, CRUD operations
4. **testScript** - Script generation, framework selection, export
5. **execution** - Script execution, monitoring, logging
6. **report** - Report generation, multi-format export
7. **git** - Repository operations, commits, branches
8. **prReview** - Code review analysis, recommendations
9. **cicd** - CI/CD pipeline configuration, webhook management

---

## Database Structure (`drizzle/`)

### Overview
Drizzle ORM manages the database schema with type-safe migrations.

### Directory Structure

```
drizzle/
├── schema.ts                  # Database table definitions
│   ├── users table            # User accounts
│   ├── embeddings table       # Stored embeddings
│   ├── testCases table        # Test case records
│   ├── testScripts table      # Generated test scripts
│   ├── executions table       # Execution history
│   ├── reports table          # Generated reports
│   ├── gitRepositories table  # Git repo connections
│   ├── prReviews table        # PR review results
│   └── [other tables]
│
├── relations.ts               # Table relationships
│
├── migrations/
│   ├── 0001_broken_punisher.sql  # Initial schema migration
│   └── [future migrations]
│
└── meta/
    ├── 0000_snapshot.json     # Schema snapshot
    ├── 0001_snapshot.json     # Migration snapshots
    └── _journal.json          # Migration journal
```

### Database Tables

| Table | Purpose |
|-------|---------|
| `users` | User accounts with OAuth integration |
| `embeddings` | Stored document embeddings for RAG |
| `testCases` | Generated test cases with metadata |
| `testScripts` | Generated test scripts with framework info |
| `executions` | Test execution history and results |
| `reports` | Generated test reports in multiple formats |
| `gitRepositories` | Connected Git repositories |
| `prReviews` | PR review analysis results |

---

## Shared Code (`shared/`)

### Directory Structure

```
shared/
├── const.ts                   # Shared constants
│   ├── COOKIE_NAME
│   ├── API_ROUTES
│   └── [other constants]
│
└── types.ts                   # Shared TypeScript types
    ├── User type
    ├── Embedding type
    ├── TestCase type
    └── [other types]
```

---

## Storage Helpers (`storage/`)

### Directory Structure

```
storage/
└── index.ts                   # S3 storage helpers
    ├── storagePut()           # Upload files to S3
    └── storageGet()           # Get presigned URLs
```

---

## Documentation (`docs/`)

### Directory Structure

```
docs/
├── API_DOCUMENTATION.md       # Complete API reference (100+ endpoints)
├── SETUP_AND_DEPLOYMENT.md    # Setup and deployment guide
├── MODULES_GUIDE.md           # Detailed module documentation
└── [other documentation]
```

---

## Examples (`examples/`)

### Directory Structure

```
examples/
├── ATM_REQUIREMENT.md         # ATM withdrawal requirement spec
├── ATM_TEST_CASES.md          # 25 generated test cases
├── ATM_CODE_REVIEW.md         # Code review and PR analysis
├── ATM_EXECUTION_REPORT.md    # Test execution results
├── E2E_WORKFLOW_SUMMARY.md    # Complete workflow overview
│
└── atm_tests/                 # Python Selenium test suite
    ├── pages/
    │   └── atm_page.py        # Page Object Model
    ├── test_atm_withdrawal.py # Test cases
    ├── conftest.py            # Pytest configuration
    ├── requirements.txt       # Python dependencies
    └── README.md              # Setup instructions
```

---

## Configuration Files

### Root Level

| File | Purpose |
|------|---------|
| `package.json` | Node.js dependencies and scripts |
| `tsconfig.json` | TypeScript configuration |
| `vite.config.ts` | Vite build configuration |
| `drizzle.config.ts` | Drizzle ORM configuration |
| `components.json` | shadcn/ui configuration |
| `.env.local` | Local environment variables (git-ignored) |
| `.gitignore` | Git ignore rules |

### Key Scripts (from package.json)

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm test         # Run vitest tests
pnpm check        # TypeScript type checking
pnpm format       # Format code with Prettier
pnpm db:push      # Push database migrations
```

---

## Environment Variables

The application uses the following environment variables:

### System-Injected (Manus Platform)
- `DATABASE_URL` - MySQL/TiDB connection string
- `JWT_SECRET` - Session signing secret
- `VITE_APP_ID` - OAuth application ID
- `OAUTH_SERVER_URL` - OAuth server URL
- `VITE_OAUTH_PORTAL_URL` - OAuth portal URL
- `OWNER_OPEN_ID` - Owner's OpenID
- `OWNER_NAME` - Owner's name
- `BUILT_IN_FORGE_API_URL` - Manus API URL
- `BUILT_IN_FORGE_API_KEY` - Manus API key
- `VITE_FRONTEND_FORGE_API_KEY` - Frontend API key
- `VITE_FRONTEND_FORGE_API_URL` - Frontend API URL

### Optional (for integrations)
- `OLLAMA_API_URL` - Ollama LLM endpoint
- `OPENAI_API_KEY` - OpenAI API key
- `JIRA_API_URL` - JIRA instance URL
- `JIRA_API_TOKEN` - JIRA authentication token

---

## Development Workflow

### 1. Frontend Development
```
client/src/pages/modules/[ModuleName].tsx
  ↓
Uses tRPC hooks: trpc.[router].[procedure].useQuery/useMutation()
  ↓
Calls backend API endpoints
```

### 2. Backend Development
```
server/routers.ts
  ↓
Define tRPC procedures (publicProcedure or protectedProcedure)
  ↓
Implement business logic
  ↓
Use database helpers from server/db.ts
```

### 3. Database Changes
```
drizzle/schema.ts
  ↓
pnpm drizzle-kit generate
  ↓
Review generated SQL
  ↓
webdev_execute_sql (apply migration)
  ↓
Update server/db.ts with new queries
```

### 4. Testing
```
server/[feature].test.ts
  ↓
pnpm test
  ↓
All tests pass (25/25)
```

---

## Module Architecture

Each of the 9 modules follows this pattern:

### Frontend Module (`client/src/pages/modules/[ModuleName].tsx`)
- Displays UI for the module
- Calls tRPC procedures
- Handles user interactions
- Shows results and status

### Backend Router (`server/routers.ts - [moduleName] section`)
- Defines tRPC procedures
- Implements business logic
- Accesses database
- Integrates with external services

### Database Tables (`drizzle/schema.ts`)
- Stores module-specific data
- Maintains relationships
- Supports queries and mutations

### Example: Test Case Module

```
Frontend: TestCaseModule.tsx
  ↓
Calls: trpc.testCase.generate.useMutation()
  ↓
Backend: routers.ts - testCase.generate procedure
  ↓
Database: testCases table
  ↓
Returns: Generated test cases to UI
```

---

## File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| React Components | PascalCase | `DashboardLayout.tsx` |
| Pages | PascalCase | `Dashboard.tsx` |
| Utilities | camelCase | `useAuth.ts` |
| Types | PascalCase | `User.ts` |
| Tests | `.test.ts` suffix | `api.test.ts` |
| Database Tables | camelCase | `testCases` |
| API Routes | camelCase | `testCase.generate` |

---

## Build Output

### Development
```
dist/
├── client/           # Built React app
└── index.js          # Compiled server
```

### Production
```
dist/
├── client/           # Optimized React bundle
├── index.js          # Production server
└── [source maps]
```

---

## Key Dependencies

### Frontend
- **React 19** - UI framework
- **Vite 7** - Build tool
- **TypeScript 5.9** - Type safety
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - Component library
- **tRPC 11** - Type-safe API
- **Wouter** - Routing
- **React Query** - Data fetching
- **Recharts** - Charts and graphs

### Backend
- **Express 4** - Web framework
- **tRPC 11** - RPC framework
- **Drizzle ORM** - Database ORM
- **MySQL2** - Database driver
- **Jose** - JWT handling
- **Axios** - HTTP client

### Testing
- **Vitest 2** - Test runner
- **TypeScript** - Type checking

---

## Quick Start

### 1. Install Dependencies
```bash
cd ai_e2e_framework_react
pnpm install
```

### 2. Set Up Database
```bash
pnpm drizzle-kit generate
# Apply migration via webdev_execute_sql
```

### 3. Start Development Server
```bash
pnpm dev
```

### 4. Access Application
```
http://localhost:3000
```

### 5. Run Tests
```bash
pnpm test
```

---

## Deployment

The application is deployed on Manus platform with:
- **Frontend**: Vite SPA served from CDN
- **Backend**: Express server on Node.js
- **Database**: MySQL/TiDB managed database
- **Storage**: S3 for file uploads
- **Authentication**: OAuth 2.0 via Manus

---

## Next Steps

1. **Add Real-time WebSocket Support** - Implement Socket.io for live execution feedback
2. **Build Advanced Analytics** - Create dashboard with execution trends and metrics
3. **Integrate LLM Services** - Connect OpenAI/Ollama for AI-powered features
4. **Add More Test Frameworks** - Support additional testing frameworks
5. **Implement Advanced Reporting** - Add custom report templates and scheduling

---

## Support & Documentation

- **Main README**: `/README.md`
- **API Docs**: `/docs/API_DOCUMENTATION.md`
- **Setup Guide**: `/docs/SETUP_AND_DEPLOYMENT.md`
- **Module Guide**: `/docs/MODULES_GUIDE.md`
- **Migration Guide**: `/STREAMLIT_TO_REACT_MIGRATION.md`
- **Examples**: `/examples/`

