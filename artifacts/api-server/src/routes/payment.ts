import { Router, type IRouter } from "express";
import Razorpay from "razorpay";
import crypto from "crypto";
import { db, usersTable, walletTransactionsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";

const router: IRouter = Router();

function getRazorpay() {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) throw new Error("Razorpay keys not configured");
  return new Razorpay({ key_id, key_secret });
}

function getUserId(req: any): number {
  return req.session?.userId ?? 1;
}

// POST /payment/create-order — create a Razorpay order
router.post("/payment/create-order", async (req, res): Promise<void> => {
  const { amount, currency = "INR", purpose = "booking" } = req.body;
  if (!amount || amount < 1) { res.status(400).json({ error: "Invalid amount" }); return; }

  try {
    const rz = getRazorpay();
    const order = await rz.orders.create({
      amount: Math.round(Number(amount) * 100), // paise
      currency,
      receipt: `lxr_${purpose}_${Date.now()}`,
      notes: { purpose },
    });
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message ?? "Payment init failed" });
  }
});

// POST /payment/verify — verify Razorpay signature and credit wallet
router.post("/payment/verify", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, amount, purpose } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    res.status(400).json({ error: "Missing payment details" }); return;
  }

  // Verify signature
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) { res.status(500).json({ error: "Razorpay not configured" }); return; }

  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSig = crypto.createHmac("sha256", keySecret).update(body).digest("hex");
  if (expectedSig !== razorpay_signature) {
    res.status(400).json({ error: "Payment verification failed" }); return;
  }

  // Credit wallet if this was a topup
  if (purpose === "wallet_topup") {
    const numAmount = Number(amount);
    const [txn] = await db.insert(walletTransactionsTable).values({
      userId,
      type: "credit",
      amount: String(numAmount),
      description: `Wallet top-up via Razorpay (${razorpay_payment_id})`,
    }).returning();

    const [user] = await db.update(usersTable)
      .set({ walletBalance: sql`${usersTable.walletBalance}::numeric + ${numAmount}` })
      .where(eq(usersTable.id, userId))
      .returning();

    res.json({
      success: true,
      balance: Number(user?.walletBalance ?? 0),
      transaction: { ...txn, amount: Number(txn.amount), createdAt: txn.createdAt.toISOString() },
    });
    return;
  }

  res.json({ success: true, paymentId: razorpay_payment_id });
});

// GET /payment/key — return public key for frontend
router.get("/payment/key", (_req, res): void => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  if (!keyId) { res.status(503).json({ error: "Payment not configured" }); return; }
  res.json({ keyId });
});

export default router;
