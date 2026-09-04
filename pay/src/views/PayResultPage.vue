<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { parsePayUrlParams, buildPayUrlQuery } from '../utils/urlParams';
import { useAppStore } from '../stores/app';
import { useI18n } from '../composables/useI18n';
import { useLangSwitch } from '../composables/useLangSwitch';
import LangSwitcher from '../components/LangSwitcher.vue';

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();
const { t } = useI18n();
const { applyLang } = useLangSwitch();

const orderId = computed(() => String(route.query.oid || sessionStorage.getItem('last_order_id') || ''));
const lang = computed(() => String(route.query.lang || 'en'));

onMounted(() => {
  appStore.setLocale(parsePayUrlParams(window.location.search).locale);
});

function backToPay() {
  router.push({
    name: 'pay',
    query: buildPayUrlQuery(parsePayUrlParams()),
  });
}
</script>

<template>
  <LangSwitcher :lang="lang" @select="applyLang" />
  <div class="page">
    <div class="card">
      <div class="icon">✓</div>
      <h1>{{ t('payResultTitle') }}</h1>
      <p class="success">{{ t('payResultSuccess') }}</p>
      <div v-if="orderId" class="oid">
        <span class="label">{{ t('payResultOrderId') }}</span>
        <span class="value">{{ orderId }}</span>
      </div>
      <p class="hint">{{ t('payResultHint') }}</p>
      <button type="button" class="btn" @click="backToPay">{{ t('backToTopUp') }}</button>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh; padding: 24px 16px; background: #f5f6fa;
  display: grid; place-items: center;
}
.card {
  width: min(100%, 480px); background: #fff; border-radius: 16px;
  padding: 32px 24px; text-align: center; box-shadow: 0 8px 24px rgba(0,0,0,.06);
}
.icon {
  width: 56px; height: 56px; margin: 0 auto 16px; border-radius: 50%;
  background: #ecfdf3; color: #16a34a; font-size: 28px; font-weight: 700;
  display: grid; place-items: center;
}
h1 { margin: 0 0 8px; font-size: 22px; }
.success { margin: 0 0 20px; color: #16a34a; font-weight: 600; }
.oid {
  margin-bottom: 16px; padding: 12px; background: #f8fafc; border-radius: 10px;
  word-break: break-all;
}
.label { display: block; font-size: 12px; color: #888; margin-bottom: 4px; }
.value { font-size: 14px; font-weight: 600; }
.hint { margin: 0 0 24px; font-size: 13px; color: #999; line-height: 1.5; }
.btn {
  width: 100%; height: 44px; border: none; border-radius: 10px; cursor: pointer;
  background: linear-gradient(135deg, #ffb347, #ff7a18); color: #fff;
  font-size: 16px; font-weight: 700;
}
</style>
