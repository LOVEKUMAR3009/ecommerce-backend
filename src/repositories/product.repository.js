const db = require("../config/db");
const { buildFilters, buildUpdateQuery } = require("../db/queryBuilder");
const createRepository = require("../db/base.repository");
const PRODUCT_COLUMNS = `
id,
category_id,
name,
description,
price,
status,
created_at,
updated_at
`;
function buildProductFilters(options) {
  const { categoryId, minPrice, maxPrice, status, search } = options;

  return buildFilters([
    {
      column: "category_id",
      value: categoryId,
    },
    {
      column: "price",
      value: minPrice,
      operator: ">=",
    },
    {
      column: "price",
      value: maxPrice,
      operator: "<=",
    },
    {
      column: "status",
      value: status,
    },
    {
      column: "name",
      value: search,
      operator: "ILIKE",
      transform: (value) => `%${value}%`,
    },
  ]);
}
const baseProductRepository = createRepository({
  table: "products",
  columns: PRODUCT_COLUMNS,
  buildResourceFilters: buildProductFilters,
});

async function create(data, client = db) {
  const query = `
    INSERT INTO products (
      category_id,
      name,
      sku,
      description,
      price,
      status
    )
    VALUES ($1, $2, $3, $4, $5,$6)
    RETURNING *;
  `;
  
  const values = [
    data.category_id,
    data.name,
    data.sku,
    data.description,
    data.price,
    data.status,
  ];

  const { rows } = await client.query(query, values);

  return rows[0];
}

async function update(id, data, client = db) {
  const allowedFields = [
    "name",
    "sku",
    "price",
    "category_id",
    "description",
    "status"
  ];
  const { query, values } = buildUpdateQuery(
    "products",
    data,
    id,
    allowedFields,
  );
  const { rows } = await client.query(query, values);

  return rows[0];
}


module.exports = {
  ...baseProductRepository,
  create,
  update,
};
