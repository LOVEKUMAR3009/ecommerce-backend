const config = require("../config/config");

function generateOtp() {

   const length = config.otp.length;

   const otp =  Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");

   const expiresAt = new Date(Date.now() + config.otp.expiryMinutes * 60 * 1000);
   return {
    otp,
    expiresAt,
   };
}

module.exports = {
  generateOtp,
};
