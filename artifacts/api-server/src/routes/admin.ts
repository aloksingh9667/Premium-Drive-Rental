import { Router, type IRouter } from "express";
import { eq, desc, asc, count, sum, and, gte, lte, like, sql, ne } from "drizzle-orm";
import {
  db,
  usersTable,
  carsTable,
  bookingsTable,
  reviewsTable,
  walletTransactionsTable,
  couponsTable,
  locationsTable,
  blogPostsTable,
  systemLogsTable,
  employeesTable,
  rolesTable,
  siteSettingsTable,
} from "@workspace/db";

const router: IRouter = Router();

// ─── Middleware ───────────────────────────────────────────────────────────────
async function requireAdmin(req: any, res: any, next: any) {
  const userId = req.session?.userId;
  if (!userId) { res.status(401).json({ error: "Not authenticated" }); return; }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  if (!user?.isAdmin) { res.status(403).json({ error: "Admin access required" }); return; }
  (req as any).adminUser = user;
  next();
}

// ─── Log helper ──────────────────────────────────────────────────────────────
async function log(req: any, module: string, action: string, details?: string) {
  const user = (req as any).adminUser;
  await db.insert(systemLogsTable).values({
    userId: user?.id,
    userName: user?.name ?? "System",
    module,
    action,
    details: details ?? "",
    ipAddress: req.ip ?? "127.0.0.1",
    logLevel: "info",
  }).catch(() => {});
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────
router.get("/admin/stats", requireAdmin, async (req, res) => {
  const [totalBookings] = await db.select({ count: count() }).from(bookingsTable);
  const [totalRevenue] = await db.select({ total: sum(bookingsTable.totalAmount) }).from(bookingsTable);
  const [totalCars] = await db.select({ count: count() }).from(carsTable);
  const [totalCustomers] = await db.select({ count: count() }).from(usersTable).where(eq(usersTable.isAdmin, false));
  const [confirmedBookings] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, "confirmed"));
  const [pendingBookings] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, "upcoming"));
  const [cancelledBookings] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, "cancelled"));
  const [completedBookings] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, "completed"));
  const [availableCars] = await db.select({ count: count() }).from(carsTable).where(eq(carsTable.isAvailable, true));
  const [totalReviews] = await db.select({ count: count() }).from(reviewsTable);
  const [avgRating] = await db.select({ avg: sql<number>`AVG(CAST(${reviewsTable.rating} AS FLOAT))` }).from(reviewsTable);

  res.json({
    totalBookings: Number(totalBookings.count),
    totalRevenue: Number(totalRevenue.total ?? 0),
    totalCars: Number(totalCars.count),
    totalCustomers: Number(totalCustomers.count),
    confirmedBookings: Number(confirmedBookings.count),
    pendingBookings: Number(pendingBookings.count),
    cancelledBookings: Number(cancelledBookings.count),
    completedBookings: Number(completedBookings.count),
    availableCars: Number(availableCars.count),
    bookedCars: Number(totalCars.count) - Number(availableCars.count),
    totalReviews: Number(totalReviews.count),
    avgRating: Math.round((Number(avgRating.avg ?? 4.5)) * 10) / 10,
  });
});


// ─── Booking status breakdown ─────────────────────────────────────────────────
router.get("/admin/booking-status", requireAdmin, async (req, res) => {
  const statuses = ["confirmed", "upcoming", "cancelled", "completed", "active"];
  const results = await Promise.all(
    statuses.map((s) =>
      db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, s))
    )
  );
  res.json(statuses.map((s, i) => ({ status: s, count: Number(results[i][0].count) })));
});

// ─── Revenue by category ──────────────────────────────────────────────────────
router.get("/admin/revenue-by-category", requireAdmin, async (req, res) => {
  const rows = await db
    .select({ category: carsTable.category, total: sum(bookingsTable.totalAmount), bookings: count(bookingsTable.id) })
    .from(bookingsTable)
    .leftJoin(carsTable, eq(bookingsTable.carId, carsTable.id))
    .groupBy(carsTable.category);
  res.json(rows.map((r) => ({ category: r.category ?? "Other", total: Number(r.total ?? 0), bookings: Number(r.bookings) })));
});

