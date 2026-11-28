import { formatDayList } from '../utils/formatDayList.js';

const TAGLINE =
  'The complete Blunt Snowboard magazine collection. In an advent calendar. Happy holidays from us!';

// Days that unlock nothing — issues fill the other Dec 1–25 slots in volume order.
export const BURNER_DAYS = [1, 3, 4];

// Lives behind the corner info icon — never fixed hero copy.
export const ISSUES_SHORTFALL_TIP =
  `There’s 25 days in an advent calendar and only 22 issues of Blunt. December ${formatDayList(BURNER_DAYS)} unlock nothing — no new magazine those days.`;

const todayDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * @param {{ year: number, month: number, day: number } | null | undefined} date
 * @returns {string}
 */
export function formatTodayLine(date) {
  if (!date) {
    return '';
  }
  const formatted = todayDateFormatter.format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
  return `Today: ${formatted}`;
}

/**
 * @param {'before' | 'during' | 'after'} phase
 * @param {number} _day unused; kept so call sites stay stable
 * @param {{ year: number, month: number, day: number } | null | undefined} [torontoDate]
 * @returns {{ tagline: string, footerDate: string, tip: string }}
 */
export function getMastheadCopy(phase, _day, torontoDate) {
  if (phase === 'before') {
    return { tagline: TAGLINE, footerDate: '', tip: ISSUES_SHORTFALL_TIP };
  }
  return {
    tagline: TAGLINE,
    footerDate: formatTodayLine(torontoDate),
    tip: ISSUES_SHORTFALL_TIP,
  };
}
