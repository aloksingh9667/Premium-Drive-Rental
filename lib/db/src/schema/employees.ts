import { pgTable, text, serial, timestamp, numeric } from "drizzle-orm/pg-core";

export const employeesTable = pgTable("employees", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  role: text("role").notNull().default("Staff"),
  department: text("department"),
  status: text("status").notNull().default("active"),
  avatar: text("avatar"),
  salary: numeric("salary", { precision: 10, scale: 2 }),
  joinedAt: timestamp("joined_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Employee = typeof employeesTable.$inferSelect;
