import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { couponsTable } from "./schema/index.js";

const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

const COUPONS = [
  { code: "WELCOME20",  discountType: "percentage" as const, discount: "20",  description: "20% off on your first booking",     minBookingAmount: "2000", validUntil: "2027-12-31", isUsed: false },
  { code: "FLAT500",    discountType: "flat"        as const, discount: "500", description: "₹500 flat off on bookings above ₹3000", minBookingAmount: "3000", validUntil: "2027-06-30", isUsed: false },
  { code: "LUXORA10",   discountType: "percentage" as const, discount: "10",  description: "10% off for Luxora members",          minBookingAmount: "1500", validUntil: "2027-12-31", isUsed: false },
  { code: "WEEKEND25",  discountType: "percentage" as const, discount: "25",  description: "25% off on weekend rentals",          minBookingAmount: "4000", validUntil: "2027-03-31", isUsed: false },
  { code: "FLAT999",    discountType: "flat"        as const, discount: "999", description: "₹999 off on luxury vehicle bookings", minBookingAmount: "8000", validUntil: "2027-09-30", isUsed: false },
  { code: "SUMMER15",   discountType: "percentage" as const, discount: "15",  description: "Summer special 15% off",              minBookingAmount: "2500", validUntil: "2027-08-31", isUsed: false },
  { code: "REFER200",   discountType: "flat"        as const, discount: "200", description: "Referral bonus ₹200 off",            minBookingAmount: "1000", validUntil: "2027-12-31", isUsed: false },
  { code: "AIRPORT10",  discountType: "percentage" as const, discount: "10",  description: "10% off on airport pickups",          minBookingAmount: "3000", validUntil: "2027-12-31", isUsed: false },
];

async function seed() {
  console.log("🎟️ Seeding coupons...");
  await db.delete(couponsTable);
  await db.insert(couponsTable).values(COUPONS);
  console.log(`✓ Inserted ${COUPONS.length} coupons`);
  await pool.end();
}

seed().catch(e => { console.error(e); process.exit(1); });
