BEGIN;
CREATE TABLE IF NOT EXISTS stripe_webhook_replay_guard (
 account_id text NOT NULL CHECK(account_id ~ '^acct_[A-Za-z0-9_]+$' AND length(account_id)<=128),
 livemode boolean NOT NULL CHECK(livemode=false),
 event_id text NOT NULL CHECK(event_id ~ '^evt_[A-Za-z0-9_]+$' AND length(event_id)<=128),
 payment_intent_id text NOT NULL CHECK(payment_intent_id ~ '^pi_[A-Za-z0-9_]+$' AND length(payment_intent_id)<=128),
 amount_cents bigint NOT NULL CHECK(amount_cents BETWEEN 1 AND 9007199254740991),
 currency text NOT NULL CHECK(currency='cad'),
 order_reference text NOT NULL CHECK(order_reference ~ '^[A-Za-z0-9_-]{1,128}$'),
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(account_id,livemode,event_id),
 UNIQUE(account_id,livemode,payment_intent_id)
);
COMMIT;
