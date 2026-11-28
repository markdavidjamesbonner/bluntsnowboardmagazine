<script setup>
import { computed } from 'vue';

import FlipDigit from './FlipDigit.vue';
import InfoTip from './InfoTip.vue';

const props = defineProps({
  parts: {
    type: Object,
    required: true,
  },
  tip: {
    type: String,
    required: true,
  },
});

function digitsFor(value, width) {
  return String(Math.max(0, Math.floor(value))).padStart(width, '0').slice(-width).split('');
}

const groups = computed(() => [
  { key: 'days', label: 'days', digits: digitsFor(props.parts.days, 2), animate: true },
  { key: 'hours', label: 'hrs', digits: digitsFor(props.parts.hours, 2), animate: true },
  { key: 'minutes', label: 'min', digits: digitsFor(props.parts.minutes, 2), animate: true },
  { key: 'seconds', label: 'sec', digits: digitsFor(props.parts.seconds, 2), animate: true },
  // Two digits = centiseconds (00–99); a third digit just reads as noise at flip-clock size.
  { key: 'milliseconds', label: 'ms', digits: digitsFor(Math.floor(props.parts.milliseconds / 10), 2), animate: false },
]);

const accessibleLabel = computed(() => {
  const { days, hours, minutes, seconds, milliseconds } = props.parts;
  return `Blunt opens in ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds, ${milliseconds} milliseconds`;
});
</script>

<template>
  <div class="flip-countdown" role="timer" :aria-label="accessibleLabel">
    <p class="flip-countdown__label">
      <InfoTip :tip="tip" />
      <span>Blunt opens in:</span>
    </p>
    <div class="flip-countdown__board" aria-hidden="true">
      <template v-for="(group, index) in groups" :key="group.key">
        <div class="flip-countdown__group">
          <div class="flip-countdown__digits">
            <FlipDigit
              v-for="(digit, digitIndex) in group.digits"
              :key="`${group.key}-${digitIndex}`"
              :digit="digit"
              :animate="group.animate"
            />
          </div>
          <span class="flip-countdown__unit">{{ group.label }}</span>
        </div>
        <span v-if="index < groups.length - 1" class="flip-countdown__sep">:</span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.flip-countdown {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(0.85rem, env(safe-area-inset-bottom));
  z-index: 1;
  margin: 0;
  color: var(--ink);
  text-align: right;
  pointer-events: none;
}

.flip-countdown__label {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.4rem;
  margin: 0 0 0.35em;
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.2;
}

.flip-countdown__board {
  display: flex;
  flex-wrap: nowrap;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 0.22rem 0.18rem;
  font-size: clamp(1.05rem, 2.2vw, 1.35rem);
}

.flip-countdown__group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.22em;
}

.flip-countdown__digits {
  display: flex;
  gap: 0.06em;
}

.flip-countdown__unit {
  color: var(--ink-soft);
  font-size: 0.48em;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1;
}

.flip-countdown__sep {
  align-self: flex-start;
  padding-top: 0.08em;
  color: var(--ink);
  font-size: 0.85em;
  font-weight: 700;
  line-height: 1.1;
  opacity: 0.55;
}

@media (max-width: 520px) {
  .flip-countdown {
    right: max(0.65rem, env(safe-area-inset-right));
    bottom: max(0.65rem, env(safe-area-inset-bottom));
  }

  .flip-countdown__label {
    font-size: 0.8rem;
  }

  .flip-countdown__board {
    font-size: 0.92rem;
    gap: 0.16rem 0.12rem;
  }
}
</style>
