BEGIN;
CREATE TABLE IF NOT EXISTS privacy_notification_outbox (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 notification_type text NOT NULL CHECK(notification_type='email_rectification'),
 recipient_ciphertext bytea NOT NULL,
 recipient_iv bytea NOT NULL,
 recipient_tag bytea NOT NULL,
 attempts integer NOT NULL DEFAULT 0 CHECK(attempts>=0),
 next_attempt_at timestamptz NOT NULL DEFAULT now(),
 last_error_code text,
 delivered_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS privacy_notification_due ON privacy_notification_outbox(next_attempt_at) WHERE delivered_at IS NULL;
COMMIT;
