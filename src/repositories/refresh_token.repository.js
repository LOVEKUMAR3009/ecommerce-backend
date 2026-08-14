const db = require("../config/db");

async function create(data, client = db) {
  const query = `
    INSERT INTO refresh_tokens (
      user_id,
      token_hash,
      expires_at
    )
    VALUES ($1, $2, $3)
    RETURNING
      id,
      user_id,
      expires_at,
      revoked_at,
      created_at;
  `;

  const values = [data.userId, data.tokenHash, data.expiresAt];

  const { rows } = await client.query(query, values);

  return rows[0];
}

async function findByTokenHash(tokenHash, client = db) {
  const query = `
    SELECT
      id,
      user_id,
      token_hash,
      expires_at,
      revoked_at,
      created_at
    FROM refresh_tokens
    WHERE token_hash = $1;
  `;

  const { rows } = await client.query(query, [tokenHash]);

  return rows[0] ?? null;
}

async function revoke(id, client = db) {
  const query = `
    UPDATE refresh_tokens
    SET revoked_at = CURRENT_TIMESTAMP
    WHERE id = $1
      AND revoked_at IS NULL
    RETURNING
      id,
      user_id,
      expires_at,
      revoked_at,
      created_at;
  `;

  const { rows } = await client.query(query, [id]);

  return rows[0] ?? null;
}

async function revokeAllForUser(userId, client = db) {
  const query = `
    UPDATE refresh_tokens
    SET revoked_at = CURRENT_TIMESTAMP
    WHERE user_id = $1
      AND revoked_at IS NULL
    RETURNING
      id,
      user_id,
      expires_at,
      revoked_at,
      created_at;
  `;

  const { rows } = await client.query(query, [userId]);

  return rows;
}

module.exports = {
  create,
  findByTokenHash,
  revoke,
  revokeAllForUser,
};
