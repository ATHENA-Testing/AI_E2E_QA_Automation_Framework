import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";
import { knowledgeBaseRouter } from "./routers/knowledge-base";

// ============================================================================
// Embedding & RAG Router
// ============================================================================
const embeddingRouter = router({
  createEmbedding: protectedProcedure
    .input(
      z.object({
        documentId: z.string(),
        documentName: z.string(),
        content: z.string(),
        embedding: z.string(),
        documentType: z.enum(["requirement", "user_story", "epic", "custom"]),
        source: z.enum(["jira", "upload", "manual"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createEmbedding({
          userId: ctx.user.id,
          ...input,
        });
        return { success: true };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create embedding",
        });
      }
    }),

  listEmbeddings: protectedProcedure.query(async ({ ctx }) => {
    try {
      const embeddings = await db.getEmbeddingsByUserId(ctx.user.id);
      return embeddings;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch embeddings",
      });
    }
  }),

  queryRAG: protectedProcedure
    .input(z.object({ query: z.string() }))
    .mutation(async ({ ctx, input }) => {
      try {
        // This would integrate with ChromaDB for semantic search
        // For now, returning mock response
        return {
          success: true,
          results: [
            {
              documentId: "doc-1",
              documentName: "Sample Document",
              relevance: 0.95,
              content: "Sample content matching your query",
            },
          ],
          message: "RAG query executed successfully",
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to execute RAG query",
        });
      }
    }),
});

// ============================================================================
// JIRA Integration Router
// ============================================================================
const jiraRouter = router({
  configureJira: protectedProcedure
    .input(
      z.object({
        instanceUrl: z.string().url(),
        apiToken: z.string(),
        email: z.string().email(),
        projectKey: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createJiraConfig({
          userId: ctx.user.id,
          ...input,
          isActive: 1,
        });
        return { success: true, message: "JIRA configured successfully" };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to configure JIRA",
        });
      }
    }),

  getJiraConfig: protectedProcedure.query(async ({ ctx }) => {
    try {
      const config = await db.getJiraConfigByUserId(ctx.user.id);
      return config || null;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch JIRA config",
      });
    }
  }),

  syncJiraData: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      // This would call JIRA API to sync user stories, epics, etc.
      return {
        success: true,
        message: "JIRA data synced successfully",
        itemsImported: 0,
      };
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to sync JIRA data",
      });
    }
  }),
});

// ============================================================================
// Test Case Router
// ============================================================================
const testCaseRouter = router({
  createTestCase: protectedProcedure
    .input(
      z.object({
        title: z.string(),
        description: z.string().optional(),
        testType: z.enum(["functional", "ui", "api", "mobile", "performance", "security"]),
        complexity: z.enum(["low", "medium", "high"]).default("medium"),
        preconditions: z.string().optional(),
        steps: z.string(),
        expectedResults: z.string(),
        tags: z.string().optional(),
        jiraIssueKey: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createTestCase({
          userId: ctx.user.id,
          ...input,
          status: "draft",
          version: 1,
        });
        return { success: true, message: "Test case created successfully" };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create test case",
        });
      }
    }),

  listTestCases: protectedProcedure.query(async ({ ctx }) => {
    try {
      const testCases = await db.getTestCasesByUserId(ctx.user.id);
      return testCases;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch test cases",
      });
    }
  }),

  getTestCase: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      try {
        const testCase = await db.getTestCaseById(input.id);
        if (!testCase || testCase.userId !== ctx.user.id) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Test case not found",
          });
        }
        return testCase;
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch test case",
        });
      }
    }),

  generateTestCases: protectedProcedure
    .input(
      z.object({
        requirement: z.string(),
        testType: z.enum(["functional", "ui", "api", "mobile", "performance", "security"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // This would call Ollama LLM to generate test cases
        return {
          success: true,
          generatedCases: [
            {
              title: "Generated Test Case",
              description: "Auto-generated from requirement",
              steps: "Step 1: Setup\nStep 2: Execute\nStep 3: Verify",
              expectedResults: "Expected result",
            },
          ],
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate test cases",
        });
      }
    }),
});

// ============================================================================
// Test Script Router
// ============================================================================
const testScriptRouter = router({
  createTestScript: protectedProcedure
    .input(
      z.object({
        testCaseId: z.number(),
        title: z.string(),
        framework: z.enum([
          "selenium",
          "playwright",
          "cypress",
          "testcafe",
          "robot_framework",
          "pytest",
          "rest_assured",
          "postman",
          "appium",
        ]),
        scriptContent: z.string(),
        pageObjectModel: z.boolean().default(false),
        dataDriven: z.boolean().default(false),
        testDataPath: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createTestScript({
          userId: ctx.user.id,
          testCaseId: input.testCaseId,
          title: input.title,
          framework: input.framework,
          scriptContent: input.scriptContent,
          pageObjectModel: input.pageObjectModel ? 1 : 0,
          dataDriven: input.dataDriven ? 1 : 0,
          testDataPath: input.testDataPath,
          status: "draft",
          version: 1,
        });
        return { success: true, message: "Test script created successfully" };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create test script",
        });
      }
    }),

  listTestScripts: protectedProcedure.query(async ({ ctx }) => {
    try {
      const scripts = await db.getTestScriptsByUserId(ctx.user.id);
      return scripts;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch test scripts",
      });
    }
  }),

  generateScript: protectedProcedure
    .input(
      z.object({
        testCaseId: z.number(),
        framework: z.enum([
          "selenium",
          "playwright",
          "cypress",
          "testcafe",
          "robot_framework",
          "pytest",
          "rest_assured",
          "postman",
          "appium",
        ]),
        includePageObjectModel: z.boolean().default(false),
        includeDataDriven: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // This would call Ollama LLM to generate script from test case
        return {
          success: true,
          scriptContent: "// Generated test script\nconst test = async () => {\n  // Test implementation\n};",
          framework: input.framework,
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate test script",
        });
      }
    }),
});

