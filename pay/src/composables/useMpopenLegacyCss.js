import { onMounted, onUnmounted } from 'vue';
import { MPOPEN_STATIC_BASE, mpopenAsset } from '../config/mpopenAssets';

const LINK_ATTR = 'data-mpopen-legacy-css';

/** 任意宽度都需要 */
const CSS_ALWAYS = ['main.css', 'carouselComponent.css', 'skin-bridge.css'];

/** ≤940 移动端 */
const CSS_MOBILE = ['mainMax940.css'];

/** ≥941 桌面（旧站也挂；宽屏再叠 1201） */
const CSS_DESKTOP = ['main941-1200.css', 'mainMin941.css'];
const CSS_WIDE = ['mainMin1201.css'];

function hrefOf(name) {
  return mpopenAsset(name);
}

function ensureStylesheet(href) {
  if (document.querySelector(`link[${LINK_ATTR}="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.setAttribute(LINK_ATTR, href);
  document.head.appendChild(link);
}

function removeStylesheet(href) {
  document.querySelectorAll(`link[${LINK_ATTR}="${href}"]`).forEach((el) => el.remove());
}

function syncLegacyCss() {
  const w = window.innerWidth || document.documentElement.clientWidth || 0;
  const want = new Set([
    ...CSS_ALWAYS.map(hrefOf),
    ...(w <= 940 ? CSS_MOBILE.map(hrefOf) : CSS_DESKTOP.map(hrefOf)),
    ...(w >= 1201 ? CSS_WIDE.map(hrefOf) : []),
  ]);

  // 挂上当前需要的
  want.forEach(ensureStylesheet);

  // 卸掉本会话挂过、但当前断点不需要的（避免桌面 CSS 在手机继续占带宽）
  document.querySelectorAll(`link[${LINK_ATTR}]`).forEach((el) => {
    const href = el.getAttribute(LINK_ATTR);
    if (href && !want.has(href) && href.startsWith(MPOPEN_STATIC_BASE)) {
      // 保留 always；只卸断点文件
      const isBreakpoint =
        href.includes('mainMax940') ||
        href.includes('mainMin941') ||
        href.includes('mainMin1201') ||
        href.includes('main941-1200');
      if (isBreakpoint) removeStylesheet(href);
    }
  });
}

/**
 * 按视口挂旧站壳层 CSS（比旧站「一次全挂」更省；活动 CSS 仍不挂）
 */
export function useMpopenLegacyCss() {
  let timer = 0;

  function onResize() {
    window.clearTimeout(timer);
    timer = window.setTimeout(syncLegacyCss, 150);
  }

  onMounted(() => {
    syncLegacyCss();
    document.body.classList.add('mpopen-legacy-skin');
    window.addEventListener('resize', onResize);
  });

  onUnmounted(() => {
    window.clearTimeout(timer);
    window.removeEventListener('resize', onResize);
  });
}
