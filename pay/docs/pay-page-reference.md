# civ-pay-vue3 支付页架构参考

> 本文档梳理充值页的目录结构、数据流、API 对接与环境配置，供后续新支付页或新游戏接入时参考。

---

## 一、目录结构（按职责分层）

```
civ-pay-vue3/
├── .env.development          # 环境：API 代理目标、游戏标识、渠道跳转地址
├── vite.config.js            # dev 代理 /pay-api → 测试/正式 pay-api
│
└── src/
    ├── main.js               # 入口：Pinia + Router
    ├── App.vue               # 根组件，仅 <router-view />
    │
    ├── router/index.js       # 路由：/ 充值页，/result 结果页
    │
    ├── views/                # 页面（组装层，不写复杂业务）
    │   ├── PayPage.vue       # 充值主页面
    │   └── PayResultPage.vue # 支付结果页
    │
    ├── components/           # 纯 UI 组件（读 store，发事件）
    │   ├── RoleLoginPanel.vue
    │   ├── ChannelList.vue
    │   ├── PackageGrid.vue
    │   ├── PayBar.vue
    │   ├── CashierModal.vue  # popup 渠道 iframe（Mock/少数渠道）
    │   ├── AppLoading.vue
    │   └── AppToast.vue
    │
    ├── composables/          # 页面逻辑 / 生命周期
    │   ├── useBootstrap.js   # 启动：解析 URL → 拉套餐 → 自动登录
    │   ├── useMockLogin.js   # 登录交互（已接真 API，名字保留 Mock）
    │   ├── usePay.js         # 下单 + 跳转收银
    │   ├── usePayResultNavigation.js
    │   └── useI18n.js
    │
    ├── stores/               # Pinia 状态
    │   ├── user.js           # 角色信息、登录态
    │   ├── package.js        # 渠道、档位、选中态
    │   ├── ui.js             # loading、toast、cashier 弹窗
    │   └── app.js            # locale
    │
    ├── api/                  # HTTP 薄封装
    │   ├── http.js           # axios 实例、错误拦截
    │   └── pay.js            # 4 个业务接口函数
    │
    ├── utils/                # 纯函数：适配、组装、无 Vue 依赖
    │   ├── urlParams.js      # URL 参数解析 / 回跳 query 拼装
    │   ├── apiResponse.js    # { code, result } 解包
    │   ├── adaptPackageList.js  # 接口 data → channels + packages
    │   ├── adaptRoleInfo.js     # 角色接口 → role 对象
    │   ├── buildOrderBody.js    # 下单 form body
    │   └── buildOrderRedirectUrl.js  # oid + lang 跳转 URL
    │
    ├── config/payEnv.js      # API 路径常量
    ├── i18n/messages.js      # 中英文文案
    └── mock/payData.js       # Mock 数据（VITE_USE_MOCK=true 时用）
```

### 分层原则

| 层 | 放什么 | 不放什么 |
|----|--------|----------|
| `views` | 组合组件、绑 composable | 直接调 API |
| `components` | 展示、用户操作 | 业务分支判断 |
| `composables` | 流程编排 | 接口字段映射 |
| `stores` | 共享状态、loadXxx | URL 拼接 |
| `utils` | 适配器、body/URL 组装 | Vue/Pinia |
| `api` | 请求定义 | 业务逻辑 |

---

## 二、核心概念对照

| 前端概念 | 后端/API 字段 | 示例 |
|----------|---------------|------|
| URL `gid` | `merchant_shop_code` | `mpopen` |
| 环境变量 `VITE_APP_GAME` | 默认 gid + `optional_params.app_id` | `mpopen` |
| URL `role_id` | `user_role_id` / 登录参数 | 角色 ID |
| `player_id`（role 对象） | `user_id`（下单） | 玩家 ID |
| `amount_id` | 某渠道某档位唯一 ID | UUID |
| `product_id` | `amount_product_id` | `normal.mpopen.499` |
| URL `oid`（结果页） | `order_id` | 订单号 |

### gid 是什么？

**`gid` = URL 里的游戏/店铺标识**，与 API 的 `merchant_shop_code` 是同一概念：

- URL：`/?gid=mpopen`
- API：`merchant_shop_code=mpopen`
- 未传 URL 时默认读 `VITE_APP_GAME`

---

## 三、环境变量

### 测试服（当前开发）

```env
VITE_USE_MOCK=false
VITE_PAY_API_BASE=/pay-api
VITE_PAY_API_TARGET=https://pay-api-test.mars-era.cn
VITE_ORDER_CALLBACK_BASE=https://channel-pay-test.mars-era.cn/page/redirect/index
VITE_APP_GAME=mpopen
```

