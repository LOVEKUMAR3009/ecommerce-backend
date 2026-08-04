const nodemailer = require("nodemailer");
const config = require("../config/config");
const logger = require("../logger/logger")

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
  .then(() => logger.info("SMTP server is ready"))
  .catch((err) => logger.error(err,"SMTP server error"));

module.exports = transporter;
