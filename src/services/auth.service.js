const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateOtp ,generateAccessToken,generateRefreshToken,hashToken ,generateRandomToken} = require("../utils");
const { pool } = require("../config/db");
const config = require("../config/config")
const {ConflictError, UnauthorizedError, NotFoundError, BadRequestError} = require("../errors");

const userRepository = require("../repositories/user.repository");
const passwordResetRepository = require("../repositories/password-reset.repository");
const emailOtpRepository = require("../repositories/emailotp.repository");
const refreshTokenRepository = require("../repositories/refresh_token.repository")
const roleRepository = require("../repositories/role.repository")
const {emailQueue} = require("../queues");

const logger = require("../logger/logger");


const SALT_ROUNDS  = config.salt_rounds;

async function register(userData) {
  const { name, email, password } = userData;
  logger.info({ email }, "User registration requested");

  // Check if user already exists
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
        logger.warn(
          {
            email,
          },
          "Registration failed: email already exists",
        );
        throw ConflictError("User Already Exist");
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  // save the user detail in the emailOtp table instead of direct saving in the user table

  const data = optService.generateOtp();
  const otp = data.otp;
  const expires_at = data.expiresAt;
  logger.info(
    {
      email,
    },
    "Registration OTP generated",
  );
  // Save user
  const user = await emailOtpRepository.create({
    name,
    email,
    passwordHash,
    otp,
    expires_at,
  });
  const job = await emailQueue.add(
    "send-otp",
    { email, otp },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 5000,
      },
      removeOnComplete: true,
      removeOnFail: false,
    },
  );

  logger.info(
    {
      email,
      jobId: job.id,
    },
    "OTP email queued"
  );
  return user;
}

async function login(credentials) {
  const { email, password } = credentials;

  // Find user
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new UnauthorizedError("Invalid email or password")
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const accessToken = generateAccessToken(user);

  const { token: refreshToken,expiresAt } = generateRefreshToken(user);

  const tokenHash = hashToken(refreshToken);

  await refreshTokenRepository.create({
    userId: user.id,
    tokenHash,
    expiresAt
  });

  return {
    accessToken,
    refreshToken,
  };
}

async function profile(userId) {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new NotFoundError("User Not found");
  }

  return user;
}

async function verifyOtp(data) {
  const { email, otp } = data;

  // 1. Find pending OTP
  const otpRecord = await emailOtpRepository.findByEmail(email);
  if (!otpRecord) {
    logger.warn(
      {
        email,
      },
      "OTP verification failed: record not found",
    );
    throw new BadRequestError("Invalid OTP or expired")
  }

  // 2. Check expiry
  if (new Date() > otpRecord.expires_at) {
    logger.warn(
      {
        email,
      },
      "OTP verification failed: OTP expired",
    );
    await emailOtpRepository.deleteByEmail(email);

    throw new BadRequestError("Invalid or expired OTP");
  }

  // 3. Verify OTP
  if (otpRecord.otp !== otp) {
    logger.warn(
      {
        email,
      },
      "OTP verification failed: invalid OTP",
    );
    throw new BadRequestError("Invalid or expired OTP");
  }

  // 4. Create user
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const user = await userRepository.create(
      {
        name: otpRecord.name,
        email: otpRecord.email,
        password_hash: otpRecord.password_hash,
      },
      client,
    );

    const customerRole = await roleRepository.findByName("CUSTOMER", client);

    if (!customerRole) {
      throw new NotFoundError("CUSTOMER role is not found");
    }

    await userRoleRepository.assignRole(user.id, customerRole.id, client);
    await emailOtpRepository.deleteByEmail(email, client);

    await client.query("COMMIT");
    logger.info(
      {
        userId: user.id,
        email,
      },
      "User registration completed",
    );
    return {
      message: "Registration successful",
    };
  } catch (err) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      logger.error(
        { rollbackError },
        "Failed to rollback registration transaction",
      );
    }

    throw err;
  } finally {
    client.release();
  }
}

async function refresh(refreshToken) {
  if (!refreshToken) {
    throw new UnauthorizedError("Refresh token is required");
  }

  let payload;

  try {
    payload = jwt.verify(
      refreshToken,
      config.jwt.refreshSecret
    );
  } catch (error) {
    throw new UnauthorizedError("Invalid or expired refresh token");
  }

  if (payload.type !== "refresh") {
    throw new UnauthorizedError("Invalid refresh token");
  }

  const tokenHash = hashToken(refreshToken);

  const storedToken =
    await refreshTokenRepository.findByTokenHash(tokenHash);

  if (!storedToken || storedToken.revoked_at) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  // Generate new tokens
  const accessToken = generateAccessToken({
    id: payload.sub,
  });

  const {
    token: newRefreshToken,
    expiresAt,
  } = generateRefreshToken(payload.sub);

  const newTokenHash = hashToken(newRefreshToken);

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await refreshTokenRepository.revoke(storedToken.id,client);

    await refreshTokenRepository.create({
      userId: payload.sub,
      tokenHash: newTokenHash,
      expiresAt: expiresAt,
    },client);
    await client.query("COMMIT");
  } catch (err) {
     try {
       await client.query("ROLLBACK");
     } catch (rollbackError) {
       logger.error(
         { err: rollbackError },
         "Failed to rollback refresh token transaction",
       );
     }
     logger.error({ err: error }, "Refresh token rotation failed");

     throw new ServiceUnavailableError(
       "Authentication service is temporarily unavailable",
     );

  } finally {
    client.release();
  }
  return {
    accessToken,
    refreshToken: newRefreshToken,
  };
}

// Logout
async function logout(refreshToken) {
  if (!refreshToken) {
    throw new UnauthorizedError("Refresh token is required");
  }
  const tokenHash = hashToken(refreshToken);

  const storedToken =
    await refreshTokenRepository.findByTokenHash(tokenHash);

  if (!storedToken) {
    return;
  }
  await refreshTokenRepository.revoke(storedToken.id);
}

async function forgotPassword(email) {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    return;
  }

  const token = generateRandomToken();
  const tokenHash = hashToken(token);

  const expiresAt = new Date(
    Date.now() + config.passwordReset.expiryMinutes * 60 * 1000,
  );
  await passwordResetRepository.create({
    userId: user.id,
    tokenHash,
    expiresAt,
  });

  await emailQueue.add("send-password-reset", {
    email: user.email,
    token,
  });
}


async function resetPassword(token, password) {
  if (!token) {
    throw new UnauthorizedError("Invalid or expired reset token");
  }
  const tokenHash = hashToken(token);

  const resetToken = await passwordResetRepository.findByTokenHash(tokenHash);
  if (!resetToken) {
    throw new UnauthorizedError("Invalid or expired reset token");
  }

  if (resetToken.used_at) {
    throw new UnauthorizedError("Invalid or expired reset token");
  }

  if (new Date(resetToken.expires_at) <= new Date()) {
    throw new UnauthorizedError("Invalid or expired reset token");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await userRepository.updatePassword(
      resetToken.user_id,
      passwordHash,
      client,
    );

    await passwordResetRepository.markUsed(resetToken.id, client);

    await client.query("COMMIT");
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      logger.error(
        { err: rollbackError },
        "Failed to rollback password reset transaction",
      );
    }

    logger.error({ err: error }, "Password reset failed");

    throw new ServiceUnavailableError(
      "Password reset service is temporarily unavailable",
    );
  } finally {
    client.release();
  }
}

module.exports = {
  register,
  login,
  profile,
  verifyOtp,
  refresh,
  logout,
  resetPassword,
  forgotPassword
};
