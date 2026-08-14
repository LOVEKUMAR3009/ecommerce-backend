const db = require("../config/db");

async function create({ userId, tokenHash, expiresAt }, client = db) {
  const query = `
    INSERT INTO password_reset_tokens (
      user_id,
      token_hash,
      expires_at
    )
    VALUES ($1, $2, $3)
    RETURNING *;
  `;

  const values = [userId, tokenHash, expiresAt];

  const { rows } = await client.query(query, values);

  return rows[0];
}

async function findByTokenHash(tokenHash, client = db) {
  const query = `
    SELECT *
    FROM password_reset_tokens
    WHERE token_hash = $1;
  `;

  const { rows } = await client.query(query, [tokenHash]);

  return rows[0] ?? null;
}

async function markUsed(id, client = db) {
  const query = `
    UPDATE password_reset_tokens
    SET used_at = CURRENT_TIMESTAMP
    WHERE id = $1;
  `;

  await client.query(query, [id]);
}

module.exports = {
  create,
  findByTokenHash,
  markUsed,
};
