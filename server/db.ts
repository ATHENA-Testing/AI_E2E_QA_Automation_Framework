import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  embeddings,
  InsertEmbedding,
  testCases,
  InsertTestCase,
  testScripts,
  InsertTestScript,
  executionRecords,
  InsertExecutionRecord,
  executionReports,
  InsertExecutionReport,
  jiraConfigs,
  InsertJiraConfig,
  gitConfigs,
  InsertGitConfig,
  prReviews,
  InsertPRReview,
  cicdConfigs,
  InsertCICDConfig,
} from "../drizzle/schema";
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

// Embeddings queries
export async function createEmbedding(data: InsertEmbedding) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(embeddings).values(data);
  return result;
}

export async function getEmbeddingsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(embeddings).where(eq(embeddings.userId, userId));
}

// Test Cases queries
export async function createTestCase(data: InsertTestCase) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(testCases).values(data);
}

export async function getTestCasesByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(testCases).where(eq(testCases.userId, userId));
}

export async function getTestCaseById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(testCases).where(eq(testCases.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Test Scripts queries
export async function createTestScript(data: InsertTestScript) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(testScripts).values(data);
}

export async function getTestScriptsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(testScripts).where(eq(testScripts.userId, userId));
}

// Execution Records queries
export async function createExecutionRecord(data: InsertExecutionRecord) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(executionRecords).values(data);
}

export async function getExecutionRecordsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(executionRecords).where(eq(executionRecords.userId, userId));
}

// Execution Reports queries
export async function createExecutionReport(data: InsertExecutionReport) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(executionReports).values(data);
}

// JIRA Config queries
export async function createJiraConfig(data: InsertJiraConfig) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(jiraConfigs).values(data);
}

export async function getJiraConfigByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(jiraConfigs).where(eq(jiraConfigs.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Git Config queries
export async function createGitConfig(data: InsertGitConfig) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(gitConfigs).values(data);
}

export async function getGitConfigsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(gitConfigs).where(eq(gitConfigs.userId, userId));
}

// PR Review queries
export async function createPRReview(data: InsertPRReview) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(prReviews).values(data);
}

export async function getPRReviewsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(prReviews).where(eq(prReviews.userId, userId));
}

// CI/CD Config queries
export async function createCICDConfig(data: InsertCICDConfig) {
  const db = await getDb();
  if (!db) return undefined;
  return db.insert(cicdConfigs).values(data);
}

export async function getCICDConfigsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(cicdConfigs).where(eq(cicdConfigs.userId, userId));
}
