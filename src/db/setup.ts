import "dotenv/config";
import mysql from "mysql2/promise";

async function setup() {
    const dbUrl = process.env.DATABASE_URL!;
    const url = new URL(dbUrl);

    console.log("🛠 Connecting to MySQL server to ensure database exists...");

    try {
        const connection = await mysql.createConnection({
            host: "127.0.0.1",
            port: parseInt(url.port || "3306"),
            user: url.username || "root",
            password: url.password || "",
        });

        const dbName = url.pathname.substring(1) || "carexpatient";
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
        console.log(`✅ Database "${dbName}" checked/created.`);
        await connection.end();
    } catch (error) {
        console.error("❌ Failed to connect to MySQL server:", error);
        process.exit(1);
    }
}

setup();
