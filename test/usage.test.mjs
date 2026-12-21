import test from 'node:test';
import assert from 'node:assert/strict';
import { usageCardModel } from '../assets/js/usage.js';

test('usage card headline is dynamic percent remaining', () => {
  const a = usageCardModel({ used: 26, limit: 100, percentUsed: 26, percentRemaining: 74, resetAt: '2026-12-28T06:00:00.000Z' });
  assert.equal(a.label, 'Usage remaining');
  assert.equal(a.headline, '74% left');
  assert.match(a.detail, /26 of 100/);
  const b = usageCardModel({ used: 90, limit: 100, percentUsed: 90, percentRemaining: 10, warningLevel: '90', warning: 'almost out' });
  assert.equal(b.headline, '10% left');
  assert.equal(b.warningLevel, '90');
  const full = usageCardModel({ used: 100, limit: 100, percentUsed: 100, percentRemaining: 0, warningLevel: 'full' });
  assert.equal(full.limitReached, true);
});
