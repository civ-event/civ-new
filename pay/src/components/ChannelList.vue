<script setup>
import { onMounted, reactive, watch } from 'vue';
import { usePackageStore } from '../stores/package';
import { useI18n } from '../composables/useI18n';

const pkgStore = usePackageStore();
const { t } = useI18n();

/** logo 探测结果：ok 才设 background，避免 403 背景图再打一次请求 */
const logoOk = reactive({});
const logoBroken = reactive({});
const probing = reactive({});

function select(id) {
  pkgStore.selectChannel(id);
}

function normalizeLogo(logo) {
  if (!logo || typeof logo !== 'string') return '';
  const trimmed = logo.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  return trimmed;
}

function hasLogoUrl(logo) {
  const url = normalizeLogo(logo);
  return Boolean(url) && /^(https?:)?\/\//i.test(url);
}

function probeLogo(logo) {
  const url = normalizeLogo(logo);
  if (!hasLogoUrl(url) || logoOk[url] || logoBroken[url] || probing[url]) return;
  probing[url] = true;
  const img = new Image();
  img.onload = () => {
    logoOk[url] = true;
    delete probing[url];
  };
  img.onerror = () => {
    logoBroken[url] = true;
    delete probing[url];
  };
  img.src = url;
}

function backgroundStyle(logo) {
  const url = normalizeLogo(logo);
  if (!hasLogoUrl(url) || !logoOk[url]) return {};
  return { backgroundImage: `url(${url})` };
}

function showNameFallback(ch) {
  const url = normalizeLogo(ch.logo);
  return !hasLogoUrl(url) || Boolean(logoBroken[url]) || !logoOk[url];
}

function probeAll() {
  pkgStore.channels.forEach((ch) => probeLogo(ch.logo));
}

onMounted(probeAll);
watch(() => pkgStore.channels, probeAll, { deep: true });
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
            :style="backgroundStyle(ch.logo)"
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
