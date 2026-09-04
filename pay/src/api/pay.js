import http from './http';
import { PAY_ENDPOINTS } from '../config/payEnv';

/** 页面访问风控 */
export function checkPageAccess({ merchantShopCode, merchantId, userId } = {}) {
  return http.get(PAY_ENDPOINTS.access, {
    params: {
      merchant_shop_code: merchantShopCode,
      merchant_id: merchantId || undefined,
      user_id: userId || undefined,
    },
  });
}

/** 角色登录（mpopen） */
export function fetchRoleInfo({ merchantShopCode, roleId } = {}) {
  return http.get(PAY_ENDPOINTS.roleInfo, {
    params: {
      merchant_shop_code: merchantShopCode,
      role_id: roleId,
    },
  });
}

/** 套餐 + 渠道列表 */
export function fetchPackageList({
  merchantShopCode,
  platform = 'web',
  showGeo = 'yes',
  showUsdRate = true,
  showTestPackage,
  userIp,
} = {}) {
  return http.get(PAY_ENDPOINTS.packageList, {
    params: {
      merchant_shop_code: merchantShopCode,
      platform,
      show_geo: showGeo,
      show_usd_rate: showUsdRate,
      show_test_package: showTestPackage || undefined,
      user_ip: userIp || undefined,
    },
  });
}

/** 下单 */
export function placeOrder(body = {}) {
    const params = new URLSearchParams();
    Object.entries(body).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });
  
    return http.post(PAY_ENDPOINTS.placeOrder, params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
  }