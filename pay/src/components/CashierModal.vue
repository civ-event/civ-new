<script setup>
import { watch, onBeforeUnmount } from 'vue';
import { useUiStore } from '../stores/ui';
import { usePayResultNavigation } from '../composables/usePayResultNavigation';

const props = defineProps({
  visible: Boolean,
  title: { type: String, default: 'Payment' },
  url: { type: String, default: '' },
});
const ui = useUiStore();
const { goToResult } = usePayResultNavigation();

function onCashierMessage(event) {
  if (event.origin !== window.location.origin) return;
  const data = event.data;
  if (!data || data.type !== 'mock_cashier_done') return;

  const orderId = data.oid || sessionStorage.getItem('last_order_id') || '';
  ui.closeCashier();
  if (orderId) {
    sessionStorage.setItem('last_order_id', orderId);
    goToResult(orderId);
  }
}

function bindMessageListener(visible) {
  if (visible) {
    window.addEventListener('message', onCashierMessage);
  } else {
    window.removeEventListener('message', onCashierMessage);
  }
}

watch(() => props.visible, bindMessageListener, { immediate: true });
onBeforeUnmount(() => window.removeEventListener('message', onCashierMessage));
</script>

<template>
  <!-- 结构贴近旧站 web-payment-pop，尺寸仍用渠道页可用默认 -->
  <div
    v-if="visible"
    class="web-payment-pop webpay-other"
    :style="{ display: 'flex' }"
  >
    <div class="web-payment-pop-warp-iframe cashier-panel">
      <div class="web-payment-pop-title">
        {{ title }}
        <i class="web-payment-pop-close" @click="ui.closeCashier()"></i>
      </div>
      <iframe v-if="url" class="cashier-frame" :src="url" title="cashier" frameborder="0"></iframe>
    </div>
  </div>
</template>

<style scoped>
.web-payment-pop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.55);
  pointer-events: auto;
}
.cashier-panel {
  width: min(100vw - 24px, 820px);
  height: min(88vh, 560px);
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 8px;
}
.cashier-frame {
  flex: 1;
  width: 100%;
  border: none;
  background: #f8fafc;
}
</style>
