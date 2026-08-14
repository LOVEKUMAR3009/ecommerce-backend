const transporter = require("./transporter");
const config = require("../config/config");
const otpTemplate = require("./templates/otp.template");
const passwordResetTemplate = require("./templates/password-reset.template");

const logger = require("../logger/logger")


async function sendOtp(email, otp) {
  const template = otpTemplate(otp, config.otp.expiryMinutes);

  await transporter.sendMail({
    from: `"Ecommerce Backend" <${config.smtp.user}>`,
    to: email,
    subject: template.subject,
    text: template.text,
    html:template.html,
  });

  logger.info(`OTP email sent to ${email}`);
}

async function sendPasswordReset(email, token) {
  const resetUrl = `${config.frontend.url}/reset-password?token=${encodeURIComponent(token)}`;
  const { subject, text, html } = passwordResetTemplate(
    resetUrl,
    config.passwordReset.expiryMinutes,
  );

  await transporter.sendMail({
    from: config.smtp.from,
    to: email,
    subject: subject,
    text:text,
    html: html,
  });
}
module.exports = {
  sendOtp,
  sendPasswordReset
};
