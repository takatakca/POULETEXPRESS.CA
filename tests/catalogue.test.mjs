import assert from "node:assert/strict";
import { test } from "node:test";
import { items, variantsFor, quote, assertPublicationReady } from "../src/catalogue.mjs";
test("153 formats et 306 calculs", () => {
  let count = 0,
    products = 0;
  for (const item of items) {
    const variants = variantsFor(item);
    if (!variants.length) continue;
    products++;
    assert.equal(new Set(variants.map((v) => v.label)).size, variants.length);
    for (const v of variants) {
      const cents = BigInt(v.base.replace(/\D/g, ""));
      for (const [mode, m] of [
        ["pickup", 115n],
        ["delivery", 120n],
      ]) {
        assert.equal(quote(item.id, mode, v.label), Number((cents * m + 50n) / 100n));
        count++;
      }
    }
    assert.throws(() => quote(item.id, "pickup"));
  }
  assert.equal(products, 50);
  assert.equal(count, 306);
});
test("publication verrouillée", () => assert.throws(assertPublicationReady));

import { quoteMeal } from "../src/catalogue.mjs";
test("options repas", () => {
  assert.equal(quoteMeal(111, "pickup", undefined, "trio"), 1380);
  assert.equal(quoteMeal(111, "delivery", undefined, "combo"), 1680);
  assert.equal(quoteMeal(113, "delivery", "Seul", "trio"), 1499);
  assert.throws(() => quoteMeal(113, "delivery", "Duo (2)", "trio"));
  assert.throws(() => quoteMeal(30, "pickup", '8"', "combo"));
});

import { bowlRegularQuote, bowlPromotion } from "../src/catalogue.mjs";
test("Bols: prix réguliers distincts et promotion inactive", () => {
  for (const [id, base, pickup, delivery, platform] of [
    [196, 699, 804, 839, 979],
    [197, 899, 1034, 1079, 1259],
    [198, 1099, 1264, 1319, 1539],
  ]) {
    assert.equal(bowlRegularQuote(id, "counter"), base);
    assert.equal(bowlRegularQuote(id, "pickup"), pickup);
    assert.equal(bowlRegularQuote(id, "delivery"), delivery);
    assert.equal(bowlRegularQuote(id, "doordash"), platform);
    assert.equal(bowlRegularQuote(id, "uber"), platform);
    assert.throws(() => quote(id, "pickup"));
  }
  assert.equal(bowlPromotion.active, false);
  assert.equal(bowlPromotion.percent, 50);
});
