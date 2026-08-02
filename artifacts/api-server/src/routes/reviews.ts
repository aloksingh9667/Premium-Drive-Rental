import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, reviewsTable, carsTable, usersTable } from "@workspace/db";

const router: IRouter = Router();

function getUserId(req: any): number {
  return req.session?.userId ?? 1;
}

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
  const userId = getUserId(req);
  const { carId, rating, comment } = req.body;
  if (!carId || !rating || !comment) { res.status(400).json({ error: "Missing required fields" }); return; }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  const [review] = await db.insert(reviewsTable).values({
    carId,
    userId,
    rating: String(rating),
    comment,
    userName: user?.name ?? "Luxora Member",
  }).returning();
  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, carId));
  res.status(201).json(formatReview(review, car));
});

router.patch("/reviews/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const { rating, comment } = req.body;
  const [review] = await db.update(reviewsTable)
    .set({ rating: String(rating), comment })
    .where(eq(reviewsTable.id, id))
    .returning();
  if (!review) { res.status(404).json({ error: "Not found" }); return; }
  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, review.carId));
  res.json(formatReview(review, car));
});

router.delete("/reviews/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  await db.delete(reviewsTable).where(eq(reviewsTable.id, id));
  res.sendStatus(204);
});

router.get("/reviews/my", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const reviews = await db.select().from(reviewsTable).where(eq(reviewsTable.userId, userId));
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
