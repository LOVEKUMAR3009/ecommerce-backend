const userRoleRepository = require("../repositories/user-role.repository");
const { ForbiddenError } = require("../errors");

function authorize(permission) {
  return async (req, res, next) => {
    try {
      const permissions = await userRoleRepository.findPermissionsByUserId(
        req.userId,
      );

      const hasPermission = permissions.some(
        (item) => item.name === permission,
      );

      if (!hasPermission) {
        throw new ForbiddenError(
          "You do not have permission to perform this action",
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}

module.exports = authorize;
