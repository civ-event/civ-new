<script setup>
import { usePackageStore } from '../stores/package';
import { useUiStore } from '../stores/ui';
import { useI18n } from '../composables/useI18n';
import { MPOPEN_IMAGES } from '../config/mpopenAssets';
import { resolvePackageIcon } from '../config/assetFallbacks';

defineProps({
  lang: { type: String, default: 'en' },
});

const pkgStore = usePackageStore();
const ui = useUiStore();
const { t } = useI18n();

function productBg(pkg) {
  const url = resolvePackageIcon(pkg);
  if (!url || !/^https?:\/\//.test(url)) {
    return { backgroundImage: `url("${MPOPEN_IMAGES.diamond}")` };
  }
  return { backgroundImage: `url("${url}")` };
}

function selectTier(tierKey) {
  pkgStore.selectTier(tierKey);
}
</script>

<template>
  <div class="common-part-wrapper productTop">
    <div class="label">
      <!-- 旧站：点 Offers 标题开 Help；右侧 FAQ 开 FAQ 弹层 -->
      <span class="label-custom label-custom-mc" role="button" tabindex="0" @click="ui.openHelp()" @keyup.enter="ui.openHelp()">
        {{ t('productLabel') }}<i class="diamond"></i>
      </span>
      <div class="charge-construction" role="button" tabindex="0" @click="ui.openFaq()" @keyup.enter="ui.openFaq()">
        <i></i>{{ t('faq') }}
      </div>
    </div>
    <div class="body">
      <p v-if="!pkgStore.selectedChannelId" class="offers-empty tip-uid-get">{{ t('selectChannelFirst') }}</p>
      <div v-else class="diamond-list-wrapper">
        <div
          v-for="pkg in pkgStore.visiblePackages"
          :key="pkg.tierKey"
          class="diamond-item"
          role="button"
          tabindex="0"
          @click="selectTier(pkg.tierKey)"
          @keyup.enter="selectTier(pkg.tierKey)"
        >
          <div class="diamond-bg">
            <div class="diamond-props">
              <div class="diamond-virtual_goods">
                {{ pkg.virtualGoods }}<i></i>
              </div>
              <div v-if="pkg.virtualGoodsReward" class="diamond-virtual_goods">
                +{{ pkg.virtualGoodsReward }}
              </div>
            </div>
            <div class="diamond-image" :style="productBg(pkg)"></div>
            <div class="diamond-bottom">
              <div class="diamond-now">
                <div>{{ pkg.label }} {{ pkg.currency }}</div>
              </div>
            </div>
          </div>
          <div
            v-show="pkg.tierKey === pkgStore.selectedTierKey"
            class="diamond-item__active"
          ></div>
          <!-- 旧站无券时始终挂 diamond-bonus（+5% 切图来自 CSS） -->
          <div class="diamond-bonus"></div>
        </div>
      </div>
    </div>
  </div>
</template>
