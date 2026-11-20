<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  open: { type: Boolean, required: true },
  src: { type: String, required: true },
});

const emit = defineEmits(['close']);

const videoEl = ref(null);

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen && videoEl.value) {
      videoEl.value.pause();
      videoEl.value.currentTime = 0;
    }
  },
);

watch(videoEl, (el) => {
  if (el) {
    el.play().catch(() => {
      // Autoplay with sound can be blocked; leave the player open for a manual play.
    });
  }
});

function close() {
  if (videoEl.value) {
    videoEl.value.pause();
    videoEl.value.currentTime = 0;
  }
  emit('close');
}
</script>

<template>
  <Teleport to="body">
    <Transition name="egg-fade">
      <div v-if="open" class="egg-backdrop" @click.self="close">
        <div class="egg-player" role="dialog" aria-modal="true" aria-label="Party video">
          <button type="button" class="egg-player__close" aria-label="Close" @click="close">
            &times;
          </button>
          <video
            ref="videoEl"
            class="egg-player__video"
            :src="src"
            autoplay
            loop
            playsinline
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.egg-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.8);
}

.egg-player {
  position: relative;
  width: 90%;
  max-width: 480px;
  border-radius: 10px;
  overflow: hidden;
  background: #000;
}

.egg-player__video {
  display: block;
  width: 100%;
}

.egg-player__close {
  position: absolute;
  top: 6px;
  right: 8px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  font-size: 1.4rem;
  line-height: 1;
  cursor: pointer;
}

.egg-player__close:hover,
.egg-player__close:focus-visible {
  background: rgba(0, 0, 0, 0.8);
}

.egg-fade-enter-active,
.egg-fade-leave-active {
  transition: opacity 0.25s ease;
}

.egg-fade-enter-from,
.egg-fade-leave-to {
  opacity: 0;
}
</style>
