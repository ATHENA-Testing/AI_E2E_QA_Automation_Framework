CREATE TABLE `cicdConfigs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`platform` enum('github','jenkins','gitlab') NOT NULL,
	`platformUrl` varchar(255),
	`apiToken` text,
	`workflowId` varchar(255),
	`workflowName` varchar(255),
	`isActive` int DEFAULT 1,
	`lastTriggeredAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cicdConfigs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `embeddings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`documentId` varchar(255) NOT NULL,
	`documentName` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`embedding` text NOT NULL,
	`documentType` enum('requirement','user_story','epic','custom') NOT NULL,
	`source` enum('jira','upload','manual','google_drive') NOT NULL,
	`chunkCount` int DEFAULT 1,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `embeddings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `executions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`testScriptId` int,
	`testCaseId` int,
	`executionTool` enum('browser_use','playwright','webdriver','appium','xcode') NOT NULL,
	`status` enum('pending','running','passed','failed','skipped') DEFAULT 'pending',
	`startTime` timestamp,
	`endTime` timestamp,
	`duration` int,
	`logs` text,
	`screenshots` text,
	`failureReason` text,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `executions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `gitRepositories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`repositoryUrl` varchar(255) NOT NULL,
	`repositoryName` varchar(255) NOT NULL,
	`branch` varchar(100) DEFAULT 'main',
	`gitToken` text,
	`isActive` int DEFAULT 1,
	`lastPushedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `gitRepositories_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `jiraConfigs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`instanceUrl` varchar(255) NOT NULL,
	`apiToken` text NOT NULL,
	`email` varchar(320) NOT NULL,
	`projectKey` varchar(100) NOT NULL,
	`isActive` int DEFAULT 1,
	`lastSyncedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `jiraConfigs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `prReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`gitRepositoryId` int,
	`prNumber` int,
	`prTitle` varchar(255),
	`sourceBranch` varchar(100),
	`targetBranch` varchar(100) DEFAULT 'main',
	`diffContent` text,
	`reviewComments` text,
	`status` enum('pending','approved','changes_requested','commented') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `prReviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`reportType` enum('allure','extent','custom') DEFAULT 'allure',
	`executionIds` text,
	`htmlContent` text,
	`reportUrl` varchar(255),
	`summary` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `requirementAnalysis` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`embeddingId` int,
	`ambiguityPercentage` int DEFAULT 0,
	`ambiguityDetails` text,
	`suggestedImprovements` text,
	`status` enum('pending','analyzed','updated') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `requirementAnalysis_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `testCases` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`testType` enum('functional','ui','api','mobile','performance','security') NOT NULL,
	`complexity` enum('beginner','intermediate','advanced') DEFAULT 'intermediate',
	`preconditions` text,
	`steps` text NOT NULL,
	`expectedResults` text NOT NULL,
	`testData` text,
	`tags` text,
	`jiraIssueKey` varchar(100),
	`acceptanceCriteria` text,
	`status` enum('draft','finalized','archived') DEFAULT 'draft',
	`version` int DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `testCases_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `testScripts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`testCaseId` int,
	`title` varchar(255) NOT NULL,
	`framework` enum('java','python','javascript','csharp','selenium','playwright','cypress','testcafe','rest_assured','postman','appium','robot_framework') NOT NULL,
	`browser` enum('chrome','firefox','safari','edge','ios','android'),
	`scriptContent` text NOT NULL,
	`pageObjectModel` int DEFAULT 0,
	`dataDriven` int DEFAULT 0,
	`testDataPath` varchar(255),
	`status` enum('draft','finalized','archived') DEFAULT 'draft',
	`version` int DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `testScripts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `traceabilityMatrix` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`requirementId` varchar(255) NOT NULL,
	`testCaseId` int NOT NULL,
	`acceptanceCriteria` text,
	`mappingStatus` enum('mapped','partial','unmapped') DEFAULT 'mapped',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `traceabilityMatrix_id` PRIMARY KEY(`id`)
);
