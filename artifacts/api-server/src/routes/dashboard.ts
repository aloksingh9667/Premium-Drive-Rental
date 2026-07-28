import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, bookingsTable, carsTable, notificationsTable } from "@workspace/db";

const router: IRouter = Router();
const DEFAULT_USER_ID = 1;

router.get("/dashboard/summary", async (_req, res): Promise<void> => {
  const allBookings = await db.select().from(bookingsTable).where(eq(bookingsTable.userId, DEFAULT_USER_ID));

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
        car: car ? { ...car, pricePerDay: Number(car.pricePerDay), rating: Number(car.rating) } : null,
      };
    }));

  res.json({
    upcomingBookings: await enrichBookings(upcoming),
    recentBookings: await enrichBookings(recent),
    recommendedCars: featured.map(c => ({ ...c, pricePerDay: Number(c.pricePerDay), rating: Number(c.rating) })),
  });
});

router.get("/dashboard/notifications", async (_req, res): Promise<void> => {
  const notifs = await db.select().from(notificationsTable)
    .where(eq(notificationsTable.userId, DEFAULT_USER_ID))
    .orderBy(notificationsTable.createdAt);
  res.json(notifs.map(n => ({ ...n, createdAt: n.createdAt.toISOString() })));
});

export default router;
