# mpopen WAP 支付页需求文档（对标 origin/develop）

> 来源：`/Users/a/civ-payment-page` 分支 `develop` / `origin/develop`（线上仍在使用）  
> 对照目标：`/Users/a/psd2code/civ-pay-vue3`  
> 游戏：Pop Epoch / mpopen（异世界慢生活）  
> 线上域名参考：`https://popepoch.nex-wave-tech.com`  
> 入口示例：`/topup/web/index.html?gid=mpopen&lang=en&is_wap=1`

本文档从**线上旧代码**反推需求，目标是让 Vue3 新项目做到 **功能与视觉 100% 一致**（以 develop 上当前开启的功能为准）。

---

## 一、产品定位

| 项 | 说明 |
|----|------|
| 产品 | 手游官方 WAP 充值页 |
| 用户 | 端外浏览器 / 游戏内 WebView 玩家 |
| 核心目标 | 角色登录 → 选支付渠道 → 选档位 → 下单 → 跳转渠道收银台付款 |
| 布局策略 | 渠道优先（Channel First）：先选渠道，再展示该渠道可用档位 |
| 技术基线（旧） | Vue2 + Vuex + vue-i18n + 外挂主题 CSS（`/topup/static/mpopen/`） |
| 技术基线（新） | Vue3 + Pinia + Vite（目标视觉/行为对齐旧站） |

---

## 二、页面结构需求（对标 Wap.vue + SelectChannelFirstShop）

### 2.1 整体布局

**桌面（宽屏 ≥941px）两栏：**

| 区域 | 内容 |
|------|------|
| 左侧品牌区 | Logo、游戏名、卖点文案、FAQ 入口 |
| 右侧商店区 | 轮播 Banner、语言切换、角色登录、渠道、档位、优惠券（若开）、支付按钮区 |
| 页脚 | Privacy / Terms / Privacy Settings |

**移动（≤940px）：**

| 区域 | 内容 |
|------|------|
| 顶栏标题 | `head_title` + tips |
| 主内容 | Banner、语言、登录、渠道、档位 |
| 底部粘性栏 | 当前价格 + Pay Now |
| Cookie 横幅 | 未同意时展示 |

### 2.2 Rem / 断点（必须对齐）

| 宽度 | 行为 |
|------|------|
| ≤940px | 按 750 设计稿 rem 缩放：`fontSize = clientWidth / 7.5` |
| >940px | `fontSize = 37.5px`；桌面内容最大约 1200px 居中 |
| ≥941 / ≥1201 | 分别加载 `mainMin941.css`、`mainMin1201.css` 等皮肤 |

> 新项目当前用简化 `wap.css` + 约 375px 限制，**与旧站 rem/断点不一致**，要 100% 一致需迁移旧皮肤 CSS。

---

## 三、功能需求清单

### 3.1 必须对齐（线上 develop 当前开启 / 核心路径）

| ID | 需求 | 旧站实现 | 验收标准 |
|----|------|----------|----------|
| F01 | URL 深链解析 | `gid/lang/role_id/is_wap/merchant_id/ad_source/...` | 参数驱动店铺、语言、自动登录 |
| F02 | 页面风控 | `GET /api/public/package/access/page` | 不通过则跳还款/提示页或阻断 |
| F03 | 套餐+渠道列表 | `GET /api/public/package/list` | 展示渠道与档位；支持 geo |
| F04 | 渠道过滤规则 | `showChannelRules.default` | 默认：paypal / stripe / xsolla×3 / paymentwalloasis>alipay |
| F05 | 渠道优先交互 | `isShowChannelFirst: true` | 先选渠道再筛档位 |
| F06 | 角色登录 | `GET .../mob-game-role` | 输入 role_id / URL / cookie 自动登录 |
| F07 | 切换账号 | CLEAR_USER_INFO | 清角色态与相关 cookie |
| F08 | 登录提示（找 ID） | tooltip 图 | 「?」展示找角色 ID 示意 |
| F09 | 下单支付 | `POST .../order/placed` form | 成功后跳转渠道收银 |
| F10 | 跳转类型 | blank / popup | blank 整页跳；popup iframe 弹层 |
| F11 | 粘性支付栏（移动） | Wap footer | 价格随选中档位变化 |
| F12 | 多语言 | 7 语 | en/de/es/fr/pt/ru/ar；ar 为 RTL |
| F13 | 语言切换 | 下拉 + 整页 reload | href 带 gid/is_wap/role_id/lang |
| F14 | Cookie Consent | Cookieconsent.vue | 同意前不写 role_id cookie |
| F15 | FAQ 弹层 | 左栏 + 文案 Q&A | 多语言 FAQ |
| F16 | Help / 如何使用钻石 | 轮播示意 | 使用 `use-diamond*.png` |
| F17 | 页脚合规链接 | Privacy/Terms/Settings | 按语言跳对应 URL |
| F18 | 轮播 Banner | Carousel | `wap/common/{lang}/banner1.png` 等 |
| F19 | Loading | 全页 loading | 初始化与请求中 |
| F20 | 埋点 Mdata | JSONP collect.mars.games | page_visit / login / order 等 |
| F21 | 渠道 logo 失败兜底 | 图片 onerror | 仍可点选渠道 |

