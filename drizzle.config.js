import { defineConfig } from 'drizzle-kit';
import 'dotenv/config';

export default defineConfig({
  schema: './db/schema.js', // Pastikan jalur ini benar dari root
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
  verbose: true, // Tambahkan ini agar kamu bisa melihat detail prosesnya
  strict: true,
});