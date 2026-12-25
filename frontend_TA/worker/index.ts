import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { desc, eq } from 'drizzle-orm';
import { reports, users } from './db/schema';

type Bindings = {
  DB: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();

function toHex(bytes: Uint8Array): string {
  return [...bytes]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function createSalt(): string {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return toHex(salt);
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(hex.length / 2);

  for (let i = 0; i < bytes.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }

  return bytes;
}

async function hashPassword(password: string, saltHex: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex),
      iterations: 100000,
      hash: 'SHA-256'
    },
    key,
    256
  );

  return toHex(new Uint8Array(hash));
}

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
      date: body.date || '',
      contact: body.contact || '',
    })
    .returning();

  return c.json(result[0], 201);
});

// U (Update): Edit laporan berdasarkan ID
app.put('/api/reports/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const db = drizzle(c.env.DB);
  const body = await c.req.json<{
    title?: string;
    description?: string;
    category?: string;
    location?: string;
    date?: string;
    contact?: string;
  }>();

  const updated = await db
    .update(reports)
    .set({
      title: body.title,
      description: body.description,
      category: body.category,
      location: body.location,
      date: body.date,
      contact: body.contact,
    })
    .where(eq(reports.id, id))
    .returning();

  if (updated.length === 0) {
    return c.json({ error: 'Laporan tidak ditemukan' }, 404);
  }

  return c.json(updated[0]);
});

// D (Delete): Hapus laporan berdasarkan ID
app.delete('/api/reports/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const db = drizzle(c.env.DB);

  const deleted = await db
    .delete(reports)
    .where(eq(reports.id, id))
    .returning();

  if (deleted.length === 0) {
    return c.json({ error: 'Laporan tidak ditemukan' }, 404);
  }

  return c.json({ message: 'Laporan berhasil dihapus', data: deleted[0] });
});

// Simpan akun pengguna baru
app.post('/api/register', async (c) => {
  const body = await c.req.json<{
    name?: string;
    email?: string;
    phone?: string;
    password?: string;
  }>();

  const name = body.name?.trim();
  const email = body.email?.trim().toLowerCase();
  const phone = body.phone?.trim();

  if (!name || !email || !phone || !body.password) {
    return c.json({
      error: 'Nama, email, nomor telepon, dan password wajib diisi'
    }, 400);
  }

  if (body.password.length < 8) {
    return c.json({
      error: 'Password minimal 8 karakter'
    }, 400);
  }

  const db = drizzle(c.env.DB);
  const passwordSalt = createSalt();
  const passwordHash = await hashPassword(body.password, passwordSalt);

  const inserted = await db
    .insert(users)
    .values({
      name,
      email,
      phone,
      passwordHash,
      passwordSalt
    })
    .onConflictDoNothing()
    .returning();

  const createdUser = inserted[0];

  if (!createdUser) {
    return c.json({
      error: 'Email sudah digunakan'
    }, 409);
  }

  return c.json({
    message: 'Pendaftaran berhasil',
    user: {
      id: createdUser.id,
      name: createdUser.name,
      email: createdUser.email,
      phone: createdUser.phone
    }
  }, 201);
});

// endpoint login
app.post('/api/login', async (c) => {
  const body = await c.req.json<{
    email?: string;
    password?: string;
  }>();

  if (!body.email || !body.password) {
    return c.json({
      error: 'Email dan password wajib diisi'
    }, 400);
  }

  const db = drizzle(c.env.DB);
  const email = body.email.trim().toLowerCase();

  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  const user = result[0];

  if (!user) {
    return c.json({
      error: 'Email atau password salah'
    }, 401);
  }

  const passwordHash = await hashPassword(
    body.password,
    user.passwordSalt
  );

  if (passwordHash !== user.passwordHash) {
    return c.json({
      error: 'Email atau password salah'
    }, 401);
  }

  return c.json({
    message: 'Login berhasil',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone
    }
  });
});

export default app;