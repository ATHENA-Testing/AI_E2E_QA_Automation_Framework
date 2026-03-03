# API Documentation - AI E2E Testing Framework

Complete API reference for all tRPC procedures and endpoints in the AI E2E Testing Framework.

## Table of Contents

1. [Authentication](#authentication)
2. [Embedding & RAG](#embedding--rag)
3. [JIRA Integration](#jira-integration)
4. [Test Case Management](#test-case-management)
5. [Test Script Generation](#test-script-generation)
6. [Script Execution](#script-execution)
7. [Report Generation](#report-generation)
8. [Git Integration](#git-integration)
9. [PR Review](#pr-review)
10. [CI/CD Integration](#cicd-integration)
11. [System Routes](#system-routes)

---

## Authentication

### Overview

The API uses Manus OAuth 2.0 for authentication. All protected endpoints require a valid session cookie set during the OAuth callback.

### Public Procedures

#### `auth.me`

Get current authenticated user information.

**Type**: Query  
**Authentication**: Public (returns null if not authenticated)

**Response**:
```typescript
{
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  loginMethod: string | null;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
  lastSignedIn: Date;
} | null
```

**Example**:
```typescript
const user = await trpc.auth.me.useQuery();
if (user) {
  console.log(`Logged in as ${user.name}`);
}
```

#### `auth.logout`

Logout the current user and clear session.

**Type**: Mutation  
**Authentication**: Public

**Response**:
```typescript
{
  success: boolean;
}
```

**Example**:
```typescript
const logout = trpc.auth.logout.useMutation();
await logout.mutateAsync();
```

---

## Embedding & RAG

### Overview

The Embedding & RAG module manages semantic document embeddings and retrieval-augmented generation for intelligent context retrieval.

### Procedures

#### `embedding.createEmbedding`

Create a new document embedding for RAG knowledge base.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  documentId: string;           // Unique document identifier
  documentName: string;         // Human-readable name
  content: string;              // Document content
  embedding: string;            // JSON stringified embedding vector
  documentType: "requirement" | "user_story" | "epic" | "custom";
  source: "manual" | "jira" | "import" | "api";
}
```

**Response**:
```typescript
{
  success: boolean;
  embeddingId?: number;
}
```

**Example**:
```typescript
await trpc.embedding.createEmbedding.mutate({
  documentId: "REQ-001",
  documentName: "User Login Requirement",
  content: "Users should be able to login with email and password...",
  embedding: JSON.stringify([0.1, 0.2, 0.3, ...]),
  documentType: "requirement",
  source: "manual"
});
```

#### `embedding.listEmbeddings`

Retrieve all embeddings for the current user.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  documentId: string;
  documentName: string;
  documentType: string;
  source: string;
  createdAt: Date;
  updatedAt: Date;
}>
```

**Example**:
```typescript
const embeddings = await trpc.embedding.listEmbeddings.useQuery();
```

#### `embedding.queryRAG`

Execute a semantic search query against the knowledge base.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  query: string;           // Search query
  limit?: number;          // Max results (default: 5)
  threshold?: number;      // Similarity threshold (0-1)
}
```

**Response**:
```typescript
{
  success: boolean;
  results: Array<{
    documentId: string;
    documentName: string;
    content: string;
    similarity: number;
    documentType: string;
  }>;
}
```

**Example**:
```typescript
const results = await trpc.embedding.queryRAG.mutate({
  query: "How should users authenticate?",
  limit: 10,
  threshold: 0.7
});
```

---

## JIRA Integration

### Overview

Connect and synchronize with JIRA instances for importing requirements and project data.

### Procedures

#### `jira.configureJira`

Configure JIRA instance connection.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  instanceUrl: string;     // JIRA instance URL (e.g., https://company.atlassian.net)
  apiToken: string;        // JIRA API token
  email: string;           // JIRA account email
  projectKey: string;      // JIRA project key
}
```

**Response**:
```typescript
{
  success: boolean;
  configId?: number;
}
```

**Example**:
```typescript
await trpc.jira.configureJira.mutate({
  instanceUrl: "https://mycompany.atlassian.net",
  apiToken: "ATATT3xFfGF0...",
  email: "user@example.com",
  projectKey: "TEST"
});
```

#### `jira.getJiraConfig`

Retrieve current JIRA configuration (without sensitive data).

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
{
  id: number;
  instanceUrl: string;
  projectKey: string;
  email: string;
  lastSyncedAt: Date | null;
} | null
```

**Example**:
```typescript
const config = await trpc.jira.getJiraConfig.useQuery();
```

#### `jira.syncJiraData`

Synchronize issues, epics, and user stories from JIRA.

**Type**: Mutation  
**Authentication**: Protected

**Response**:
```typescript
{
  success: boolean;
  syncedCount: number;
  lastSyncedAt: Date;
}
```

**Example**:
```typescript
const result = await trpc.jira.syncJiraData.mutate();
console.log(`Synced ${result.syncedCount} items`);
```

---

## Test Case Management

### Overview

Create, manage, and generate test cases with AI assistance.

### Procedures

#### `testCase.createTestCase`

Create a new test case.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  title: string;                                           // Test case title
  description: string;                                     // Detailed description
  testType: "functional" | "ui" | "api" | "mobile" | "performance" | "security";
  complexity: "low" | "medium" | "high";                  // Complexity level
  steps: string;                                           // Test steps (multiline)
  expectedResults: string;                                 // Expected outcomes
  preconditions?: string;                                  // Prerequisites
  tags?: string[];                                         // Tags for organization
}
```

**Response**:
```typescript
{
  success: boolean;
  testCaseId?: number;
}
```

**Example**:
```typescript
await trpc.testCase.createTestCase.mutate({
  title: "User Login with Valid Credentials",
  description: "Verify user can login with valid email and password",
  testType: "functional",
  complexity: "low",
  steps: "1. Navigate to login page\n2. Enter email\n3. Enter password\n4. Click login",
  expectedResults: "User is logged in and redirected to dashboard",
  preconditions: "User account exists",
  tags: ["authentication", "critical"]
});
```

#### `testCase.listTestCases`

Retrieve all test cases for the current user.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  title: string;
  description: string;
  testType: string;
  complexity: string;
  createdAt: Date;
  updatedAt: Date;
}>
```

**Example**:
```typescript
const testCases = await trpc.testCase.listTestCases.useQuery();
```

#### `testCase.generateTestCases`

Generate test cases from a requirement using AI.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  requirement: string;                                     // Requirement text
  testType: "functional" | "ui" | "api" | "mobile" | "performance" | "security";
  count?: number;                                          // Number of test cases to generate (default: 3)
}
```

**Response**:
```typescript
{
  success: boolean;
  generatedCases: Array<{
    title: string;
    description: string;
    steps: string;
    expectedResults: string;
  }>;
}
```

**Example**:
```typescript
const generated = await trpc.testCase.generateTestCases.mutate({
  requirement: "Users should be able to reset their password via email",
  testType: "functional",
  count: 5
});
```

---

## Test Script Generation

### Overview

Generate test scripts in multiple frameworks with advanced patterns.

### Procedures

#### `testScript.createTestScript`

Create a new test script.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  testCaseId: number;                                      // Associated test case ID
  title: string;                                           // Script title
  framework: "selenium" | "playwright" | "cypress" | "testcafe" | "robot_framework" | "pytest" | "rest_assured" | "postman" | "appium";
  scriptContent: string;                                   // Generated script code
  pageObjectModel: boolean;                                // Use POM pattern
  dataDriven: boolean;                                     // Use data-driven approach
  language?: string;                                       // Programming language
}
```

**Response**:
```typescript
{
  success: boolean;
  scriptId?: number;
}
```

**Example**:
```typescript
await trpc.testScript.createTestScript.mutate({
  testCaseId: 1,
  title: "Login Test - Playwright",
  framework: "playwright",
  scriptContent: "import { test, expect } from '@playwright/test';\n...",
  pageObjectModel: true,
  dataDriven: false,
  language: "javascript"
});
```

#### `testScript.listTestScripts`

Retrieve all test scripts for the current user.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  testCaseId: number;
  title: string;
  framework: string;
  language: string;
  pageObjectModel: boolean;
  dataDriven: boolean;
  createdAt: Date;
  updatedAt: Date;
}>
```

**Example**:
```typescript
const scripts = await trpc.testScript.listTestScripts.useQuery();
```

#### `testScript.generateScript`

Generate a test script from a test case.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  testCaseId: number;                                      // Test case ID
  framework: "selenium" | "playwright" | "cypress" | "testcafe" | "robot_framework" | "pytest" | "rest_assured" | "postman" | "appium";
  language?: string;                                       // Programming language
  includePageObjectModel: boolean;                         // Include POM pattern
  includeDataDriven: boolean;                              // Include data-driven setup
}
```

**Response**:
```typescript
{
  success: boolean;
  scriptContent: string;
  scriptId?: number;
}
```

**Example**:
```typescript
const result = await trpc.testScript.generateScript.mutate({
  testCaseId: 1,
  framework: "playwright",
  language: "javascript",
  includePageObjectModel: true,
  includeDataDriven: false
});
```

---

## Script Execution

### Overview

Execute test scripts with real-time monitoring and feedback.

### Procedures

#### `execution.executeScript`

Execute a test script.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  testScriptId: number;                                    // Script to execute
  browsers?: Array<"chrome" | "firefox" | "safari" | "edge">;  // Browsers to test
  parallelMode: boolean;                                   // Run in parallel
  timeout?: number;                                        // Execution timeout (ms)
}
```

**Response**:
```typescript
{
  success: boolean;
  executionId: number;
  status: "queued" | "running" | "completed" | "failed";
}
```

**Example**:
```typescript
const execution = await trpc.execution.executeScript.mutate({
  testScriptId: 1,
  browsers: ["chrome", "firefox"],
  parallelMode: true,
  timeout: 60000
});
```

#### `execution.getExecutionHistory`

Retrieve execution history for the current user.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  testScriptId: number;
  status: string;
  result: "passed" | "failed" | "skipped";
  duration: number;
  startedAt: Date;
  completedAt: Date | null;
}>
```

**Example**:
```typescript
const history = await trpc.execution.getExecutionHistory.useQuery();
```

---

## Report Generation

### Overview

Generate comprehensive test reports in multiple formats.

### Procedures

#### `report.generateReport`

Generate test execution report.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  executionRecordId: number;                               // Execution record ID
  formats: Array<"html" | "pdf" | "json" | "xml" | "csv">;  // Output formats
  includeCharts: boolean;                                  // Include visualizations
  includeRecommendations: boolean;                         // Include AI recommendations
}
```

**Response**:
```typescript
{
  success: boolean;
  generatedReports: Array<{
    format: string;
    url: string;
    size: number;
  }>;
}
```

**Example**:
```typescript
const reports = await trpc.report.generateReport.mutate({
  executionRecordId: 1,
  formats: ["html", "pdf", "json"],
  includeCharts: true,
  includeRecommendations: true
});
```

#### `report.getReports`

Retrieve all generated reports.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  executionRecordId: number;
  format: string;
  url: string;
  size: number;
  createdAt: Date;
}>
```

**Example**:
```typescript
const reports = await trpc.report.getReports.useQuery();
```

---

## Git Integration

### Overview

Manage Git repositories and version control operations.

### Procedures

#### `git.configureRepository`

Configure a Git repository connection.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  repositoryUrl: string;                                   // Repository URL
  branch: string;                                          // Default branch
  accessToken: string;                                     // Git access token
}
```

**Response**:
```typescript
{
  success: boolean;
  configId?: number;
}
```

**Example**:
```typescript
await trpc.git.configureRepository.mutate({
  repositoryUrl: "https://github.com/user/repo.git",
  branch: "main",
  accessToken: "ghp_..."
});
```

#### `git.getRepositories`

Retrieve configured repositories.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  repositoryUrl: string;
  branch: string;
  lastSyncedAt: Date | null;
}>
```

**Example**:
```typescript
const repos = await trpc.git.getRepositories.useQuery();
```

#### `git.commitChanges`

Commit changes to repository.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  gitConfigId: number;                                     // Repository config ID
  message: string;                                         // Commit message
  files: string[];                                         // Files to commit
  author?: string;                                         // Author name
}
```

**Response**:
```typescript
{
  success: boolean;
  commitHash: string;
}
```

**Example**:
```typescript
const commit = await trpc.git.commitChanges.mutate({
  gitConfigId: 1,
  message: "Add test scripts for login feature",
  files: ["tests/login.test.ts", "tests/pages/LoginPage.ts"],
  author: "Test Bot"
});
```

---

## PR Review

### Overview

Analyze pull requests with AI-powered code review.

### Procedures

#### `prReview.reviewPullRequest`

Review a pull request.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  gitConfigId: number;                                     // Repository config ID
  prNumber: number;                                        // Pull request number
  reviewTemplate: "quick" | "comprehensive" | "security" | "performance";
}
```

**Response**:
```typescript
{
  success: boolean;
  reviewId: number;
}
```

**Example**:
```typescript
const review = await trpc.prReview.reviewPullRequest.mutate({
  gitConfigId: 1,
  prNumber: 123,
  reviewTemplate: "comprehensive"
});
```

#### `prReview.getReviews`

Retrieve all PR reviews.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  gitConfigId: number;
  prNumber: number;
  status: string;
  codeQualityScore: number;
  securityScore: number;
  performanceScore: number;
  testingScore: number;
  createdAt: Date;
}>
```

**Example**:
```typescript
const reviews = await trpc.prReview.getReviews.useQuery();
```

---

## CI/CD Integration

### Overview

Manage CI/CD pipelines and automation.

### Procedures

#### `cicd.createPipeline`

Create a CI/CD pipeline configuration.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  platform: "github_actions" | "jenkins" | "gitlab_ci" | "circleci";
  configName: string;                                      // Configuration name
  configContent: string;                                   // Pipeline configuration
}
```

**Response**:
```typescript
{
  success: boolean;
  configId?: number;
}
```

**Example**:
```typescript
await trpc.cicd.createPipeline.mutate({
  platform: "github_actions",
  configName: "Test Pipeline",
  configContent: `name: Tests\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n...`
});
```

#### `cicd.getPipelines`

Retrieve all CI/CD pipelines.

**Type**: Query  
**Authentication**: Protected

**Response**:
```typescript
Array<{
  id: number;
  platform: string;
  configName: string;
  lastRunAt: Date | null;
  lastRunStatus: string;
}>
```

**Example**:
```typescript
const pipelines = await trpc.cicd.getPipelines.useQuery();
```

#### `cicd.triggerPipeline`

Trigger a CI/CD pipeline execution.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  cicdConfigId: number;                                    // Pipeline config ID
  branch?: string;                                         // Branch to run on
}
```

**Response**:
```typescript
{
  success: boolean;
  buildId: string;
}
```

**Example**:
```typescript
const build = await trpc.cicd.triggerPipeline.mutate({
  cicdConfigId: 1,
  branch: "main"
});
```

---

## System Routes

### Overview

System-level operations and owner notifications.

### Procedures

#### `system.notifyOwner`

Send notification to project owner.

**Type**: Mutation  
**Authentication**: Protected

**Input**:
```typescript
{
  title: string;                                           // Notification title
  content: string;                                         // Notification content
}
```

**Response**:
```typescript
{
  success: boolean;
}
```

**Example**:
```typescript
await trpc.system.notifyOwner.mutate({
  title: "Test Execution Completed",
  content: "All tests passed successfully"
});
```

---

## Error Handling

All API endpoints follow standard error handling patterns:

### Error Response Format

```typescript
{
  code: "UNAUTHORIZED" | "FORBIDDEN" | "NOT_FOUND" | "BAD_REQUEST" | "INTERNAL_SERVER_ERROR";
  message: string;
  cause?: unknown;
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | User not authenticated |
| `FORBIDDEN` | 403 | User lacks permission |
| `NOT_FOUND` | 404 | Resource not found |
| `BAD_REQUEST` | 400 | Invalid input |
| `CONFLICT` | 409 | Resource already exists |
| `INTERNAL_SERVER_ERROR` | 500 | Server error |

### Error Handling Example

```typescript
try {
  await trpc.testCase.createTestCase.mutate({...});
} catch (error) {
  if (error.code === 'UNAUTHORIZED') {
    // Handle auth error
  } else if (error.code === 'BAD_REQUEST') {
    // Handle validation error
  }
}
```

---

## Rate Limiting

API endpoints are rate-limited to prevent abuse:

- **Default Limit**: 100 requests per minute per user
- **Burst Limit**: 10 requests per second
- **Headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

---

## Best Practices

### 1. Always Handle Errors

```typescript
const mutation = trpc.testCase.createTestCase.useMutation({
  onError: (error) => {
    toast.error(error.message);
  }
});
```

### 2. Use Optimistic Updates

```typescript
const utils = trpc.useUtils();
const mutation = trpc.testCase.createTestCase.useMutation({
  onMutate: async (newCase) => {
    await utils.testCase.listTestCases.cancel();
    const previousData = utils.testCase.listTestCases.getData();
    utils.testCase.listTestCases.setData(undefined, (old) => [...old, newCase]);
    return { previousData };
  },
  onError: (err, newCase, context) => {
    utils.testCase.listTestCases.setData(undefined, context.previousData);
  }
});
```

### 3. Validate Input Before Sending

```typescript
const form = useForm({
  resolver: zodResolver(testCaseSchema)
});

// Form validation happens before mutation
await mutation.mutateAsync(form.getValues());
```

### 4. Use Proper Loading States

```typescript
<Button disabled={mutation.isPending}>
  {mutation.isPending ? "Creating..." : "Create Test Case"}
</Button>
```

---

## Versioning

- **Current Version**: 1.0.0
- **API Version**: v1
- **Last Updated**: February 2026

---

**For more information, see the main [README.md](../README.md)**
