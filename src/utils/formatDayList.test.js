import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatDayList } from './formatDayList.js';

test('formatDayList uses an Oxford comma', () => {
  assert.equal(formatDayList([]), '');
  assert.equal(formatDayList([1]), '1');
  assert.equal(formatDayList([1, 3]), '1 and 3');
  assert.equal(formatDayList([1, 3, 4]), '1, 3, and 4');
});
