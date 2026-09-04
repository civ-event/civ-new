/** 是否已以 PWA / 主屏幕模式打开 */
export function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

/** iOS / iPadOS（含 iOS 上的 Chrome CriOS、Safari 等） */
export function isIosLike() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  // iPadOS 13+ 桌面模式
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
}

/** @deprecated 使用 isIosLike */
export function isIosDevice() {
  return isIosLike();
}

export function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

/** Chromium 系（Chrome / Edge / Android Chrome；iOS Chrome 也算 Chromium 但无 install prompt） */
export function isChromiumBrowser() {
  const ua = navigator.userAgent;
  if (/Firefox|FxiOS/i.test(ua)) return false;
  return /Chrome|Chromium|CriOS|Edg\//i.test(ua);
}