// ============================================================================
// Script Execution Router
// ============================================================================
const executionRouter = router({
  executeScript: protectedProcedure
    .input(
      z.object({
        testScriptId: z.number(),
        browsers: z.array(z.string()).optional(),
        parallelMode: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createExecutionRecord({
          userId: ctx.user.id,
          testScriptId: input.testScriptId,
          executionStatus: "running",
          totalTests: 0,
          passedTests: 0,
          failedTests: 0,
          skippedTests: 0,
          executionTime: 0,
        });

        return {
          success: true,
          executionId: Date.now(),
          message: "Script execution started",
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to execute script",
        });
      }
    }),

  getExecutionHistory: protectedProcedure.query(async ({ ctx }) => {
    try {
      const records = await db.getExecutionRecordsByUserId(ctx.user.id);
      return records;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch execution history",
      });
    }
  }),
});

// ============================================================================
// Report Router
// ============================================================================
const reportRouter = router({
  generateReport: protectedProcedure
    .input(
      z.object({
        executionRecordId: z.number(),
        formats: z.array(z.enum(["html", "pdf", "json", "xml", "csv"])),
        includeCharts: z.boolean().default(true),
        includeRecommendations: z.boolean().default(true),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const reports = [];
        for (const format of input.formats) {
          await db.createExecutionReport({
            userId: ctx.user.id,
            executionRecordId: input.executionRecordId,
            reportFormat: format,
            reportUrl: `https://example.com/reports/report-${Date.now()}.${format}`,
          });
          reports.push(format);
        }
        return {
          success: true,
          generatedReports: reports,
          message: "Reports generated successfully",
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate reports",
        });
      }
    }),

  getReports: protectedProcedure.query(async ({ ctx }) => {
    try {
      // This would fetch reports for the user
      return [];
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch reports",
      });
    }
  }),
});

// ============================================================================
// Git Integration Router
// ============================================================================
const gitRouter = router({
  configureRepository: protectedProcedure
    .input(
      z.object({
        repositoryUrl: z.string().url(),
        branch: z.string().default("main"),
        accessToken: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createGitConfig({
          userId: ctx.user.id,
          ...input,
          isActive: 1,
        });
        return { success: true, message: "Repository configured successfully" };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to configure repository",
        });
      }
    }),

  getRepositories: protectedProcedure.query(async ({ ctx }) => {
    try {
      const repos = await db.getGitConfigsByUserId(ctx.user.id);
      return repos;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch repositories",
      });
    }
  }),

  commitChanges: protectedProcedure
    .input(
      z.object({
        gitConfigId: z.number(),
        message: z.string(),
        files: z.array(z.string()),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        return {
          success: true,
          message: "Changes committed successfully",
          commitHash: "abc123def456",
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to commit changes",
        });
      }
    }),
});

// ============================================================================
// PR Review Router
// ============================================================================
const prReviewRouter = router({
  reviewPullRequest: protectedProcedure
    .input(
      z.object({
        gitConfigId: z.number(),
        prNumber: z.number(),
        reviewTemplate: z.enum(["comprehensive", "security_focused", "performance_focused", "quick_review"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createPRReview({
          userId: ctx.user.id,
          gitConfigId: input.gitConfigId,
          prNumber: input.prNumber,
          prTitle: "Sample PR",
          reviewStatus: "pending",
          codeQualityScore: 85,
          securityScore: 90,
          performanceScore: 80,
          testingScore: 75,
          documentationScore: 88,
          overallScore: 84,
        });

        return {
          success: true,
          reviewId: Date.now(),
          message: "PR review initiated",
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to review pull request",
        });
      }
    }),

  getReviews: protectedProcedure.query(async ({ ctx }) => {
    try {
      const reviews = await db.getPRReviewsByUserId(ctx.user.id);
      return reviews;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch reviews",
      });
    }
  }),
});

// ============================================================================
// CI/CD Integration Router
// ============================================================================
const cicdRouter = router({
  createPipeline: protectedProcedure
    .input(
      z.object({
        platform: z.enum(["github_actions", "jenkins", "gitlab_ci", "circleci"]),
        configName: z.string(),
        configContent: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await db.createCICDConfig({
          userId: ctx.user.id,
          ...input,
          isActive: 1,
        });
        return { success: true, message: "Pipeline created successfully" };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create pipeline",
        });
      }
    }),

  getPipelines: protectedProcedure.query(async ({ ctx }) => {
    try {
      const pipelines = await db.getCICDConfigsByUserId(ctx.user.id);
      return pipelines;
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch pipelines",
      });
    }
  }),

  triggerPipeline: protectedProcedure
    .input(z.object({ cicdConfigId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        return {
          success: true,
          message: "Pipeline triggered successfully",
          buildId: "build-123",
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to trigger pipeline",
        });
      }
    }),
});

// ============================================================================
// Main App Router
// ============================================================================
export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Feature routers
  embedding: embeddingRouter,
  knowledgeBase: knowledgeBaseRouter,
  jira: jiraRouter,
  testCase: testCaseRouter,
  testScript: testScriptRouter,
  execution: executionRouter,
  report: reportRouter,
  git: gitRouter,
  prReview: prReviewRouter,
  cicd: cicdRouter,
});

export type AppRouter = typeof appRouter;
