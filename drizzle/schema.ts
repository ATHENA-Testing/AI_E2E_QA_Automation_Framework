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

// ============================================================================
// Embeddings Table - For RAG and document storage
// ============================================================================
export const embeddings = mysqlTable("embeddings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  documentId: varchar("documentId", { length: 255 }).notNull(),
  documentName: varchar("documentName", { length: 255 }).notNull(),
  content: text("content").notNull(),
  embedding: text("embedding").notNull(), // JSON stringified vector
  documentType: mysqlEnum("documentType", ["requirement", "user_story", "epic", "custom"]).notNull(),
  source: mysqlEnum("source", ["jira", "upload", "manual", "google_drive"]).notNull(),
  chunkCount: int("chunkCount").default(1),
  metadata: text("metadata"), // JSON for additional data
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Embedding = typeof embeddings.$inferSelect;
export type InsertEmbedding = typeof embeddings.$inferInsert;

// ============================================================================
// JIRA Configuration Table
// ============================================================================
export const jiraConfigs = mysqlTable("jiraConfigs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  instanceUrl: varchar("instanceUrl", { length: 255 }).notNull(),
  apiToken: text("apiToken").notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  projectKey: varchar("projectKey", { length: 100 }).notNull(),
  isActive: int("isActive").default(1),
  lastSyncedAt: timestamp("lastSyncedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type JiraConfig = typeof jiraConfigs.$inferSelect;
export type InsertJiraConfig = typeof jiraConfigs.$inferInsert;

// ============================================================================
// Test Cases Table
// ============================================================================
export const testCases = mysqlTable("testCases", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  testType: mysqlEnum("testType", ["functional", "ui", "api", "mobile", "performance", "security"]).notNull(),
  complexity: mysqlEnum("complexity", ["beginner", "intermediate", "advanced"]).default("intermediate"),
  preconditions: text("preconditions"),
  steps: text("steps").notNull(),
  expectedResults: text("expectedResults").notNull(),
  testData: text("testData"), // JSON format
  tags: text("tags"), // Comma-separated or JSON
  jiraIssueKey: varchar("jiraIssueKey", { length: 100 }),
  acceptanceCriteria: text("acceptanceCriteria"), // JSON
  status: mysqlEnum("status", ["draft", "finalized", "archived"]).default("draft"),
  version: int("version").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TestCase = typeof testCases.$inferSelect;
export type InsertTestCase = typeof testCases.$inferInsert;

// ============================================================================
// Test Scripts Table
// ============================================================================
export const testScripts = mysqlTable("testScripts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  testCaseId: int("testCaseId"),
  title: varchar("title", { length: 255 }).notNull(),
  framework: mysqlEnum("framework", [
    "java", "python", "javascript", "csharp",
    "selenium", "playwright", "cypress", "testcafe",
    "rest_assured", "postman", "appium", "robot_framework"
  ]).notNull(),
  browser: mysqlEnum("browser", ["chrome", "firefox", "safari", "edge", "ios", "android"]),
  scriptContent: text("scriptContent").notNull(),
  pageObjectModel: int("pageObjectModel").default(0),
  dataDriven: int("dataDriven").default(0),
  testDataPath: varchar("testDataPath", { length: 255 }),
  status: mysqlEnum("status", ["draft", "finalized", "archived"]).default("draft"),
  version: int("version").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TestScript = typeof testScripts.$inferSelect;
export type InsertTestScript = typeof testScripts.$inferInsert;

// ============================================================================
// Executions Table
// ============================================================================
export const executions = mysqlTable("executions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  testScriptId: int("testScriptId"),
  testCaseId: int("testCaseId"),
  executionTool: mysqlEnum("executionTool", ["browser_use", "playwright", "webdriver", "appium", "xcode"]).notNull(),
  status: mysqlEnum("status", ["pending", "running", "passed", "failed", "skipped"]).default("pending"),
  startTime: timestamp("startTime"),
  endTime: timestamp("endTime"),
  duration: int("duration"), // milliseconds
  logs: text("logs"), // JSON array of log entries
  screenshots: text("screenshots"), // JSON array of screenshot URLs
  failureReason: text("failureReason"),
  metadata: text("metadata"), // JSON for additional execution data
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Execution = typeof executions.$inferSelect;
export type InsertExecution = typeof executions.$inferInsert;

// ============================================================================
// Reports Table
// ============================================================================
export const reports = mysqlTable("reports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  reportType: mysqlEnum("reportType", ["allure", "extent", "custom"]).default("allure"),
  executionIds: text("executionIds"), // JSON array of execution IDs
  htmlContent: text("htmlContent"),
  reportUrl: varchar("reportUrl", { length: 255 }),
  summary: text("summary"), // JSON with pass/fail/skip counts
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;

// ============================================================================
// Git Repositories Table
// ============================================================================
export const gitRepositories = mysqlTable("gitRepositories", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  repositoryUrl: varchar("repositoryUrl", { length: 255 }).notNull(),
  repositoryName: varchar("repositoryName", { length: 255 }).notNull(),
  branch: varchar("branch", { length: 100 }).default("main"),
  gitToken: text("gitToken"),
  isActive: int("isActive").default(1),
  lastPushedAt: timestamp("lastPushedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GitRepository = typeof gitRepositories.$inferSelect;
export type InsertGitRepository = typeof gitRepositories.$inferInsert;

// ============================================================================
// PR Reviews Table
// ============================================================================
export const prReviews = mysqlTable("prReviews", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  gitRepositoryId: int("gitRepositoryId"),
  prNumber: int("prNumber"),
  prTitle: varchar("prTitle", { length: 255 }),
  sourceBranch: varchar("sourceBranch", { length: 100 }),
  targetBranch: varchar("targetBranch", { length: 100 }).default("main"),
  diffContent: text("diffContent"),
  reviewComments: text("reviewComments"), // JSON array of comments
  status: mysqlEnum("status", ["pending", "approved", "changes_requested", "commented"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PRReview = typeof prReviews.$inferSelect;
export type InsertPRReview = typeof prReviews.$inferInsert;

// ============================================================================
// CI/CD Configurations Table
// ============================================================================
export const cicdConfigs = mysqlTable("cicdConfigs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  platform: mysqlEnum("platform", ["github", "jenkins", "gitlab"]).notNull(),
  platformUrl: varchar("platformUrl", { length: 255 }),
  apiToken: text("apiToken"),
  workflowId: varchar("workflowId", { length: 255 }),
  workflowName: varchar("workflowName", { length: 255 }),
  isActive: int("isActive").default(1),
  lastTriggeredAt: timestamp("lastTriggeredAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CICDConfig = typeof cicdConfigs.$inferSelect;
export type InsertCICDConfig = typeof cicdConfigs.$inferInsert;

// ============================================================================
// Requirement Analysis Table
// ============================================================================
export const requirementAnalysis = mysqlTable("requirementAnalysis", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  embeddingId: int("embeddingId"),
  ambiguityPercentage: int("ambiguityPercentage").default(0),
  ambiguityDetails: text("ambiguityDetails"), // JSON with breakdown
  suggestedImprovements: text("suggestedImprovements"), // JSON array
  status: mysqlEnum("status", ["pending", "analyzed", "updated"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type RequirementAnalysis = typeof requirementAnalysis.$inferSelect;
export type InsertRequirementAnalysis = typeof requirementAnalysis.$inferInsert;

// ============================================================================
// Traceability Matrix Table
// ============================================================================
export const traceabilityMatrix = mysqlTable("traceabilityMatrix", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  requirementId: varchar("requirementId", { length: 255 }).notNull(),
  testCaseId: int("testCaseId").notNull(),
  acceptanceCriteria: text("acceptanceCriteria"),
  mappingStatus: mysqlEnum("mappingStatus", ["mapped", "partial", "unmapped"]).default("mapped"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TraceabilityMatrix = typeof traceabilityMatrix.$inferSelect;
export type InsertTraceabilityMatrix = typeof traceabilityMatrix.$inferInsert;

// ============================================================================
// Email Notification System Tables
// ============================================================================
export const stakeholders = mysqlTable("stakeholders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  role: varchar("role", { length: 64 }).default("stakeholder").notNull(),
  notificationFrequency: mysqlEnum("notificationFrequency", ["immediate", "daily", "weekly", "never"]).default("immediate").notNull(),
  preferredFormats: varchar("preferredFormats", { length: 255 }).default("html,pdf").notNull(),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Stakeholder = typeof stakeholders.$inferSelect;
export type InsertStakeholder = typeof stakeholders.$inferInsert;

export const emailTemplates = mysqlTable("emailTemplates", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  body: text("body").notNull(),
  templateType: mysqlEnum("templateType", ["test_completion", "test_failure", "report_distribution", "custom"]).default("custom").notNull(),
  variables: text("variables"),
  isDefault: int("isDefault").default(0).notNull(),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EmailTemplate = typeof emailTemplates.$inferSelect;
export type InsertEmailTemplate = typeof emailTemplates.$inferInsert;

export const notificationLogs = mysqlTable("notificationLogs", {
  id: int("id").autoincrement().primaryKey(),
  executionId: int("executionId"),
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  status: mysqlEnum("status", ["pending", "sent", "failed", "bounced"]).default("pending").notNull(),
  reportFormat: varchar("reportFormat", { length: 50 }).default("html").notNull(),
  errorMessage: text("errorMessage"),
  retryCount: int("retryCount").default(0).notNull(),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NotificationLog = typeof notificationLogs.$inferSelect;
export type InsertNotificationLog = typeof notificationLogs.$inferInsert;

export const notificationSettings = mysqlTable("notificationSettings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  eventType: mysqlEnum("eventType", ["test_completion", "test_failure", "test_success", "report_ready", "execution_error"]).notNull(),
  isEnabled: int("isEnabled").default(1).notNull(),
  templateId: int("templateId"),
  recipientStakeholderIds: text("recipientStakeholderIds"),
  sendImmediately: int("sendImmediately").default(1).notNull(),
  scheduleTime: varchar("scheduleTime", { length: 50 }),
  includeReportFormats: varchar("includeReportFormats", { length: 255 }).default("html,pdf").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NotificationSetting = typeof notificationSettings.$inferSelect;
export type InsertNotificationSetting = typeof notificationSettings.$inferInsert;
