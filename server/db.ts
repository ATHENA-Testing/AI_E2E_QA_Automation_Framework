import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, embeddings, InsertEmbedding, jiraConfigs, InsertJiraConfig, testCases, InsertTestCase, testScripts, InsertTestScript, executions, InsertExecution, reports, InsertReport, gitRepositories, InsertGitRepository, prReviews, InsertPRReview, cicdConfigs, InsertCICDConfig, requirementAnalysis, InsertRequirementAnalysis, traceabilityMatrix, InsertTraceabilityMatrix } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============================================================================
// User Management
// ============================================================================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============================================================================
// Embedding Management
// ============================================================================

export async function createEmbedding(data: InsertEmbedding) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(embeddings).values(data);
}

export async function getEmbeddingsByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(embeddings).where(eq(embeddings.userId, userId));
}

export async function getEmbeddingById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(embeddings).where(eq(embeddings.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============================================================================
// JIRA Configuration Management
// ============================================================================

export async function createJiraConfig(data: InsertJiraConfig) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(jiraConfigs).values(data);
}

export async function getJiraConfigByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(jiraConfigs).where(eq(jiraConfigs.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateJiraConfig(id: number, data: Partial<InsertJiraConfig>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(jiraConfigs).set(data).where(eq(jiraConfigs.id, id));
}

// ============================================================================
// Test Case Management
// ============================================================================

export async function createTestCase(data: InsertTestCase) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(testCases).values(data);
  return result;
}

export async function getTestCasesByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(testCases).where(eq(testCases.userId, userId));
}

export async function getTestCaseById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(testCases).where(eq(testCases.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateTestCase(id: number, data: Partial<InsertTestCase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(testCases).set(data).where(eq(testCases.id, id));
}

// ============================================================================
// Test Script Management
// ============================================================================

export async function createTestScript(data: InsertTestScript) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(testScripts).values(data);
  return result;
}

export async function getTestScriptsByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(testScripts).where(eq(testScripts.userId, userId));
}

export async function getTestScriptById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(testScripts).where(eq(testScripts.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateTestScript(id: number, data: Partial<InsertTestScript>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(testScripts).set(data).where(eq(testScripts.id, id));
}

// ============================================================================
// Execution Management
// ============================================================================

export async function createExecution(data: InsertExecution) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(executions).values(data);
  return result;
}

export async function getExecutionsByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(executions).where(eq(executions.userId, userId));
}

export async function getExecutionById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(executions).where(eq(executions.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateExecution(id: number, data: Partial<InsertExecution>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(executions).set(data).where(eq(executions.id, id));
}

// ============================================================================
// Report Management
// ============================================================================

export async function createReport(data: InsertReport) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(reports).values(data);
  return result;
}

export async function getReportsByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(reports).where(eq(reports.userId, userId));
}

export async function getReportById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(reports).where(eq(reports.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============================================================================
// Git Repository Management
// ============================================================================

export async function createGitRepository(data: InsertGitRepository) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(gitRepositories).values(data);
  return result;
}

export async function getGitRepositoriesByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(gitRepositories).where(eq(gitRepositories.userId, userId));
}

export async function getGitRepositoryById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(gitRepositories).where(eq(gitRepositories.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateGitRepository(id: number, data: Partial<InsertGitRepository>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(gitRepositories).set(data).where(eq(gitRepositories.id, id));
}

// ============================================================================
// PR Review Management
// ============================================================================

export async function createPRReview(data: InsertPRReview) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(prReviews).values(data);
  return result;
}

export async function getPRReviewsByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(prReviews).where(eq(prReviews.userId, userId));
}

export async function getPRReviewById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(prReviews).where(eq(prReviews.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updatePRReview(id: number, data: Partial<InsertPRReview>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(prReviews).set(data).where(eq(prReviews.id, id));
}

// ============================================================================
// CI/CD Configuration Management
// ============================================================================

export async function createCICDConfig(data: InsertCICDConfig) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(cicdConfigs).values(data);
  return result;
}

export async function getCICDConfigsByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(cicdConfigs).where(eq(cicdConfigs.userId, userId));
}

export async function getCICDConfigById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(cicdConfigs).where(eq(cicdConfigs.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateCICDConfig(id: number, data: Partial<InsertCICDConfig>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(cicdConfigs).set(data).where(eq(cicdConfigs.id, id));
}

// ============================================================================
// Requirement Analysis Management
// ============================================================================

export async function createRequirementAnalysis(data: InsertRequirementAnalysis) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(requirementAnalysis).values(data);
  return result;
}

export async function getRequirementAnalysisByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(requirementAnalysis).where(eq(requirementAnalysis.userId, userId));
}

export async function getRequirementAnalysisById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(requirementAnalysis).where(eq(requirementAnalysis.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateRequirementAnalysis(id: number, data: Partial<InsertRequirementAnalysis>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(requirementAnalysis).set(data).where(eq(requirementAnalysis.id, id));
}

// ============================================================================
// Traceability Matrix Management
// ============================================================================

export async function createTraceabilityMapping(data: InsertTraceabilityMatrix) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(traceabilityMatrix).values(data);
  return result;
}

export async function getTraceabilityByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(traceabilityMatrix).where(eq(traceabilityMatrix.userId, userId));
}

export async function getTraceabilityById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(traceabilityMatrix).where(eq(traceabilityMatrix.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getTraceabilityByTestCaseId(testCaseId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(traceabilityMatrix).where(eq(traceabilityMatrix.testCaseId, testCaseId));
}
