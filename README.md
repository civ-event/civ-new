# civ-new

CIV 活动前端（PC + 移动端 H5）。

## 目录

- `vue/` — PC 端
- `mobile/CIV网页移动端/vue/` — 移动端 H5

## 开发

```bash
# PC
cd vue
cp .env.development.example .env.development
# 按需填写本地 token 等，勿提交 .env.development
npm install && npm run dev

# Mobile
cd mobile/CIV网页移动端/vue
cp .env.development.example .env.development
npm install && npm run dev
```

## 敏感信息（勿提交）

以下内容只放在本地，仓库只保留 `*.example` 占位：

- `.env` / `.env.development` / `.env.production` 及任意真实配置
- `VITE_DEV_ACCESS_TOKEN`、JWT、`player_token`、登录态
- OAuth Client Secret、私钥（`.pem` / `.p12` / `.key`）、证书
- 内网地址、个人调试账号密码

提交前请确认：`git status` 中无上述文件；需要密钥时用 example 复制后本地填写。
