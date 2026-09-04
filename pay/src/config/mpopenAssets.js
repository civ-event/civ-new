/**
 * 旧站 Vue2 皮肤资源路径（已同步到 public/static/mpopen）
 * CSS 里的 url("images/...") 相对 CSS 文件解析，Vite 原样托管即可。
 * 组件里引用图片请用本文件常量，避免写死散落路径。
 */
export const MPOPEN_STATIC_BASE = '/static/mpopen';

export const mpopenAsset = (relativePath = '') => {
  const path = String(relativePath).replace(/^\/+/, '');
  return path ? `${MPOPEN_STATIC_BASE}/${path}` : MPOPEN_STATIC_BASE;
};

/** 当前 Vue3 页仍在用的简化皮肤 / 兜底图 */
export const MPOPEN_SIMPLE = {
  wapCss: mpopenAsset('wap.css'),
  diamondFallback: mpopenAsset('diamond.svg'),
};

/** 壳层必挂：布局/背景/左右栏/底栏（不含活动组件 CSS） */
export const MPOPEN_SHELL_CSS = [
  'main.css',
  'mainMax940.css',
  'main941-1200.css',
  'mainMin941.css',
  'mainMin1201.css',
  'carouselComponent.css',
  'skin-bridge.css',
].map(mpopenAsset);

/** @deprecated 改由 useMpopenLegacyCss 按视口挂载；保留列表供文档/排查 */
export const MPOPEN_SHELL_CSS_ALL = MPOPEN_SHELL_CSS;

/** 全量旧站 CSS（含活动；按需再开） */
export const MPOPEN_LEGACY_CSS = [
  ...MPOPEN_SHELL_CSS,
  mpopenAsset('carouselComponent.css'),
  mpopenAsset('tipsComponent.css'),
];

/** 常用视觉资源（对标 develop static/mpopen/images） */
export const MPOPEN_IMAGES = {
  homeBg: mpopenAsset('images/wap-home-bg.png'),
  leftBg: mpopenAsset('images/left-part-bg.png'),
  leftLogo: mpopenAsset('images/left-logo.png'),
  leftName: mpopenAsset('images/left-name.png'),
  mobileLogo: mpopenAsset('images/mobile-logo.png'),
  diamondBg: mpopenAsset('images/wap-diamond-bg.png'),
  diamondActive: mpopenAsset('images/wap-diamond-active.png'),
  diamond: mpopenAsset('images/diamond.png'),
  channelActive: mpopenAsset('images/channel-active.png'),
  footer: mpopenAsset('images/wap-footer.png'),
  footerBtn: mpopenAsset('images/wap-footer-btn.png'),
  tooltip: mpopenAsset('images/tooltip-image.png'),
  loginTips: mpopenAsset('images/login-tips.png'),
};

/** 多语言 Banner：lang 用 2 位码 en/de/es/fr/pt/ar/ru */
export function mpopenBanner(lang = 'en', name = 'banner1.png') {
  const code = String(lang).toLowerCase().slice(0, 2);
  return mpopenAsset(`wap/common/${code}/${name}`);
}
