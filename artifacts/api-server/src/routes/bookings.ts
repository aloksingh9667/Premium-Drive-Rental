import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, bookingsTable, carsTable } from "@workspace/db";
import { nanoid } from "nanoid";

const router: IRouter = Router();

function getUserId(req: any): number {
  return req.session?.userId ?? 1;
}

router.get("/bookings", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const { status } = req.query as Record<string, string>;
  const conditions = [eq(bookingsTable.userId, userId)];
  if (status) conditions.push(eq(bookingsTable.status, status));

  const bookings = await db.select().from(bookingsTable).where(and(...conditions)).orderBy(bookingsTable.createdAt);
  const enriched = await Promise.all(bookings.map(async (b) => {
    const [car] = await db.select().from(carsTable).where(eq(carsTable.id, b.carId));
    return formatBooking(b, car);
  }));
  res.json(enriched);
});

router.post("/bookings", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const { carId, pickupDate, returnDate, pickupLocation, returnLocation, extras = [], couponCode } = req.body;
  if (!carId || !pickupDate || !returnDate || !pickupLocation || !returnLocation) {
    res.status(400).json({ error: "Missing required fields" }); return;
  }

  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, carId));
  if (!car) { res.status(404).json({ error: "Car not found" }); return; }

  const days = Math.max(1, Math.ceil((new Date(returnDate).getTime() - new Date(pickupDate).getTime()) / (1000 * 60 * 60 * 24)));
  const totalAmount = Number(car.pricePerDay) * days;

  const [booking] = await db.insert(bookingsTable).values({
    bookingRef: `LXR${nanoid(8).toUpperCase()}`,
    userId,
    carId,
    pickupDate,
    returnDate,
    pickupLocation,
    returnLocation,
    status: "upcoming",
    totalAmount: String(totalAmount),
    extras,
    couponCode: couponCode ?? null,
  }).returning();

  res.status(201).json(formatBooking(booking, car));
});

router.get("/bookings/check-availability", async (req, res): Promise<void> => {
  const { carId, pickupDate, returnDate } = req.query as Record<string, string>;
  if (!carId || !pickupDate || !returnDate) { res.status(400).json({ error: "Missing params" }); return; }

  const overlapping = await db.select().from(bookingsTable).where(
    and(eq(bookingsTable.carId, parseInt(carId, 10)), eq(bookingsTable.status, "upcoming"))
  );
  const available = !overlapping.some(b =>
    new Date(pickupDate) < new Date(b.returnDate) && new Date(returnDate) > new Date(b.pickupDate)
  );
  res.json({ available });
});

router.get("/bookings/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const [b] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id));
  if (!b) { res.status(404).json({ error: "Not found" }); return; }
  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, b.carId));
  res.json(formatBooking(b, car));
});

router.patch("/bookings/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const { status } = req.body;
  const [b] = await db.update(bookingsTable).set({ status }).where(eq(bookingsTable.id, id)).returning();
  if (!b) { res.status(404).json({ error: "Not found" }); return; }
  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, b.carId));
  res.json(formatBooking(b, car));
});

function formatBooking(b: typeof bookingsTable.$inferSelect, car: typeof carsTable.$inferSelect | undefined) {
  return {
    ...b,
    totalAmount: Number(b.totalAmount),
    discountAmount: b.discountAmount ? Number(b.discountAmount) : null,
    createdAt: b.createdAt.toISOString(),
    car: car ? { ...car, pricePerDay: Number(car.pricePerDay), rating: Number(car.rating) } : null,
  };
}

export default router;
