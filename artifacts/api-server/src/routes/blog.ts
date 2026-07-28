import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, blogPostsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/blog", async (req, res): Promise<void> => {
  const { category } = req.query as Record<string, string>;
  const posts = category
    ? await db.select().from(blogPostsTable).where(eq(blogPostsTable.category, category))
    : await db.select().from(blogPostsTable);
  res.json(posts.map(p => ({ ...p, publishedAt: p.publishedAt.toISOString() })));
});

router.get("/blog/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [post] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.id, id));
  if (!post) { res.status(404).json({ error: "Post not found" }); return; }
  res.json({ ...post, publishedAt: post.publishedAt.toISOString() });
});

export default router;
