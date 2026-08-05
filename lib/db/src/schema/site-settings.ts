import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const siteSettingsTable = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  data: text("data").notNull().default("{}"), // JSON string
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
