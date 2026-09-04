<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useUiStore } from '../stores/ui';
import { useAppStore } from '../stores/app';
import { getFaqContent } from '../i18n/faqContent';
import { resolveLangCode } from '../i18n/supportedLocales';

const ui = useUiStore();
const app = useAppStore();
const { faqVisible } = storeToRefs(ui);

const faq = computed(() => getFaqContent(resolveLangCode(app.locale || 'en')));
</script>

<template>
  <div v-show="faqVisible" class="modal-overlay clickable">
    <div class="pop-bg" @click="ui.closeFaq()"></div>
    <div class="pop-container" role="dialog" aria-modal="true" aria-label="FAQ">
      <h3 class="pop-title">
        {{ faq.title }}
        <i @click="ui.closeFaq()"></i>
      </h3>
      <div class="pop-content">
        <div class="pop-construction">
          <div class="pop-faq-wrap">
            <div v-for="item in faq.list" :key="item.id" class="pop-faq-list">
              {{ item.ask }}
              <br />
              <div class="pop-answer">
                <p>{{ item.answer }}</p>
              </div>
            </div>
            <div class="pop-faq-list">{{ faq.last }}</div>
          </div>
        </div>
        <div class="pop-mask"></div>
      </div>
      <div class="pop-footer">
        <div class="pop-confirm-btn" role="button" tabindex="0" @click="ui.closeFaq()" @keyup.enter="ui.closeFaq()">
          {{ faq.ok }}
        </div>
      </div>
    </div>
  </div>
</template>
