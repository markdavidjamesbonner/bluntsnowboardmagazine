const TAGLINE =
  'The complete Blunt Snowboard magazine collection. One day at a time, mostly following a path to the ultimate celebration of our Lord and Savior – Jesus Christ. Happy holidays!';

const STATUS_BEFORE = 'There’s 25 days in an advent calendar and only 22 issues of Blunt, so it isn’t ideal.';
const STATUS_OPENING_DAY = 'Opens Today!';
const STATUS_OPENED = 'Opened December 1st';

const todayDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

// 22 issues over 25 days: these days unlock nothing, and the aside owns up to it.
const BURNER_DAY_ASIDES = {
  1: '(Not today, maybe tomorrow. As you’re aware – There’s 25 days in an advent calendar and only 22 issues of Blunt so we’ve gotta distract you for 3 days. Here’s one of those days.)',
  3: '(Nothing new today. There’s only 22 issues and December has 25 days so we’ve gotta burn a few days. This is 2 of 3 of those burners.)',
  4: '(Yep, burner day. There’s 25 days in an advent calendar and only 22 issues of Blunt so we’ve gotta burn one more day so the math checks out. Smooth sailing after this.)',
};
const ISSUE_DAY_ASIDE = '(There’s a new issue somewhere on there today. Happy Holidays!)';

export const BURNER_DAYS = Object.keys(BURNER_DAY_ASIDES).map(Number);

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
 * @param {number} day Toronto day of December (only read during the calendar)
 * @param {{ year: number, month: number, day: number } | null | undefined} [torontoDate]
 * @returns {{ tagline: string, status: string, today: string, aside: string }}
 */
export function getMastheadCopy(phase, day, torontoDate) {
  // Before Dec 1 the hero shows a live countdown instead of a static "Today:" line.
  if (phase === 'before') {
    return { tagline: TAGLINE, status: STATUS_BEFORE, today: '', aside: '' };
  }
  const today = formatTodayLine(torontoDate);
  if (phase === 'after') {
    return { tagline: TAGLINE, status: STATUS_OPENED, today, aside: '' };
  }
  return {
    tagline: TAGLINE,
    status: day === 1 ? STATUS_OPENING_DAY : STATUS_OPENED,
    today,
    aside: BURNER_DAY_ASIDES[day] ?? ISSUE_DAY_ASIDE,
  };
}
