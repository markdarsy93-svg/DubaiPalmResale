import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(),
  createdAt: integer("created_at").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  intent: text("intent").notNull(),
  community: text("community").notNull(),
  budget: text("budget").notNull(),
  timing: text("timing").notNull(),
  message: text("message").notNull(),
  source: text("source").notNull(),
  consentAt: integer("consent_at").notNull(),
  clientHash: text("client_hash").notNull(),
  notificationStatus: text("notification_status").notNull().default("not_configured"),
}, table => [index("idx_enquiries_client_created").on(table.clientHash, table.createdAt)]);
