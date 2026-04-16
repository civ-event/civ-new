const localeMap = {
  en: "en_US",
  id: "id_ID",
  th: "th_TH",
  pt: "pt_BR",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  ar: "ar_AR",
  hi: "hi_IN",
  zh: "zh_CN",
  tw: "zh_TW",
  vi: "vi_VN",
  tr: "tr_TR",
  ru: "ru_RU",
  ja: "ja_JP",
  ko: "ko_KR",
};

function loadFacebookSDK(appId, lang) {
  const locale = localeMap[lang] || "en_US";
  window.fbAsyncInit = function () {
    window.FB.init({
      appId,
      cookie: true,
      xfbml: true,
      version: "v17.0",
    });
  };
  const oldScript = document.getElementById("facebook-jssdk");
  if (oldScript) {
    oldScript.parentNode.removeChild(oldScript);
  }
  const oldSdkScript = document.querySelector(
    'script[src^="https://connect.facebook.net/"]'
  );
  if (oldSdkScript) {
    oldSdkScript.parentNode.removeChild(oldSdkScript);
  }
  const js = document.createElement("script");
  js.id = "facebook-jssdk";
  js.src = "https://connect.facebook.net/" + locale + "/sdk.js";
  js.async = true;
  js.defer = true;
  const fjs = document.getElementsByTagName("script")[0];
  fjs.parentNode.insertBefore(js, fjs);
}

export function initFacebookSDK(appId, lang) {
  if (!appId) return;
  if (window.FB && typeof window.FB.init === "function") return;
  loadFacebookSDK(appId, lang);
}

export function reinitFacebookSDK(appId, lang) {
  if (!appId) return;
  delete window.FB;
  loadFacebookSDK(appId, lang);
}