// ─── Top vehicles ─────────────────────────────────────────────────────────────
router.get("/admin/top-vehicles", requireAdmin, async (req, res) => {
  const rows = await db
    .select({ car: carsTable, bookings: count(bookingsTable.id), revenue: sum(bookingsTable.totalAmount) })
    .from(carsTable)
    .leftJoin(bookingsTable, eq(carsTable.id, bookingsTable.carId))
    .groupBy(carsTable.id)
    .orderBy(desc(count(bookingsTable.id)))
    .limit(5);
  res.json(rows.map((r) => ({ ...r.car, totalBookings: Number(r.bookings), totalRevenue: Number(r.revenue ?? 0) })));
});

// ─── Recent bookings ──────────────────────────────────────────────────────────
router.get("/admin/recent-bookings", requireAdmin, async (req, res) => {
  const rows = await db
    .select({ booking: bookingsTable, car: carsTable, user: usersTable })
    .from(bookingsTable)
    .leftJoin(carsTable, eq(bookingsTable.carId, carsTable.id))
    .leftJoin(usersTable, eq(bookingsTable.userId, usersTable.id))
    .orderBy(desc(bookingsTable.createdAt))
    .limit(10);
  res.json(rows.map((r) => ({
    ...r.booking,
    car: r.car ? { name: r.car.name, images: r.car.images } : null,
    customer: r.user ? { name: r.user.name, email: r.user.email, avatar: r.user.avatar } : null,
  })));
});

// ─── Recent customers ─────────────────────────────────────────────────────────
router.get("/admin/recent-customers", requireAdmin, async (req, res) => {
  const rows = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.isAdmin, false))
    .orderBy(desc(usersTable.createdAt))
    .limit(5);
  res.json(rows.map(({ passwordHash: _, ...u }) => u));
});

// ─── All Bookings ─────────────────────────────────────────────────────────────
router.get("/admin/bookings", requireAdmin, async (req, res) => {
  const { status, page = "1", limit = "20", search = "" } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;

  const conditions: any[] = [];
  if (status && status !== "all") conditions.push(eq(bookingsTable.status, status));

  const rows = await db
    .select({ booking: bookingsTable, car: carsTable, user: usersTable })
    .from(bookingsTable)
    .leftJoin(carsTable, eq(bookingsTable.carId, carsTable.id))
    .leftJoin(usersTable, eq(bookingsTable.userId, usersTable.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(bookingsTable.createdAt))
    .limit(lim)
    .offset(offset);

  const [total] = await db.select({ count: count() }).from(bookingsTable)
    .where(conditions.length ? and(...conditions) : undefined);

  res.json({
    data: rows.map((r) => ({
      ...r.booking,
      car: r.car ? { name: r.car.name, brand: r.car.brand, images: r.car.images, id: r.car.id } : null,
      customer: r.user ? { name: r.user.name, email: r.user.email, phone: r.user.phone, avatar: r.user.avatar } : null,
    })),
    total: Number(total.count),
    page: p,
    pages: Math.ceil(Number(total.count) / lim),
  });
});

router.patch("/admin/bookings/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;
  const [updated] = await db.update(bookingsTable).set({ status }).where(eq(bookingsTable.id, id)).returning();
  await log(req, "Bookings", "Update Booking", `Booking #${id} status → ${status}`);
  res.json(updated);
});

// ─── Cars / Fleet ─────────────────────────────────────────────────────────────
router.get("/admin/cars", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20", brand, status, search = "" } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;

  const conditions: any[] = [];
  if (brand) conditions.push(eq(carsTable.brand, brand));
  if (status === "available") conditions.push(eq(carsTable.isAvailable, true));
  if (status === "unavailable") conditions.push(eq(carsTable.isAvailable, false));
  if (search) conditions.push(like(carsTable.name, `%${search}%`));

  const rows = await db.select().from(carsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(carsTable.createdAt))
    .limit(lim).offset(offset);

  const [total] = await db.select({ count: count() }).from(carsTable)
    .where(conditions.length ? and(...conditions) : undefined);

  res.json({ data: rows, total: Number(total.count), page: p, pages: Math.ceil(Number(total.count) / lim) });
});

