import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Knowledge base embeddings for RAG system
 */
export const embeddings = mysqlTable("embeddings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  documentId: varchar("documentId", { length: 255 }).notNull(),
  documentName: varchar("documentName", { length: 255 }).notNull(),
  content: text("content").notNull(),
  embedding: text("embedding").notNull(), // JSON string of embedding vector
  documentType: varchar("documentType", { length: 64 }).notNull(), // 'requirement', 'user_story', 'epic', 'custom'
  source: varchar("source", { length: 64 }).notNull(), // 'jira', 'upload', 'manual'
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Embedding = typeof embeddings.$inferSelect;
export type InsertEmbedding = typeof embeddings.$inferInsert;

/**
 * JIRA integration configuration and synced data
 */
export const jiraConfigs = mysqlTable("jiraConfigs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  instanceUrl: varchar("instanceUrl", { length: 255 }).notNull(),
  apiToken: text("apiToken").notNull(), // Encrypted
  email: varchar("email", { length: 320 }).notNull(),
  projectKey: varchar("projectKey", { length: 64 }).notNull(),
  isActive: int("isActive").default(1).notNull(),
  lastSyncedAt: timestamp("lastSyncedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type JiraConfig = typeof jiraConfigs.$inferSelect;
export type InsertJiraConfig = typeof jiraConfigs.$inferInsert;

/**
 * Test cases generated from requirements
 */
export const testCases = mysqlTable("testCases", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  testType: varchar("testType", { length: 64 }).notNull(), // 'functional', 'ui', 'api', 'mobile', 'performance', 'security'
  complexity: varchar("complexity", { length: 32 }).default("medium").notNull(), // 'low', 'medium', 'high'
  preconditions: text("preconditions"),
  steps: text("steps").notNull(), // JSON array of test steps
  expectedResults: text("expectedResults").notNull(),
  tags: varchar("tags", { length: 255 }),
  jiraIssueKey: varchar("jiraIssueKey", { length: 64 }),
  status: varchar("status", { length: 32 }).default("draft").notNull(), // 'draft', 'approved', 'deprecated'
  version: int("version").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TestCase = typeof testCases.$inferSelect;
export type InsertTestCase = typeof testCases.$inferInsert;

/**
 * Generated test scripts
 */
export const testScripts = mysqlTable("testScripts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  testCaseId: int("testCaseId").notNull().references(() => testCases.id),
  title: varchar("title", { length: 255 }).notNull(),
  framework: varchar("framework", { length: 64 }).notNull(), // 'selenium', 'playwright', 'cypress', 'testcafe', 'robot_framework', 'pytest', 'rest_assured', 'postman', 'appium'
  scriptContent: text("scriptContent").notNull(),
  pageObjectModel: int("pageObjectModel").default(0).notNull(),
  dataDriven: int("dataDriven").default(0).notNull(),
  testDataPath: varchar("testDataPath", { length: 255 }),
  status: varchar("status", { length: 32 }).default("draft").notNull(),
  version: int("version").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TestScript = typeof testScripts.$inferSelect;
export type InsertTestScript = typeof testScripts.$inferInsert;

/**
 * Script execution records
 */
export const executionRecords = mysqlTable("executionRecords", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  testScriptId: int("testScriptId").notNull().references(() => testScripts.id),
  executionStatus: varchar("executionStatus", { length: 32 }).notNull(), // 'running', 'passed', 'failed', 'skipped'
  totalTests: int("totalTests").notNull(),
  passedTests: int("passedTests").notNull(),
  failedTests: int("failedTests").notNull(),
  skippedTests: int("skippedTests").notNull(),
  executionTime: int("executionTime").notNull(), // in milliseconds
  logs: text("logs"),
  screenshots: text("screenshots"), // JSON array of screenshot URLs
  errorDetails: text("errorDetails"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ExecutionRecord = typeof executionRecords.$inferSelect;
export type InsertExecutionRecord = typeof executionRecords.$inferInsert;

/**
 * Execution reports
 */
export const executionReports = mysqlTable("executionReports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  executionRecordId: int("executionRecordId").notNull().references(() => executionRecords.id),
  reportFormat: varchar("reportFormat", { length: 32 }).notNull(), // 'html', 'pdf', 'json', 'xml', 'csv'
  reportUrl: varchar("reportUrl", { length: 255 }).notNull(),
  reportContent: text("reportContent"),
  aiRecommendations: text("aiRecommendations"), // JSON object with AI-generated recommendations
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ExecutionReport = typeof executionReports.$inferSelect;
export type InsertExecutionReport = typeof executionReports.$inferInsert;

/**
 * Git repository configurations
 */
export const gitConfigs = mysqlTable("gitConfigs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  repositoryUrl: varchar("repositoryUrl", { length: 255 }).notNull(),
  branch: varchar("branch", { length: 255 }).default("main").notNull(),
  accessToken: text("accessToken").notNull(), // Encrypted
  isActive: int("isActive").default(1).notNull(),
  lastSyncedAt: timestamp("lastSyncedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GitConfig = typeof gitConfigs.$inferSelect;
export type InsertGitConfig = typeof gitConfigs.$inferInsert;

/**
 * PR review records
 */
export const prReviews = mysqlTable("prReviews", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  gitConfigId: int("gitConfigId").notNull().references(() => gitConfigs.id),
  prNumber: int("prNumber").notNull(),
  prTitle: varchar("prTitle", { length: 255 }).notNull(),
  reviewStatus: varchar("reviewStatus", { length: 32 }).notNull(), // 'pending', 'approved', 'changes_requested', 'commented'
  codeQualityScore: int("codeQualityScore"),
  securityScore: int("securityScore"),
  performanceScore: int("performanceScore"),
  testingScore: int("testingScore"),
  documentationScore: int("documentationScore"),
  overallScore: int("overallScore"),
  issues: text("issues"), // JSON array of identified issues
  recommendations: text("recommendations"), // JSON array of AI recommendations
  reviewContent: text("reviewContent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PRReview = typeof prReviews.$inferSelect;
export type InsertPRReview = typeof prReviews.$inferInsert;

/**
 * CI/CD pipeline configurations
 */
export const cicdConfigs = mysqlTable("cicdConfigs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  platform: varchar("platform", { length: 64 }).notNull(), // 'github_actions', 'jenkins', 'gitlab_ci', 'circleci'
  configName: varchar("configName", { length: 255 }).notNull(),
  configContent: text("configContent").notNull(), // YAML/Groovy content
  isActive: int("isActive").default(1).notNull(),
  lastTriggeredAt: timestamp("lastTriggeredAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CICDConfig = typeof cicdConfigs.$inferSelect;
export type InsertCICDConfig = typeof cicdConfigs.$inferInsert;

/**
 * Knowledge base documents for RAG system
 */
export const knowledgeBaseDocuments = mysqlTable("knowledgeBaseDocuments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileUrl: varchar("fileUrl", { length: 255 }).notNull(),
  fileKey: varchar("fileKey", { length: 255 }).notNull(), // S3 key or google-drive:fileId
  mimeType: varchar("mimeType", { length: 64 }).notNull(),
  fileSize: int("fileSize"), // in bytes
  source: varchar("source", { length: 64 }).notNull(), // 'local', 'google-drive'
  category: varchar("category", { length: 64 }),
  description: text("description"),
  status: varchar("status", { length: 32 }).default("processing").notNull(), // 'processing', 'indexed', 'failed'
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type KnowledgeBaseDocument = typeof knowledgeBaseDocuments.$inferSelect;
export type InsertKnowledgeBaseDocument = typeof knowledgeBaseDocuments.$inferInsert;