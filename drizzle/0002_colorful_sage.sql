ALTER TABLE `appointment` MODIFY COLUMN `status` enum('PENDING','ACCEPTED','REJECTED','CONFIRMED','COMPLETED','CANCELLED') NOT NULL DEFAULT 'PENDING';--> statement-breakpoint
ALTER TABLE `transaction` MODIFY COLUMN `status` enum('PENDING','SUCCESS','FAILED','REFUNDED','PAID') NOT NULL DEFAULT 'PENDING';--> statement-breakpoint
ALTER TABLE `doctor_profile` ADD `pendingBalance` double DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `doctor_profile` ADD `totalEarnings` double DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `lab_profile` ADD `pendingBalance` double DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `lab_profile` ADD `totalEarnings` double DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `transaction` ADD `transactionId` varchar(255);