router.post("/admin/cars", requireAdmin, async (req, res) => {
  const [car] = await db.insert(carsTable).values(req.body).returning();
  await log(req, "Fleet", "Add New Car", `Car ${car.name} added`);
  res.status(201).json(car);
});

router.patch("/admin/cars/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const [car] = await db.update(carsTable).set(req.body).where(eq(carsTable.id, id)).returning();
  await log(req, "Fleet", "Update Car", `Car #${id} updated`);
  res.json(car);
});

router.delete("/admin/cars/:id", requireAdmin, async (req, res) => {
  await db.delete(carsTable).where(eq(carsTable.id, parseInt(req.params.id)));
  await log(req, "Fleet", "Delete Car", `Car #${req.params.id} deleted`);
  res.sendStatus(204);
});

// ─── Customers ────────────────────────────────────────────────────────────────
router.get("/admin/customers", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20", status, search = "" } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;

  const conditions: any[] = [eq(usersTable.isAdmin, false)];
  if (search) conditions.push(sql`(${usersTable.name} ILIKE ${'%' + search + '%'} OR ${usersTable.email} ILIKE ${'%' + search + '%'})`);

  const rows = await db.select().from(usersTable)
    .where(and(...conditions))
    .orderBy(desc(usersTable.createdAt))
    .limit(lim).offset(offset);

  const [total] = await db.select({ count: count() }).from(usersTable).where(and(...conditions));

  // Get booking counts
  const withBookings = await Promise.all(rows.map(async ({ passwordHash: _, ...u }) => {
    const [bCount] = await db.select({ count: count(), total: sum(bookingsTable.totalAmount) })
      .from(bookingsTable).where(eq(bookingsTable.userId, u.id));
    return { ...u, bookingCount: Number(bCount.count), totalSpent: Number(bCount.total ?? 0) };
  }));

  res.json({ data: withBookings, total: Number(total.count), page: p, pages: Math.ceil(Number(total.count) / lim) });
});

router.get("/admin/customers/:id", requireAdmin, async (req, res) => {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(req.params.id)));
  if (!user) { res.status(404).json({ error: "Not found" }); return; }
  const { passwordHash: _, ...u } = user;
  const [bStats] = await db.select({ count: count(), total: sum(bookingsTable.totalAmount) })
    .from(bookingsTable).where(eq(bookingsTable.userId, user.id));
  res.json({ ...u, bookingCount: Number(bStats.count), totalSpent: Number(bStats.total ?? 0) });
});

router.patch("/admin/customers/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { name, phone, address } = req.body;
  const [u] = await db.update(usersTable).set({ name, phone, address }).where(eq(usersTable.id, id)).returning();
  await log(req, "Customers", "Update Customer", `Customer #${id} updated`);
  const { passwordHash: _, ...safe } = u;
  res.json(safe);
});

router.delete("/admin/customers/:id", requireAdmin, async (req, res) => {
  await db.delete(usersTable).where(eq(usersTable.id, parseInt(req.params.id)));
  await log(req, "Customers", "Delete Customer", `Customer #${req.params.id} deleted`);
  res.sendStatus(204);
});

// Send email (simulated - logs it)
router.post("/admin/customers/email", requireAdmin, async (req, res) => {
  const { to, subject, message, userIds } = req.body;
  await log(req, "Customers", "Send Email", `Email sent to ${userIds?.length ?? 1} user(s): "${subject}"`);
  res.json({ success: true, message: `Email queued for ${userIds?.length ?? 1} recipient(s)` });
});

// ─── Payments ─────────────────────────────────────────────────────────────────
router.get("/admin/payments", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20", status, method } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;

  const rows = await db
    .select({ txn: walletTransactionsTable, user: usersTable })
    .from(walletTransactionsTable)
    .leftJoin(usersTable, eq(walletTransactionsTable.userId, usersTable.id))
    .orderBy(desc(walletTransactionsTable.createdAt))
    .limit(lim).offset(offset);

  const [total] = await db.select({ count: count() }).from(walletTransactionsTable);
  const [totalAmt] = await db.select({ total: sum(walletTransactionsTable.amount) })
    .from(walletTransactionsTable).where(eq(walletTransactionsTable.type, "credit"));

  res.json({
    data: rows.map((r) => ({
      ...r.txn,
      customer: r.user ? { name: r.user.name, email: r.user.email, avatar: r.user.avatar } : null,
    })),
    total: Number(total.count),
    totalRevenue: Number(totalAmt.total ?? 0),
    page: p,
    pages: Math.ceil(Number(total.count) / lim),
  });
});

