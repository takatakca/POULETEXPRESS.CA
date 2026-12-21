BEGIN;
CREATE TABLE IF NOT EXISTS stripe_webhook_event_receipts (
 account_id text NOT NULL,
 livemode boolean NOT NULL CHECK(livemode=false),
 event_id text NOT NULL CHECK(event_id ~ '^evt_[A-Za-z0-9_]+$' AND length(event_id)<=128),
 payment_intent_id text NOT NULL,
 event_type text NOT NULL CHECK(event_type='payment_intent.succeeded'),
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(account_id,livemode,event_id),
 FOREIGN KEY(account_id,livemode,payment_intent_id)
 REFERENCES stripe_webhook_replay_guard(account_id,livemode,payment_intent_id) ON DELETE RESTRICT
);
INSERT INTO stripe_webhook_event_receipts(account_id,livemode,event_id,payment_intent_id,event_type)
 SELECT account_id,livemode,event_id,payment_intent_id,'payment_intent.succeeded'
 FROM stripe_webhook_replay_guard ON CONFLICT DO NOTHING;
COMMIT;
