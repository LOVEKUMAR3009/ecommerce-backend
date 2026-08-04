const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const optService = require("../utils/otp")
const { pool } = require("../config/db");
const ApiError = require("../utils/apiError");

const userRepository = require("../repositories/user.repository");
const emailOtpRepository = require("../repositories/emailotp.repository");
const emailQueue = require("../queues/email.queue");

const logger = require("../logger/logger");


const SALT_ROUNDS = 10;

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
        return false; 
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
    throw new ApiError(401, "Invalid or expired OTP");
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid or expired OTP");
  }

  // Generate JWT
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );

  return token;
}

async function profile(userId) {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new ApiError(401, "Invalid or expired OTP");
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
    throw new ApiError(400, "Invalid or expired OTP");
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

    throw new ApiError(400, "Invalid or expired OTP");
  }

  // 3. Verify OTP
  if (otpRecord.otp !== otp) {
    logger.warn(
      {
        email,
      },
      "OTP verification failed: invalid OTP",
    );
    throw new ApiError(400, "Invalid or expired OTP");
  }

  // 4. Create user
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const user = await userRepository.create(
      {
        name: otpRecord.name,
        email: otpRecord.email,
        password: otpRecord.password,
      },
      client,
    );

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
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

module.exports = {
  register,
  login,
  profile,
  verifyOtp,
};
