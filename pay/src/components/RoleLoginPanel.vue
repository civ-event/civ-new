<script setup>
import { computed, ref } from 'vue';
import { useUserStore } from '../stores/user';
import { useI18n } from '../composables/useI18n';

const props = defineProps({
  modelValue: { type: String, default: '' },
  loginError: { type: String, default: '' },
});
const emit = defineEmits(['update:modelValue', 'login', 'logout']);

const userStore = useUserStore();
const { t } = useI18n();
const tooltipOpen = ref(false);

function openTooltip() {
  tooltipOpen.value = true;
}

function closeTooltip() {
  tooltipOpen.value = false;
}

const errorText = computed(() => {
  if (props.loginError === 'ROLE_NOT_FOUND') return t('roleNotFound');
  if (props.loginError === 'LOGIN_FAILED') return t('loginFailed');
  return props.loginError;
});
const hasInput = computed(() => Boolean(String(props.modelValue || '').trim()));
const isError = computed(() => Boolean(props.loginError));
</script>

<template>
  <!-- 已登录 -->
  <div v-if="userStore.isLoggedIn" class="common-part-wrapper wrapper">
    <div class="label"></div>
    <div class="body">
      <div class="login-status__login">
        <div class="avatar">
          <img v-if="userStore.role?.avatar_url" :src="userStore.role.avatar_url" alt="" />
        </div>
        <div class="user-info">
          <div class="row-1">
            <div class="name">{{ userStore.displayName }}</div>
            <div class="toggle" role="button" tabindex="0" @click="emit('logout')" @keyup.enter="emit('logout')">
              <i></i>{{ t('switchAccount') }}
            </div>
          </div>
          <div class="row-2">
            <div class="level display-inline">
              {{ t('roleLevel') }}{{ userStore.role?.role_level ?? 0 }}
            </div>
            <div class="server display-inline">
              {{ t('roleServer') }}{{ userStore.role?.server_name ?? '' }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 未登录 -->
  <div v-else class="common-part-wrapper wrapper">
    <div class="label">{{ t('gameId') }}</div>
    <div class="body" id="roleIdInput">
      <div class="login-status__not-login">
        <div class="login-input-wrapper" :class="{ 'input-wrapper-red': isError }">
          <input
            :value="modelValue"
            type="text"
            inputmode="numeric"
            :placeholder="t('gameIdPlaceholder')"
            @input="emit('update:modelValue', $event.target.value)"
            @keyup.enter="emit('login')"
          />
          <div class="login-tips">
            <!-- 仅图标打开；遮罩单独关，避免冒泡到父级又被打开 -->
            <i
              :class="isError ? 'login-box-icon-red' : 'login-box-icon'"
              role="button"
              tabindex="0"
              aria-label="How to find Game ID"
              @click.stop="openTooltip"
              @keyup.enter.stop="openTooltip"
            ></i>
          </div>
        </div>
        <div
          class="btn-login"
          :class="{ active: hasInput }"
          role="button"
          tabindex="0"
          @click="hasInput && emit('login')"
          @keyup.enter="hasInput && emit('login')"
        >
          {{ t('login') }}
        </div>
      </div>
      <!-- 旧站 loginInputTip 默认空，仅错误时展示 -->
      <div v-if="isError" class="tip-uid-get-red">{{ errorText }}</div>
    </div>
  </div>

  <!-- Teleport 到 body，避免被登录区 overflow/点击冒泡影响 -->
  <Teleport to="body">
    <div
      v-if="tooltipOpen"
      class="tooltip-backgroud"
      role="dialog"
      aria-modal="true"
      aria-label="How to find Game ID"
      @click="closeTooltip"
    >
      <div class="login-box-tooltip" @click.stop="closeTooltip">
        <div class="login-box-tooltip-image"></div>
      </div>
    </div>
  </Teleport>
</template>
