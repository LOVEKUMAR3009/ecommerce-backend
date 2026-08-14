// src/db/queryBuilder.js

function buildUpdateQuery(table, data, id, allowedFields) {
  const fields = [];
  const values = [];
  let index = 1;

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      fields.push(`${field} = $${index++}`);
      values.push(data[field]);
    }
  }

  fields.push(`updated_at = CURRENT_TIMESTAMP`);

  values.push(id);

  const query = `
    UPDATE ${table}
    SET ${fields.join(", ")}
    WHERE id = $${index}
    RETURNING *;
  `;

  return { query, values };
}

function buildFilters(filters) {
  let where = "WHERE 1 = 1";
  const values = [];
  let index = 1;

  for (const filter of filters) {
    const { column, value, operator = "=", transform } = filter;

    if (value === undefined) {
      continue;
    }

    if (value === null) {
      where += ` AND ${column} IS NULL`;
      continue;
    }

    where += ` AND ${column} ${operator} $${index++}`;

    values.push(transform ? transform(value) : value);
  }

  return { where, values, index };
}

module.exports = { buildUpdateQuery,buildFilters };
