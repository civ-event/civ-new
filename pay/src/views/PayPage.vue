<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useBootstrap } from '../composables/useBootstrap';
import { useUserStore } from '../stores/user';
import { useUiStore } from '../stores/ui';
import { usePackageStore } from '../stores/package';
import AppLoading from '../components/AppLoading.vue';
import AppToast from '../components/AppToast.vue';
import RoleLoginPanel from '../components/RoleLoginPanel.vue';
import ChannelList from '../components/ChannelList.vue';
import PackageGrid from '../components/PackageGrid.vue';
import PayBar from '../components/PayBar.vue';
import CashierModal from '../components/CashierModal.vue';
import CookieConsent from '../components/CookieConsent.vue';
import LangSwitcher from '../components/LangSwitcher.vue';
import AddToHomeScreen from '../components/AddToHomeScreen.vue';
import BrandAside from '../components/BrandAside.vue';
import PayCarousel from '../components/PayCarousel.vue';
import FaqModal from '../components/FaqModal.vue';
import HelpModal from '../components/HelpModal.vue';
import SignInLotteryModal from '../components/SignInLotteryModal.vue';
import { usePay } from '../composables/usePay';
import { useLangSwitch } from '../composables/useLangSwitch';
import { useMpopenRem } from '../composables/useMpopenRem';
import { useMpopenLegacyCss } from '../composables/useMpopenLegacyCss';
import { useI18n } from '../composables/useI18n';
import {
  PRIVACY_POLICY_URL,
  TERMS_URL,
  PRIVACY_SETTINGS_URL,
} from '../config/mpopenLinks';

const { urlParams, ready, error, inputRoleId, login, logout } = useBootstrap();
const { applyLang } = useLangSwitch(urlParams);
const { submitPay } = usePay(urlParams);
const userStore = useUserStore();
const ui = useUiStore();
const pkgStore = usePackageStore();
const { loginError } = storeToRefs(userStore);
const { t } = useI18n();

useMpopenRem();
useMpopenLegacyCss();

const pageDir = computed(() => (urlParams.value.locale === 'ar' || urlParams.value.lang === 'ar' ? 'rtl' : 'ltr'));
const checkout = computed(() => pkgStore.checkoutPrice);
const canPay = computed(() =>
  userStore.isLoggedIn &&
  Boolean(pkgStore.selectedChannelId) &&
  Boolean(pkgStore.selectedTierKey),
);
</script>

<template>
  <AppLoading :visible="ui.loading || !ready" />
  <AppToast />
  <FaqModal />
  <HelpModal />
  <SignInLotteryModal v-if="ready" />

  <!-- pay-website-box：旧站背景挂载点（slimvue 根节点） -->
  <div v-if="ready" class="pay-website-box" :dir="pageDir">
    <div class="shopping-wrapper pay-page">
      <div class="content-wrapper">
        <!-- 对齐旧站 Wap.vue：Cookie / 加桌在 content-wrapper 内 -->
        <CookieConsent />
        <AddToHomeScreen />

        <div class="wap-head">
          <div class="page-title">
            {{ t('topUpCenter') }}
            <span class="head_tips">{{ t('availableOnMobile') }}<i></i></span>
          </div>
        </div>

        <div class="content-center-bg">
          <div class="content-center content-center__main pay-layout">
            <BrandAside :lang="urlParams.lang" />

            <div class="right-part shop-main">
              <div class="select-lang-part-wrapper">
                <div class="select-lang-left"></div>
                <LangSwitcher :lang="urlParams.lang" @select="applyLang" />
              </div>

              <p v-if="error" class="err-banner">{{ error }}</p>

              <RoleLoginPanel
                v-model="inputRoleId"
                :login-error="loginError"
                @login="login"
                @logout="logout"
              />
              <PayCarousel :lang="urlParams.lang" />
              <ChannelList />
              <PackageGrid :lang="urlParams.lang" />

              <div class="common-part-wrapper desktop-total">
                <div class="label">
                  <div class="total">{{ t('totalLabel') }}</div>
                </div>
                <div class="body">
                  <div id="total-price" class="total-price is-vue3-visible">
                    <div class="now-price">{{ checkout.price }} {{ checkout.currency }}</div>
                  </div>
                </div>
              </div>

              <div
                class="shop-btn is-vue3-visible"
                :class="{ 'shop-btn-active': canPay }"
                role="button"
                tabindex="0"
                @click="canPay && submitPay()"
                @keyup.enter="canPay && submitPay()"
              >
                <span class="click-btn">{{ t('payNow') }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="pc-footer">
          <div class="pc-footer-logo"></div>
          <div class="pc-footer-text">
            <span>
              <a :href="PRIVACY_POLICY_URL" target="_blank" rel="noopener noreferrer">{{ t('privacyPolicy') }}</a>
              |
              <a :href="TERMS_URL" target="_blank" rel="noopener noreferrer">{{ t('termsOfService') }}</a>
              |
              <a :href="PRIVACY_SETTINGS_URL" target="_blank" rel="noopener noreferrer">{{ t('privacySettings') }}</a>
            </span>
            <span>{{ t('gameLimit') }}</span>
            <span>{{ t('iconOwner') }}</span>
          </div>
        </div>

        <PayBar @pay="submitPay" />

        <CashierModal
          :visible="ui.cashier.visible"
          :title="ui.cashier.title"
          :url="ui.cashier.url"
        />
      </div>
    </div>
  </div>
</template>
