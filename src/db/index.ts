import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const dbUrl = process.env.DATABASE_URL!;

// Use mysql2 pool for reliability
export const connection = mysql.createPool({
    host: "127.0.0.1",
    port: 3308,
    user: "carexapp",
    password: "carex2026",
    database: "carexpatient",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

export const db = drizzle(connection, { schema, mode: "default" });
