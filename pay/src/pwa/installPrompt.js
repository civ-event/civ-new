/** 全局单例：尽早监听 beforeinstallprompt，避免 Vue 挂载前丢失事件 */
let deferredPrompt = null;
const listeners = new Set();

function notify() {
  listeners.forEach((cb) => cb(deferredPrompt));
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    notify();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    notify();
  });
}

export function getDeferredInstallPrompt() {
  return deferredPrompt;
}

export function onInstallPromptChange(callback) {
  listeners.add(callback);
  callback(deferredPrompt);
  return () => listeners.delete(callback);
}

/** @returns {Promise<'accepted'|'dismissed'|'unavailable'>} */
export async function promptInstall() {
  if (!deferredPrompt) return 'unavailable';

  await deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;

  if (outcome === 'accepted') {
    deferredPrompt = null;
    notify();
  }

  return outcome;
}

/** 尽早注册 Service Worker（勿等 window.load） */
export function registerServiceWorker() {
  // 本地开发不要注册 SW：会抢导航/接口请求，重启端口后易出现 ERR_FAILED / 假红请求
  if (import.meta.env.DEV) {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations?.().then((regs) => {
        regs.forEach((reg) => reg.unregister());
      });
    }
    return Promise.resolve(false);
  }

  if (!('serviceWorker' in navigator)) {
    return Promise.resolve(false);
  }

  return navigator.serviceWorker.register('/sw.js').then(
    () => true,
    () => false,
  );
}
