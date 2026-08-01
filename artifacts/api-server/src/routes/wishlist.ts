import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, wishlistTable, carsTable } from "@workspace/db";

const router: IRouter = Router();

function getUserId(req: any): number {
  return req.session?.userId ?? 1;
}

router.get("/wishlist", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const items = await db.select().from(wishlistTable).where(eq(wishlistTable.userId, userId));
  const enriched = await Promise.all(items.map(async (w) => {
    const [car] = await db.select().from(carsTable).where(eq(carsTable.id, w.carId));
    return {
      ...w,
      addedAt: w.addedAt.toISOString(),
      car: car ? { ...car, pricePerDay: Number(car.pricePerDay), rating: Number(car.rating) } : null,
    };
  }));
  res.json(enriched);
});

router.post("/wishlist/:carId", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const raw = Array.isArray(req.params.carId) ? req.params.carId[0] : req.params.carId;
  const carId = parseInt(raw, 10);
  if (isNaN(carId)) { res.status(400).json({ error: "Invalid carId" }); return; }

  const existing = await db.select().from(wishlistTable)
    .where(and(eq(wishlistTable.userId, userId), eq(wishlistTable.carId, carId)));
  if (existing.length > 0) { res.status(201).json(existing[0]); return; }

  const [item] = await db.insert(wishlistTable).values({ userId, carId }).returning();
  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, carId));
  res.status(201).json({ ...item, addedAt: item.addedAt.toISOString(), car: car ? { ...car, pricePerDay: Number(car.pricePerDay), rating: Number(car.rating) } : null });
});

router.delete("/wishlist/:carId", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const raw = Array.isArray(req.params.carId) ? req.params.carId[0] : req.params.carId;
  const carId = parseInt(raw, 10);
  if (isNaN(carId)) { res.status(400).json({ error: "Invalid carId" }); return; }
  await db.delete(wishlistTable).where(and(eq(wishlistTable.userId, userId), eq(wishlistTable.carId, carId)));
  res.sendStatus(204);
});

export default router;
