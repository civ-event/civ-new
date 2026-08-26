/** 账号登录弹窗配置（对齐老项目 civ-event / fcdg-login-reg） */

export function getLoginBoxOptions(lang = 'en') {
  return {
    lang: mapLoginBoxLang(lang),
    appId: import.meta.env.VITE_LOGIN_FB_APP_ID || '',
    client: import.meta.env.VITE_APP_GAME || 'mpopen',
    isDebug: import.meta.env.VITE_LOGIN_BOX_DEBUG === 'true',
    appleClientId: import.meta.env.VITE_LOGIN_APPLE_SERVICE_ID || '',
    appleRedirectURI: import.meta.env.VITE_LOGIN_APPLE_REDIRECT_URI || '',
    googleClientId: import.meta.env.VITE_LOGIN_GOOGLE_CLIENT_ID || '',
    apiUrl:
      import.meta.env.VITE_LOGIN_BOX_API_URL
      || 'https://api.profile.nex-wave-tech.com/widgets/login-box/',
    udpUrl:
      import.meta.env.VITE_LOGIN_BOX_UDP_URL
      || 'https://api-udp.nex-wave-tech.com/v6/',
    loginQr: false,
  };
}

/** @param {string} locale */
function mapLoginBoxLang(locale) {
  const raw = String(locale || 'en').toLowerCase();
  if (raw.startsWith('zh')) return 'zh';
  if (raw.startsWith('de')) return 'de';
  if (raw.startsWith('fr')) return 'fr';
  if (raw.startsWith('es')) return 'es';
  if (raw.startsWith('pt')) return 'pt';
  return 'en';
}
