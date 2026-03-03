import { describe, it, expect, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock user context
function createMockContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "test",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Embedding Module - CRITICAL", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should create embedding successfully", async () => {
    const result = await caller.embedding.createEmbedding({
      documentId: "doc-1",
      documentName: "ATM Requirements",
      content: "User should be able to withdraw money from ATM",
      documentType: "requirement",
      source: "manual",
      chunkCount: 1,
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("successfully");
    expect(result.chunkCount).toBe(1);
  });

  it("should list embeddings for user", async () => {
    // Create embedding first
    await caller.embedding.createEmbedding({
      documentId: "doc-1",
      documentName: "Test Doc",
      content: "Test content",
      documentType: "requirement",
      source: "manual",
    });

    const embeddings = await caller.embedding.listEmbeddings();
    expect(Array.isArray(embeddings)).toBe(true);
  });

  it("should query RAG successfully", async () => {
    const result = await caller.embedding.queryRAG({
      query: "ATM withdrawal",
      limit: 5,
    });

    expect(result.success).toBe(true);
    expect(result.query).toBe("ATM withdrawal");
    expect(Array.isArray(result.results)).toBe(true);
  });

  it("should return results with relevance scores", async () => {
    const result = await caller.embedding.queryRAG({
      query: "withdrawal",
    });

    if (result.results.length > 0) {
      result.results.forEach((r) => {
        expect(r.relevance).toBeGreaterThanOrEqual(0);
        expect(r.relevance).toBeLessThanOrEqual(1);
      });
    }
  });
});

describe("JIRA Integration Module", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should configure JIRA successfully", async () => {
    const result = await caller.jira.configureJira({
      instanceUrl: "https://jira.example.com",
      apiToken: "test-token",
      email: "test@example.com",
      projectKey: "ATM",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("successfully");
  });

  it("should get JIRA config", async () => {
    await caller.jira.configureJira({
      instanceUrl: "https://jira.example.com",
      apiToken: "test-token",
      email: "test@example.com",
      projectKey: "ATM",
    });

    const config = await caller.jira.getJiraConfig();
    expect(config).toBeDefined();
    expect(config?.projectKey).toBe("ATM");
  });

  it("should sync JIRA data", async () => {
    await caller.jira.configureJira({
      instanceUrl: "https://jira.example.com",
      apiToken: "test-token",
      email: "test@example.com",
      projectKey: "ATM",
    });

    const result = await caller.jira.syncJiraData();
    expect(result.success).toBe(true);
    expect(result.itemsImported).toBeGreaterThan(0);
  });
});

describe("Prompt Generation Module - CRITICAL", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should generate prompt successfully", async () => {
    const result = await caller.prompt.generatePrompt({
      requirement: "ATM Money Withdrawal",
      context: "User should be able to withdraw money safely",
      expertise: "QA Expert with 20+ years experience",
    });

    expect(result.success).toBe(true);
    expect(result.prompt).toBeDefined();
    expect(result.prompt).toContain("ATM Money Withdrawal");
    expect(result.timestamp).toBeDefined();
  });

  it("should include expertise in generated prompt", async () => {
    const result = await caller.prompt.generatePrompt({
      requirement: "Test requirement",
      expertise: "Senior QA Engineer",
    });

    expect(result.prompt).toContain("Senior QA Engineer");
  });

  it("should get prompt history", async () => {
    // Generate a prompt first
    await caller.prompt.generatePrompt({
      requirement: "Test requirement",
    });

    const history = await caller.prompt.getPromptHistory();
    expect(Array.isArray(history)).toBe(true);
  });

  it("should include test scenarios in prompt", async () => {
    const result = await caller.prompt.generatePrompt({
      requirement: "User login functionality",
    });

    expect(result.prompt).toContain("test scenarios");
    expect(result.prompt).toContain("Edge cases");
    expect(result.prompt).toContain("Error handling");
  });
});

describe("Test Case Module - CRITICAL", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should generate test cases successfully", async () => {
    const result = await caller.testCase.generateTestCases({
      requirement: "ATM Money Withdrawal",
      testType: "functional",
      complexity: "intermediate",
      count: 3,
    });

    expect(result.success).toBe(true);
    expect(result.generatedCases).toBeDefined();
    expect(result.generatedCases.length).toBe(3);
    expect(result.count).toBe(3);
  });

  it("should generate test cases with correct type", async () => {
    const result = await caller.testCase.generateTestCases({
      requirement: "API testing",
      testType: "api",
      complexity: "advanced",
      count: 2,
    });

    result.generatedCases.forEach((tc) => {
      expect(tc.testType).toBe("api");
      expect(tc.complexity).toBe("advanced");
    });
  });

  it("should include acceptance criteria", async () => {
    const result = await caller.testCase.generateTestCases({
      requirement: "Test requirement",
      testType: "functional",
      complexity: "beginner",
      count: 1,
    });

    const tc = result.generatedCases[0];
    expect(tc.acceptanceCriteria).toBeDefined();
    expect(typeof tc.acceptanceCriteria).toBe("string");
  });

  it("should list test cases", async () => {
    await caller.testCase.generateTestCases({
      requirement: "Test requirement",
      testType: "functional",
      complexity: "beginner",
      count: 2,
    });

    const testCases = await caller.testCase.listTestCases();
    expect(Array.isArray(testCases)).toBe(true);
  });

  it("should update test case status", async () => {
    const result = await caller.testCase.generateTestCases({
      requirement: "Test requirement",
      testType: "functional",
      complexity: "beginner",
      count: 1,
    });

    const testCaseId = result.generatedCases[0].id || 1;

    const updateResult = await caller.testCase.updateTestCase({
      id: testCaseId,
      status: "finalized",
    });

    expect(updateResult.success).toBe(true);
  });

  it("should get traceability matrix", async () => {
    const matrix = await caller.testCase.getTraceabilityMatrix();
    expect(Array.isArray(matrix)).toBe(true);
  });
});

