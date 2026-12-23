BEGIN;
ALTER TABLE customers ADD COLUMN IF NOT EXISTS password_hash text;
CREATE TABLE IF NOT EXISTS customer_sessions (
 token_hash bytea PRIMARY KEY, customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS customer_password_resets (
 token_hash bytea PRIMARY KEY, customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL, used_at timestamptz
);
CREATE INDEX IF NOT EXISTS customer_sessions_customer_idx ON customer_sessions(customer_id);
COMMIT;
