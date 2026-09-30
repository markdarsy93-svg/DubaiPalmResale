CREATE TABLE `enquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`intent` text NOT NULL,
	`community` text NOT NULL,
	`budget` text NOT NULL,
	`timing` text NOT NULL,
	`message` text NOT NULL,
	`source` text NOT NULL,
	`consent_at` integer NOT NULL,
	`client_hash` text NOT NULL,
	`notification_status` text DEFAULT 'not_configured' NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_enquiries_client_created` ON `enquiries` (`client_hash`,`created_at`);