### 3.2 线上开关关闭但仍存在（按需，默认可不做首期）

配置见 `config.js`：周/月/限时/签到/维护/特殊框/加桌奖励等多为 `false`。

| ID | 需求 | 当前开关 | 建议 |
|----|------|----------|------|
| O01 | 优惠券选择 / Welcome 券 | `isGetOneTimeCoupon: false`（本地） | 确认线上真实开关后再做 |
| O02 | 周充值活动 | false | 暂缓 |
| O03 | 月充值活动 | false | 暂缓 |
| O04 | 限时活动 | false | 暂缓 |
| O05 | 每日签到 | false | 暂缓 |
| O06 | 维护弹窗 | false | 暂缓，逻辑可预留 |
| O07 | 特殊活动框 | false | 暂缓 |
| O08 | 加桌奖励 | false | 加桌入口可做，奖励可后置 |
| O09 | 签到抽奖浮层 | 依赖配置 URL | 暂缓 |

### 3.3 旧站没有 / 新站多出来的

| 项 | 说明 |
|----|------|
| 独立 `/result` 结果页 | **旧站没有**；下单后跳外部 `channel redirect`。新站有本地结果页，要 100% 一致时应改为对齐旧跳转，结果页可作为可选增强 |
| 自建简化 UI | 新站大量自写布局，非旧皮肤 |

---

## 四、接口需求（核心）

与旧站 t7/mpopen 一致：

| 接口 | 作用 |
|------|------|
| `GET /api/public/package/access/page` | 门禁风控 |
| `GET /api/public/package/list` | 渠道 + 套餐 |
| `GET /api/public/shop/user/mob-game-role` | 角色登录 |
| `POST /api/public/order/placed` | 下单（**form-urlencoded**） |

旧站额外常用（新站未接或未对齐）：

| 接口 | 作用 |
|------|------|
| `GET /api/public/package/template` | 拉 tpl/theme，决定加载哪套 CSS |
| `GET /api/public/shop/user/my-coupons/...` | 优惠券 |
| `GET /api/public/shop/game-common-info/{game}` | 维护时间 |
| Event API 系列 | 活动（开关关闭时可忽略） |
| Mdata JSONP | 埋点 |

下单关键字段约定：

- `user_id` = `player_id`
- `user_role_id` = `role_id`
- `product_id` = `amount_product_id`
- `from_wap_payment_page` = true
- 回跳参数名：`oid`（不是 `order_id`）

---

## 五、URL / 深链需求

| 参数 | 含义 |
|------|------|
| `gid` | 店铺码，固定场景为 `mpopen` |
| `lang` | 语言（2 位或 5 位，如 `en` / `en-US`） |
| `role_id` | 自动登录 |
| `is_wap` | WAP 标记 |
| `merchant_id` | 商户 |
| `ad_source` | 归因 |
| `show_test_package=yes` | 测试档位 |
| `user_ip` | 强制 geo（调试） |

语言切换后 URL 形态（旧站）：

```
{base}?gid=mpopen&is_wap=1&role_id={id}&lang={2位}
```

---

## 六、多语言需求

| 语言 | 旧站 locale | RTL |
|------|-------------|-----|
| English | en-US | 否 |
| Deutsch | de-DE | 否 |
| Español | es-ES | 否 |
| Français | fr-FR | 否 |
| Português | pt-PT | 否 |
| Русский | ru-RU | 否 |
| العربية | ar-AE | **是** |

