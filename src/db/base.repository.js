const db = require("../config/db");
function createRepository({ table, columns, buildResourceFilters }) {
  async function count(options = {}, client = db) {
    const { where, values } = buildResourceFilters(options);

    const query = `
      SELECT COUNT(*) AS total
      FROM ${table}
      ${where}
    `;

    const { rows } = await client.query(query, values);

    return Number(rows[0].total);
  }

  async function list(options, client = db) {
    const { where, values, index } = buildResourceFilters(options);

    const { limit, offset, sortBy, sortOrder } = options;

    const query = `
      SELECT ${columns}
      FROM ${table}
      ${where}
      ORDER BY ${sortBy} ${sortOrder}
      LIMIT $${index}
      OFFSET $${index + 1}
    `;

    values.push(limit, offset);

    const { rows } = await client.query(query, values);

    return rows;
  }

  async function getById(id, client = db) {
    const query = `
      SELECT ${columns}
      FROM ${table}
      WHERE id = $1
    `;

    const { rows } = await client.query(query, [id]);

    return rows[0] ?? null;
  }

  async function remove(id, client = db) {
    const query = `
      DELETE FROM ${table}
      WHERE id = $1
      RETURNING *
    `;

    const { rows } = await client.query(query, [id]);

    return rows[0] ?? null;
  }

  return {
    count,
    list,
    getById,
    remove,
  };
}

module.exports = createRepository;
