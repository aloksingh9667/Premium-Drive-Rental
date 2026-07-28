import { Router, type IRouter } from "express";
import { like, and, eq, gte, lte, sql } from "drizzle-orm";
import { db, carsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/cars", async (req, res): Promise<void> => {
  const {
    category, brand, location, fuelType, transmission, seats,
    minPrice, maxPrice, search, sort, page = "1", limit = "12",
  } = req.query as Record<string, string>;

  const conditions = [];
  if (category) conditions.push(eq(carsTable.category, category));
  if (brand) conditions.push(eq(carsTable.brand, brand));
  if (location) conditions.push(eq(carsTable.location, location));
  if (fuelType) conditions.push(eq(carsTable.fuelType, fuelType));
  if (transmission) conditions.push(eq(carsTable.transmission, transmission));
  if (seats) conditions.push(eq(carsTable.seats, parseInt(seats, 10)));
  if (minPrice) conditions.push(gte(carsTable.pricePerDay, minPrice));
  if (maxPrice) conditions.push(lte(carsTable.pricePerDay, maxPrice));
  if (search) conditions.push(like(carsTable.name, `%${search}%`));

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 12;
  const offset = (pageNum - 1) * limitNum;

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const cars = await db.select().from(carsTable).where(where).limit(limitNum).offset(offset);
  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(carsTable).where(where);

  res.json({
    cars: cars.map(formatCar),
    total: Number(count),
    page: pageNum,
    limit: limitNum,
  });
});

router.get("/cars/featured", async (_req, res): Promise<void> => {
  const cars = await db.select().from(carsTable).where(eq(carsTable.isPopular, true)).limit(8);
  res.json(cars.map(formatCar));
});

router.get("/cars/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [car] = await db.select().from(carsTable).where(eq(carsTable.id, id));
  if (!car) { res.status(404).json({ error: "Car not found" }); return; }
  res.json(formatCar(car));
});

function formatCar(car: typeof carsTable.$inferSelect) {
  return {
    ...car,
    pricePerDay: Number(car.pricePerDay),
    rating: Number(car.rating),
  };
}

export default router;
