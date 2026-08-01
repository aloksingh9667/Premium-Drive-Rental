import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, walletTransactionsTable, usersTable } from "@workspace/db";

const router: IRouter = Router();

function getUserId(req: any): number {
  return req.session?.userId ?? 1;
}

router.get("/wallet", async (req, res): Promise<void> => {
  const userId = getUserId(req);
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  const transactions = await db.select().from(walletTransactionsTable)
    .where(eq(walletTransactionsTable.userId, userId))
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
  const userId = getUserId(req);
  const { amount, description } = req.body;
  const numAmount = Number(amount);
  if (!numAmount || numAmount < 1) { res.status(400).json({ error: "Invalid amount" }); return; }

  const [txn] = await db.insert(walletTransactionsTable)
    .values({ userId, type: "credit", amount: String(numAmount), description: description ?? "Wallet top-up" })
    .returning();

  const [user] = await db.update(usersTable)
    .set({ walletBalance: sql`${usersTable.walletBalance}::numeric + ${numAmount}` })
    .where(eq(usersTable.id, userId))
    .returning();

  res.json({
    balance: Number(user?.walletBalance ?? 0),
    transaction: { ...txn, amount: Number(txn.amount), createdAt: txn.createdAt.toISOString() },
  });
});

export default router;
