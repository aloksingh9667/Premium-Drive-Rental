import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, bookingsTable, carsTable, notificationsTable, usersTable } from "@workspace/db";

const router: IRouter = Router();

function getUserId(req: any): number {
  return req.session?.userId ?? 1;
}

router.get("/dashboard/summary", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const allBookings = await db.select().from(bookingsTable)
    .where(eq(bookingsTable.userId, userId))
    .orderBy(desc(bookingsTable.createdAt));

  const upcoming = allBookings.filter(b => b.status === "upcoming").slice(0, 3);
  const recent = allBookings.slice(0, 5);
  const featured = await db.select().from(carsTable).where(eq(carsTable.isPopular, true)).limit(4);

  const enrichBookings = async (bookings: typeof allBookings) =>
    Promise.all(bookings.map(async (b) => {
      const [car] = await db.select().from(carsTable).where(eq(carsTable.id, b.carId));
      return {
        ...b,
        totalAmount: Number(b.totalAmount),
        discountAmount: b.discountAmount ? Number(b.discountAmount) : null,
        createdAt: b.createdAt.toISOString(),
        car: car ? { ...car, pricePerDay: Number(car.pricePerDay), rating: Number(car.rating) } : null,
      };
    }));

  res.json({
    upcomingBookings: await enrichBookings(upcoming),
    recentBookings: await enrichBookings(recent),
    recommendedCars: featured.map(c => ({ ...c, pricePerDay: Number(c.pricePerDay), rating: Number(c.rating) })),
  });
});

router.get("/dashboard/notifications", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const notifs = await db.select().from(notificationsTable)
    .where(eq(notificationsTable.userId, userId))
    .orderBy(desc(notificationsTable.createdAt));
  res.json(notifs.map(n => ({ ...n, createdAt: n.createdAt.toISOString() })));
});

router.patch("/dashboard/notifications/:id/read", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.update(notificationsTable).set({ isRead: true }).where(eq(notificationsTable.id, id));
  res.sendStatus(204);
});

router.patch("/dashboard/notifications/read-all", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  await db.update(notificationsTable).set({ isRead: true }).where(eq(notificationsTable.userId, userId));
  res.sendStatus(204);
});

router.get("/dashboard/login-activity", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  // Return mock session activity — real implementation would store session metadata
  res.json([
    {
      id: 1,
      device: "Chrome on Windows",
      location: "Mumbai, Maharashtra",
      ip: "103.21.58.x",
      lastActive: new Date().toISOString(),
      current: true,
    },
    {
      id: 2,
      device: "Safari on iPhone",
      location: "Delhi, India",
      ip: "122.160.97.x",
      lastActive: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      current: false,
    },
  ]);
});

export default router;
