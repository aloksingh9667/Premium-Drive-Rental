import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, bookingsTable, carsTable } from "@workspace/db";

const router: IRouter = Router();

const DEFAULT_USER_ID = 1;

router.get("/bookings", async (req, res): Promise<void> => {
  const { status } = req.query as Record<string, string>;
  const conditions = [eq(bookingsTable.userId, DEFAULT_USER_ID)];
  if (status) conditions.push(eq(bookingsTable.status, status));

  const bookings = await db.select().from(bookingsTable)
    .where(and(...conditions))
    .orderBy(bookingsTable.createdAt);

  const enriched = await Promise.all(bookings.map(async (b) => {
    const [car] = await db.select().from(carsTable).where(eq(carsTable.id, b.carId));
    return formatBooking(b, car);
  }));

  res.json(enriched);
});

router.post("/bookings", async (req, res): Promise<void> => {
  const { carId, pickupDate, returnDate, pickupLocation, returnLocation, extras = [], couponCode } = req.body;
  if (!carId || !pickupDate || !returnDate || !pickupLocation || !returnLocation) {
    res.status(400).json({ error: "Missing required fields" }); return;
  }

  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, carId));
  if (!car) { res.status(404).json({ error: "Car not found" }); return; }

  const days = Math.max(1, Math.ceil((new Date(returnDate).getTime() - new Date(pickupDate).getTime()) / (1000 * 60 * 60 * 24)));
  const totalAmount = (Number(car.pricePerDay) * days).toFixed(2);
  const bookingRef = `LXR${Date.now().toString().slice(-8)}`;

  const [booking] = await db.insert(bookingsTable).values({
    bookingRef,
    userId: DEFAULT_USER_ID,
    carId,
    pickupDate,
    returnDate,
    pickupLocation,
    returnLocation,
    status: "upcoming",
    totalAmount,
    extras,
    couponCode: couponCode || null,
  }).returning();

  res.status(201).json(formatBooking(booking, car));
});

router.get("/bookings/check-availability", async (_req, res): Promise<void> => {
  res.json({ available: true });
});

router.post("/bookings/check-availability", async (req, res): Promise<void> => {
  const { carId, pickupDate, returnDate } = req.body;
  if (!carId || !pickupDate || !returnDate) {
    res.status(400).json({ error: "Missing required fields" }); return;
  }
  res.json({ available: true, message: null });
});

router.get("/bookings/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id));
  if (!booking) { res.status(404).json({ error: "Booking not found" }); return; }

  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, booking.carId));
  res.json(formatBooking(booking, car));
});

router.patch("/bookings/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const { status } = req.body;
  const [booking] = await db.update(bookingsTable)
    .set({ status })
    .where(eq(bookingsTable.id, id))
    .returning();
  if (!booking) { res.status(404).json({ error: "Booking not found" }); return; }

  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, booking.carId));
  res.json(formatBooking(booking, car));
});

function formatBooking(booking: typeof bookingsTable.$inferSelect, car: typeof carsTable.$inferSelect | undefined) {
  return {
    ...booking,
    totalAmount: Number(booking.totalAmount),
    discountAmount: booking.discountAmount ? Number(booking.discountAmount) : null,
    car: car ? {
      ...car,
      pricePerDay: Number(car.pricePerDay),
      rating: Number(car.rating),
    } : null,
  };
}

export default router;
