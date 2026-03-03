CREATE TABLE `cicdConfigs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`platform` varchar(64) NOT NULL,
	`configName` varchar(255) NOT NULL,
	`configContent` text NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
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
	`documentType` varchar(64) NOT NULL,
	`source` varchar(64) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `embeddings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `executionRecords` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`testScriptId` int NOT NULL,
	`executionStatus` varchar(32) NOT NULL,
	`totalTests` int NOT NULL,
	`passedTests` int NOT NULL,
	`failedTests` int NOT NULL,
	`skippedTests` int NOT NULL,
	`executionTime` int NOT NULL,
	`logs` text,
	`screenshots` text,
	`errorDetails` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `executionRecords_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `executionReports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`executionRecordId` int NOT NULL,
	`reportFormat` varchar(32) NOT NULL,
	`reportUrl` varchar(255) NOT NULL,
	`reportContent` text,
	`aiRecommendations` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `executionReports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `gitConfigs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`repositoryUrl` varchar(255) NOT NULL,
	`branch` varchar(255) NOT NULL DEFAULT 'main',
	`accessToken` text NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`lastSyncedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `gitConfigs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `jiraConfigs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`instanceUrl` varchar(255) NOT NULL,
	`apiToken` text NOT NULL,
	`email` varchar(320) NOT NULL,
	`projectKey` varchar(64) NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`lastSyncedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `jiraConfigs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `prReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`gitConfigId` int NOT NULL,
	`prNumber` int NOT NULL,
	`prTitle` varchar(255) NOT NULL,
	`reviewStatus` varchar(32) NOT NULL,
	`codeQualityScore` int,
	`securityScore` int,
	`performanceScore` int,
	`testingScore` int,
	`documentationScore` int,
	`overallScore` int,
	`issues` text,
	`recommendations` text,
	`reviewContent` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `prReviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `testCases` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`testType` varchar(64) NOT NULL,
	`complexity` varchar(32) NOT NULL DEFAULT 'medium',
	`preconditions` text,
	`steps` text NOT NULL,
	`expectedResults` text NOT NULL,
	`tags` varchar(255),
	`jiraIssueKey` varchar(64),
	`status` varchar(32) NOT NULL DEFAULT 'draft',
	`version` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `testCases_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `testScripts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`testCaseId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`framework` varchar(64) NOT NULL,
	`scriptContent` text NOT NULL,
	`pageObjectModel` int NOT NULL DEFAULT 0,
	`dataDriven` int NOT NULL DEFAULT 0,
	`testDataPath` varchar(255),
	`status` varchar(32) NOT NULL DEFAULT 'draft',
	`version` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `testScripts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `cicdConfigs` ADD CONSTRAINT `cicdConfigs_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `embeddings` ADD CONSTRAINT `embeddings_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `executionRecords` ADD CONSTRAINT `executionRecords_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `executionRecords` ADD CONSTRAINT `executionRecords_testScriptId_testScripts_id_fk` FOREIGN KEY (`testScriptId`) REFERENCES `testScripts`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `executionReports` ADD CONSTRAINT `executionReports_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `executionReports` ADD CONSTRAINT `executionReports_executionRecordId_executionRecords_id_fk` FOREIGN KEY (`executionRecordId`) REFERENCES `executionRecords`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `gitConfigs` ADD CONSTRAINT `gitConfigs_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `jiraConfigs` ADD CONSTRAINT `jiraConfigs_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `prReviews` ADD CONSTRAINT `prReviews_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `prReviews` ADD CONSTRAINT `prReviews_gitConfigId_gitConfigs_id_fk` FOREIGN KEY (`gitConfigId`) REFERENCES `gitConfigs`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `testCases` ADD CONSTRAINT `testCases_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `testScripts` ADD CONSTRAINT `testScripts_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `testScripts` ADD CONSTRAINT `testScripts_testCaseId_testCases_id_fk` FOREIGN KEY (`testCaseId`) REFERENCES `testCases`(`id`) ON DELETE no action ON UPDATE no action;