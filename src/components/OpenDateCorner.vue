<script setup>
import InfoTip from './InfoTip.vue';

defineProps({
  dateLabel: { type: String, required: true },
  tip: { type: String, required: true },
});
</script>

<template>
  <div class="open-date-corner">
    <p class="open-date-corner__row">
      <InfoTip :tip="tip" />
      <span class="open-date-corner__date">{{ dateLabel }}</span>
    </p>
  </div>
</template>

<style scoped>
.open-date-corner {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(0.85rem, env(safe-area-inset-bottom));
  z-index: 1;
  max-width: min(18rem, calc(100vw - 2rem));
  text-align: right;
}

.open-date-corner__row {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.4rem;
  margin: 0;
  color: var(--ink);
}

.open-date-corner__date {
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.25;
}

@media (max-width: 520px) {
  .open-date-corner {
    right: max(0.65rem, env(safe-area-inset-right));
    bottom: max(0.65rem, env(safe-area-inset-bottom));
  }

  .open-date-corner__date {
    font-size: 0.82rem;
  }
}
</style>
