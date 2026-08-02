import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import bcrypt from "bcryptjs";
import {
  usersTable,
  carsTable,
  bookingsTable,
  notificationsTable,
  walletTransactionsTable,
} from "./schema/index.js";
import { eq } from "drizzle-orm";

const { Pool } = pg;

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

async function seedUser() {
  console.log("🌱 Seeding user data...");

  // ── Upsert default user (id=1) ───────────────────────────────────────────
  const passwordHash = await bcrypt.hash("test123", 12);

  const existing = await db.select().from(usersTable).where(eq(usersTable.id, 1));
  if (existing.length === 0) {
    await db.insert(usersTable).values({
      name: "Rahul Sharma",
      email: "rahul@luxora.in",
      phone: "+91 98765-43210",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul&backgroundColor=b6e3f4",
      dateOfBirth: "1992-05-14",
      drivingLicense: "DL-2024-MH-0023451",
      licenseExpiry: "2029-05-13",
      address: "12A, Sea Breeze Apartments, Bandra West, Mumbai 400050",
      isVerified: true,
      emailVerified: true,
      phoneVerified: true,
      kycVerified: true,
      profileCompletion: 92,
      loyaltyPoints: 2340,
      walletBalance: "12450",
      passwordHash,
    });
    console.log("✓ Created default user (rahul@luxora.in / test123)");
  } else {
    // Update wallet balance and loyalty points if user exists
    await db.update(usersTable)
      .set({
        walletBalance: "12450",
        loyaltyPoints: 2340,
        passwordHash,
        phone: "+91 98765-43210",
        isVerified: true,
        emailVerified: true,
        phoneVerified: true,
        kycVerified: true,
      })
      .where(eq(usersTable.id, 1));
    console.log("✓ Updated existing user (password: test123)");
  }

  // ── Get car IDs for bookings ──────────────────────────────────────────────
  const cars = await db.select({ id: carsTable.id, name: carsTable.name }).from(carsTable).limit(8);
  if (cars.length === 0) {
    console.error("No cars found — run seed.ts first");
    await pool.end();
    process.exit(1);
  }

  // ── Clear old bookings / notifications / wallet txns for user 1 ──────────
  await db.delete(bookingsTable).where(eq(bookingsTable.userId, 1));
  await db.delete(notificationsTable).where(eq(notificationsTable.userId, 1));
  await db.delete(walletTransactionsTable).where(eq(walletTransactionsTable.userId, 1));
  console.log("✓ Cleared old user-1 data");

  // ── Bookings ──────────────────────────────────────────────────────────────
  const bookingRows = [
    {
      bookingRef: "BK-2025-0387",
      userId: 1,
      carId: cars[0].id,
      pickupDate: "2025-09-10",
      returnDate: "2025-09-13",
      pickupLocation: "Bandra West, Mumbai",
      returnLocation: "Bandra West, Mumbai",
      status: "upcoming",
      totalAmount: "22497",
      extras: ["GPS", "Insurance"],
      couponCode: null,
      discountAmount: null,
    },
    {
      bookingRef: "BK-2025-0351",
      userId: 1,
      carId: cars[1]?.id ?? cars[0].id,
      pickupDate: "2025-08-20",
      returnDate: "2025-08-22",
      pickupLocation: "Connaught Place, Delhi",
      returnLocation: "Connaught Place, Delhi",
      status: "active",
      totalAmount: "14998",
      extras: ["Insurance"],
      couponCode: null,
      discountAmount: null,
    },
    {
      bookingRef: "BK-2025-0299",
      userId: 1,
      carId: cars[2]?.id ?? cars[0].id,
      pickupDate: "2025-07-01",
      returnDate: "2025-07-04",
      pickupLocation: "Indiranagar, Bangalore",
      returnLocation: "Indiranagar, Bangalore",
      status: "completed",
      totalAmount: "11997",
      extras: ["GPS"],
      couponCode: "SUMMER10",
      discountAmount: "1199.7",
    },
    {
      bookingRef: "BK-2025-0241",
      userId: 1,
      carId: cars[3]?.id ?? cars[0].id,
      pickupDate: "2025-05-15",
      returnDate: "2025-05-17",
      pickupLocation: "Jubilee Hills, Hyderabad",
      returnLocation: "Jubilee Hills, Hyderabad",
      status: "completed",
      totalAmount: "29998",
      extras: ["GPS", "Insurance", "Child Seat"],
      couponCode: null,
      discountAmount: null,
    },
    {
      bookingRef: "BK-2025-0188",
      userId: 1,
      carId: cars[4]?.id ?? cars[0].id,
      pickupDate: "2025-03-22",
      returnDate: "2025-03-23",
      pickupLocation: "Bandra West, Mumbai",
      returnLocation: "Bandra West, Mumbai",
      status: "cancelled",
      totalAmount: "7999",
      extras: [],
      couponCode: null,
      discountAmount: null,
    },
  ];

  await db.insert(bookingsTable).values(bookingRows);
  console.log(`✓ Inserted ${bookingRows.length} bookings`);

  // ── Notifications ─────────────────────────────────────────────────────────
  const now = new Date();
  const notifRows = [
    {
      userId: 1,
      title: "Booking Confirmed! 🎉",
      message: `Your ${cars[0].name} booking (BK-2025-0387) for Sep 10–13 has been confirmed. Pickup at Bandra West, Mumbai.`,
      type: "booking",
      isRead: false,
      createdAt: new Date(now.getTime() - 5 * 60000),
    },
    {
      userId: 1,
      title: "Weekend Special Offer 🏷️",
      message: "Get 25% off on all premium bookings this weekend. Use code WEEKEND25. Valid till Sunday midnight.",
      type: "offer",
      isRead: false,
      createdAt: new Date(now.getTime() - 2 * 3600000),
    },
    {
      userId: 1,
      title: "Wallet Topped Up ✅",
      message: "₹5,000 credited to your Luxora Wallet. Your new balance is ₹12,450.",
      type: "payment",
      isRead: false,
      createdAt: new Date(now.getTime() - 1 * 86400000),
    },
    {
      userId: 1,
      title: "Rate Your Drive ⭐",
      message: `How was your experience with the ${cars[2]?.name ?? "car"} (BK-2025-0299)? Share your review!`,
      type: "review",
      isRead: true,
      createdAt: new Date(now.getTime() - 3 * 86400000),
    },
    {
      userId: 1,
      title: "KYC Verified ✅",
      message: "Your identity verification is complete. You can now book any car in our premium fleet without restrictions.",
      type: "system",
      isRead: true,
      createdAt: new Date(now.getTime() - 7 * 86400000),
    },
    {
      userId: 1,
      title: "Support Ticket Resolved",
      message: "Your support ticket #SUP-4812 regarding the Bangalore pickup has been resolved. Thank you for your patience.",
      type: "support",
      isRead: true,
      createdAt: new Date(now.getTime() - 10 * 86400000),
    },
  ];

  await db.insert(notificationsTable).values(notifRows);
  console.log(`✓ Inserted ${notifRows.length} notifications`);

  // ── Wallet Transactions ───────────────────────────────────────────────────
  const walletRows = [
    {
      userId: 1,
      type: "credit",
      amount: "5000",
      description: "Wallet top-up via Razorpay (pay_test_abc123)",
      createdAt: new Date(now.getTime() - 1 * 86400000),
    },
    {
      userId: 1,
      type: "debit",
      amount: "11997",
      description: "Booking payment — BK-2025-0299 (Bangalore)",
      createdAt: new Date(now.getTime() - 34 * 86400000),
    },
    {
      userId: 1,
      type: "credit",
      amount: "10000",
      description: "Wallet top-up via Razorpay (pay_test_def456)",
      createdAt: new Date(now.getTime() - 40 * 86400000),
    },
    {
      userId: 1,
      type: "credit",
      amount: "2340",
      description: "Loyalty points redemption — 2340 pts",
      createdAt: new Date(now.getTime() - 50 * 86400000),
    },
    {
      userId: 1,
      type: "debit",
      amount: "29998",
      description: "Booking payment — BK-2025-0241 (Hyderabad)",
      createdAt: new Date(now.getTime() - 80 * 86400000),
    },
    {
      userId: 1,
      type: "credit",
      amount: "42105",
      description: "Wallet top-up via Razorpay (pay_test_ghi789)",
      createdAt: new Date(now.getTime() - 90 * 86400000),
    },
  ];

  await db.insert(walletTransactionsTable).values(walletRows);
  console.log(`✓ Inserted ${walletRows.length} wallet transactions`);

  console.log("\n✅ User seed complete!");
  console.log("   Login: rahul@luxora.in / test123");
  await pool.end();
}

seedUser().catch((e) => {
  console.error("User seed failed:", e);
  process.exit(1);
});