说明：`lang_zh.json` 与 zh banner 存在，但 **lang_config 未接入中文**；要对齐线上，首期保持 7 语。

文案来源建议直接迁移：

`/Users/a/civ-payment-page/slimvue-website/website/language/mpopen/lang_*.json` 中 `wap` 命名空间。

---

## 七、视觉与资源需求

### 7.1 资源在哪里找（无设计稿时）

旧站资源是「可切图」的最终视觉源，**不需要 Figma**：

| 类型 | 绝对路径 |
|------|----------|
| **运行时全套皮肤（优先复制）** | `/Users/a/civ-payment-page/slimvue-website/static/mpopen/`（约 53MB） |
| **CSS 皮肤** | 同上目录下 `main.css`、`mainMax940.css`、`mainMin941.css`、`mainMin1201.css`、`main941-1200.css` 及 `*Component.css` |
| **图片** | `.../static/mpopen/images/`（约 80+ 张核心图） |
| **多语言 Banner** | `.../static/mpopen/wap/common/{en,de,es,fr,pt,ar,ru}/banner*.png` |
| **源 Banner 原稿** | `/Users/a/civ-payment-page/支付页banner/wap/`、`.../pc/` |
| **PWA 图标** | `.../static/mpopen/favor/` |
| **语言国旗** | `.../static/mpopen/images/lang-selector/` |
| **线上对照** | 打开正式站 → Network / Elements 看 `/topup/static/mpopen/` 实际加载资源 |

### 7.2 建议拷入新项目的目标路径

```
civ-pay-vue3/public/static/mpopen/
├── main.css / mainMax940.css / ...
├── images/          ← 从旧站 images 整目录复制
├── wap/common/      ← 多语言 banner
└── favor/
```

开发时用相对路径或仿旧站：`/static/mpopen/...`（与 `host/topup/static/mpopen/` 对齐）。

### 7.3 100% 一致时优先用到的图（WAP）

| 用途 | 文件名示例 |
|------|------------|
| 页面背景 | `wap-home-bg.png` |
| 左栏背景/Logo | `left-part-bg.png`、`left-logo.png`、`left-name.png`、`mobile-logo.png` |
| 档位底/选中 | `wap-diamond-bg.png`、`wap-diamond-active.png`、`diamond.png` |
| 渠道选中态 | `channel-active.png` |
| 底栏/支付按钮 | `wap-footer.png`、`wap-footer-btn.png` |
| 登录提示 | `tooltip-image.png`、`login-tips.png` |
| Banner | `wap/common/{lang}/banner1.png`、`banner2.png` |
| 弹层 | `wap-pop-container-bg.png`、`wap-pop-ok-btn.png` |
| Cookie / 合规 | 文案为主；链接走多语言 JSON |

> **产品档位图**很多来自接口字段 `dns_object_url` / `object_url`，不是本地切图。

---

## 八、主流程需求（验收路径）

```
打开 ?gid=mpopen&is_wap=1&lang=en[&role_id=...]
  → 加载主题 CSS
  → Cookie 同意（首次）
  → list 拉渠道+档位（按规则过滤）
  → 有 role_id / cookie → 登录 + access
  → 选渠道 → 选档位 →（可选券）
  → Pay Now
  → placed 下单
  → popup：iframe；否则 location 跳转
       {orderCallback}?oid={order_id}&lang={lang}
  → 外部渠道收银（PayPal / Xsolla / Stripe…）
```

---

## 九、新旧项目差异（civ-pay-vue3 vs develop）

### 9.1 总览

