import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";
import { URL } from "url";

const dbUrl = process.env.DATABASE_URL!;

// Parse DATABASE_URL to extract connection details
const url = new URL(dbUrl);
const host = url.hostname;
const port = parseInt(url.port || "3306");
const user = url.username;
const password = url.password;
const database = url.pathname.slice(1);

// Use mysql2 pool for reliability
export const connection = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

export const db = drizzle(connection, { schema, mode: "default" });
