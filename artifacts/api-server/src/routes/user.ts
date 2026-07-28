import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, usersTable, bookingsTable, notificationsTable } from "@workspace/db";

const router: IRouter = Router();
const DEFAULT_USER_ID = 1;

router.get("/user/profile", async (_req, res): Promise<void> => {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEFAULT_USER_ID));
  if (!user) { res.status(404).json({ error: "User not found" }); return; }
  res.json(formatUser(user));
});

router.patch("/user/profile", async (req, res): Promise<void> => {
  const { name, phone, dateOfBirth, drivingLicense, licenseExpiry, address } = req.body;
  const [user] = await db.update(usersTable)
    .set({ name, phone, dateOfBirth, drivingLicense, licenseExpiry, address })
    .where(eq(usersTable.id, DEFAULT_USER_ID))
    .returning();
  if (!user) { res.status(404).json({ error: "User not found" }); return; }
  res.json(formatUser(user));
});

router.get("/user/stats", async (_req, res): Promise<void> => {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEFAULT_USER_ID));
  const bookings = await db.select().from(bookingsTable).where(eq(bookingsTable.userId, DEFAULT_USER_ID));
  const completed = bookings.filter(b => b.status === "completed");

  res.json({
    totalBookings: bookings.length,
    totalDrives: completed.length,
    walletBalance: Number(user?.walletBalance ?? 0),
    loyaltyPoints: user?.loyaltyPoints ?? 0,
  });
});

router.get("/user/documents", async (_req, res): Promise<void> => {
  res.json([
    { id: 1, type: "driving_license", label: "Driving License", status: "verified", fileUrl: null },
    { id: 2, type: "aadhaar", label: "Aadhaar Card", status: "verified", fileUrl: null },
    { id: 3, type: "pan", label: "PAN Card", status: "verified", fileUrl: null },
    { id: 4, type: "address_proof", label: "Address Proof", status: "verified", fileUrl: null },
  ]);
});

function formatUser(user: typeof usersTable.$inferSelect) {
  return {
    ...user,
    walletBalance: undefined,
  };
}

export default router;
