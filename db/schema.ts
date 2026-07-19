import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const siteSettings = sqliteTable("site_settings", {
  id: integer("id").primaryKey(),
  ownerEmail: text("owner_email"),
  hours: text("hours").notNull(),
  isClosed: integer("is_closed", { mode: "boolean" }).notNull().default(false),
  closedMessage: text("closed_message").notNull().default("The shop is closed today."),
  reopensNote: text("reopens_note").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
