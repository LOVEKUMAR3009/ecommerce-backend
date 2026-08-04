const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");
const config = require("../src/config/config")
const logger = require("../src/logger/logger");


const pool = new Pool({
  host: config.database.host,
  port: config.database.port,
  database: config.database.database,
  user: config.database.user,
  password: config.database.password,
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
        logger.info(
          {
            migration: file,
          },
          "Migration already applied",
        );
        continue;
      }
      const start = Date.now();
      logger.info(
        {
          migration: file,
        },
        "Applying migration",
      );

      const sql = fs.readFileSync(path.join(migrationDir, file), "utf8");

      await client.query(sql);

      await client.query("INSERT INTO migrations(name) VALUES($1)", [file]);

      logger.info(
        {
          migration: file,
          duration: `${Date.now() - start}ms`,
        },
        "Migration applied successfully",
      );
    }

    await client.query("COMMIT");
    logger.info("All migrations completed successfully");
    
  } catch (error) {
    await client.query("ROLLBACK");

     logger.error(
       {
         err,
       },
       "Migration failed",
     );
  } finally {
    client.release();

    await pool.end();
  }
}

runMigrations();
