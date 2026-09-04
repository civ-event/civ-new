<script setup>
import { useI18n } from '../composables/useI18n';
import { useAddToHomeScreen } from '../composables/useAddToHomeScreen';

const { t } = useI18n();
const { visible, iosHintOpen, install, closeIosHint } = useAddToHomeScreen();
</script>

<template>
  <!-- 对齐旧站 AddToHomeScreen：挂在 content-wrapper 下，吃 mobile-add-button 绝对定位 -->
  <div v-if="visible" class="add-to-screen-chrome">
    <button type="button" class="mobile-add-button a2hs-btn" @click="install">
      {{ t('addToHomeScreen') }}
    </button>
  </div>

  <div v-if="iosHintOpen" class="a2hs-hint-mask" @click.self="closeIosHint">
    <div class="a2hs-hint-panel" role="dialog" aria-modal="true">
      <p>{{ t('addToHomeIosHint') }}</p>
      <button type="button" class="a2hs-hint-ok" @click="closeIosHint">
        {{ t('addToHomeClose') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.a2hs-hint-mask {
  position: fixed;
  inset: 0;
  z-index: 400;
  background: rgba(0, 0, 0, 0.55);
  display: grid;
  place-items: center;
  padding: 24px;
}

.a2hs-hint-panel {
  width: min(100%, 320px);
  padding: 20px 16px;
  border-radius: 12px;
  background: #1a2140;
  color: #f0f2ff;
  text-align: center;
  border: 1px solid rgba(245, 184, 76, 0.35);
}

.a2hs-hint-panel p {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.5;
}

.a2hs-hint-ok {
  min-width: 120px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 8px;
  background: #f5b84c;
  color: #1a1208;
  font-weight: 700;
  cursor: pointer;
}
</style>
