import { pgTable, text, serial, timestamp, numeric, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const carsTable = pgTable("cars", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  category: text("category").notNull(),
  pricePerDay: numeric("price_per_day", { precision: 10, scale: 2 }).notNull(),
  securityDeposit: numeric("security_deposit", { precision: 10, scale: 2 }).notNull().default("10000"),
  images: text("images").array().notNull().default([]),
  videoUrl: text("video_url"),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("4.5"),
  reviewCount: integer("review_count").notNull().default(0),
  seats: integer("seats").notNull().default(5),
  doors: integer("doors").notNull().default(4),
  transmission: text("transmission").notNull().default("Automatic"),
  fuelType: text("fuel_type").notNull().default("Petrol"),
  // Specifications
  engine: text("engine"),           // e.g. "3.0L Twin-Turbo Flat-6"
  power: text("power"),             // e.g. "450 HP"
  acceleration: text("acceleration"), // e.g. "3.5 sec"
  topSpeed: text("top_speed"),      // e.g. "308 km/h"
  driveType: text("drive_type"),    // e.g. "Rear-Wheel Drive"
  fuelTank: text("fuel_tank"),      // e.g. "64 Litres"
  mileageKmpl: text("mileage_kmpl"), // e.g. "12 km/l"
  // Status & flags
  isAvailable: boolean("is_available").notNull().default(true),
  isPopular: boolean("is_popular").notNull().default(false),
  badge: text("badge"),             // e.g. "Popular", "New", "Hot", "Featured"
  // Content
  description: text("description"),
  features: text("features").array().notNull().default([]),
  // Legacy / extra
  location: text("location"),
  mileageLimit: integer("mileage_limit"),
  year: integer("year"),
  color: text("color"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertCarSchema = createInsertSchema(carsTable).omit({ id: true, createdAt: true });
export type InsertCar = z.infer<typeof insertCarSchema>;
export type Car = typeof carsTable.$inferSelect;
