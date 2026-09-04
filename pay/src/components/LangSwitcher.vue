<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { SUPPORTED_LOCALES } from '../i18n/supportedLocales';
import { mpopenAsset } from '../config/mpopenAssets';

const props = defineProps({
  lang: { type: String, default: 'en' },
});

const emit = defineEmits(['select']);

const open = ref(false);
const rootEl = ref(null);

const activeCode = computed(() => {
  const code = String(props.lang || 'en').toLowerCase();
  return SUPPORTED_LOCALES.some((item) => item.lang === code) ? code : 'en';
});

const triggerBg = computed(() =>
  mpopenAsset(`images/lang-selector/select-lang-btn-${activeCode.value}.png`),
);

function optionBg(code) {
  return mpopenAsset(`images/lang-selector/lang-${code}.png`);
}

function selectLang(code) {
  emit('select', code);
  open.value = false;
}

function toggle() {
  open.value = !open.value;
}

function onDocClick(e) {
  if (!rootEl.value?.contains(e.target)) open.value = false;
}

function syncDocumentDir(code) {
  const locale = code === 'ar' ? 'ar' : code;
  const dir = code === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = locale;
  document.documentElement.dir = dir;
  if (document.body) document.body.dir = dir;
}

onMounted(() => {
  syncDocumentDir(props.lang);
  document.addEventListener('click', onDocClick);
});

watch(
  () => props.lang,
  (code) => syncDocumentDir(code),
);

onUnmounted(() => {
  document.removeEventListener('click', onDocClick);
});
</script>

<template>
  <div
    ref="rootEl"
    class="legacy-lang-switcher"
    :class="`select-lang-btn-${activeCode}`"
    :style="{ backgroundImage: `url('${triggerBg}')` }"
    role="button"
    tabindex="0"
    :aria-label="activeCode"
    :aria-expanded="open"
    @click.stop="toggle"
    @keyup.enter="toggle"
  >
    <div v-show="open" class="lang-list" @click.stop>
      <button type="button" class="clicked-lang-btn" aria-label="close" @click="open = false"></button>
      <button
        v-for="item in SUPPORTED_LOCALES"
        :key="item.lang"
        type="button"
        :class="`lang-${item.lang}`"
        :title="item.label"
        :style="{ backgroundImage: `url('${optionBg(item.lang)}')` }"
        @click="selectLang(item.lang)"
      ></button>
    </div>
  </div>
</template>

<style scoped>
.legacy-lang-switcher {
  cursor: pointer;
  margin-top: 0.07rem !important;
  width: 1.61rem !important;
  height: 0.65rem !important;
  background-repeat: no-repeat !important;
  background-size: cover !important;
  background-position: 50% 50% !important;
  position: relative;
  flex-shrink: 0;
}

.lang-list {
  position: absolute;
  right: 0;
  top: 0;
  z-index: 99;
  width: 1.61rem;
  height: 4.3rem;
}

.clicked-lang-btn,
.lang-list > button {
  border: none;
  padding: 0;
  background-color: transparent;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: 50% 50%;
  cursor: pointer;
  display: block;
}

.clicked-lang-btn {
  position: absolute;
  left: 0;
  top: 0;
  width: 1.59rem;
  height: 0.56rem;
  background-image: url('/static/mpopen/images/lang-selector/clicked-lang-btn.png');
}

.lang-en,
.lang-de,
.lang-es,
.lang-fr,
.lang-pt,
.lang-ar,
.lang-ru {
  position: absolute;
  left: 1px;
  width: 1.56rem;
  height: 0.51rem;
}

.lang-en { top: 0.57rem; }
.lang-de { top: 1.08rem; }
.lang-es { top: 1.59rem; }
.lang-fr { top: 2.09rem; }
.lang-pt { top: 2.59rem; }
.lang-ar { top: 3.11rem; }
.lang-ru { top: 3.65rem; height: 0.48rem; }
</style>
