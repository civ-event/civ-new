<script setup>
import { computed } from 'vue';
import { useI18n } from '../composables/useI18n';
import { getFaqUrl } from '../config/mpopenLinks';

const props = defineProps({
  lang: { type: String, default: 'en' },
});

const { t } = useI18n();
const faqUrl = computed(() => getFaqUrl(props.lang));
</script>

<template>
  <a
    class="faq-link"
    :href="faqUrl"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span class="faq-icon" aria-hidden="true">!</span>
    {{ t('faq') }}
  </a>
</template>