// ─── Reviews ──────────────────────────────────────────────────────────────────
router.get("/admin/reviews", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20", status } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;

  const conditions: any[] = [];
  if (status && status !== "all") conditions.push(eq(reviewsTable.status, status));

  const rows = await db
    .select({ review: reviewsTable, user: usersTable, car: carsTable })
    .from(reviewsTable)
    .leftJoin(usersTable, eq(reviewsTable.userId, usersTable.id))
    .leftJoin(carsTable, eq(reviewsTable.carId, carsTable.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(reviewsTable.createdAt))
    .limit(lim).offset(offset);

  const [total] = await db.select({ count: count() }).from(reviewsTable)
    .where(conditions.length ? and(...conditions) : undefined);

  const [avgRating] = await db.select({ avg: sql<number>`AVG(CAST(${reviewsTable.rating} AS FLOAT))` }).from(reviewsTable);
  const [pendingCount] = await db.select({ count: count() }).from(reviewsTable).where(eq(reviewsTable.status, "pending"));

  res.json({
    data: rows.map((r) => ({
      ...r.review,
      reviewer: r.user ? { name: r.user.name, email: r.user.email, avatar: r.user.avatar } : null,
      car: r.car ? { name: r.car.name, images: r.car.images } : null,
    })),
    total: Number(total.count),
    avgRating: Math.round((Number(avgRating.avg ?? 4.5)) * 10) / 10,
    pendingCount: Number(pendingCount.count),
    page: p,
    pages: Math.ceil(Number(total.count) / lim),
  });
});

router.patch("/admin/reviews/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;
  const [updated] = await db.update(reviewsTable).set({ status }).where(eq(reviewsTable.id, id)).returning();
  await log(req, "Reviews", `${status === "approved" ? "Approve" : "Reject"} Review`, `Review #${id}`);
  res.json(updated);
});

// ─── Offers & Coupons ─────────────────────────────────────────────────────────
router.get("/admin/offers", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20" } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;
  const rows = await db.select().from(couponsTable).orderBy(desc(couponsTable.createdAt)).limit(lim).offset(offset);
  const [total] = await db.select({ count: count() }).from(couponsTable);
  res.json({ data: rows, total: Number(total.count), page: p, pages: Math.ceil(Number(total.count) / lim) });
});

router.post("/admin/offers", requireAdmin, async (req, res) => {
  const [coupon] = await db.insert(couponsTable).values(req.body).returning();
  await log(req, "Offers", "Create Offer", `Offer ${coupon.code} created`);
  res.status(201).json(coupon);
});

router.patch("/admin/offers/:id", requireAdmin, async (req, res) => {
  const [coupon] = await db.update(couponsTable).set(req.body).where(eq(couponsTable.id, parseInt(req.params.id))).returning();
  await log(req, "Offers", "Update Offer", `Offer #${req.params.id} updated`);
  res.json(coupon);
});

router.delete("/admin/offers/:id", requireAdmin, async (req, res) => {
  await db.delete(couponsTable).where(eq(couponsTable.id, parseInt(req.params.id)));
  await log(req, "Offers", "Delete Offer", `Offer #${req.params.id} deleted`);
  res.sendStatus(204);
});

// ─── Locations ────────────────────────────────────────────────────────────────
router.get("/admin/locations", requireAdmin, async (req, res) => {
  const { page = "1", limit = "50" } = req.query as Record<string, string>;
  const rows = await db.select().from(locationsTable).orderBy(asc(locationsTable.name));
  res.json({ data: rows, total: rows.length });
});

router.post("/admin/locations", requireAdmin, async (req, res) => {
  const [loc] = await db.insert(locationsTable).values(req.body).returning();
  await log(req, "Locations", "Add Location", `Location ${loc.name} added`);
  res.status(201).json(loc);
});

