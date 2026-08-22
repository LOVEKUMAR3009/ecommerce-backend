const jwt = require("jsonwebtoken");
const config = require("../config/config");

function generateAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      type: "access",
    },
    config.jwt.accessSecret,
    {
      expiresIn: config.jwt.accessExpiresIn,
    },
  );
}

function generateRefreshToken(userId) {
  const token = jwt.sign(
    {
      sub: userId,
      type: "refresh",
    },
    config.jwt.refreshSecret,
    {
      expiresIn: config.jwt.refreshExpiresIn,
    },
  );

  const payload = jwt.decode(token);

  return {
    token,
    expiresAt: new Date(payload.exp * 1000),
  };
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
};
