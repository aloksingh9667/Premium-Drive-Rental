import { db, usersTable, employeesTable, rolesTable, systemLogsTable, couponsTable } from "./index";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 Seeding admin data...");

  // ── Admin User ─────────────────────────────────────────────────────────────
  const existing = await db.select().from(usersTable).where(eq(usersTable.email, "admin@luxora.in"));
  const passwordHash = await bcrypt.hash("admin123", 12);

  if (existing.length > 0) {
    await db.update(usersTable)
      .set({ isAdmin: true, passwordHash, name: "John Doe", isVerified: true })
      .where(eq(usersTable.email, "admin@luxora.in"));
    console.log("✓ Updated admin user");
  } else {
    await db.insert(usersTable).values({
      name: "John Doe",
      email: "admin@luxora.in",
      phone: "+91 98765 43210",
      passwordHash,
      isAdmin: true,
      isVerified: true,
      emailVerified: true,
      loyaltyPoints: 0,
      walletBalance: "0",
      profileCompletion: 100,
    });
    console.log("✓ Created admin user");
  }

  // ── Employees ─────────────────────────────────────────────────────────────
  const empCount = await db.select().from(employeesTable);
  if (empCount.length === 0) {
    await db.insert(employeesTable).values([
      { name: "Robert Fox", email: "robert.fox@luxora.in", phone: "+91 91234 56789", role: "Fleet Manager", department: "Operations", status: "active", salary: "75000" },
      { name: "Esther Howard", email: "esther.howard@luxora.in", phone: "+91 99987 66555", role: "Booking Manager", department: "Operations", status: "active", salary: "65000" },
      { name: "Brooklyn Simmons", email: "brooklyn@luxora.in", phone: "+91 90000 88888", role: "Customer Support", department: "Support", status: "active", salary: "45000" },
      { name: "Arlene McCoy", email: "arlene@luxora.in", phone: "+91 76651 44332", role: "Sales Executive", department: "Sales", status: "active", salary: "55000" },
      { name: "Dianne Russell", email: "dianne@luxora.in", phone: "+91 74661 33221", role: "Accountant", department: "Finance", status: "active", salary: "60000" },
      { name: "Cody Fisher", email: "cody@luxora.in", phone: "+91 94855 33333", role: "Editor", department: "Marketing", status: "inactive", salary: "40000" },
    ]);
    console.log("✓ Inserted 6 employees");
  } else {
    console.log("✓ Employees already exist");
  }

  // ── Roles ────────────────────────────────────────────────────────────────
  const roleCount = await db.select().from(rolesTable);
  if (roleCount.length === 0) {
    const superAdminPerms = JSON.stringify(
      ["Dashboard","Fleet Management","Bookings","Customers","Payments","Reports & Analytics","Offers & Coupons","Locations","Reviews","Blogs","Employees","Roles & Permissions","Settings","System Logs"]
        .reduce((acc: any, m) => { acc[m] = { View: true, Create: true, Edit: true, Delete: true, Export: true }; return acc; }, {})
    );
    const fleetPerms = JSON.stringify(
      ["Dashboard","Fleet Management","Bookings"].reduce((acc: any, m) => { acc[m] = { View: true, Create: m === "Fleet Management", Edit: m === "Fleet Management", Delete: false, Export: false }; return acc; }, {})
    );
    await db.insert(rolesTable).values([
      { name: "Super Admin", description: "Full access to all modules and settings", usersCount: 1, status: "active", isSystem: true, permissions: superAdminPerms },
      { name: "Admin", description: "Manage all operations excluding settings", usersCount: 3, status: "active", isSystem: true, permissions: superAdminPerms },
      { name: "Fleet Manager", description: "Manage cars, categories and maintenance", usersCount: 2, status: "active", isSystem: false, permissions: fleetPerms },
      { name: "Booking Manager", description: "Manage bookings and related operations", usersCount: 4, status: "active", isSystem: false },
      { name: "Customer Support", description: "Handle customer queries and support", usersCount: 5, status: "active", isSystem: false },
      { name: "Sales Executive", description: "View bookings and generate reports", usersCount: 6, status: "active", isSystem: false },
      { name: "Accountant", description: "Manage payments, invoices and refunds", usersCount: 2, status: "active", isSystem: false },
      { name: "Editor", description: "Manage blogs, pages and CMS content", usersCount: 1, status: "inactive", isSystem: false },
    ]);
    console.log("✓ Inserted 8 roles");
  } else {
    console.log("✓ Roles already exist");
  }

  // ── Sample System Logs ────────────────────────────────────────────────────
  const logCount = await db.select().from(systemLogsTable);
  if (logCount.length === 0) {
    await db.insert(systemLogsTable).values([
      { userId: 1, userName: "John Doe (Super Admin)", module: "Bookings", action: "Update Booking", details: "Booking #BK24680 status updated to Confirmed", ipAddress: "192.168.1.10", logLevel: "info" },
      { userId: 1, userName: "Robert Fox (Admin)", module: "Customers", action: "Add Customer", details: "New customer added: Wade Warren", ipAddress: "192.168.1.12", logLevel: "info" },
      { userId: 1, userName: "System", module: "Payments", action: "Payment Received", details: "Payment of ₹24,500 received for booking BK24680", ipAddress: "192.168.1.11", logLevel: "info" },
      { userId: 1, userName: "Esther Howard (Manager)", module: "Fleet", action: "Update Car", details: "Car BMW XS details updated", ipAddress: "192.168.1.15", logLevel: "info" },
      { userId: 1, userName: "System", module: "Login", action: "Login Success", details: "User logged in successfully", ipAddress: "192.168.1.10", logLevel: "info" },
      { userId: null, userName: "Unknown", module: "Login", action: "Failed Login Attempt", details: "Invalid credentials for unknown@example.com", ipAddress: "192.168.1.99", logLevel: "warning" },
      { userId: null, userName: "System", module: "API", action: "API Error", details: "Car API request failed — timeout", ipAddress: "192.168.1.11", logLevel: "error" },
      { userId: 1, userName: "John Doe (Super Admin)", module: "Settings", action: "Update Settings", details: "General settings updated", ipAddress: "192.168.1.10", logLevel: "info" },
      { userId: null, userName: "System", module: "Backup", action: "Backup Created", details: "Database backup completed successfully", ipAddress: "192.168.1.11", logLevel: "info" },
      { userId: 1, userName: "Robert Fox (Admin)", module: "Customers", action: "Delete Customer", details: "Customer account deactivated", ipAddress: "192.168.1.12", logLevel: "warning" },
      { userId: 1, userName: "John Doe (Super Admin)", module: "Fleet", action: "Add New Car", details: "New car Tesla Model 3 added to fleet", ipAddress: "192.168.1.10", logLevel: "info" },
      { userId: 1, userName: "System", module: "Offers", action: "Offer Expired", details: "Coupon SAVE20 has expired", ipAddress: "192.168.1.11", logLevel: "info" },
    ]);
    console.log("✓ Inserted 12 system logs");
  } else {
    console.log("✓ System logs already exist");
  }

  // ── Sample Coupons ────────────────────────────────────────────────────────
  const couponCount = await db.select().from(couponsTable);
  if (couponCount.length === 0) {
    await db.insert(couponsTable).values([
      { code: "SUMMER15", type: "percentage", discountValue: "15", description: "Summer Drive Offer — 15% off on SUV bookings", isActive: true, usageLimit: 245, usageCount: 45 },
      { code: "FLAT1500", type: "flat", discountValue: "1500", description: "Weekend Escape — Flat ₹1,500 off on all cars", isActive: true, usageLimit: 512, usageCount: 112 },
      { code: "NEW20", type: "percentage", discountValue: "20", description: "New User Special — 20% off for new users", isActive: true, usageLimit: 678, usageCount: 234 },
      { code: "LOYALBONUS", type: "flat", discountValue: "750", description: "Loyalty Bonus — exclusive for loyal customers", isActive: true, usageLimit: 356, usageCount: 89 },
      { code: "FESTIVE25", type: "percentage", discountValue: "25", description: "Festive Deal — special festive season offer", isActive: false, usageLimit: 0, usageCount: 0 },
      { code: "REFERRAL300", type: "flat", discountValue: "300", description: "Refer & Earn — refer and get discount", isActive: true, usageLimit: 325, usageCount: 67 },
    ]);
    console.log("✓ Inserted 6 coupons");
  } else {
    console.log("✓ Coupons already exist");
  }

  console.log("\n✅ Admin seed complete!");
  console.log("   Admin login: admin@luxora.in / admin123");
}

main()
  .then(() => process.exit(0))
  .catch((e) => { console.error(e); process.exit(1); });