| 维度 | origin/develop（线上） | civ-pay-vue3（当前） | 要 100% 一致需做什么 |
|------|------------------------|----------------------|----------------------|
| 框架 | Vue2 + Vuex | Vue3 + Pinia | 可保持新技术栈，对齐行为/UI |
| 视觉皮肤 | 完整 `static/mpopen` + rem 断点 | 仅简化 `wap.css` + `diamond.svg` | **整包迁移 CSS+图片** |
| 布局 | 左右栏 + 移动 sticky footer | 单栏简化商店 | 按 Wap.vue 结构还原 |
| 渠道优先 | ✅ | ✅（已有） | 对齐过滤规则 `showChannelRules` |
| 4 核心 API | ✅ | ✅ | 对齐 access 失败跳转策略 |
| template 拉主题 | ✅ | ❌ | 可硬编码 mpopen，或补接口 |
| Banner 轮播 | ✅ | ❌ | 补组件 + 多语言图 |
| FAQ / Help 弹层 | ✅ | 仅外链 FaqLink | 还原弹层与文案 |
| 优惠券 | 有逻辑 | 未接（coupon 空） | 确认线上开关后补 |
| Cookie | ✅ 且管 role cookie | ✅ 简化版 | 对齐 cookie 键与 gating |
| 语言 | 7 语 + 整页 reload | 8 语（含 zh）+ router.replace | 对齐 7 语与切换方式 |
| 埋点 | Mdata JSONP | ❌ | 补埋点 |
| 结果页 | 无（外跳） | 有 `/result` | 主路径改为外跳；结果页可选 |
| 加桌 PWA | 有（奖励关） | 有简化版 | 对齐旧 UI/文案 |
| 活动模块 | 多，开关关 | 无 | 首期可不做 |

### 9.2 视觉差距（最大）

新项目目前本地静态资源几乎只有：

- `public/static/mpopen/wap.css`
- `public/static/mpopen/diamond.svg`

旧站有 **整套 PNG 皮肤 + 多份响应式 CSS（约 53MB）**。  
**没有设计稿时，直接复制旧站 `static/mpopen` 即可「切图」。**

### 9.3 功能差距（按优先级）

**P0（不做则无法称一致）**

1. 迁移 `static/mpopen` 皮肤与图片，按旧 class/结构挂载  
2. 还原左栏品牌区 + Banner + 移动 sticky 支付栏视觉  
3. 渠道过滤规则与渠道选中态皮肤  
4. FAQ / Help 弹层与多语言文案迁移  
5. 下单后外跳路径与线上一致（含 popup）

**P1（线上体验一致）**

6. Cookie 与 role_id cookie 行为  
7. 语言列表与切换（整页 reload 或等价）  
8. 登录「找 ID」tooltip  
9. Mdata 埋点  
10. access 失败跳转还款/提示页

**P2（开关再开时）**

11. 优惠券  
12. 活动组件与对应资源目录  

---

## 十、建议落地顺序（冲 100% 一致）

1. **资源迁入**：复制 `static/mpopen` → `civ-pay-vue3/public/static/mpopen`  
2. **结构对齐**：PayPage 按 `Wap.vue` 分区（左栏 / 右栏 / footer / mobile bar）  
3. **样式对齐**：引入 `main*.css`，接 rem 与断点逻辑  
4. **文案对齐**：迁移 `language/mpopen/lang_*.json` 的 `wap` 字段  
5. **交互对齐**：Banner、FAQ、Help、tooltip、渠道规则  
6. **支付路径对齐**：外跳 URL、popup、埋点  
7. **并排验收**：同 URL 参数下旧站 vs 新站截图对比（en + ar）

---

## 十一、关键旧站文件索引

| 用途 | 路径 |
|------|------|
| 配置/开关 | `slimvue-website/website/common/config.js` |
| WAP 壳 | `.../components/Wap.vue` |
| 主商店 UI | `.../components/shop/SelectChannelFirstShop.vue` |
| 下单 | `.../store/modules/wap_post_order.js` |
| 登录/风控 | `.../store/modules/wap.js` |
| 套餐 | `.../store/modules/get_package_info.js` |
| 文案 | `.../language/mpopen/lang_*.json` |
| 皮肤 | `slimvue-website/static/mpopen/` |
| Banner 源 | `支付页banner/` |
| API 集合 | `docs/pay-api.postman_collection.json` |

---

## 十二、验收定义（Definition of Done）

在相同测试环境与相同 URL 参数下：

1. 布局、背景、按钮、档位卡片、渠道选中态与旧站视觉一致（允许 ±1px 字体渲染差）  
2. 渠道列表过滤结果一致  
3. 登录 / 下单 / 跳转路径一致  
4. en 与 ar（RTL）两套语言视觉正确  
5. Cookie、FAQ、Banner、底栏链接可用  
6. 核心 4 接口请求字段与旧站对齐  

达到以上即视为 **100% 一致（相对 develop 当前线上能力）**；活动类关闭功能不纳入首期 DoD，除非线上开关打开。