### 正式服（上线时替换）

```env
VITE_PAY_API_TARGET=https://api.pay.mars.games
VITE_ORDER_CALLBACK_BASE=https://channel.pay.nex-wave-tech.com/page/redirect/index
```

**重要：API 域名与渠道跳转域名必须同一环境（test↔test，prod↔prod）。**

| 变量 | 作用 |
|------|------|
| `VITE_PAY_API_BASE` | axios baseURL，本地走 `/pay-api` 代理 |
| `VITE_PAY_API_TARGET` | Vite 代理目标（pay-api） |
| `VITE_ORDER_CALLBACK_BASE` | 下单成功后跳转渠道页 base URL |
| `VITE_APP_GAME` | 默认 gid / optional_params.app_id |
| `VITE_USE_MOCK` | `true` 时走 `mock/payData.js` |

---

## 四、路由与 URL 约定

| 路径 | 作用 | 典型 query |
|------|------|------------|
| `/` | 充值页 | `gid`, `role_id`, `lang`, `is_wap`, `merchant_id`, `ad_source` |
| `/result` | 结果页 | 同上 + `oid`（订单号） |

### 示例

```
充值页：http://localhost:8093/?gid=mpopen&role_id=45332429983276104&lang=en
结果页：http://localhost:8093/result?gid=mpopen&role_id=45332429983276104&oid=901049182111155974144
```

结果页「返回充值」通过 `buildPayUrlQuery()` 保留 `gid`、`role_id` 等，去掉 `oid`。

---

## 五、API 清单

| 接口 | 方法 | Content-Type | 时机 | 封装函数 |
|------|------|--------------|------|----------|
| `/api/public/package/list` | GET | - | 进页 bootstrap | `fetchPackageList` |
| `/api/public/shop/user/mob-game-role` | GET | - | 登录 / 自动登录 | `fetchRoleInfo` |
| `/api/public/order/placed` | POST | **application/x-www-form-urlencoded** | 点支付 | `placeOrder` |
| `/api/public/package/access/page` | GET | - | 风控（未接） | `checkPageAccess` |

### 下单 Body 主要字段（WAP 对齐）

| 字段 | 来源 |
|------|------|
| `merchant_shop_code` | URL `gid` |
| `amount_id` | `selectedAmount.amountId` |
| `product_id` | `selectedAmount.productId` |
| `user_id` | `role.player_id` |
| `user_role_id` | `role.role_id` |
| `user_role` | `role.role_name` |
| `user_role_level` | `role.role_level` |
| `merchant_shop_server_id` | `role.server_id` |
| `merchant_shop_server_type` | 固定 `1` |
| `from_wap_payment_page` | 固定 `true` |
| `optional_params` | JSON：`lang`, `app_id`, `visitor_id` |
| `sign` | `role.sign`（登录接口返回） |

**注意：下单接口不读 JSON body，必须用 form-urlencoded。**

### 下单成功响应

```json
{
  "code": 200,
  "result": {
    "order_id": "901049182111155974144",
    "channel_code": "paypal",
    "open_type": "webview"
  }
}
```

### 跳转 URL 格式

```
{VITE_ORDER_CALLBACK_BASE}?oid={order_id}&lang={lang}
```

示例：

```
https://channel-pay-test.mars-era.cn/page/redirect/index?oid=901049182111155974144&lang=en
```

---

## 六、页面启动流程（bootstrap）

```
打开页面
  → parsePayUrlParams()（gid / role_id / lang ...）
  → 校验 gid 存在
  → package.loadPackages({ merchantShopCode: gid })
       → fetchPackageList → adaptPackageList → initDefault()
  → tryAutoLogin()（URL 有 role_id 时）
       → fetchRoleInfo → adaptRoleInfo
```

**入口：** `composables/useBootstrap.js`（PayPage 挂载时 immediate 执行）

---

## 七、支付主流程

```
用户点 Pay now
  → 校验：已登录、已选渠道、已选档位
  → buildOrderBody()
  → POST order/placed（form）
  → buildOrderRedirectUrl(order_id, lang)
  → 按渠道 redirectType 分支：
       popup  → CashierModal iframe
       blank  → window.location.href（WebView 默认）
  → 渠道页展示 PayPal / Stripe 等收银
```

**不要**在真实下单后调用 `goToResult()`；支付完成由渠道服务端处理，再回跳（若已配置）。

---

## 八、Pinia Store 职责

### user

