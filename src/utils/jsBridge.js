/**
 * GameKit JsBridge 封装
 * 用法:
 *   import { waitForBridge, callBridge, BridgeMethod } from '@/utils/jsBridge'
 *   await waitForBridge()
 *   const info = await callBridge(BridgeMethod.GET_PLAYER_INFO)
 *
 *     或者
 *   callBridgeMethod(key, params) {
 *       const method = BridgeMethod[key];
 *       callBridgeReady(method, params)
 *         .then((res) => {
 *           if (res !== null && res !== undefined) {
 *             console.log(
 *               key + " result: " + (typeof res === "object" ? JSON.stringify(res) : String(res))
 *             );
 *           }
 *         })
 *         .catch((err) => {
 *           console.log(key + " error: " + err.message);
 *         });
 *     }
 *
 */

/** 支持的 bridge 方法枚举 */
export const BridgeMethod = Object.freeze({
  GET_PLAYER_TOKEN: "getPlayerToken",
  GET_PLAYER_INFO: "getPlayerInfo",
  GET_GAME_ROLE: "getGameRole",
  GET_CLIENT_INFO: "getClientInfo",
  GET_CUSTOMER_SERVICE_EXTEND: "getCustomerServiceExtend",
  GET_AGREEMENT: "getAgreement",
  SHOW_REPAY_PAGE: "showRepayPage",
  OPEN_EXTERNAL_URL: "openExternalUrl",
  CLOSE_WEB_VIEW: "closeWebView",
});

/** 无回调的方法集合 */
const NO_CALLBACK_METHODS = new Set([
  BridgeMethod.CLOSE_WEB_VIEW,
  BridgeMethod.SHOW_REPAY_PAGE,
  BridgeMethod.OPEN_EXTERNAL_URL,
]);

/**
 * 等待 kmpJsBridge 注入
 * @param {number} [timeout=5000] 超时时间(ms)
 * @returns {Promise<void>}
 */
export function waitForBridge(timeout = 5000) {
  return new Promise((resolve, reject) => {
    if (
      window.kmpJsBridge &&
      typeof window.kmpJsBridge.callNative === "function"
    ) {
      return resolve();
    }

    let elapsed = 0;
    const interval = 100;
    const timer = setInterval(() => {
      elapsed += interval;
      if (
        window.kmpJsBridge &&
        typeof window.kmpJsBridge.callNative === "function"
      ) {
        clearInterval(timer);
        resolve();
      } else if (elapsed >= timeout) {
        clearInterval(timer);
        reject(new Error("kmpJsBridge 注入超时，请在 GameKit WebView 中打开"));
      }
    }, interval);
  });
}

/**
 * 调用 bridge 方法
 * @param {string} methodName BridgeMethod 枚举值
 * @param {string|object} [params='{}'] 传递给原生的参数
 * @returns {Promise<any>} 有回调的方法返回解析后的响应，无回调的方法返回 null
 */
export function callBridge(methodName, params = "{}") {
  return new Promise((resolve, reject) => {
    if (
      !window.kmpJsBridge ||
      typeof window.kmpJsBridge.callNative !== "function"
    ) {
      return reject(new Error("kmpJsBridge 不可用"));
    }

    try {
      const paramStr =
        typeof params === "string" ? params : JSON.stringify(params);
      const needCallback = !NO_CALLBACK_METHODS.has(methodName);

      window.kmpJsBridge.callNative(
        methodName,
        paramStr,
        needCallback
          ? (response) => {
              try {
                resolve(JSON.parse(response));
              } catch (_) {
                resolve(response);
              }
            }
          : null
      );

      if (!needCallback) {
        resolve(null);
      }
    } catch (e) {
      reject(e);
    }
  });
}

/**
 * 自动等待 bridge 注入后再调用方法
 * @param {string} methodName BridgeMethod 枚举值
 * @param {string|object} [params='{}'] 传递给原生的参数
 * @param {number} [timeout=10000] 等待注入超时时间(ms)
 * @returns {Promise<any>}
 */
export function callBridgeReady(methodName, params = "{}", timeout = 10000) {
  return waitForBridge(timeout).then(() => callBridge(methodName, params));
}
