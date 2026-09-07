# anniversary（CIV 9 月网页活动）

基线：线上 `civ-event` develop 同源；远端分支 `feature/sept-webevent`。

## 双包说明

| 包 | `VUE_APP_PACK` | 域名 | 语言 |
|---|---|---|---|
| 主包 | `main`（默认） | `popepoch-realm.nex-wave-tech.com` | en/de/fr/es/pt/ru/ar/zh |
| 繁中包 | `tw` | 待定 | 仅 tw |

```bash
# 主包本地
cp .env.example .env   # 填 SOURCE 等，勿提交
npm install && npm run serve

# 繁中包本地（域名/game code 到位后）
cp .env.tw.example .env
# 设置 VUE_APP_PACK=tw 与独立 SOURCE/GAME
npm run serve
```

配置集中在 `src/config/pack.js`（语言列表、拼图 3 关）。

## 本期范围（活动页）

- 首页/签到换皮；累充个别奖励；**拼图 3 关**；无转盘
- 俄语社群按钮改 VK；阿语规则文案右对齐
- 支付页 / 官网（含繁中）后置

## Project setup

```
npm install
npm run serve
npm run build
```
