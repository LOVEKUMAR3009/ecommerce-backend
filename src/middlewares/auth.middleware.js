const jwt = require("jsonwebtoken");
const config = require("../config/config");

function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Access token is required",
        });
    }
    
    const token = authHeader.split(" ")[1];

    const payload = jwt.verify(token, config.jwt.accessSecret);
    req.userId = payload.sub;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}

module.exports = authenticate;