- **state：** `role`, `loginError`
- **getters：** `isLoggedIn`, `displayName`
- **actions：** `loginByRoleId(roleId, merchantShopCode)`, `logout`

### package

- **state：** `channels[]`, `packages[]`, `selectedChannelId`, `selectedTierKey`
- **getters：** `visiblePackages`, `selectedAmount`, `checkoutPrice`
- **actions：** `loadPackages`, `selectChannel`, `selectTier`, `initDefault`

### 适配后的 package 数据结构

```js
// channel
{ id, name, logo, redirectType, channelCode, channelSubCode }

// package（档位，跨渠道聚合）
{
  tierKey,           // amount_product_id，如 normal.mpopen.499
  label, currency, virtualGoods,
  channelIds: [],
  amountByChannel: {
    [channelId]: { amountId, productId, redirectType, payPrice, payCurrency }
  }
}
```

---

## 九、跳转决策（对齐旧版 WAP）

| 条件 | 行为 |
|------|------|
| `channel_redirect_type === 'popup'` | 本页 iframe 打开渠道 URL |
| 其他（含 `blank`） | `window.location.href` 整页跳转 |
| `channel_code === 'windows'` | 游戏盒内购 bridge（web 一般无） |

---

## 十、当前完成度

| 模块 | 状态 |
|------|------|
| 套餐列表 | ✅ 真实 API |
| 角色登录 | ✅ 真实 API |
| 下单 + 跳渠道 | ✅ PayPal 已验证 |
| xsolla（Google/Apple Pay）测试服 | ❌ 渠道 redirect 失败，待后端修 |
| 风控 access | ⬜ 未接 |
| PayPal 付完自动回 `/result` | ⬜ 需渠道回跳配置 |
| 结果页 UI + 返回充值 | ✅ 可手动 URL 测试 |

### 测试服验收标准（与后端对齐）

- 充值页 → 下单 200 → 跳 `channel-pay-test` → 展示 PayPal 收银按钮
- 结果页 `/result?oid=...` 与「返回充值」可本地手动验证

---

## 十一、联调踩坑记录

1. **JSON vs form：** `order/placed` 必须用 `application/x-www-form-urlencoded`，JSON body 会报缺字段。
2. **user_id ≠ role_id：** 下单 `user_id` 用 `player_id`，`user_role_id` 用 `role_id`。
3. **product_id：** 对应 `amount_product_id`（如 `normal.mpopen.499`），不是 `amount_id`。
4. **环境不匹配：** 测试 API 创建的订单，跳正式 `channel.pay.nex-wave-tech.com` 会 Invalid order id。
5. **redirect 参数名：** 用 `oid`，不是 `order_id`。
6. **sign 过期：** 下单失败时可重新登录拿新 sign。
7. **默认渠道：** 列表第一个 xsolla 在测试服可能 redirect 失败，联调建议先选 PayPal。

---

## 十二、新游戏 / 新支付页接入 Checklist

```
[ ] .env：VITE_APP_GAME、API/渠道域名成对配置
[ ] urlParams：gid / role_id / lang 解析
[ ] adaptPackageList：确认接口字段 → channels + packages
[ ] adaptRoleInfo：含 sign、player_id、server_id
[ ] buildOrderBody：与后端/WAP 字段对齐
[ ] placeOrder：form-urlencoded
[ ] buildOrderRedirectUrl：oid + lang
[ ] usePay：popup vs blank 分支，真实下单不调 goToResult
[ ] 结果页 + buildPayUrlQuery 回跳
[ ] VITE_USE_MOCK 开关验证 Mock 路径
[ ] 测试：list → login → placed → channel redirect
```

### 新游戏通常只需改

| 要改 | 通常不用改 |
|------|------------|
| `VITE_APP_GAME` | 目录分层结构 |
| `.env` 域名 | components 布局 |
| `adapt*` / `build*` 字段映射 | composable 主流程 |
| i18n 文案 | router 结构 |

---

## 十三、总览图

```
URL 参数 (gid, role_id, lang...)
        │
        ▼
  useBootstrap ──┬── package.loadPackages ──→ ChannelList / PackageGrid
                 └── tryAutoLogin ──────────→ RoleLoginPanel
        │
        ▼
  PayBar @pay → usePay.submitPay
        │
        ├── buildOrderBody → placeOrder (form POST)
        └── buildOrderRedirectUrl → channel 收银页
        │
        ▼
  /result?oid=... ← 手动 URL 或渠道回跳（待配置）
        │
        └── backToPay → /?gid&role_id
```

---

*最后更新：对接 pay-api-test + channel-pay-test 联调完成阶段*
