/**
 * Oxford-comma list for day numbers: 1 → "1"; 1,3 → "1 and 3"; 1,3,4 → "1, 3, and 4".
 * @param {number[]} days
 * @returns {string}
 */
export function formatDayList(days) {
  if (days.length === 0) {
    return '';
  }
  if (days.length === 1) {
    return String(days[0]);
  }
  if (days.length === 2) {
    return `${days[0]} and ${days[1]}`;
  }
  return `${days.slice(0, -1).join(', ')}, and ${days[days.length - 1]}`;
}
