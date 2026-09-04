<script setup>
import { useI18n } from '../composables/useI18n';
import { useUiStore } from '../stores/ui';

defineProps({
  lang: { type: String, default: 'en' },
});

const { t } = useI18n();
const ui = useUiStore();
</script>

<template>
  <div class="left-part brand-aside">
    <div class="left-part-logo" aria-hidden="true"></div>
    <div class="left-part-name" aria-hidden="true"></div>
    <p class="left-desc">
      <span>{{ t('leftDesc1') }}</span>
      <span>{{ t('leftDesc2') }}</span>
    </p>
    <div class="left-charge-construction">
      <div role="button" tabindex="0" @click="ui.openFaq()" @keyup.enter="ui.openFaq()">
        <i></i>{{ t('faq') }}
      </div>
    </div>
  </div>
</template>
