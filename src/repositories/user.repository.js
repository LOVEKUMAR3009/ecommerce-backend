const db = require("../config/db");

async function create(user,client = db) {
  const query = `
        INSERT INTO users (name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email, created_at;
    `;

  const values = [user.name, user.email, user.password];

  const { rows } = await client.query(query, values);

  return rows[0]; 
}


async function findByEmail(email, client = db) {
  const query = `
        SELECT *
        FROM users
        WHERE email = $1;
    `;

  const { rows } = await client.query(query, [email]);

  return rows[0];
}

async function findById(id,client = db) {
  const query = `
        SELECT
            id,
            name,
            email,
            created_at,
            updated_at
        FROM users
        WHERE id = $1;
    `;

  const { rows } = await client.query(query, [id]);

  return rows[0];
}

module.exports = {
  create,
  findByEmail,
  findById,
};
