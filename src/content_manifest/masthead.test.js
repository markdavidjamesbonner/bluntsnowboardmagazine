import assert from 'node:assert/strict';
import { test } from 'node:test';

import { BURNER_DAYS, formatTodayLine, getMastheadCopy } from './masthead.js';

test('burner days are Dec 1, 3, and 4', () => {
  assert.deepEqual(BURNER_DAYS, [1, 3, 4]);
});

test('before December promises an opening with no aside', () => {
  const copy = getMastheadCopy('before', 0, { year: 2026, month: 11, day: 21 });
  assert.match(copy.status, /25 days in an advent calendar/);
  assert.equal(copy.today, '');
  assert.equal(copy.aside, '');
});

test('Dec 1 says it opens today, then admits it does not', () => {
  const copy = getMastheadCopy('during', 1, { year: 2026, month: 12, day: 1 });
  assert.equal(copy.status, 'Opens Today!');
  assert.equal(copy.today, 'Today: December 1, 2026');
  assert.match(copy.aside, /^\(Not today, maybe tomorrow\./);
});

test('the other burner days get their own asides', () => {
  assert.match(getMastheadCopy('during', 3).aside, /2 of 3 of those burners/);
  assert.match(getMastheadCopy('during', 4).aside, /burn one more day/);
});

test('issue days point at the new ornament and name today', () => {
  const copy = getMastheadCopy('during', 14, { year: 2026, month: 12, day: 14 });
  assert.equal(copy.status, 'Opened December 1st');
  assert.equal(copy.today, 'Today: December 14, 2026');
  assert.match(copy.aside, /new issue somewhere on there today/);
});

test('after Christmas there is nothing left to tease, but today still shows', () => {
  const copy = getMastheadCopy('after', 25, { year: 2027, month: 1, day: 2 });
  assert.equal(copy.status, 'Opened December 1st');
  assert.equal(copy.today, 'Today: January 2, 2027');
  assert.equal(copy.aside, '');
});

test('formatTodayLine renders a long US date', () => {
  assert.equal(formatTodayLine({ year: 2026, month: 11, day: 21 }), 'Today: November 21, 2026');
  assert.equal(formatTodayLine(null), '');
});
