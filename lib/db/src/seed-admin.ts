import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import bcrypt from "bcryptjs";
import { usersTable, employeesTable, rolesTable, systemLogsTable } from "./schema/index.js";
import { eq } from "drizzle-orm";

const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

async function seed() {
  // ── Admin user ──────────────────────────────────────────────────────────────
  const [existing] = await db.select().from(usersTable).where(eq(usersTable.email, "admin@luxora.in"));
  if (!existing) {
    const passwordHash = await bcrypt.hash("admin123", 12);
    await db.insert(usersTable).values({
      name: "Super Admin",
      email: "admin@luxora.in",
      passwordHash,
      isAdmin: true,
      loyaltyPoints: 0,
      walletBalance: "0",
    });
    console.log("✓ Admin user created: admin@luxora.in / admin123");
  } else if (!existing.isAdmin) {
    await db.update(usersTable).set({ isAdmin: true }).where(eq(usersTable.email, "admin@luxora.in"));
    console.log("✓ Existing user promoted to admin");
  } else {
    console.log("✓ Admin user already exists");
  }

  // ── Employees ───────────────────────────────────────────────────────────────
  const [empCount] = await db.select().from(employeesTable);
  if (!empCount) {
    await db.insert(employeesTable).values([
      { name: "Priya Sharma",   email: "priya@luxora.in",    phone: "+91 98111 11111", role: "Fleet Manager",    department: "Operations",   status: "active",   salary: "75000" },
      { name: "Rohan Mehta",    email: "rohan@luxora.in",    phone: "+91 98222 22222", role: "Booking Manager",  department: "Sales",        status: "active",   salary: "65000" },
      { name: "Ananya Singh",   email: "ananya@luxora.in",   phone: "+91 98333 33333", role: "Customer Support", department: "Support",      status: "active",   salary: "55000" },
      { name: "Vikram Patel",   email: "vikram@luxora.in",   phone: "+91 98444 44444", role: "Finance Manager",  department: "Finance",      status: "active",   salary: "80000" },
      { name: "Kavya Reddy",    email: "kavya@luxora.in",    phone: "+91 98555 55555", role: "Marketing Lead",   department: "Marketing",    status: "inactive", salary: "70000" },
    ]);
    console.log("✓ 5 employees seeded");
  }

  // ── Roles ───────────────────────────────────────────────────────────────────
  const [roleCount] = await db.select().from(rolesTable);
  if (!roleCount) {
    const fullPerms = JSON.stringify({ fleet: true, bookings: true, customers: true, payments: true, analytics: true, offers: true, locations: true, reviews: true, blogs: true, employees: true, roles: true, settings: true, logs: true });
    const limitedPerms = JSON.stringify({ fleet: true, bookings: true, customers: true, payments: false, analytics: true, offers: true, locations: false, reviews: true, blogs: false, employees: false, roles: false, settings: false, logs: false });
    await db.insert(rolesTable).values([
      { name: "Super Admin",   description: "Full access to all modules",           usersCount: 1, status: "active", isSystem: true,  permissions: fullPerms },
      { name: "Fleet Manager", description: "Manage cars, bookings, and locations",  usersCount: 2, status: "active", isSystem: false, permissions: limitedPerms },
      { name: "Support Agent", description: "Handle customer queries and reviews",   usersCount: 3, status: "active", isSystem: false, permissions: JSON.stringify({ fleet: false, bookings: true, customers: true, reviews: true }) },
      { name: "Finance Admin", description: "Access payments and analytics",         usersCount: 1, status: "active", isSystem: false, permissions: JSON.stringify({ payments: true, analytics: true, wallet: true }) },
      { name: "Content Editor",description: "Manage blogs, offers, and CMS",         usersCount: 2, status: "active", isSystem: false, permissions: JSON.stringify({ blogs: true, offers: true, cms: true }) },
    ]);
    console.log("✓ 5 roles seeded");
  }

  // ── System Logs ─────────────────────────────────────────────────────────────
  const [logCount] = await db.select().from(systemLogsTable);
  if (!logCount) {
    await db.insert(systemLogsTable).values([
      { userId: 1, userName: "Super Admin", module: "Auth",      action: "Login",          details: "Admin logged in",            ipAddress: "103.21.58.1",  logLevel: "info" },
      { userId: 1, userName: "Super Admin", module: "Fleet",     action: "Add Car",        details: "Added BMW X5 (KA01MB234)",   ipAddress: "103.21.58.1",  logLevel: "info" },
      { userId: 1, userName: "Super Admin", module: "Customers", action: "Send Email",     details: "Email to 12 customers",       ipAddress: "103.21.58.1",  logLevel: "info" },
      { userId: 1, userName: "Super Admin", module: "Bookings",  action: "Update Status",  details: "BK-2387 → Confirmed",         ipAddress: "103.21.58.1",  logLevel: "info" },
      { userId: 1, userName: "Super Admin", module: "Offers",    action: "Create Offer",   details: "Summer15 coupon created",    ipAddress: "103.21.58.1",  logLevel: "info" },
      { userId: 1, userName: "Super Admin", module: "Reviews",   action: "Approve Review", details: "Review #12 approved",        ipAddress: "103.21.58.1",  logLevel: "info" },
      { userId: 1, userName: "Super Admin", module: "Auth",      action: "Login",          details: "Admin logged in from mobile", ipAddress: "122.160.97.1", logLevel: "info" },
      { userId: 1, userName: "Super Admin", module: "Settings",  action: "Update Settings",details: "Site name updated",           ipAddress: "103.21.58.1",  logLevel: "info" },
      { userId: 1, userName: "System",      module: "Payments",  action: "Payment Failed", details: "Txn TXN7839201 failed",      ipAddress: "0.0.0.0",      logLevel: "error" },
      { userId: 1, userName: "System",      module: "Fleet",     action: "Maintenance",    details: "BMW X5 set to Maintenance",  ipAddress: "0.0.0.0",      logLevel: "warning" },
    ]);
    console.log("✓ 10 system logs seeded");
  }

  await pool.end();
  console.log("🎉 Admin seed complete!");
}

seed().catch(e => { console.error(e); process.exit(1); });
