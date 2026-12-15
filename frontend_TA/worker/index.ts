import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';

// Definisikan tipe binding D1
type Bindings = {
  DB: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();

// Contoh endpoint API
app.get('/api/hello', (c) => {
  return c.json({ message: 'Halo dari Cloudflare Worker!' });
});

export default app;