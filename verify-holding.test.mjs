import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

test('only the offline notice is published on all routes', () => {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  assert.equal(config.framework, null);
  assert.equal(config.outputDirectory, 'holding');
  assert.deepEqual(readdirSync('holding').sort(), ['index.html', 'robots.txt']);
  assert.deepEqual(config.rewrites, [{ source: '/(.*)', destination: '/index.html' }]);
  const page = readFileSync('holding/index.html', 'utf8');
  assert.match(page, /Joplin Tree Service<br>is offline/);
  assert.match(page, /not taking calls or providing estimates/);
  assert.match(page, /Emergency service is unavailable/);
  assert.match(page, /name="robots" content="noindex/);
  assert.doesNotMatch(page, /<(a|form|input|button|iframe|script)\b|tel:|mailto:|\d{3}[- )]+\d{3}/i);
});
