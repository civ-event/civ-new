import { MDATA_APP_ID } from '../config/payLinks';
import { getAllCookies, getCookie, VISITOR_ID_COOKIE } from './cookies';

export function buildOrderBody({ merchantShopCode, role, amount, urlParams }) {
  const visitorId = getCookie(VISITOR_ID_COOKIE) || '';
  const optionalParams = JSON.stringify({
    lang: urlParams?.lang || 'en',
    app_id: MDATA_APP_ID,
    visitor_id: visitorId,
  });

  const params = {
    merchant_shop_code: merchantShopCode,
    user_coupon_id: '',
    amount_id: amount.amountId,
    product_id: amount.productId,
    merchant_shop_server_id: role.server_id,
    user_id: role.player_id,
    merchant_shop_server_type: 1,
    user_role: role.role_name,
    user_role_id: role.role_id,
    user_role_level: role.role_level,
    ad_source: urlParams?.adSource || '',
    from_wap_payment_page: true,
    optional_params: optionalParams,
    sign: role.sign,
  };

  // 对齐旧站：合并 document.cookie 到下单 body（业务字段优先）
  return {
    ...getAllCookies(),
    ...params,
  };
}
