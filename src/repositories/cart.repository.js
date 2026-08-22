const db = require("../config/db");

async function findByUserId(userId, client = db) {
  const query = `
    SELECT
      id,
      user_id,
      created_at,
      updated_at
    FROM carts
    WHERE user_id = $1
  `;

  const { rows } = await client.query(query, [userId]);

  return rows[0] ?? null;
}

async function create(userId, client = db) {
  const query = `
    INSERT INTO carts (user_id)
    VALUES ($1)
    RETURNING
      id,
      user_id,
      created_at,
      updated_at
  `;

  const { rows } = await client.query(query, [userId]);

  return rows[0];
}

async function remove(cartId, client = db) {
  const query = `
    DELETE FROM carts
    WHERE id = $1
    RETURNING id
  `;

  const { rows } = await client.query(query, [cartId]);

  return rows[0] ?? null;
}

module.exports = {
  findByUserId,
  create,
  remove,
};
