// jsonp.js
function jsonp(url, callbackName) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const uniqueCallbackName =
      "jsonpCallback_" + Math.random().toString(36).substr(2, 9);

    // 添加回调函数到window对象，JSONP脚本将调用此函数
    // window[uniqueCallbackName] = (data) => {
    //     resolve(data);
    //     document.body.removeChild(script);
    //     delete window[uniqueCallbackName]; // 清理全局函数
    // };

    // 设置src属性及错误处理
    script.src = `${url}&callback=${uniqueCallbackName}`;
    script.async = true; // 确保脚本异步加载
    // 加载失败处理
    // script.onerror = () => {
    //     reject(new Error(`JSONP request to ${url} failed`));
    //     document.body.removeChild(script);
    //     delete window[uniqueCallbackName]; // 清理全局函数
    // };

    // 将脚本元素添加到文档中
    document.body.appendChild(script);
  });
}
// 使用封装的jsonp方法请求数据
// import jsonp from '../utils/jsonp';  // 根据实际路径导入jsonp函数
// jsonp('https://some-domain.com/api/data', 'callback')
//     .then(response => {
//         this.data = response;
//     })
//     .catch(error => {
//         console.error('JSONP request failed:', error);
//     });
export function getQueryParam(name) {
  var urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}
export function generateRandomID() {
  let result = "";
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const charactersLength = characters.length;
  for (let i = 0; i < 16; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}
export function setCookie(cookieName, cookieValue) {
  let expires = "";
  const date = new Date();
  date.setTime(date.getTime() + 400 * 24 * 60 * 60 * 1000);
  expires = ";expires=" + date.toUTCString();
  // 设置 cookie，包括名称、值和过期时间
  document.cookie = `${cookieName}=${encodeURIComponent(
    cookieValue
  )}${expires};path=/`;
}
export function getCookie(cookieName) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${cookieName}=`);
  if (parts.length === 2) {
    const cookiePart = parts.pop().split(";").shift();
    return decodeURIComponent(cookiePart);
  }
}
export function reportMdata(
  params,
  mdataAppId = null,
  mdataDomain = null,
  isSetCookie = false
) {
  mdataDomain = mdataDomain || process.env.VUE_APP_MDATA_DOMAIN;
  mdataAppId = mdataAppId || process.env.VUE_APP_MDATA_APP_ID;
  let visitId = getQueryParam("visit_id");
  if (visitId === undefined || visitId === null || visitId === "") {
    visitId = getCookie("visitor_id");
    if (visitId === undefined || visitId === null || visitId === "") {
      visitId = generateRandomID();
    }
  }
  if (isSetCookie) {
    setCookie("visitor_id", visitId);
  }
  const info = getMdataInfoParams();
  const baseParams = {
    app_id: mdataAppId,
    agent_name: info.agentName,
    agent_version: info.agentVersion,
    client_resolution: info.clientResolution,
    page_url: info.pageUrl,
    page_source: info.referrerUrl,
    activity_id: process.env.VUE_APP_SOURCE,
  };
  // 合并参数
  const mergedParams = Object.assign({}, baseParams, params);
  let data = {
    appid: mdataAppId,
    event: (params && params.event) != null ? params.event : "",
    server_id: (params && params.serverId) != null ? params.serverId : "0",
    uuid: visitId,
    udid: visitId,
    locale: (params && params.locale) != null ? params.locale : "en",
    browser: info.agentName,
    promotion_string: "",
    directed: "0",
    session_properties: mergedParams,
  };
  return jsonp(mdataDomain + "/mdata.php?data=" + JSON.stringify(data));
}

export function getMdataInfoParams() {
  const userAgent = navigator.userAgent;
  let browserName = navigator.appName;
  let fullVersion = "" + parseFloat(navigator.appVersion);
  let nameOffset, verOffset;

  if ((verOffset = userAgent.indexOf("Opera")) !== -1) {
    browserName = "Opera";
    fullVersion = userAgent.substring(verOffset + 6);
    if ((verOffset = userAgent.indexOf("Version")) !== -1) {
      fullVersion = userAgent.substring(verOffset + 8);
    }
  } else if ((verOffset = userAgent.indexOf("MSIE")) !== -1) {
    browserName = "Microsoft Internet Explorer";
    fullVersion = userAgent.substring(verOffset + 5);
  } else if ((verOffset = userAgent.indexOf("Edg")) !== -1) {
    browserName = "Edge";
    fullVersion = userAgent.substring(verOffset + 4);
  } else if ((verOffset = userAgent.indexOf("Edge")) !== -1) {
    browserName = "Edge";
    fullVersion = userAgent.substring(verOffset + 5);
  } else if ((verOffset = userAgent.indexOf("Chrome")) !== -1) {
    browserName = "Chrome";
    fullVersion = userAgent.substring(verOffset + 7);
  } else if ((verOffset = userAgent.indexOf("Safari")) !== -1) {
    browserName = "Safari";
    fullVersion = userAgent.substring(verOffset + 7);
    if ((verOffset = userAgent.indexOf("Version")) !== -1) {
      fullVersion = userAgent.substring(verOffset + 8);
    }
  } else if ((verOffset = userAgent.indexOf("Firefox")) !== -1) {
    browserName = "Firefox";
    fullVersion = userAgent.substring(verOffset + 8);
  } else if (
    (nameOffset = userAgent.lastIndexOf(" ") + 1) <
    (verOffset = userAgent.lastIndexOf("/"))
  ) {
    browserName = userAgent.substring(nameOffset, verOffset);
    fullVersion = userAgent.substring(verOffset + 1);
    if (browserName.toLowerCase() === browserName.toUpperCase()) {
      browserName = navigator.appName;
    }
  }
  if ((verOffset = fullVersion.indexOf(";")) !== -1) {
    fullVersion = fullVersion.substring(0, verOffset);
  }

  if ((verOffset = fullVersion.indexOf(" ")) !== -1) {
    fullVersion = fullVersion.substring(0, verOffset);
  }
  return {
    agentName: browserName,
    agentVersion: fullVersion,
    clientResolution: `${screen.width}x${screen.height}`,
    pageUrl: encodeURIComponent(window.location.href.split("?")[0]),
    referrerUrl: encodeURIComponent(document.referrer),
  };
}

export default { jsonp, reportMdata, getMdataInfoParams };
