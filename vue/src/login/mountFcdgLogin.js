/**
 * 以 Vue2 独立实例挂载老项目公共登录组件 fcdg-login-reg
 * （@oasis-games/front-components-tapzen-net）
 */
import Vue from 'vue2';
import LoginReg from '@oasis-games/front-components-tapzen-net/src/components/LoginReg.vue';

let componentRegistered = false;

function ensureComponent() {
  if (componentRegistered) return;
  Vue.component('fcdg-login-reg', LoginReg);
  componentRegistered = true;
}

/**
 * @param {HTMLElement} el
 * @param {{
 *   options: Record<string, unknown>,
 *   onClose: () => void,
 *   onSuccess: (payload: unknown) => void,
 * }} handlers
 * @returns {() => void} destroy
 */
export function mountFcdgLogin(el, { options, onClose, onSuccess }) {
  ensureComponent();

  el.innerHTML = '';
  const host = document.createElement('div');
  el.appendChild(host);

  const vm = new Vue({
    data() {
      return {
        options,
        dialogVisible: true,
      };
    },
    methods: {
      handleClose() {
        onClose?.();
      },
      handleLogin(payload) {
        onSuccess?.(payload);
      },
    },
    render(h) {
      return h('fcdg-login-reg', {
        props: {
          options: this.options,
          dialogVisible: this.dialogVisible,
        },
        on: {
          close: this.handleClose,
          loginCallBack: this.handleLogin,
        },
      });
    },
  });

  vm.$mount(host);

  return () => {
    const mountedRoot = vm.$el;
    try {
      vm.$destroy();
    } catch {
      // ignore
    }
    if (mountedRoot?.parentNode) {
      mountedRoot.parentNode.removeChild(mountedRoot);
    } else if (host.parentNode) {
      host.parentNode.removeChild(host);
    }
    el.innerHTML = '';
  };
}
