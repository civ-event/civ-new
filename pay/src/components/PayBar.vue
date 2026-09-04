<script setup>
import { computed } from 'vue';
import { usePackageStore } from '../stores/package';
import { useUserStore } from '../stores/user';
import { useI18n } from '../composables/useI18n';

const emit = defineEmits(['pay']);
const pkgStore = usePackageStore();
const userStore = useUserStore();
const { t } = useI18n();
const checkout = computed(() => pkgStore.checkoutPrice);
const canPay = computed(() =>
  userStore.isLoggedIn &&
  Boolean(pkgStore.selectedChannelId) &&
  Boolean(pkgStore.selectedTierKey),
);

function onPay() {
  if (!canPay.value) return;
  emit('pay');
}
</script>

<template>
  <!-- 对齐旧站 Wap.vue mobile-footer DOM，交给 mainMax940.css -->
  <div class="mobile-footer-wrapper">
    <div class="common-part">
      <div class="mobile-total-price">
        <div class="mobile-now-price">{{ checkout.price }} {{ checkout.currency }}</div>
      </div>
      <div
        class="mobile-click-btn"
        :class="{ 'is-pay-disabled': !canPay }"
        role="button"
        tabindex="0"
        @click="onPay"
        @keyup.enter="onPay"
      >
        {{ t('payNow') }}
      </div>
    </div>
  </div>
</template>
