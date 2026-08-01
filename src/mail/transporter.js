const nodemailer = require("nodemailer");
const config = require("../config/config");

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: false, 
  auth: {
    user: config.smtp.user,
    pass: config.smtp.password,
  },
});


transporter
  .verify()
  .then(() => console.log("SMTP server is ready"))
  .catch((err) => console.error("SMTP error:", err));

module.exports = transporter;
