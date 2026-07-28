import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, reviewsTable, carsTable } from "@workspace/db";

const router: IRouter = Router();
const DEFAULT_USER_ID = 1;

router.get("/reviews", async (req, res): Promise<void> => {
  const { carId } = req.query as Record<string, string>;
  const reviews = carId
    ? await db.select().from(reviewsTable).where(eq(reviewsTable.carId, parseInt(carId, 10)))
    : await db.select().from(reviewsTable);

  const enriched = await Promise.all(reviews.map(async (r) => {
    const [car] = await db.select().from(carsTable).where(eq(carsTable.id, r.carId));
    return formatReview(r, car);
  }));
  res.json(enriched);
});

router.post("/reviews", async (req, res): Promise<void> => {
  const { carId, rating, comment } = req.body;
  if (!carId || !rating || !comment) { res.status(400).json({ error: "Missing required fields" }); return; }

  const [review] = await db.insert(reviewsTable).values({
    carId, userId: DEFAULT_USER_ID, rating: String(rating), comment, userName: "John Doe",
  }).returning();
  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, carId));
  res.status(201).json(formatReview(review, car));
});

router.get("/reviews/my", async (_req, res): Promise<void> => {
  const reviews = await db.select().from(reviewsTable).where(eq(reviewsTable.userId, DEFAULT_USER_ID));
  const enriched = await Promise.all(reviews.map(async (r) => {
    const [car] = await db.select().from(carsTable).where(eq(carsTable.id, r.carId));
    return formatReview(r, car);
  }));
  res.json(enriched);
});

function formatReview(r: typeof reviewsTable.$inferSelect, car: typeof carsTable.$inferSelect | undefined) {
  return {
    ...r,
    rating: Number(r.rating),
    createdAt: r.createdAt.toISOString(),
    car: car ? { ...car, pricePerDay: Number(car.pricePerDay), rating: Number(car.rating) } : null,
  };
}

export default router;
