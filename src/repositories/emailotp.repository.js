const db = require("../config/db");


async function create(user, client = db) {
  const query = `
        INSERT INTO email_otps (name, email, password_hash,otp,expires_at)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, name, email, created_at;
    `;

  const values = [user.name, user.email, user.passwordHash,user.otp,user.expires_at];

  const { rows } = await client.query(query, values);

  return rows[0];
}

async function findByEmail(email, client = db) {
  const query = `
        SELECT *
        FROM email_otps
        WHERE email = $1;
    `;

  const { rows } = await client.query(query, [email]);

  return rows[0];
}



async function deleteByEmail(email, client = db) {
  const query = `
    DELETE FROM email_otps
    WHERE email = $1;
  `;

  const { rowCount } = await client.query(query, [email]);

  return rowCount;
}

module.exports = {
  create,
  findByEmail,
  deleteByEmail,
};
