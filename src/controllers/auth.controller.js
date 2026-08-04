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
    const token = await authService.login(req.body);

    res.status(200).json({
      token,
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

function logout(req, res, next) {

    res.status(200).json({message:'User logged out Successfully'});

}

async function verifyOtp(req, res, next) {
  try {
    const result = await authService.verifyOtp(req.body);

    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
  profile,
  logout,
  verifyOtp,
};
