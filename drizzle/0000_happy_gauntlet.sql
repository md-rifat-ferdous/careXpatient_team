CREATE TABLE `account` (
	`id` varchar(255) NOT NULL,
	`userId` varchar(255) NOT NULL,
	`type` varchar(255) NOT NULL,
	`provider` varchar(255) NOT NULL,
	`providerAccountId` varchar(255) NOT NULL,
	`refresh_token` text,
	`access_token` text,
	`expires_at` int,
	`token_type` varchar(255),
	`scope` varchar(255),
	`id_token` text,
	`session_state` varchar(255),
	CONSTRAINT `account_id` PRIMARY KEY(`id`),
	CONSTRAINT `provider_unique` UNIQUE(`provider`,`providerAccountId`)
);
--> statement-breakpoint
CREATE TABLE `appointment` (
	`id` varchar(255) NOT NULL,
	`patientId` varchar(255) NOT NULL,
	`doctorId` varchar(255) NOT NULL,
	`appointmentDate` timestamp NOT NULL,
	`appointmentType` enum('IN_PERSON','VIDEO') NOT NULL,
	`symptoms` text,
	`status` enum('PENDING','ACCEPTED','REJECTED','COMPLETED','CANCELLED') NOT NULL DEFAULT 'PENDING',
	`createdAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3),
	`updatedAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `appointment_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `doctor_profile` (
	`id` varchar(255) NOT NULL,
	`userId` varchar(255) NOT NULL,
	`specialties` text,
	`qualifications` text,
	`consultationFee` double NOT NULL DEFAULT 0,
	`videoFee` double,
	`hospital` varchar(255),
	`location` varchar(255),
	`bio` text,
	`isVerified` boolean NOT NULL DEFAULT false,
	CONSTRAINT `doctor_profile_id` PRIMARY KEY(`id`),
	CONSTRAINT `doctor_profile_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `lab_profile` (
	`id` varchar(255) NOT NULL,
	`userId` varchar(255) NOT NULL,
	`labName` varchar(255) NOT NULL,
	`location` varchar(255),
	`testTypes` text,
	`isVerified` boolean NOT NULL DEFAULT false,
	CONSTRAINT `lab_profile_id` PRIMARY KEY(`id`),
	CONSTRAINT `lab_profile_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `lab_test` (
	`id` varchar(255) NOT NULL,
	`patientId` varchar(255) NOT NULL,
	`labId` varchar(255) NOT NULL,
	`testName` varchar(255) NOT NULL,
	`testDate` datetime NOT NULL,
	`status` varchar(255) NOT NULL DEFAULT 'PENDING',
	`result` text,
	`price` double NOT NULL,
	`createdAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `lab_test_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notification` (
	`id` varchar(255) NOT NULL,
	`userId` varchar(255) NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`type` varchar(255) NOT NULL,
	`isRead` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `notification_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `patient_profile` (
	`id` varchar(255) NOT NULL,
	`userId` varchar(255) NOT NULL,
	`gender` enum('MALE','FEMALE','OTHER'),
	`dateOfBirth` timestamp,
	`age` int,
	`bloodGroup` varchar(255),
	`address` text,
	CONSTRAINT `patient_profile_id` PRIMARY KEY(`id`),
	CONSTRAINT `patient_profile_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `prescription` (
	`id` varchar(255) NOT NULL,
	`appointmentId` varchar(255) NOT NULL,
	`patientId` varchar(255) NOT NULL,
	`doctorId` varchar(255) NOT NULL,
	`medicines` text NOT NULL,
	`instructions` text,
	`createdAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `prescription_id` PRIMARY KEY(`id`),
	CONSTRAINT `prescription_appointmentId_unique` UNIQUE(`appointmentId`)
);
--> statement-breakpoint
CREATE TABLE `session` (
	`id` varchar(255) NOT NULL,
	`sessionToken` varchar(255) NOT NULL,
	`userId` varchar(255) NOT NULL,
	`expires` timestamp NOT NULL,
	CONSTRAINT `session_id` PRIMARY KEY(`id`),
	CONSTRAINT `session_sessionToken_unique` UNIQUE(`sessionToken`)
);
--> statement-breakpoint
CREATE TABLE `transaction` (
	`id` varchar(255) NOT NULL,
	`type` varchar(255) NOT NULL,
	`bookingId` varchar(255),
	`patientId` varchar(255) NOT NULL,
	`providerId` varchar(255),
	`amount` double NOT NULL,
	`platformCommission` double NOT NULL,
	`gatewayFee` double NOT NULL,
	`netPayout` double NOT NULL,
	`status` enum('PENDING','SUCCESS','FAILED','REFUNDED') NOT NULL DEFAULT 'PENDING',
	`paymentMethod` enum('ONLINE','CASH') NOT NULL DEFAULT 'ONLINE',
	`createdAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `transaction_id` PRIMARY KEY(`id`),
	CONSTRAINT `transaction_bookingId_unique` UNIQUE(`bookingId`)
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` varchar(255) NOT NULL,
	`name` varchar(255),
	`email` varchar(255),
	`emailVerified` timestamp(3),
	`image` varchar(255),
	`password` varchar(255),
	`role` enum('ADMIN','DOCTOR','PATIENT','LAB') NOT NULL DEFAULT 'PATIENT',
	`phone` varchar(255),
	`createdAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3),
	`updatedAt` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_email_unique` UNIQUE(`email`),
	CONSTRAINT `user_phone_unique` UNIQUE(`phone`)
);
