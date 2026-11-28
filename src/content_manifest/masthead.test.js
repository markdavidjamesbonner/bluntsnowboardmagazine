import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatDayList } from '../utils/formatDayList.js';
import { BURNER_DAYS, ISSUES_SHORTFALL_TIP, formatTodayLine, getMastheadCopy } from './masthead.js';

test('burner days are Dec 1, 3, and 4', () => {
  assert.deepEqual(BURNER_DAYS, [1, 3, 4]);
});

test('shortfall tip is built from BURNER_DAYS', () => {
  assert.match(ISSUES_SHORTFALL_TIP, /25 days/);
  assert.match(ISSUES_SHORTFALL_TIP, /22 issues/);
  assert.match(ISSUES_SHORTFALL_TIP, new RegExp(`December ${formatDayList(BURNER_DAYS)} unlock nothing`));
});

test('before December is tagline only — shortfall tip is for the info icon', () => {
  const copy = getMastheadCopy('before', 0, { year: 2026, month: 11, day: 21 });
  assert.match(copy.tagline, /Happy holidays from us/);
  assert.equal(copy.footerDate, '');
  assert.equal(copy.tip, ISSUES_SHORTFALL_TIP);
});

test('once open, the corner date still carries the shortfall tip', () => {
  const copy = getMastheadCopy('during', 14, { year: 2026, month: 12, day: 14 });
  assert.equal(copy.footerDate, 'Today: December 14, 2026');
  assert.equal(copy.tip, ISSUES_SHORTFALL_TIP);
});

test('after Christmas the corner tip remains', () => {
  const copy = getMastheadCopy('after', 25, { year: 2027, month: 1, day: 2 });
  assert.equal(copy.footerDate, 'Today: January 2, 2027');
  assert.equal(copy.tip, ISSUES_SHORTFALL_TIP);
});

test('formatTodayLine renders a long US date', () => {
  assert.equal(formatTodayLine({ year: 2026, month: 11, day: 21 }), 'Today: November 21, 2026');
  assert.equal(formatTodayLine(null), '');
});
