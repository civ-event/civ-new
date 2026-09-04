<script setup>
import { computed, onMounted, onUnmounted, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUiStore } from '../stores/ui';
import { useAppStore } from '../stores/app';
import { resolveLangCode } from '../i18n/supportedLocales';
import {
  getDisplayCouponUrl1,
  signInLotteryEventLink,
} from '../config/payLinks';
import {
  setSignInLotteryCookie,
  shouldShowSignInLottery,
} from '../utils/cookies';

/** 旧站 CSS 有背景图的语种（无 ar，缺省回退 en） */
const BG_LANGS = new Set(['en', 'de', 'es', 'fr', 'pt', 'ru', 'zh']);

const ui = useUiStore();
const app = useAppStore();
const { signInLotteryVisible } = storeToRefs(ui);

const langCode = computed(() => resolveLangCode(app.locale || 'en'));
const bgLang = computed(() => (BG_LANGS.has(langCode.value) ? langCode.value : 'en'));
const goLang = computed(() => langCode.value);
const eventHref = computed(() => signInLotteryEventLink(langCode.value));

function tryOpen() {
  const base = getDisplayCouponUrl1();
  if (!base) return;
  if (!shouldShowSignInLottery()) return;
  ui.openSignInLottery();
  setSignInLotteryCookie();
}

function close() {
  ui.closeSignInLottery();
}

function lockScroll(lock) {
  document.body.style.overflow = lock ? 'hidden' : '';
}

watch(signInLotteryVisible, (v) => lockScroll(Boolean(v)));

onMounted(() => {
  tryOpen();
});

onUnmounted(() => {
  lockScroll(false);
});
</script>

<template>
  <!-- 对齐旧站 SIGN IN LOTTERY：进页导流，关弹窗不影响充值主流程 -->
  <Transition name="sign-in-lottery-slide-fade">
    <div
      v-show="signInLotteryVisible"
      class="modal-overlay clickable"
      role="dialog"
      aria-modal="true"
      aria-label="Sign-in lottery"
    >
      <div class="sign-in-lottery-pop-bg" @click="close"></div>
      <div class="sign-in-lottery-container">
        <div
          class="sign-in-lottery-content"
          :class="`sign-in-lottery-bg-${bgLang}`"
        >
          <a
            v-if="eventHref"
            :href="eventHref"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div
              class="sign-in-lottery-go-btn"
              :class="`sign-in-lottery-go-btn-${goLang}`"
            ></div>
          </a>
        </div>
        <div
          class="sign-in-lottery-close-btn"
          role="button"
          tabindex="0"
          aria-label="Close"
          @click="close"
          @keyup.enter="close"
        ></div>
      </div>
    </div>
  </Transition>
</template>
