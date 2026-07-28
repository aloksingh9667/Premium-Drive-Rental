import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, couponsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/coupons", async (_req, res): Promise<void> => {
  const coupons = await db.select().from(couponsTable);
  res.json(coupons.map(c => ({
    ...c,
    discount: Number(c.discount),
    minBookingAmount: c.minBookingAmount ? Number(c.minBookingAmount) : null,
  })));
});

router.post("/coupons/validate", async (req, res): Promise<void> => {
  const { code, bookingAmount } = req.body;
  if (!code) { res.status(400).json({ error: "Missing code" }); return; }

  const [coupon] = await db.select().from(couponsTable).where(eq(couponsTable.code, code.toUpperCase()));
  if (!coupon || coupon.isUsed) {
    res.json({ valid: false, message: "Invalid or expired coupon" }); return;
  }
  if (coupon.minBookingAmount && bookingAmount < Number(coupon.minBookingAmount)) {
    res.json({ valid: false, message: `Minimum booking amount ₹${coupon.minBookingAmount} required` }); return;
  }
  res.json({ valid: true, discount: Number(coupon.discount), discountType: coupon.discountType, message: null });
});

export default router;
