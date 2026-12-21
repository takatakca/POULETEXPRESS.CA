BEGIN;
CREATE TABLE IF NOT EXISTS auth_rate_limits (
 bucket bytea NOT NULL,
 window_start timestamptz NOT NULL,
 attempts integer NOT NULL CHECK(attempts>0),
 PRIMARY KEY(bucket,window_start)
);
CREATE INDEX IF NOT EXISTS auth_rate_limits_expiry ON auth_rate_limits(window_start);
COMMIT;
