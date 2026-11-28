<script setup>
import { computed, ref, watch } from 'vue';

import FlipbookViewer from './components/FlipbookViewer.vue';
import FlipCountdown from './components/FlipCountdown.vue';
import PartyVideoModal from './components/PartyVideoModal.vue';
import TreeCanvas from './components/TreeCanvas.vue';
import TreeCue from './components/TreeCue.vue';
import { useCalendarPhase } from './composables/useCalendarPhase.js';
import { useFlipbookRoute } from './composables/useFlipbookRoute.js';
import { useOpenCountdown } from './composables/useOpenCountdown.js';
import { CALENDAR_YEAR, ENTRIES } from './content_manifest/manifest.js';
import { getMastheadCopy } from './content_manifest/masthead.js';
import { assetUrl } from './utils/assetUrl.js';

const NOT_YET_CUE_MS = 1100;
const PARTY_VIDEO_SRC = assetUrl('content/party_all_the_time.mp4');

const { phase, unlockedThroughDay, torontoDate } = useCalendarPhase(CALENDAR_YEAR);
const masthead = computed(() => getMastheadCopy(phase.value, unlockedThroughDay.value, torontoDate.value));
const isBeforeOpen = computed(() => phase.value === 'before');
const { parts: openCountdownParts } = useOpenCountdown(CALENDAR_YEAR, isBeforeOpen);

const notYetCue = ref(null);
const hoverCue = ref(null);
const isSceneUnavailable = ref(false);
const showPartyVideo = ref(false);
let cueId = 0;

function isUnlocked(entry) {
  return entry.day <= unlockedThroughDay.value;
}

const { routeIssueId, openIssue, closeIssue } = useFlipbookRoute();
const activeEntry = computed(() => {
  const entry = ENTRIES.find((candidate) => candidate.id === routeIssueId.value);
  return entry && isUnlocked(entry) ? entry : null;
});

// A shared link to an issue that hasn't unlocked yet (or doesn't exist) just lands on the tree.
watch(
  [routeIssueId, activeEntry],
  ([issueId, entry]) => {
    if (issueId && !entry) {
      closeIssue();
    }
  },
  { immediate: true },
);

// Party easter egg is landing-only — never share the screen with a flipbook.
watch(activeEntry, (entry) => {
  if (entry) {
    showPartyVideo.value = false;
  }
});

function openEntry(entry) {
  if (!isUnlocked(entry)) {
    return;
  }
  openIssue(entry.id);
}

function showNotYet(_entry, point) {
  cueId += 1;
  const id = cueId;
  notYetCue.value = { id, ...point };
  window.setTimeout(() => {
    if (notYetCue.value?.id === id) {
      notYetCue.value = null;
    }
  }, NOT_YET_CUE_MS);
}

function showHover(entry, point) {
  hoverCue.value = entry ? { text: entry.number, ...point } : null;
}
</script>

<template>
  <TreeCanvas
    :entries="ENTRIES"
    :unlocked-through-day="unlockedThroughDay"
    :is-paused="Boolean(activeEntry) || showPartyVideo"
    @open="openEntry"
    @locked="showNotYet"
    @hover="showHover"
    @unavailable="isSceneUnavailable = true"
  />

  <header class="hero">
    <h1>the blunt snowboard magazine advent calendar</h1>
    <p>{{ masthead.tagline }}</p>
    <p class="status">{{ masthead.status }}</p>
    <p v-if="masthead.today" class="today">{{ masthead.today }}</p>
    <p v-if="masthead.aside" class="aside">{{ masthead.aside }}</p>
  </header>

  <FlipCountdown v-if="isBeforeOpen" :parts="openCountdownParts" />

  <nav class="ornament-index" :class="{ 'is-visible': isSceneUnavailable }" aria-label="Ornaments">
    <ul>
      <li v-for="entry in ENTRIES" :key="entry.day">
        <button type="button" :disabled="!isUnlocked(entry)" @click="openEntry(entry)">
          December {{ entry.day }}: {{ entry.title }}
        </button>
      </li>
    </ul>
  </nav>

  <TreeCue v-if="notYetCue" :key="notYetCue.id" text="not yet" :x="notYetCue.x" :y="notYetCue.y" is-fading />
  <TreeCue v-else-if="hoverCue && !activeEntry" :text="hoverCue.text" :x="hoverCue.x" :y="hoverCue.y" />

  <p v-if="!activeEntry" class="made-by">
    <button type="button" class="made-by__head" aria-label="Play party video" @click="showPartyVideo = true">
      <img :src="assetUrl('content/mark_head.png')" alt="" />
    </button>
    <span>
      made with love by
      <a href="https://wetsandwich.com/" target="_blank" rel="noopener noreferrer">mark</a>
    </span>
  </p>

  <PartyVideoModal
    v-if="!activeEntry"
    :open="showPartyVideo"
    :src="PARTY_VIDEO_SRC"
    @close="showPartyVideo = false"
  />

  <FlipbookViewer v-if="activeEntry" :key="activeEntry.id" :entry="activeEntry" @close="closeIssue" />
</template>

<style scoped>
.hero {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
  padding: max(3.5vh, env(safe-area-inset-top)) 4vw 0;
  pointer-events: none;
}

h1 {
  margin: 0;
  color: var(--neon-pink);
  font-size: min(max(6.4vw, 1.9rem), 8.5vh);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 0.95;
}

p {
  margin: 0.7em 0 0;
  max-width: 34ch;
  color: var(--ink-soft);
  font-size: clamp(0.95rem, 1.25vw, 1.15rem);
  line-height: 1.35;
}

@media (max-width: 520px) {
  .hero {
    padding-top: max(2.4vh, env(safe-area-inset-top));
  }

  h1 {
    font-size: clamp(1.55rem, 7.4vw, 2rem);
  }

  p {
    margin-top: 0.55em;
    max-width: 32ch;
    font-size: 0.92rem;
  }

  .status {
    margin-top: 0.45em;
  }
}

.status {
  margin-top: 0.6em;
  color: var(--ink);
  font-weight: 700;
}

.today {
  margin-top: 0.3em;
  color: var(--ink);
  font-weight: 700;
}

.aside {
  margin-top: 0.3em;
  font-size: clamp(0.85rem, 1.05vw, 1rem);
}

/* Keyboard / assistive path to the same ornaments: hidden until focused, shown if WebGL fails. */
.ornament-index:not(:focus-within, .is-visible) {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.ornament-index {
  position: fixed;
  left: 4vw;
  bottom: 3vh;
  z-index: 2;
  max-height: 50vh;
  overflow-y: auto;
  padding: 0.75rem 1rem;
  background: var(--ground);
  border: 1px solid var(--ink);
}

.ornament-index ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.ornament-index button {
  padding: 0.2rem 0;
  border: 0;
  background: none;
  font-size: 0.85rem;
  text-align: left;
  cursor: pointer;
}

.ornament-index button:disabled {
  color: var(--ink-soft);
  opacity: 0.55;
  cursor: default;
}

.made-by {
  position: fixed;
  left: max(1rem, env(safe-area-inset-left));
  bottom: max(0.85rem, env(safe-area-inset-bottom));
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0;
  color: var(--neon-pink);
  font-size: 0.85rem;
  font-weight: 200;
  letter-spacing: 0.01em;
}

.made-by__head {
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  line-height: 0;
}

.made-by__head img {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 20%;
}

.made-by a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.made-by a:hover,
.made-by a:focus-visible {
  text-decoration-thickness: 2px;
}
</style>
