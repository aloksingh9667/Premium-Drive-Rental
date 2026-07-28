import { Router, type IRouter } from "express";
import { db, locationsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/locations", async (_req, res): Promise<void> => {
  const locs = await db.select().from(locationsTable);
  res.json(locs);
});

export default router;
