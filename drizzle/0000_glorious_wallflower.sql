CREATE TABLE `site_settings` (
	`id` integer PRIMARY KEY NOT NULL,
	`owner_email` text,
	`hours` text NOT NULL,
	`is_closed` integer DEFAULT false NOT NULL,
	`closed_message` text DEFAULT 'The shop is closed today.' NOT NULL,
	`reopens_note` text DEFAULT '' NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
