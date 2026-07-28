import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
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

export default router;
