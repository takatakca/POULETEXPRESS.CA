import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {handler} from '../src/server.mjs';

test('la langue du catalogue suit les préférences pondérées sauf choix explicite', async () => {
  const server = createServer(handler);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const cases = [
    ['/', 'fr;q=0.2, es-MX;q=0.9', '', 'es'],
    ['/', 'es;q=0, en-CA;q=0.9, fr;q=0.2', '', 'en'],
    ['/', 'de;q=1, en;q=bad, es-MX;q=0.5', '', 'es'],
    ['/', 'en;q=0.6, es;q=0.600', '', 'en'],
    ['/', 'EN-CA; Q=0.6, ES-419;q=0.7', '', 'es'],
    ['/', 'de-DE, *;q=0.4', '', 'fr'],
    ['/', 'es;q=0.9, en;q=0.2', 'lang=en', 'en'],
    ['/?lang=fr', 'es;q=0.9', 'lang=en', 'fr'],
  ];
  try {
    for (const [path, preference, cookie, locale] of cases) {
      const response = await fetch(origin + path, {
        headers: {'accept-language': preference, cookie},
      });
      assert.equal(response.status, 200);
      const html = await response.text();
      assert.ok(html.includes('<html lang="' + locale + '">'), preference + ' ' + path);
    }
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
