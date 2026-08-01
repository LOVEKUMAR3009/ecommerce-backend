const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

async function runMigrations() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Create migrations table if it doesn't exist
    await client.query(`
            CREATE TABLE IF NOT EXISTS migrations (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) UNIQUE NOT NULL,
                executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

    const migrationDir = path.join(__dirname, "migrations");

    const files = fs
      .readdirSync(migrationDir)
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const { rows } = await client.query(
        "SELECT 1 FROM migrations WHERE name = $1",
        [file],
      );

      if (rows.length > 0) {
        console.log(`Skipping ${file}`);
        continue;
      }

      console.log(`Running ${file}`);

      const sql = fs.readFileSync(path.join(migrationDir, file), "utf8");

      await client.query(sql);

      await client.query("INSERT INTO migrations(name) VALUES($1)", [file]);

      console.log(`Completed ${file}`);
    }

    await client.query("COMMIT");

    console.log("All migrations completed.");
  } catch (error) {
    await client.query("ROLLBACK");

    console.error(error);
  } finally {
    client.release();

    await pool.end();
  }
}

runMigrations();
