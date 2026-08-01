function otpTemplate(otp, expiryMinutes) {
  return {
    subject: "Verify your email",
    text: `Your OTP is ${otp}. It expires in ${expiryMinutes} minutes.`,
    html: `
      <h2>Email Verification</h2>
      <p>Your OTP is:</p>
      <h1>${otp}</h1>
      <p>This OTP is valid for ${expiryMinutes} minutes.</p>
    `,
  };
}

module.exports = otpTemplate;