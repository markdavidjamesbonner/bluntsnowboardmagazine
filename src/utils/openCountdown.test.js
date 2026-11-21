import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getTorontoDate } from './calendarPhase.js';
import { getBluntOpenAtMs, getCountdownParts, zonedTimeToUtcMs } from './openCountdown.js';

test('Toronto midnight Dec 1 lands on the right calendar day in Toronto', () => {
  const openAt = getBluntOpenAtMs(2026);
  assert.deepEqual(getTorontoDate(new Date(openAt)), { year: 2026, month: 12, day: 1 });
  assert.deepEqual(getTorontoDate(new Date(openAt - 1)), { year: 2026, month: 11, day: 30 });
});

test('zonedTimeToUtcMs respects EST offset in November', () => {
  // 2026-11-21 00:00 America/Toronto is 05:00 UTC (EST, UTC-5).
  assert.equal(zonedTimeToUtcMs({ year: 2026, month: 11, day: 21 }), Date.UTC(2026, 10, 21, 5));
});

test('getCountdownParts splits remaining time down to milliseconds', () => {
  // 1d 2h 3m 4s 5ms
  const remainingMs = (((1 * 24 + 2) * 60 + 3) * 60 + 4) * 1000 + 5;
  assert.deepEqual(getCountdownParts(remainingMs), {
    days: 1,
    hours: 2,
    minutes: 3,
    seconds: 4,
    milliseconds: 5,
  });
  assert.deepEqual(getCountdownParts(0), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
  });
  assert.deepEqual(getCountdownParts(-12), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
  });
});