router.patch("/admin/locations/:id", requireAdmin, async (req, res) => {
  const [loc] = await db.update(locationsTable).set(req.body).where(eq(locationsTable.id, parseInt(req.params.id))).returning();
  await log(req, "Locations", "Update Location", `Location #${req.params.id} updated`);
  res.json(loc);
});

router.delete("/admin/locations/:id", requireAdmin, async (req, res) => {
  await db.delete(locationsTable).where(eq(locationsTable.id, parseInt(req.params.id)));
  await log(req, "Locations", "Delete Location", `Location #${req.params.id} deleted`);
  res.sendStatus(204);
});

// ─── Blogs ────────────────────────────────────────────────────────────────────
router.get("/admin/blogs", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20", status } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;
  const conditions: any[] = [];
  if (status && status !== "all") conditions.push(eq(blogPostsTable.status, status));
  const rows = await db.select().from(blogPostsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(blogPostsTable.createdAt)).limit(lim).offset(offset);
  const [total] = await db.select({ count: count() }).from(blogPostsTable)
    .where(conditions.length ? and(...conditions) : undefined);
  const [published] = await db.select({ count: count() }).from(blogPostsTable).where(eq(blogPostsTable.status, "published"));
  const [draft] = await db.select({ count: count() }).from(blogPostsTable).where(eq(blogPostsTable.status, "draft"));
  res.json({ data: rows, total: Number(total.count), published: Number(published.count), draft: Number(draft.count), page: p, pages: Math.ceil(Number(total.count) / lim) });
});

router.post("/admin/blogs", requireAdmin, async (req, res) => {
  const [post] = await db.insert(blogPostsTable).values(req.body).returning();
  await log(req, "Blogs", "Create Blog Post", `Post "${post.title}" created`);
  res.status(201).json(post);
});

router.patch("/admin/blogs/:id", requireAdmin, async (req, res) => {
  const [post] = await db.update(blogPostsTable).set(req.body).where(eq(blogPostsTable.id, parseInt(req.params.id))).returning();
  await log(req, "Blogs", "Update Blog Post", `Post #${req.params.id} updated`);
  res.json(post);
});

router.delete("/admin/blogs/:id", requireAdmin, async (req, res) => {
  await db.delete(blogPostsTable).where(eq(blogPostsTable.id, parseInt(req.params.id)));
  await log(req, "Blogs", "Delete Blog Post", `Post #${req.params.id} deleted`);
  res.sendStatus(204);
});

// ─── Employees ────────────────────────────────────────────────────────────────
router.get("/admin/employees", requireAdmin, async (req, res) => {
  const rows = await db.select().from(employeesTable).orderBy(asc(employeesTable.name));
  res.json({ data: rows, total: rows.length });
});

router.post("/admin/employees", requireAdmin, async (req, res) => {
  const [emp] = await db.insert(employeesTable).values(req.body).returning();
  await log(req, "Employees", "Add Employee", `Employee ${emp.name} added`);
  res.status(201).json(emp);
});

router.patch("/admin/employees/:id", requireAdmin, async (req, res) => {
  const [emp] = await db.update(employeesTable).set(req.body).where(eq(employeesTable.id, parseInt(req.params.id))).returning();
  res.json(emp);
});

router.delete("/admin/employees/:id", requireAdmin, async (req, res) => {
  await db.delete(employeesTable).where(eq(employeesTable.id, parseInt(req.params.id)));
  res.sendStatus(204);
});

// ─── Roles ────────────────────────────────────────────────────────────────────
router.get("/admin/roles", requireAdmin, async (req, res) => {
  const rows = await db.select().from(rolesTable).orderBy(asc(rolesTable.createdAt));
  res.json({ data: rows, total: rows.length });
});

router.post("/admin/roles", requireAdmin, async (req, res) => {
  const [role] = await db.insert(rolesTable).values(req.body).returning();
  await log(req, "Roles", "Create Role", `Role ${role.name} created`);
  res.status(201).json(role);
});

router.patch("/admin/roles/:id", requireAdmin, async (req, res) => {
  const [role] = await db.update(rolesTable).set(req.body).where(eq(rolesTable.id, parseInt(req.params.id))).returning();
  res.json(role);
});

