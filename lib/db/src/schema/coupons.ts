import { pgTable, text, serial, boolean, numeric, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const couponsTable = pgTable("coupons", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  discount: numeric("discount", { precision: 5, scale: 2 }).notNull(),
  discountType: text("discount_type").notNull().default("percentage"), // "percentage" | "flat"
  description: text("description").notNull(),
  validUntil: text("valid_until").notNull(),
  isUsed: boolean("is_used").notNull().default(false),
  minBookingAmount: numeric("min_booking_amount", { precision: 10, scale: 2 }),
  maxUses: integer("max_uses"),
  usedCount: integer("used_count").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertCouponSchema = createInsertSchema(couponsTable).omit({ id: true });
export type InsertCoupon = z.infer<typeof insertCouponSchema>;
export type Coupon = typeof couponsTable.$inferSelect;
