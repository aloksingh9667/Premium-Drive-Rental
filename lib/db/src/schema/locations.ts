import { pgTable, text, serial, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const locationsTable = pgTable("locations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull(),
  state: text("state"),
  type: text("type").notNull().default("both"), // "pickup" | "dropoff" | "both"
  isAirport: boolean("is_airport").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  lat: text("lat"),
  lng: text("lng"),
});

export const insertLocationSchema = createInsertSchema(locationsTable).omit({ id: true });
export type InsertLocation = z.infer<typeof insertLocationSchema>;
export type Location = typeof locationsTable.$inferSelect;