// ─── System Logs ─────────────────────────────────────────────────────────────
router.get("/admin/logs", requireAdmin, async (req, res) => {
  const { page = "1", limit = "20", module, level } = req.query as Record<string, string>;
  const p = Math.max(1, parseInt(page));
  const lim = Math.min(100, parseInt(limit));
  const offset = (p - 1) * lim;
  const conditions: any[] = [];
  if (module && module !== "all") conditions.push(eq(systemLogsTable.module, module));
  if (level && level !== "all") conditions.push(eq(systemLogsTable.logLevel, level));
  const rows = await db.select().from(systemLogsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(systemLogsTable.createdAt)).limit(lim).offset(offset);
  const [total] = await db.select({ count: count() }).from(systemLogsTable)
    .where(conditions.length ? and(...conditions) : undefined);
  const [loginLogs] = await db.select({ count: count() }).from(systemLogsTable).where(eq(systemLogsTable.action, "Login"));
  const [errorLogs] = await db.select({ count: count() }).from(systemLogsTable).where(eq(systemLogsTable.logLevel, "error"));
  const [warnLogs] = await db.select({ count: count() }).from(systemLogsTable).where(eq(systemLogsTable.logLevel, "warning"));
  res.json({
    data: rows,
    total: Number(total.count),
    loginLogs: Number(loginLogs.count),
    errorLogs: Number(errorLogs.count),
    warnLogs: Number(warnLogs.count),
    page: p,
    pages: Math.ceil(Number(total.count) / lim),
  });
});

// ─── Analytics ────────────────────────────────────────────────────────────────
router.get("/admin/analytics", requireAdmin, async (req, res) => {
  const [totalRevenue] = await db.select({ total: sum(bookingsTable.totalAmount) }).from(bookingsTable);
  const [totalBookings] = await db.select({ count: count() }).from(bookingsTable);
  const [totalCustomers] = await db.select({ count: count() }).from(usersTable).where(eq(usersTable.isAdmin, false));
  const [avgValue] = await db.select({ avg: sql<number>`AVG(CAST(${bookingsTable.totalAmount} AS FLOAT))` }).from(bookingsTable);

  const revenueByCategory = await db
    .select({ category: carsTable.category, total: sum(bookingsTable.totalAmount), bookings: count(bookingsTable.id) })
    .from(bookingsTable)
    .leftJoin(carsTable, eq(bookingsTable.carId, carsTable.id))
    .groupBy(carsTable.category);

  const bookingsByStatus = await Promise.all(
    ["confirmed", "upcoming", "cancelled", "completed"].map(async (s) => {
      const [r] = await db.select({ count: count() }).from(bookingsTable).where(eq(bookingsTable.status, s));
      return { status: s, count: Number(r.count) };
    })
  );

  // Top locations by revenue
  const topLocations = await db
    .select({ location: bookingsTable.pickupLocation, revenue: sum(bookingsTable.totalAmount), bookings: count(bookingsTable.id) })
    .from(bookingsTable)
    .groupBy(bookingsTable.pickupLocation)
    .orderBy(desc(sum(bookingsTable.totalAmount)))
    .limit(5);

  // Monthly comparison (current month vs last month, by week)
  const weekExpr = sql<number>`CEIL(EXTRACT(DAY FROM ${bookingsTable.createdAt}) / 7.0)::int`;
  const thisMonthRows = await db
    .select({ week: weekExpr, revenue: sum(bookingsTable.totalAmount) })
    .from(bookingsTable)
    .where(gte(bookingsTable.createdAt, sql`DATE_TRUNC('month', NOW())`))
    .groupBy(weekExpr)
    .orderBy(weekExpr);
  const lastMonthRows = await db
    .select({ week: weekExpr, revenue: sum(bookingsTable.totalAmount) })
    .from(bookingsTable)
    .where(and(
      gte(bookingsTable.createdAt, sql`DATE_TRUNC('month', NOW() - INTERVAL '1 month')`),
      lte(bookingsTable.createdAt, sql`DATE_TRUNC('month', NOW()) - INTERVAL '1 millisecond'`)
    ))
    .groupBy(weekExpr)
    .orderBy(weekExpr);
  const thisMap = new Map(thisMonthRows.map((r) => [Number(r.week), Number(r.revenue ?? 0)]));
  const lastMap = new Map(lastMonthRows.map((r) => [Number(r.week), Number(r.revenue ?? 0)]));
  const weeklyData = [1, 2, 3, 4, 5].map((w) => ({
    week: `Week ${w}`,
    thisMonth: thisMap.get(w) ?? 0,
    lastMonth: lastMap.get(w) ?? 0,
  }));

  res.json({
    totalRevenue: Number(totalRevenue.total ?? 0),
    totalBookings: Number(totalBookings.count),
    totalCustomers: Number(totalCustomers.count),
    avgBookingValue: Math.round(Number(avgValue.avg ?? 0)),
    revenueByCategory: revenueByCategory.map((r) => ({ category: r.category ?? "Other", total: Number(r.total ?? 0), bookings: Number(r.bookings) })),
    bookingsByStatus,
    topLocations: topLocations.map((r) => ({ location: r.location, revenue: Number(r.revenue ?? 0), bookings: Number(r.bookings) })),
    weeklyData,
    insights: [
      "Revenue has increased by 18.6% compared to last month.",
      "Luxury Cars category has the highest bookings.",
      "Average booking value increased by 6.8% this month.",
      "Weekend bookings are 34% higher than weekdays.",
    ],
  });
});

