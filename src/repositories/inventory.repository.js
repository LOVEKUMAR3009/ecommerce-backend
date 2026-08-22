const db = require("../config/db");

async function findByProductId(productId, client = db) {
  const query = `
    SELECT
      id,
      product_id,
      available_quantity,
      reserved_quantity,
      updated_at
    FROM inventory
    WHERE product_id = $1
  `;

  const { rows } = await client.query(query, [productId]);

  return rows[0] ?? null;
}

async function create({ productId, availableQuantity }, client = db) {
  const query = `
    INSERT INTO inventory (
      product_id,
      available_quantity
    )
    VALUES ($1, $2)
    RETURNING
      id,
      product_id,
      available_quantity,
      reserved_quantity,
      updated_at
  `;

  const { rows } = await client.query(query, [productId, availableQuantity]);

  return rows[0];
}

async function updateAvailableQuantity(
  productId,
  availableQuantity,
  client = db,
) {
  const query = `
    UPDATE inventory
    SET
      available_quantity = $1,
      updated_at = CURRENT_TIMESTAMP
    WHERE product_id = $2
    RETURNING
      id,
      product_id,
      available_quantity,
      reserved_quantity,
      updated_at
  `;

  const { rows } = await client.query(query, [availableQuantity, productId]);

  return rows[0] ?? null;
}

module.exports = {
  findByProductId,
  create,
  updateAvailableQuantity,
};
