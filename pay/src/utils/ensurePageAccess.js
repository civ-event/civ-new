import { checkPageAccess } from '../api/pay';
import { unwrapApiResponse } from './apiResponse';
import { jumpByAccessError } from '../config/payLinks';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

/**
 * 页面/登录后风控
 * @returns {'ok'|string} result
 */
export async function ensurePageAccess({
  merchantShopCode,
  merchantId = '',
  userId = '',
  serverId = '',
  jumpOnFail = true,
} = {}) {
  if (USE_MOCK) return 'ok';

  const payload = await checkPageAccess({
    merchantShopCode,
    merchantId: merchantId || undefined,
    userId: userId || undefined,
  });

  let result;
  try {
    result = unwrapApiResponse(payload);
  } catch (e) {
    // 部分环境失败码在 body.result
    result = e.payload?.result || e.message || 'Access denied';
    if (jumpOnFail && typeof result === 'string') {
      const jumped = jumpByAccessError(result, {
        serverId,
        userId,
        gameCode: merchantShopCode,
        merchantId,
      });
      if (jumped) return result;
    }
    throw e;
  }

  if (result === 'ok' || result?.allowed === true) {
    return 'ok';
  }

  const code = typeof result === 'string' ? result : result?.error_code || result?.code || 'Access denied';

  if (jumpOnFail) {
    const jumped = jumpByAccessError(code, {
      serverId,
      userId,
      gameCode: merchantShopCode,
      merchantId,
    });
    if (jumped) return code;
  }

  const err = new Error(typeof code === 'string' ? code : 'Access denied');
  err.code = code;
  throw err;
}
