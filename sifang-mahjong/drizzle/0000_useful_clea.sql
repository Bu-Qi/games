CREATE TABLE `rooms` (
	`code` text PRIMARY KEY NOT NULL,
	`rev` integer NOT NULL,
	`updated` integer NOT NULL,
	`data` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `by_updated` ON `rooms` (`updated`);