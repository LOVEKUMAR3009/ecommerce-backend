CREATE TABLE IF NOT EXISTS email_otps (
    id BIGSERIAL PRIMARY KEY,

    email VARCHAR(255) NOT NULL,

    name VARCHAR(100) NOT NULL,

    password_hash TEXT NOT NULL,

    otp VARCHAR(6) NOT NULL,

    expires_at TIMESTAMPTZ NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_email_otps_email
ON email_otps(email);

CREATE INDEX idx_email_otps_expires_at
ON email_otps(expires_at);