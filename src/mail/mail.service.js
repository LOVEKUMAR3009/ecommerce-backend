const transporter = require("./transporter");
const config = require("../config/config");
const otpTemplate = require("./templates/otp.template");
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


module.exports = {
  sendOtp,
};
