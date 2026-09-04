<script setup>
import { usePackageStore } from '../stores/package';
import { useI18n } from '../composables/useI18n';
import { resolveChannelLogo } from '../config/assetFallbacks';

const pkgStore = usePackageStore();
const { t } = useI18n();

function select(id) {
  pkgStore.selectChannel(id);
}

function backgroundStyle(ch) {
  const url = resolveChannelLogo(ch);
  if (!url) return {};
  return { backgroundImage: `url(${url})` };
}

function showNameFallback(ch) {
  return !resolveChannelLogo(ch);
}
</script>

<template>
  <!-- 对齐旧站 SelectChannelFirstShop 渠道区 DOM -->
  <div class="common-part-wrapper channelTop">
    <div class="label">{{ t('channelLabel') }}</div>
    <div class="body">
      <div class="channel-list">
        <div
          v-for="ch in pkgStore.channels"
          :key="ch.id"
          class="channel-item"
          role="button"
          tabindex="0"
          @click="select(ch.id)"
          @keyup.enter="select(ch.id)"
        >
          <div
            class="channel-image"
            :style="backgroundStyle(ch)"
            :title="ch.name"
          >
            <span v-if="showNameFallback(ch)" class="channel-name-fallback">{{ ch.name }}</span>
          </div>
          <div
            v-show="ch.id === pkgStore.selectedChannelId"
            class="channel-chosen__active"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.channel-name-fallback {
  position: relative;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0 0.08rem;
  box-sizing: border-box;
  font-size: 0.22rem;
  font-weight: 700;
  color: #2a2118;
  text-align: center;
  word-break: break-word;
  line-height: 1.15;
}
</style>
