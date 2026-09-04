import { LANG_MAP, resolveLangCode, resolveLocale } from '../i18n/supportedLocales';

export { LANG_MAP, resolveLangCode, resolveLocale };

export function parsePayUrlParams(search = window.location.search) {
  const q = new URLSearchParams(search);
  const langRaw = (q.get('lang') || 'en').toLowerCase();

  return {
    gid: q.get('gid') || import.meta.env.VITE_APP_GAME || '',
    roleId: (q.get('role_id') || '').trim(),
    lang: resolveLangCode(langRaw),
    locale: resolveLocale(langRaw),
    isWap: q.get('is_wap') === '1',
    merchantId: q.get('merchant_id') || '',
    adSource: q.get('ad_source') || '',
    visitId: (q.get('visit_id') || '').trim(),
    showTestPackage: q.get('show_test_package') === 'yes' ? 'yes' : '',
    userIp: (q.get('user_ip') || '').trim(),
  };
}

/** 充值页 / 结果页回跳用的 query（不含 oid） */
export function buildPayUrlQuery(params = parsePayUrlParams()) {
  const query = {};
  if (params.gid) query.gid = params.gid;
  if (params.isWap) query.is_wap = '1';
  if (params.lang) query.lang = params.lang;
  if (params.roleId) query.role_id = params.roleId;
  if (params.merchantId) query.merchant_id = params.merchantId;
  if (params.adSource) query.ad_source = params.adSource;
  if (params.visitId) query.visit_id = params.visitId;
  if (params.showTestPackage) query.show_test_package = params.showTestPackage;
  if (params.userIp) query.user_ip = params.userIp;
  return query;
}
