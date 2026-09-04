/** Cookie 读写（对齐旧站 Module_Wap GET/SET/CLEAR_COOKIE） */

export const COOKIE_CONSENT_NAME = 'rf_cookie_consent';
export const VISITOR_ID_COOKIE = 'visitor_id';
/** 旧站保存登录角色的 cookie 名 */
export const ROLE_ID_COOKIE = 'role_id';
/** 旧站签到抽奖/活动导流弹窗频控 cookie（值=过期时间戳 ms） */
export const SIGN_IN_LOTTERY_COOKIE = 'sign_in_lottery';
export const SIGN_IN_LOTTERY_EXPIRE_DAYS = 1;

const DEFAULT_EXPIRE_DAYS = 400;

export function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length !== 2) return undefined;
  try {
    return decodeURIComponent(parts.pop().split(';').shift());
  } catch {
    return undefined;
  }
}

export function setCookie(name, value, expireDays = DEFAULT_EXPIRE_DAYS) {
  const date = new Date();
  date.setTime(date.getTime() + expireDays * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(String(value))};expires=${date.toUTCString()};path=/`;
}

export function clearCookie(name) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
}

export function getAllCookies() {
  const out = {};
  const raw = document.cookie || '';
  if (!raw.trim()) return out;
  raw.split('; ').forEach((pair) => {
    const idx = pair.indexOf('=');
    if (idx < 0) return;
    const key = pair.slice(0, idx);
    try {
      out[key] = decodeURIComponent(pair.slice(idx + 1));
    } catch {
      out[key] = pair.slice(idx + 1);
    }
  });
  return out;
}

export function isCookieConsentAllowed() {
  return getCookie(COOKIE_CONSENT_NAME) === 'true';
}

export function generateVisitorId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 16; i += 1) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/** 对齐旧站 SET_SIGN_IN_LOTTERY_COOKIE */
export function setSignInLotteryCookie() {
  const expireAt = Date.now() + SIGN_IN_LOTTERY_EXPIRE_DAYS * 24 * 60 * 60 * 1000;
  setCookie(SIGN_IN_LOTTERY_COOKIE, String(expireAt), SIGN_IN_LOTTERY_EXPIRE_DAYS);
}

/** 无 cookie 或时间戳已过期 → 应展示弹窗 */
export function shouldShowSignInLottery() {
  const raw = getCookie(SIGN_IN_LOTTERY_COOKIE);
  if (raw == null || raw === '') return true;
  const expireAt = Number(raw);
  if (!Number.isFinite(expireAt)) return true;
  return Date.now() > expireAt;
}
