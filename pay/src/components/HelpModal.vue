<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useUiStore } from '../stores/ui';
import { useAppStore } from '../stores/app';
import { getFaqContent } from '../i18n/faqContent';
import { resolveLangCode } from '../i18n/supportedLocales';
import { mpopenAsset } from '../config/mpopenAssets';

const ui = useUiStore();
const app = useAppStore();
const { helpVisible } = storeToRefs(ui);
const helpImage = mpopenAsset('images/use-diamond1.png');
const faq = computed(() => getFaqContent(resolveLangCode(app.locale || 'en')));
</script>

<template>
  <div v-show="helpVisible" class="modal-overlay clickable">
    <div class="help-pop-bg" @click="ui.closeHelp()"></div>
    <div class="help-pop-container" role="dialog" aria-modal="true" aria-label="Help">
      <div class="help-pop-title">
        {{ faq.helpTitle }}
        <i @click="ui.closeHelp()"></i>
      </div>
      <div class="help-pop-content">
        <div class="help-pop-description">{{ faq.helpDesc }}</div>
        <div class="carousel help-image-wrap">
          <img class="help-image" :src="helpImage" alt="" />
        </div>
      </div>
      <div class="help-pop-footer">
        <div class="help-pop-confirm-btn" role="button" tabindex="0" @click="ui.closeHelp()" @keyup.enter="ui.closeHelp()">
          {{ faq.helpOk }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.help-image-wrap {
  display: flex;
  justify-content: center;
  margin-top: 0.2rem;
}
.help-image {
  max-width: 100%;
  height: auto;
  display: block;
}
</style>
