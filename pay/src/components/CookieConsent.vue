<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '../composables/useI18n';
import { PRIVACY_POLICY_URL } from '../config/mpopenLinks';
import {
  COOKIE_CONSENT_NAME,
  VISITOR_ID_COOKIE,
  ROLE_ID_COOKIE,
  getCookie,
  setCookie,
  isCookieConsentAllowed,
  generateVisitorId,
  setSignInLotteryCookie,
} from '../utils/cookies';
import { useUserStore } from '../stores/user';

const { t } = useI18n();
const userStore = useUserStore();
const visible = ref(false);

function accept() {
  setCookie(COOKIE_CONSENT_NAME, 'true');
  let visitorId = getCookie(VISITOR_ID_COOKIE);
  if (!visitorId) {
    visitorId = generateVisitorId();
  }
  setCookie(VISITOR_ID_COOKIE, visitorId);

  // 已登录则按旧站：同意后写入 role_id
  if (userStore.role?.role_id) {
    setCookie(ROLE_ID_COOKIE, userStore.role.role_id);
  }
  // 对齐旧站 Cookieconsent：同意时写入导流弹窗频控 cookie
  setSignInLotteryCookie();

  visible.value = false;
  document.body.classList.remove('cookie-pending');
  window.dispatchEvent(new CustomEvent('mpopen-cookie-accepted'));
}

onMounted(() => {
  // URL visit_id → visitor_id（旧站逻辑）
  const visitId = new URLSearchParams(window.location.search).get('visit_id');
  if (visitId) {
    setCookie(VISITOR_ID_COOKIE, visitId);
  }

  if (isCookieConsentAllowed()) {
    // 续期
    setCookie(COOKIE_CONSENT_NAME, 'true');
    return;
  }
  visible.value = true;
  document.body.classList.add('cookie-pending');
});

onUnmounted(() => {
  document.body.classList.remove('cookie-pending');
});
</script>

<template>
  <div v-if="visible" class="cookie-consent-container" role="dialog" aria-label="Cookie consent">
    <div class="cookie-consent-modal">
      <div class="cookie-consent-desc">
        <p>
          {{ t('cookieMessage') }}
          <a :href="PRIVACY_POLICY_URL" target="_blank" rel="noopener noreferrer">{{ t('privacyPolicy') }}</a>.
        </p>
      </div>
      <div class="cookie-consent-actions">
        <div class="accept-button" role="button" tabindex="0" @click="accept" @keyup.enter="accept">
          {{ t('cookieAccept') }}
        </div>
      </div>
    </div>
  </div>
</template>
