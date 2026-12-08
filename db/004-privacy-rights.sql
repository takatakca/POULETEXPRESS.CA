BEGIN;
CREATE TABLE IF NOT EXISTS customer_email_rectifications (
 customer_id uuid PRIMARY KEY REFERENCES customers(id) ON DELETE CASCADE,
 token_hash bytea NOT NULL UNIQUE,
 new_email text NOT NULL CHECK (new_email=lower(trim(new_email))),
 expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS consent_purposes (
 purpose text PRIMARY KEY,
 enabled boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS customer_consents (
 customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 purpose text NOT NULL REFERENCES consent_purposes(purpose),
 granted boolean NOT NULL DEFAULT false,
 changed_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(customer_id,purpose)
);
CREATE TABLE IF NOT EXISTS customer_consent_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 purpose text NOT NULL REFERENCES consent_purposes(purpose),
 granted boolean NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
COMMIT;
