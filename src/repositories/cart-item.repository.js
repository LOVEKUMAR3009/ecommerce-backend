const db = require("../config/db");

async function findByCartId(cartId, client = db) {
  const query = `
    SELECT
      id,
      cart_id,
      product_id,
      quantity,
      created_at,
      updated_at
    FROM cart_items
    WHERE cart_id = $1
    ORDER BY id
  `;

  const { rows } = await client.query(query, [cartId]);

  return rows;
}

async function findByCartAndProduct(cartId, productId, client = db) {
  const query = `
    SELECT
      id,
      cart_id,
      product_id,
      quantity,
      created_at,
      updated_at
    FROM cart_items
    WHERE cart_id = $1
      AND product_id = $2
  `;

  const { rows } = await client.query(query, [cartId, productId]);

  return rows[0] ?? null;
}

async function create({ cartId, productId, quantity }, client = db) {
  const query = `
    INSERT INTO cart_items (
      cart_id,
      product_id,
      quantity
    )
    VALUES ($1, $2, $3)
    RETURNING
      id,
      cart_id,
      product_id,
      quantity,
      created_at,
      updated_at
  `;

  const { rows } = await client.query(query, [cartId, productId, quantity]);

  return rows[0];
}

async function updateQuantity(itemId, quantity, client = db) {
  const query = `
    UPDATE cart_items
    SET
      quantity = $1,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING
      id,
      cart_id,
      product_id,
      quantity,
      created_at,
      updated_at
  `;

  const { rows } = await client.query(query, [quantity, itemId]);

  return rows[0] ?? null;
}

async function remove(itemId, client = db) {
  const query = `
    DELETE FROM cart_items
    WHERE id = $1
    RETURNING id
  `;

  const { rows } = await client.query(query, [itemId]);

  return rows[0] ?? null;
}

async function removeByCartId(cartId, client = db) {
  const query = `
    DELETE FROM cart_items
    WHERE cart_id = $1
  `;

  await client.query(query, [cartId]);
}

module.exports = {
  findByCartId,
  findByCartAndProduct,
  create,
  updateQuantity,
  remove,
  removeByCartId,
};
