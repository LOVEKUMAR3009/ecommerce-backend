require("dotenv").config();

module.exports = {
  port: Number(process.env.PORT) || 3000,

  database: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,

    accessExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN,
    refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN,
    refreshMaxAge: Number(process.env.REFRESH_TOKEN_MAX_AGE),
  },
  passwordReset: {
    expiryMinutes: process.env.PASSWORD_RESET_EXPIRES_IN_MINUTES,
  },
  otp: {
    expiryMinutes: Number(process.env.OTP_EXPIRY_MINUTES) || 5,
    length: Number(process.env.OTP_LENGTH) || 6,
  },
  frontend: {
    url: process.env.FRONTEND_URL,
  },
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM,
  },

  redis: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },

  logger: {
    level: process.env.LOG_LEVEL || "info",
    isProduction: process.env.NODE_ENV !== "production",
    logRequests: true,
    directory: "logs",
    filename: "app.log",
  },
  salt_rounds: Number(process.env.SALT_ROUNDS),
  enviroment: process.env.NODE_ENV,
};
