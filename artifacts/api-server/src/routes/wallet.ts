import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, walletTransactionsTable, usersTable } from "@workspace/db";

const router: IRouter = Router();
const DEFAULT_USER_ID = 1;

router.get("/wallet", async (_req, res): Promise<void> => {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEFAULT_USER_ID));
  const transactions = await db.select().from(walletTransactionsTable)
    .where(eq(walletTransactionsTable.userId, DEFAULT_USER_ID))
    .orderBy(walletTransactionsTable.createdAt);

  res.json({
    balance: Number(user?.walletBalance ?? 0),
    transactions: transactions.map(t => ({
      ...t,
      amount: Number(t.amount),
      createdAt: t.createdAt.toISOString(),
    })),
  });
});

router.post("/wallet/topup", async (req, res): Promise<void> => {
  const { amount, description } = req.body;
  const numAmount = Number(amount);
  if (!numAmount || numAmount < 1) { res.status(400).json({ error: "Invalid amount" }); return; }

  // Insert transaction record
  const [txn] = await db.insert(walletTransactionsTable)
    .values({ userId: DEFAULT_USER_ID, type: "credit", amount: String(numAmount), description: description ?? "Wallet top-up" })
    .returning();

  // Update user wallet balance atomically
  const [user] = await db.update(usersTable)
    .set({ walletBalance: sql`${usersTable.walletBalance}::numeric + ${numAmount}` })
    .where(eq(usersTable.id, DEFAULT_USER_ID))
    .returning();

  res.json({
    balance: Number(user?.walletBalance ?? 0),
    transaction: { ...txn, amount: Number(txn.amount), createdAt: txn.createdAt.toISOString() },
  });
});

export default router;
