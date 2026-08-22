const db = require("../config/db");

async function findById(id, client = db) {
  const query = `
    SELECT id, name, created_at
    FROM roles
    WHERE id = $1
  `;

  const { rows } = await client.query(query, [id]);

  return rows[0] ?? null;
}

async function findByName(name, client = db) {
  const query = `
    SELECT id, name, created_at
    FROM roles
    WHERE name = $1
  `;

  const { rows } = await client.query(query, [name]);

  return rows[0] ?? null;
}

async function create(name, client = db) {
  const query = `
    INSERT INTO roles (name)
    VALUES ($1)
    RETURNING id, name, created_at
  `;

  const { rows } = await client.query(query, [name]);

  return rows[0];
}

async function update(id, name, client = db) {
  const query = `
    UPDATE roles
    SET name = $1
    WHERE id = $2
    RETURNING id, name, created_at
  `;

  const { rows } = await client.query(query, [name, id]);

  return rows[0] ?? null;
}

async function remove(id, client = db) {
  const query = `
    DELETE FROM roles
    WHERE id = $1
    RETURNING id, name
  `;

  const { rows } = await client.query(query, [id]);

  return rows[0] ?? null;
}

module.exports = {
  findById,
  findByName,
  create,
  update,
  remove,
};
