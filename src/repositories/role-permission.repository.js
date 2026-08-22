const db = require("../config/db");

async function assignPermission(roleId, permissionId, client = db) {
  const query = `
    INSERT INTO role_permissions (
      role_id,
      permission_id
    )
    VALUES ($1, $2)
    ON CONFLICT (role_id, permission_id)
    DO NOTHING
    RETURNING role_id, permission_id
  `;

  const { rows } = await client.query(query, [roleId, permissionId]);

  return rows[0] ?? null;
}

async function removePermission(roleId, permissionId, client = db) {
  const query = `
    DELETE FROM role_permissions
    WHERE role_id = $1
      AND permission_id = $2
    RETURNING role_id, permission_id
  `;

  const { rows } = await client.query(query, [roleId, permissionId]);

  return rows[0] ?? null;
}

async function findPermissionsByRoleId(roleId, client = db) {
  const query = `
    SELECT
      p.id,
      p.name
    FROM permissions p
    INNER JOIN role_permissions rp
      ON rp.permission_id = p.id
    WHERE rp.role_id = $1
    ORDER BY p.name
  `;

  const { rows } = await client.query(query, [roleId]);

  return rows;
}

module.exports = {
  assignPermission,
  removePermission,
  findPermissionsByRoleId,
};
