import {pgTable, serial, varchar, integer} from 'drizzle-orm/pg-core'

export const santri = pgTable('santri', {
    id: serial('id').primaryKey(),
    nis: varchar('nis', {length: 225}).notNull(),
    nama: varchar('nama', {length: 225}).notNull(),
    gender: varchar('gender', {length: 25}).notNull(),
    wali: varchar('wali', {length: 225}).notNull(), 
});

export const admins = pgTable(
    "admins", {
        id: serial("id").primaryKey(),
        username: varchar("username", {length: 225}).notNull().unique(),
        password: varchar("password", {length: 225}).notNull()
    });