import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const reports = sqliteTable('reports', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description'),
  category: text('category').notNull(),
  location: text('location'),
  date: text('date'),
  contact: text('contact'),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
});