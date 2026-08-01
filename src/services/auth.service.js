const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const optService = require("../utils/otp")
const { pool } = require("../config/db");
const ApiError = require("../utils/apiError");

const userRepository = require("../repositories/user.repository");
const emailOtpRepository = require("../repositories/emailotp.repository");
const emailQueue = require("../queues/email.queue");


const SALT_ROUNDS = 10;

async function register(userData) {
  const { name, email, password } = userData;

  // Check if user already exists
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
        return false; 
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  // save the user detail in the emailOtp table instead of direct saving in the user table

  const data = optService.generateOtp();
  const otp = data.otp;
  const expires_at = data.expiresAt;
  // Save user
  const user = await emailOtpRepository.create({
    name,
    email,
    passwordHash,
    otp,
    expires_at,
  });
  await emailQueue.add(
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
  
  return user;
}

async function login(credentials) {
  const { email, password } = credentials;

  // Find user
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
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
    throw new Error("User not found");
  }

  return user;
}

async function verifyOtp(data) {
  const { email, otp } = data;

  // 1. Find pending OTP
  const otpRecord = await emailOtpRepository.findByEmail(email);
  if (!otpRecord) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  // 2. Check expiry
  if (new Date() > otpRecord.expires_at) {
    await emailOtpRepository.deleteByEmail(email);

    throw new ApiError(400, "Invalid or expired OTP");
  }

  // 3. Verify OTP
  if (otpRecord.otp !== otp) {
    throw new ApiError(400, "Invalid or expired OTP");
  }

  // 4. Create user
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await userRepository.create(
      {
        name: otpRecord.name,
        email: otpRecord.email,
        password: otpRecord.password,
      },
      client,
    );

    await emailOtpRepository.deleteByEmail(email, client);

    await client.query("COMMIT");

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
