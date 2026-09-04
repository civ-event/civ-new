import faqByLang from './faqByLang.json';

/**
 * @param {string} lang 2 位码
 */
export function getFaqContent(lang = 'en') {
  const code = String(lang || 'en').toLowerCase().slice(0, 2);
  const pack = faqByLang[code] || faqByLang.en;
  return {
    title: pack.title,
    list: pack.list || [],
    last: pack.last || '',
    ok: pack.ok || 'OK',
    helpTitle: pack.helpTitle || '',
    helpDesc: pack.helpDesc || '',
    helpOk: pack.helpOk || 'OK',
  };
}

/** @deprecated 用 getFaqContent(lang) */
export const FAQ_TITLE = faqByLang.en.title;
export const FAQ_LIST = faqByLang.en.list;
export const FAQ_LAST = faqByLang.en.last;
export const FAQ_OK = faqByLang.en.ok;
export const HELP_TITLE = faqByLang.en.helpTitle;
export const HELP_DESC = faqByLang.en.helpDesc;
export const HELP_OK = faqByLang.en.helpOk;
