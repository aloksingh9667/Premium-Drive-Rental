import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, usersTable, bookingsTable, emergencyContactsTable } from "@workspace/db";

const router: IRouter = Router();

function getUserId(req: any): number {
  return req.session?.userId ?? 1;
}

const DEFAULT_USER = {
  name: "John Doe",
  email: "johndoe@luxoracars.com",
  phone: "+91 98765 43210",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=c0aede",
  dateOfBirth: "1990-01-15",
  drivingLicense: "DL-1420110012345",
  licenseExpiry: "2030-05-14",
  address: "123, Luxury Enclave, Bandra West, Mumbai, Maharashtra 400050",
  isVerified: true,
  emailVerified: true,
  phoneVerified: true,
  kycVerified: true,
  profileCompletion: 85,
  loyaltyPoints: 2340,
  walletBalance: "12450",
};

const DEFAULT_EMERGENCY_CONTACTS = [
  { name: "Robert Doe", relation: "Father", phone: "+91 98765 12345", isPrimary: true },
  { name: "Emily Doe", relation: "Spouse", phone: "+91 98765 67890", isPrimary: false },
];

async function ensureUser(userId: number) {
  if (userId === 1) {
    await db.insert(usersTable).values({ id: 1, ...DEFAULT_USER }).onConflictDoNothing().catch(() => {});
  }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  return user ?? { ...DEFAULT_USER, id: userId, createdAt: new Date() };
}

async function ensureEmergencyContacts(userId: number) {
  const existing = await db.select().from(emergencyContactsTable).where(eq(emergencyContactsTable.userId, userId));
  if (existing.length === 0 && userId === 1) {
    await db.insert(emergencyContactsTable)
      .values(DEFAULT_EMERGENCY_CONTACTS.map(c => ({ ...c, userId })))
      .catch(() => {});
    return db.select().from(emergencyContactsTable).where(eq(emergencyContactsTable.userId, userId));
  }
  return existing;
}

// ── Profile ───────────────────────────────────────────────────────────────────

router.get("/user/profile", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const user = await ensureUser(userId);
  res.json(formatUser(user));
});

router.patch("/user/profile", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const { name, phone, dateOfBirth, drivingLicense, licenseExpiry, address, avatar } = req.body;
  await ensureUser(userId);
  const [user] = await db.update(usersTable)
    .set({ name, phone, dateOfBirth, drivingLicense, licenseExpiry, address, avatar })
    .where(eq(usersTable.id, userId))
    .returning();
  if (!user) { res.status(404).json({ error: "User not found" }); return; }
  res.json(formatUser(user));
});

// ── Stats ─────────────────────────────────────────────────────────────────────

router.get("/user/stats", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const user = await ensureUser(userId);
  const bookings = await db.select().from(bookingsTable).where(eq(bookingsTable.userId, userId));
  const completed = bookings.filter(b => b.status === "completed");
  res.json({
    totalBookings: bookings.length,
    totalDrives: completed.length,
    walletBalance: Number(user?.walletBalance ?? 0),
    loyaltyPoints: user?.loyaltyPoints ?? 0,
  });
});

// ── Documents ─────────────────────────────────────────────────────────────────

router.get("/user/documents", async (_req, res): Promise<void> => {
  res.json([
    { id: 1, type: "driving_license", label: "Driving License", status: "verified", fileUrl: null },
    { id: 2, type: "aadhaar", label: "Aadhaar Card", status: "verified", fileUrl: null },
    { id: 3, type: "pan", label: "PAN Card", status: "verified", fileUrl: null },
    { id: 4, type: "address_proof", label: "Address Proof", status: "pending", fileUrl: null },
  ]);
});

// ── Emergency Contacts ────────────────────────────────────────────────────────

router.get("/user/emergency-contacts", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const contacts = await ensureEmergencyContacts(userId);
  res.json(contacts);
});

router.post("/user/emergency-contacts", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const { name, relation, phone, isPrimary } = req.body;
  if (!name || !phone) { res.status(400).json({ error: "name and phone required" }); return; }
  const [contact] = await db.insert(emergencyContactsTable)
    .values({ userId, name, relation: relation ?? "", phone, isPrimary: !!isPrimary })
    .returning();
  res.status(201).json(contact);
});

router.patch("/user/emergency-contacts/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const { name, relation, phone, isPrimary } = req.body;
  const [contact] = await db.update(emergencyContactsTable)
    .set({ name, relation, phone, isPrimary })
    .where(eq(emergencyContactsTable.id, id))
    .returning();
  if (!contact) { res.status(404).json({ error: "Contact not found" }); return; }
  res.json(contact);
});

router.delete("/user/emergency-contacts/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.delete(emergencyContactsTable).where(eq(emergencyContactsTable.id, id));
  res.sendStatus(204);
});

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatUser(user: any) {
  const { passwordHash: _, walletBalance: _w, ...rest } = user;
  return rest;
}

export default router;
