import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

import { getBluntOpenAtMs, getCountdownParts, getHighResNowMs } from '../utils/openCountdown.js';

const EMPTY_PARTS = Object.freeze({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  milliseconds: 0,
});

/**
 * Live millisecond countdown to Dec 1 midnight America/Toronto.
 * @param {number} calendarYear
 * @param {import('vue').Ref<boolean>} isEnabled
 */
export function useOpenCountdown(calendarYear, isEnabled) {
  const parts = ref({ ...EMPTY_PARTS });
  const openAtMs = getBluntOpenAtMs(calendarYear);
  let frameId = 0;

  const stop = () => {
    if (frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  };

  const tick = () => {
    const remainingMs = openAtMs - getHighResNowMs();
    parts.value = getCountdownParts(remainingMs);
    if (remainingMs > 0 && isEnabled.value) {
      frameId = requestAnimationFrame(tick);
    } else {
      frameId = 0;
    }
  };

  const start = () => {
    stop();
    if (!isEnabled.value) {
      parts.value = { ...EMPTY_PARTS };
      return;
    }
    tick();
  };

  onMounted(start);
  watch(isEnabled, start);
  onBeforeUnmount(stop);

  return { parts };
}
