<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';

const props = defineProps({
  digit: { type: [String, Number], required: true },
  /** Skip the flap when digits change every frame (milliseconds). */
  animate: { type: Boolean, default: true },
});

const current = ref(String(props.digit));
const previous = ref(String(props.digit));
const isFlipping = ref(false);
let flipTimeoutId = 0;

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

watch(
  () => props.digit,
  async (nextDigit) => {
    const next = String(nextDigit);
    if (next === current.value) {
      return;
    }

    if (!props.animate || prefersReducedMotion()) {
      previous.value = next;
      current.value = next;
      isFlipping.value = false;
      return;
    }

    // Drop a still-running flap and start from the newly visible digit.
    previous.value = current.value;
    current.value = next;
    isFlipping.value = false;
    await nextTick();
    isFlipping.value = true;

    window.clearTimeout(flipTimeoutId);
    flipTimeoutId = window.setTimeout(() => {
      isFlipping.value = false;
      previous.value = next;
    }, 480);
  },
);

onBeforeUnmount(() => window.clearTimeout(flipTimeoutId));
</script>

<template>
  <span class="flip-digit" :class="{ 'is-flipping': isFlipping }">
    <span class="half half--top">
      <span class="glyph">{{ current }}</span>
    </span>
    <span class="half half--bottom">
      <span class="glyph">{{ current }}</span>
    </span>

    <span class="flap flap--top" aria-hidden="true">
      <span class="glyph">{{ previous }}</span>
    </span>
    <span class="flap flap--bottom" aria-hidden="true">
      <span class="glyph">{{ current }}</span>
    </span>
  </span>
</template>

<style scoped>
.flip-digit {
  --w: 0.72em;
  --h: 1.1em;
  --r: 0.1em;
  --face: #1c1b19;
  --face-lit: #2a2825;
  --ink: #f3f1eb;

  position: relative;
  display: inline-block;
  width: var(--w);
  height: var(--h);
  font-size: inherit;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--ink);
  perspective: 280px;
  user-select: none;
}

.half,
.flap {
  position: absolute;
  left: 0;
  width: 100%;
  height: 50%;
  overflow: hidden;
  background:
    linear-gradient(180deg, var(--face-lit) 0%, var(--face) 55%, #121110 100%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.05);
}

.half--top,
.flap--top {
  top: 0;
  border-radius: var(--r) var(--r) 0 0;
}

.half--bottom,
.flap--bottom {
  bottom: 0;
  border-radius: 0 0 var(--r) var(--r);
}

.half--top::after,
.flap--top::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 1px;
  background: rgb(0 0 0 / 0.65);
  z-index: 2;
}

.glyph {
  position: absolute;
  left: 0;
  display: block;
  width: 100%;
  height: var(--h);
  font-family: 'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif;
  font-size: 0.92em;
  text-align: center;
  line-height: var(--h);
}

.half--top .glyph,
.flap--top .glyph {
  top: 0;
}

.half--bottom .glyph,
.flap--bottom .glyph {
  bottom: 0;
}

.flap {
  z-index: 3;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  pointer-events: none;
  opacity: 0;
}

.flap--top {
  transform-origin: 50% 100%;
  transform: rotateX(0deg);
}

.flap--bottom {
  transform-origin: 50% 0%;
  transform: rotateX(90deg);
}

.flip-digit.is-flipping .flap {
  opacity: 1;
}

.flip-digit.is-flipping .flap--top {
  animation: flap-top 480ms ease-in forwards;
}

.flip-digit.is-flipping .flap--bottom {
  animation: flap-bottom 480ms ease-out forwards;
}

@keyframes flap-top {
  0% {
    transform: rotateX(0deg);
    z-index: 4;
  }
  100% {
    transform: rotateX(-90deg);
    z-index: 4;
  }
}

@keyframes flap-bottom {
  0%,
  49% {
    transform: rotateX(90deg);
    z-index: 2;
  }
  50% {
    z-index: 5;
  }
  100% {
    transform: rotateX(0deg);
    z-index: 5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .flip-digit.is-flipping .flap--top,
  .flip-digit.is-flipping .flap--bottom {
    animation: none;
    opacity: 0;
  }
}
</style>
