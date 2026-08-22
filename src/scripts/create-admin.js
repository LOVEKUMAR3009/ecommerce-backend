const readline = require("readline");
const bcrypt = require("bcrypt");

const {pool} = require("../config/db");
const config = require("../config/config");

const SALT_ROUNDS = config.salt_rounds;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (text) => new Promise((resolve) => rl.question(text, resolve));

async function createAdmin() {
  const client = await pool.connect();

  try {
    const name = await question("Name: ");
    const email = await question("Email: ");
    const password = await question("Password: ");

    const existingUser = await client.query(
      `SELECT id FROM users WHERE email = $1`,
      [email],
    );

    if (existingUser.rows.length > 0) {
      throw new Error("User with this email already exists");
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    await client.query("BEGIN");

    const userResult = await client.query(
      `
      INSERT INTO users (name, email, password_hash)
      VALUES ($1, $2, $3)
      RETURNING id
      `,
      [name, email, passwordHash],
    );

    const userId = userResult.rows[0].id;

    const roleResult = await client.query(
      `
      SELECT id
      FROM roles
      WHERE name = 'ADMIN'
      `,
    );

    if (roleResult.rows.length === 0) {
      throw new Error("Admin role does not exist");
    }

    const roleId = roleResult.rows[0].id;

    await client.query(
      `
      INSERT INTO user_roles (user_id, role_id)
      VALUES ($1, $2)
      `,
      [userId, roleId],
    );

    await client.query("COMMIT");

    console.log("Admin created successfully");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Failed to create admin:", error.message);
    process.exitCode = 1;
  } finally {
    client.release();
    rl.close();
  }
}

createAdmin();
