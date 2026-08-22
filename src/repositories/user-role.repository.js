const db = require("../config/db");

async function assignRole(userId, roleId, client = db) {
  const query = `
    INSERT INTO user_roles (
      user_id,
      role_id
    )
    VALUES ($1, $2)
    ON CONFLICT (user_id, role_id)
    DO NOTHING
    RETURNING user_id, role_id
  `;

  const { rows } = await client.query(query, [userId, roleId]);

  return rows[0] ?? null;
}

async function removeRole(userId, roleId, client = db) {
  const query = `
    DELETE FROM user_roles
    WHERE user_id = $1
      AND role_id = $2
    RETURNING user_id, role_id
  `;

  const { rows } = await client.query(query, [userId, roleId]);

  return rows[0] ?? null;
}

async function findRolesByUserId(userId, client = db) {
  const query = `
    SELECT
      r.id,
      r.name
    FROM roles r
    INNER JOIN user_roles ur
      ON ur.role_id = r.id
    WHERE ur.user_id = $1
    ORDER BY r.name
  `;

  const { rows } = await client.query(query, [userId]);

  return rows;
}

async function hasRole(userId, roleName, client = db) {
  const query = `
    SELECT EXISTS (
      SELECT 1
      FROM user_roles ur
      INNER JOIN roles r
        ON r.id = ur.role_id
      WHERE ur.user_id = $1
        AND r.name = $2
    ) AS exists
  `;

  const { rows } = await client.query(query, [userId, roleName]);

  return rows[0].exists;
}

async function findPermissionsByUserId(userId, client = db) {
  const query = `
    SELECT DISTINCT
      p.id,
      p.name
    FROM permissions p
    INNER JOIN role_permissions rp
      ON rp.permission_id = p.id
    INNER JOIN user_roles ur
      ON ur.role_id = rp.role_id
    WHERE ur.user_id = $1
    ORDER BY p.name
  `;

  const { rows } = await client.query(query, [userId]);

  return rows;
}
module.exports = {
  assignRole,
  removeRole,
  findRolesByUserId,
  hasRole,
  findPermissionsByUserId
};
