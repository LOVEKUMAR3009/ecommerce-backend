const config = require("../config/config");
const authService = require("../services/auth.service");

async function register(req, res, next) {
  try {
    const user = await authService.register(req.body)
    res.status(201).json({
      message: "If the email is eligible for registration, an OTP has been sent.",
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.login(req.body);
    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: config.jwt.refreshMaxAge,
      path: "/refresh",
    });
    const {accessToken} = result;
    res.status(200).json({
      accessToken
    });
  } catch (error) {
    next(error);
  }
}

async function profile(req, res, next) {
  try {
    const user = await authService.profile(req.userId);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}



async function verifyOtp(req, res, next) {
  try {
    const result = await authService.verifyOtp(req.body);

    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

async function refresh(req, res, next) {
  try {
    const refreshToken = req.cookies.refreshToken;

    const result = await authService.refresh(refreshToken);

    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: config.jwt.refreshMaxAge,
      path: "/refresh",
    });

    res.status(200).json({
      accessToken: result.accessToken,
    });
  } catch (error) {
    next(error);
  }
}


async function logout(req, res, next) {
  const refreshToken = req.cookies.refreshToken;

  try {
    await authService.logout(refreshToken);
  } catch (error) {
    res.clearCookie("refreshToken");
    return next(error);
  }

  res.clearCookie("refreshToken");

  return res.status(204).send();
}

async function forgotPassword(req, res, next) {
  try {
    await authService.forgotPassword(req.body.email);

    return res.status(200).json({
      success: true,
      message:
        "If an account exists with this email, a password reset link has been sent.",
    });
  } catch (error) {
    next(error);
  }
}

async function resetPassword(req, res, next) {
  try {
    await authService.resetPassword(req.body.token, req.body.password);

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    next(error);
  }
}
module.exports = {
  register,
  login,
  profile,
  logout,
  verifyOtp,
  refresh,
  resetPassword,
  forgotPassword
};
