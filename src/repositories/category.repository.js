const db = require("../config/db");
const { buildUpdateQuery,buildFilters } = require("../db/queryBuilder")
const createRepository = require("../db/base.repository");
const CATEGORY_COLUMNS = `
id,
name,
parent_id,
description,
created_at,
updated_at
`;
function buildCategoryFilters(options) {
  const { search, parent_id } = options;

  return buildFilters(
    [
      {
        column: "parent_id",
        value: parent_id,
      },
      {
        column: "name",
        value: search,
        operator: "ILIKE",
        transform: (value) => `%${value}%`,
      },
    ],
  );
}

const baseCategoryRepository = createRepository({
  table: "categories",
  columns: CATEGORY_COLUMNS,
  buildResourceFilters: buildCategoryFilters,
});


async function create(data, client = db) {
  const query = `
    INSERT INTO categories (
      name,
      parent_id,
      description
    )
    VALUES ($1, $2, $3)
    RETURNING *;
  `;

  const values = [data.name,data.parent_id, data.description];

  const { rows } = await client.query(query, values);

  return rows[0];
}


async function update(id, data, client = db) {
  const allowedFields = ["name", "description", "parent_id"];

  const { query, values } = buildUpdateQuery(
    "categories",
    data,
    id,
    allowedFields,
  );

  const { rows } = await client.query(query, values);

  return rows[0];
}

module.exports = {
  ...baseCategoryRepository,
  create,
  update,
};
