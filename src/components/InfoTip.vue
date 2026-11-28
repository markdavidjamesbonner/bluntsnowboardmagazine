<script setup>
import { onBeforeUnmount, ref, useId } from 'vue';

defineProps({
  tip: { type: String, required: true },
});

const tipId = useId();
const isTipOpen = ref(false);
let closeTimerId = 0;
// Focus fires before click on the first tap — don't let toggle immediately undo that open.
let openedByFocus = false;

function openTip() {
  window.clearTimeout(closeTimerId);
  if (!isTipOpen.value) {
    openedByFocus = true;
  }
  isTipOpen.value = true;
}

function scheduleClose() {
  window.clearTimeout(closeTimerId);
  closeTimerId = window.setTimeout(() => {
    isTipOpen.value = false;
    openedByFocus = false;
  }, 120);
}

function toggleTip() {
  if (openedByFocus) {
    openedByFocus = false;
    return;
  }
  isTipOpen.value = !isTipOpen.value;
}

onBeforeUnmount(() => window.clearTimeout(closeTimerId));
</script>

<template>
  <span class="info-tip">
    <button
      type="button"
      class="info-tip__button"
      :aria-expanded="isTipOpen"
      :aria-describedby="tipId"
      aria-label="About this calendar"
      @mouseenter="openTip"
      @mouseleave="scheduleClose"
      @focus="openTip"
      @blur="scheduleClose"
      @click="toggleTip"
    >
      <span class="info-tip__glyph" aria-hidden="true">i</span>
    </button>
    <span
      :id="tipId"
      class="info-tip__panel"
      role="tooltip"
      :class="{ 'is-open': isTipOpen }"
      @mouseenter="openTip"
      @mouseleave="scheduleClose"
    >
      {{ tip }}
    </span>
  </span>
</template>

<style scoped>
.info-tip {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  vertical-align: middle;
  pointer-events: auto;
}

.info-tip__button {
  display: inline-grid;
  place-items: center;
  width: 1.15rem;
  height: 1.15rem;
  margin: 0;
  padding: 0;
  border: 2px solid var(--neon-pink);
  border-radius: 50%;
  background: var(--ground);
  color: var(--neon-pink);
  font: inherit;
  line-height: 1;
  cursor: help;
}

.info-tip__glyph {
  font-size: 0.72rem;
  font-weight: 700;
  font-style: italic;
  line-height: 1;
  transform: translateY(-0.02em);
}

.info-tip__panel {
  position: absolute;
  right: 0;
  bottom: calc(100% + 0.45rem);
  z-index: 2;
  width: max-content;
  max-width: min(16rem, calc(100vw - 2rem));
  margin: 0;
  padding: 0.55rem 0.7rem;
  border: 2px solid var(--neon-pink);
  border-radius: 0.45rem;
  background: var(--ground);
  color: var(--ink-soft);
  font-size: 0.78rem;
  font-weight: 400;
  font-style: normal;
  line-height: 1.35;
  text-align: left;
  opacity: 0;
  pointer-events: none;
  transform: translateY(4px);
  transition:
    opacity 120ms ease,
    transform 120ms ease;
}

.info-tip__panel.is-open {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .info-tip__panel {
    transition: none;
  }
}
</style>
