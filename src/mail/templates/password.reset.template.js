function passwordResetTemplate(resetUrl, expiryMinutes) {
  return {
    subject: "Reset your password",
    text: `Click the link below to reset your password. This link expires in ${expiryMinutes} minutes.

    Reset your password:
    ${resetUrl}`,

    html: `
      <h2>Password Reset</h2>

      <p>
        We received a request to reset your password.
      </p>

      <p>
        Click the button below to create a new password:
      </p>

      <p>
        <a href="${resetUrl}">
          Reset Password
        </a>
      </p>

      <p>
        This link is valid for ${expiryMinutes} minutes.
      </p>

      <p>
        If you did not request a password reset, you can safely ignore this email.
      </p>
    `,
  };
}

module.exports = passwordResetTemplate;