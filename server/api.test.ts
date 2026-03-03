import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return ctx;
}

describe("API Routes", () => {
  describe("Embedding Router", () => {
    it("should create an embedding", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.embedding.createEmbedding({
        documentId: "doc-1",
        documentName: "Test Document",
        content: "Test content",
        embedding: JSON.stringify([0.1, 0.2, 0.3]),
        documentType: "custom",
        source: "manual",
      });

      expect(result).toEqual({ success: true });
    });

    it("should list embeddings", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.embedding.listEmbeddings();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should execute RAG query", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.embedding.queryRAG({ query: "test query" });
      expect(result.success).toBe(true);
      expect(Array.isArray(result.results)).toBe(true);
    });
  });

  describe("JIRA Router", () => {
    it("should configure JIRA", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.jira.configureJira({
        instanceUrl: "https://test.atlassian.net",
        apiToken: "test-token",
        email: "test@example.com",
        projectKey: "TEST",
      });

      expect(result.success).toBe(true);
    });

    it("should get JIRA config", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.jira.getJiraConfig();
      expect(result === null || typeof result === "object").toBe(true);
    });

    it("should sync JIRA data", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.jira.syncJiraData();
      expect(result.success).toBe(true);
    });
  });

  describe("Test Case Router", () => {
    it("should create a test case", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.testCase.createTestCase({
        title: "Test Login",
        description: "Test user login functionality",
        testType: "functional",
        complexity: "medium",
        steps: "1. Open app\n2. Enter credentials\n3. Click login",
        expectedResults: "User should be logged in",
      });

      expect(result.success).toBe(true);
    });

    it("should list test cases", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.testCase.listTestCases();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should generate test cases from requirement", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.testCase.generateTestCases({
        requirement: "User should be able to login with email and password",
        testType: "functional",
      });

      expect(result.success).toBe(true);
      expect(Array.isArray(result.generatedCases)).toBe(true);
    });
  });

  describe("Test Script Router", () => {
    it("should create a test script", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.testScript.createTestScript({
        testCaseId: 1,
        title: "Login Script",
        framework: "selenium",
        scriptContent: "const test = async () => { };",
        pageObjectModel: true,
        dataDriven: false,
      });

      expect(result.success).toBe(true);
    });

    it("should list test scripts", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.testScript.listTestScripts();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should generate script from test case", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.testScript.generateScript({
        testCaseId: 1,
        framework: "playwright",
        includePageObjectModel: true,
        includeDataDriven: false,
      });

      expect(result.success).toBe(true);
      expect(typeof result.scriptContent).toBe("string");
    });
  });

  describe("Execution Router", () => {
    it("should execute a script", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.execution.executeScript({
        testScriptId: 1,
        parallelMode: false,
      });

      expect(result.success).toBe(true);
      expect(typeof result.executionId).toBe("number");
    });

    it("should get execution history", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.execution.getExecutionHistory();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Report Router", () => {
    it("should generate reports", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.report.generateReport({
        executionRecordId: 1,
        formats: ["html", "json"],
        includeCharts: true,
        includeRecommendations: true,
      });

      expect(result.success).toBe(true);
      expect(Array.isArray(result.generatedReports)).toBe(true);
    });

    it("should get reports", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.report.getReports();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Git Router", () => {
    it("should configure repository", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.git.configureRepository({
        repositoryUrl: "https://github.com/test/repo.git",
        branch: "main",
        accessToken: "test-token",
      });

      expect(result.success).toBe(true);
    });

    it("should get repositories", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.git.getRepositories();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should commit changes", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.git.commitChanges({
        gitConfigId: 1,
        message: "Test commit",
        files: ["file1.ts", "file2.ts"],
      });

      expect(result.success).toBe(true);
      expect(typeof result.commitHash).toBe("string");
    });
  });

  describe("PR Review Router", () => {
    it("should review a pull request", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.prReview.reviewPullRequest({
        gitConfigId: 1,
        prNumber: 123,
        reviewTemplate: "comprehensive",
      });

      expect(result.success).toBe(true);
      expect(typeof result.reviewId).toBe("number");
    });

    it("should get reviews", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.prReview.getReviews();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("CI/CD Router", () => {
    it("should create a pipeline", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.cicd.createPipeline({
        platform: "github_actions",
        configName: "Test Pipeline",
        configContent: "name: Test\non: push",
      });

      expect(result.success).toBe(true);
    });

    it("should get pipelines", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.cicd.getPipelines();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should trigger a pipeline", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.cicd.triggerPipeline({
        cicdConfigId: 1,
      });

      expect(result.success).toBe(true);
      expect(typeof result.buildId).toBe("string");
    });
  });
});
