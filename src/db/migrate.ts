import "dotenv/config";
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";

async function migrate() {
    const dbUrl = process.env.DATABASE_URL!;
    const url = new URL(dbUrl);
    const dbName = url.pathname.substring(1) || "carexpatient";

    console.log("🚀 Executing ALL Drizzle SQL migrations...");

    try {
        const connection = await mysql.createConnection({
            host: "127.0.0.1",
            port: parseInt(url.port || "3306"),
            user: url.username || "root",
            password: url.password || "",
            database: dbName,
            multipleStatements: true,
        });

        // 1. Drop all existing tables for a clean start (only during this migration phase)
        console.log("🗑 Dropping existing tables...");
        const [tables]: any[] = await connection.query("SHOW TABLES;");
        const tableNames = tables.map((row: any) => Object.values(row)[0]);

        if (tableNames.length > 0) {
            await connection.query("SET FOREIGN_KEY_CHECKS = 0;");
            for (const tableName of tableNames) {
                await connection.query(`DROP TABLE IF EXISTS \`${tableName}\`;`);
            }
            await connection.query("SET FOREIGN_KEY_CHECKS = 1;");
        }

        // 2. Run all migration files in order
        const migrationDir = path.join(process.cwd(), "drizzle");
        const files = fs.readdirSync(migrationDir)
            .filter(f => f.endsWith(".sql"))
            .sort(); // Sort to run in order (0000, 0001, 0002...)

        for (const file of files) {
            console.log(`📜 Running migration: ${file}`);
            const sqlContent = fs.readFileSync(path.join(migrationDir, file), "utf8");
            const statements = sqlContent.split("--> statement-breakpoint");

            for (const statement of statements) {
                if (statement.trim()) {
                    await connection.query(statement);
                }
            }
        }

        console.log("✅ All migrations executed successfully.");
        await connection.end();
    } catch (error) {
        console.error("❌ Migration failed:", error);
        process.exit(1);
    }
}

migrate();
