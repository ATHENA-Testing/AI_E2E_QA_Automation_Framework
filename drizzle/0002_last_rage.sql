CREATE TABLE `knowledgeBaseDocuments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`fileUrl` varchar(255) NOT NULL,
	`fileKey` varchar(255) NOT NULL,
	`mimeType` varchar(64) NOT NULL,
	`fileSize` int,
	`source` varchar(64) NOT NULL,
	`category` varchar(64),
	`description` text,
	`status` varchar(32) NOT NULL DEFAULT 'processing',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `knowledgeBaseDocuments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `knowledgeBaseDocuments` ADD CONSTRAINT `knowledgeBaseDocuments_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;