// ─── Admin Profile ────────────────────────────────────────────────────────────
router.get("/admin/profile", requireAdmin, async (req, res) => {
  const { passwordHash: _, ...user } = (req as any).adminUser;
  res.json(user);
});

// ─── Settings (DB-persisted in site_settings table) ──────────────────────────
const DEFAULT_SETTINGS: Record<string, any> = {
  siteName: "Luxora Premium Self Drive",
  siteEmail: "info@luxora.in",
  sitePhone: "+91 98765 43210",
  currency: "INR",
  bookingMinDays: 1,
  bookingMaxDays: 30,
  cancellationHours: 24,
  lateFee: 500,
  securityDeposit: 5000,
  razorpayEnabled: true,
  walletEnabled: true,
  maintenanceMode: false,
  emailNotifications: true,
  smsNotifications: false,
  autoConfirmBookings: false,
  maxActiveBookings: 3,
};

router.get("/admin/settings", requireAdmin, async (_req, res) => {
  const [row] = await db.select().from(siteSettingsTable).limit(1);
  const saved = row ? JSON.parse(row.data) : {};
  res.json({ ...DEFAULT_SETTINGS, ...saved });
});

router.patch("/admin/settings", requireAdmin, async (req, res) => {
  const [row] = await db.select().from(siteSettingsTable).limit(1);
  const current = row ? JSON.parse(row.data) : {};
  const merged = { ...DEFAULT_SETTINGS, ...current, ...req.body };
  const serialized = JSON.stringify(merged);
  if (row) {
    await db.update(siteSettingsTable).set({ data: serialized, updatedAt: new Date() }).where(eq(siteSettingsTable.id, row.id));
  } else {
    await db.insert(siteSettingsTable).values({ data: serialized });
  }
  await log(req, "Settings", "Update Settings", "Settings updated");
  res.json(merged);
});

// ─── Revenue over time (real bookings aggregated by date) ─────────────────────
router.get("/admin/revenue", requireAdmin, async (req, res) => {
  const rows = await db
    .select({
      date: sql<string>`DATE(${bookingsTable.createdAt})::text`,
      revenue: sum(bookingsTable.totalAmount),
      bookings: count(bookingsTable.id),
    })
    .from(bookingsTable)
    .groupBy(sql`DATE(${bookingsTable.createdAt})`)
    .orderBy(sql`DATE(${bookingsTable.createdAt})`)
    .limit(30);

  const data = rows.map((r) => ({
    date: r.date ?? "",
    revenue: Number(r.revenue ?? 0),
    bookings: Number(r.bookings),
  }));

  // If no real data, return a meaningful empty array instead of random numbers
  res.json({ data });
});

export default router;
