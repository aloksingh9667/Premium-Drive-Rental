import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";

export const rolesTable = pgTable("roles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
  usersCount: integer("users_count").notNull().default(0),
  status: text("status").notNull().default("active"),
  isSystem: boolean("is_system").notNull().default(false),
  permissions: text("permissions"),  // JSON string
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Role = typeof rolesTable.$inferSelect;
