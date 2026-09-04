<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { mpopenBanner } from '../config/mpopenAssets';
import { bannerLinkFor } from '../config/payLinks';

const props = defineProps({
  lang: { type: String, default: 'en' },
  interval: { type: Number, default: 5000 },
});

const SLIDE_NAMES = ['banner1.png', 'banner2.png'];

const slides = computed(() =>
  SLIDE_NAMES.map((name, i) => ({
    name,
    src: mpopenBanner(props.lang, name),
    link: bannerLinkFor(props.lang, i),
    type: i === 1 ? 'dailyBundle' : 'normal',
  })),
);

const index = ref(0);
const paused = ref(false);
let timer = null;

function next() {
  if (!slides.value.length) return;
  index.value = (index.value + 1) % slides.value.length;
}

function prev() {
  if (!slides.value.length) return;
  index.value = (index.value - 1 + slides.value.length) % slides.value.length;
}

function go(i) {
  index.value = i;
}

function onSlideClick(slide) {
  // dailyBundle 活动开关关闭：仅 banner1 外链
  if (slide.link) {
    window.open(slide.link, '_blank', 'noopener,noreferrer');
  }
}

function startTimer() {
  clearTimer();
  if (slides.value.length <= 1) return;
  timer = window.setInterval(() => {
    if (!paused.value) next();
  }, props.interval);
}

function clearTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

onMounted(startTimer);
onUnmounted(clearTimer);
watch(() => props.lang, () => {
  index.value = 0;
  startTimer();
});
</script>

<template>
  <div
    v-if="slides.length"
    class="carousel-part-wrapper"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <div class="carousel-container">
      <div
        class="carousel-wrapper"
        :style="{ transform: `translateX(-${index * 100}%)` }"
      >
        <div
          v-for="slide in slides"
          :key="slide.name"
          class="carousel-slide"
          :class="{ 'is-clickable': Boolean(slide.link) }"
          @click="onSlideClick(slide)"
        >
          <img :src="slide.src" :alt="slide.name" />
        </div>
      </div>
      <div v-if="slides.length > 1" class="carousel-indicators">
        <span
          v-for="(slide, i) in slides"
          :key="slide.name"
          class="carousel-indicator-dot"
          :class="{ active: index === i }"
          @click="go(i)"
        />
      </div>
      <button v-if="slides.length > 1" type="button" class="carousel-btn prev" @click="prev">&lt;</button>
      <button v-if="slides.length > 1" type="button" class="carousel-btn next" @click="next">&gt;</button>
    </div>
  </div>
</template>

<style scoped>
.carousel-slide.is-clickable {
  cursor: pointer;
}
</style>
