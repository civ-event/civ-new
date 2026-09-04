/* 最小 Service Worker — 仅生产安装条件需要；开发环境不应注册 */
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // 导航与本地 API 代理一律直通，避免干扰 Vite / 支付接口
  if (event.request.mode === 'navigate' || url.pathname.startsWith('/pay-api')) {
    return;
  }
  event.respondWith(fetch(event.request));
});