describe("ATM Money Withdrawal Scenario - E2E TEST", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should complete full ATM workflow: embed -> query -> generate prompt -> create test cases", async () => {
    // Step 1: Embed ATM requirements
    const embedResult = await caller.embedding.createEmbedding({
      documentId: "atm-req-1",
      documentName: "ATM Withdrawal Requirements",
      content:
        "User should be able to insert card, enter PIN, select withdrawal amount, and receive cash. System must validate PIN and check balance.",
      documentType: "requirement",
      source: "manual",
      chunkCount: 2,
    });

    expect(embedResult.success).toBe(true);

    // Step 2: Query the embedded document
    const queryResult = await caller.embedding.queryRAG({
      query: "How should ATM validate user PIN?",
      limit: 3,
    });

    expect(queryResult.success).toBe(true);
    expect(Array.isArray(queryResult.results)).toBe(true);

    // Step 3: Generate professional QA prompt
    const promptResult = await caller.prompt.generatePrompt({
      requirement: "ATM Money Withdrawal - User inserts card, enters PIN, selects amount, receives cash",
      context: "System must validate PIN and check account balance before dispensing",
      expertise: "QA Expert with 20+ years experience",
    });

    expect(promptResult.success).toBe(true);
    expect(promptResult.prompt).toContain("test scenarios");

    // Step 4: Generate comprehensive test cases
    const testCaseResult = await caller.testCase.generateTestCases({
      requirement: "ATM Money Withdrawal",
      testType: "functional",
      complexity: "intermediate",
      count: 5,
      jiraIssueKey: "ATM-1",
    });

    expect(testCaseResult.success).toBe(true);
    expect(testCaseResult.generatedCases.length).toBe(5);

    // Verify test cases have all required fields
    testCaseResult.generatedCases.forEach((tc) => {
      expect(tc.title).toBeDefined();
      expect(tc.description).toBeDefined();
      expect(tc.steps).toBeDefined();
      expect(tc.expectedResults).toBeDefined();
      expect(tc.acceptanceCriteria).toBeDefined();
      expect(tc.testType).toBe("functional");
      expect(tc.complexity).toBe("intermediate");
    });

    // Step 5: Get traceability matrix
    const matrix = await caller.testCase.getTraceabilityMatrix();
    expect(Array.isArray(matrix)).toBe(true);
  });

  it("should handle ATM security test cases", async () => {
    const result = await caller.testCase.generateTestCases({
      requirement: "ATM PIN validation and security",
      testType: "functional",
      complexity: "advanced",
      count: 3,
    });

    expect(result.success).toBe(true);
    result.generatedCases.forEach((tc) => {
      expect(tc.complexity).toBe("advanced");
      expect(tc.testType).toBe("functional");
    });
  });

  it("should generate API test cases for ATM backend", async () => {
    const result = await caller.testCase.generateTestCases({
      requirement: "ATM withdrawal API endpoint",
      testType: "api",
      complexity: "intermediate",
      count: 4,
    });

    expect(result.success).toBe(true);
    expect(result.count).toBe(4);
    result.generatedCases.forEach((tc) => {
      expect(tc.testType).toBe("api");
    });
  });
});

describe("Extended Modules - Stubs", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should have test script stub", async () => {
    const scripts = await caller.testScript.listScripts();
    expect(Array.isArray(scripts)).toBe(true);
  });

  it("should have execution stub", async () => {
    const result = await caller.execution.listExecutions();
    expect(result.executions).toBeDefined();
    expect(Array.isArray(result.executions)).toBe(true);
  });

  it("should have report stub", async () => {
    const result = await caller.report.generateReport({
      executionId: "test-exec",
      format: "html",
    });
    expect(result.success).toBe(true);
  });

  it("should have git integration stub", async () => {
    const repos = await caller.git.listRepositories();
    expect(Array.isArray(repos)).toBe(true);
  });

  it("should have PR review stub", async () => {
    const result = await caller.prReview.reviewPullRequest({
      repositoryId: "repo-1",
      prNumber: 1,
    });
    expect(result.success).toBe(true);
  });

  it("should have CI/CD stub", async () => {
    const pipelines = await caller.cicd.listPipelines();
    expect(Array.isArray(pipelines)).toBe(true);
  });
});
