# civ-new

CIV 活动 / 支付相关前端（PC + 移动端 H5 + 浏览器支付页）。

## 目录

- `vue/` — PC 端活动页
- `mobile/CIV网页移动端/vue/` — 移动端 H5 活动页
- `pay/` — 浏览器支付页（Vue3 + Vite + Pinia）

## 开发

```bash
# PC
cd vue && npm install && npm run dev

# Mobile
cd mobile/CIV网页移动端/vue && npm install && npm run dev

# Pay
cd pay && cp .env.development.example .env.development
# 按需改 .env.development 后
npm install && npm run dev
```
