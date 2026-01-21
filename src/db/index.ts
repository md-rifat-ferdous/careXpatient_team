import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const dbUrl = process.env.DATABASE_URL!;
const url = new URL(dbUrl);

// Use mysql2 pool for reliability on Windows (IPv4)
export const connection = mysql.createPool({
    host: "127.0.0.1",
    port: parseInt(url.port || "3306"),
    user: url.username || "root",
    password: url.password || "",
    database: url.pathname.substring(1) || "carexpatient",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

export const db = drizzle(connection, { schema, mode: "default" });
