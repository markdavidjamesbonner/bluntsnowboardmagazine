import { UNLOCK_TIME_ZONE } from './calendarPhase.js';

const torontoClockFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: UNLOCK_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

/**
 * Convert a wall-clock time in America/Toronto into a UTC epoch ms.
 * Intl only formats the other direction, so we guess and correct a few times.
 */
export function zonedTimeToUtcMs({ year, month, day, hour = 0, minute = 0, second = 0 }) {
  let utcMs = Date.UTC(year, month - 1, day, hour, minute, second);

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const parts = Object.fromEntries(
      torontoClockFormatter
        .formatToParts(new Date(utcMs))
        .filter((part) => part.type !== 'literal')
        .map((part) => [part.type, Number(part.value)]),
    );
    const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
    const desired = Date.UTC(year, month - 1, day, hour, minute, second);
    const delta = desired - asUtc;
    if (delta === 0) {
      break;
    }
    utcMs += delta;
  }
  return utcMs;
}

export function getBluntOpenAtMs(calendarYear) {
  return zonedTimeToUtcMs({ year: calendarYear, month: 12, day: 1 });
}

/**
 * @param {number} remainingMs
 * @returns {{ days: number, hours: number, minutes: number, seconds: number, milliseconds: number }}
 */
export function getCountdownParts(remainingMs) {
  const totalMs = Math.max(0, Math.floor(remainingMs));
  const milliseconds = totalMs % 1000;
  const totalSeconds = Math.floor(totalMs / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const days = Math.floor(totalHours / 24);
  return { days, hours, minutes, seconds, milliseconds };
}

export function getHighResNowMs() {
  return performance.timeOrigin + performance.now();
}
