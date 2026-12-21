BEGIN;
CREATE TABLE IF NOT EXISTS order_draft_idempotency (
 customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
 key_hash bytea NOT NULL CHECK(octet_length(key_hash)=32),
 quote_fingerprint text NOT NULL CHECK(quote_fingerprint ~ '^[a-f0-9]{64}$'),
 draft jsonb NOT NULL CHECK((jsonb_typeof(draft)='object' AND draft->>'state'='draft' AND draft->>'orderAvailable'='false' AND draft->'quote'->>'checkoutAvailable'='false' AND draft->>'quoteFingerprint'=quote_fingerprint) IS TRUE),
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(customer_id,key_hash)
);
COMMIT;
