import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { desc } from 'drizzle-orm';
import { reports } from './db/schema';

type Bindings = {
  DB: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();

app.get('/api/hello', (c) => {
  return c.json({ message: 'Halo dari Cloudflare Worker!' });
});

// Ambil semua laporan barang
app.get('/api/reports', async (c) => {
  const db = drizzle(c.env.DB);
  const data = await db.select().from(reports).orderBy(desc(reports.id));
  return c.json(data);
});

// Simpan laporan barang baru
app.post('/api/reports', async (c) => {
  const db = drizzle(c.env.DB);
  const body = await c.req.json<{
  title?: string;
  description?: string;
  category?: string;
  location?: string;
  date?: string;
  contact?: string;
}>();

  if (!body.title || !body.category) {
    return c.json({ error: 'Judul dan kategori wajib diisi' }, 400);
  }

  const result = await db
    .insert(reports)
    .values({
      title: body.title,
      description: body.description || '',
      category: body.category,
      location: body.location || '',
      contact: body.contact || '',
    })
    .returning();

  return c.json(result[0], 201);
});

export default app;