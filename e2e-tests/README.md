# Playwright 自动化冒烟测试

## 概述

本目录包含活动页面的 Playwright 自动化 UI 冒烟测试用例，覆盖所有核心功能模块。

## 目录结构

```
e2e-tests/
├── playwright.config.ts    # Playwright 配置（移动端 + PC 端两个项目）
├── global-setup.ts         # 全局 setup（测试前清空数据库）
├── package.json            # 独立的依赖管理
├── tsconfig.json           # TypeScript 配置
├── .env.example            # 环境变量示例
├── helpers/                # 测试辅助工具
│   ├── index.ts            # 统一导出
│   ├── auth.ts             # 认证/登录模拟
│   ├── constants.ts        # 常量（选择器、API路径、语言列表）
│   ├── api-mock.ts         # API Mock 工具
│   └── page-helpers.ts     # 页面操作辅助
├── tests/                  # 测试用例
│   ├── 01-page-load.spec.ts        # 页面加载与布局切换
│   ├── 02-login.spec.ts            # 登录与认证
│   ├── 03-bindRole.spec.ts         # 服务器/角色绑定
│   ├── 04-signIn.spec.ts           # 每日签到
│   ├── 05-lottery.spec.ts          # 幸运转盘/抽奖
│   ├── 06-recharge.spec.ts         # 累计充值奖励
│   ├── 07-puzzle.spec.ts           # 拼图小游戏
│   ├── 08-rechargeLottery.spec.ts  # 充值抽奖
│   ├── 09-thankYou.spec.ts         # 感谢礼包
│   ├── 10-language.spec.ts         # 多语言切换
│   └── 11-compatibility.spec.ts    # 兼容性与响应式
└── reports/                # 测试报告（自动生成，已 gitignore）
```

## 快速开始

### 1. 安装依赖

```bash
cd e2e-tests
npm install
npx playwright install
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件，根据实际环境修改配置
```

### 3. 启动被测应用

```bash
# 在项目根目录
npm run serve
```

### 4. 运行测试

```bash
cd e2e-tests

# 运行所有测试（含数据库清理）
npm test

# 仅运行移动端测试
npm run test:mobile

# 仅运行 PC 端测试
npm run test:desktop

# 有头模式（可观察浏览器操作）
npm run test:headed

# 调试模式
npm run test:debug

# 打开交互式 UI 界面
npm run test:ui
```

### 5. 查看报告

```bash
npm run report
```

## 测试前数据库清理

测试执行前会自动运行 `scripts/db-cleanup/cleanup.sh` 清空测试数据库数据。

### 单独执行数据库清理

```bash
# 从项目根目录
npm run db:cleanup

# 或直接执行脚本
./scripts/db-cleanup/cleanup.sh
```

### 跳过数据库清理

```bash
SKIP_DB_CLEANUP=true npm test
```

## 测试覆盖模块

| 编号 | 模块 | 测试文件 | 用例数 |
|------|------|----------|--------|
| 01 | 页面加载与布局 | 01-page-load.spec.ts | 5 |
| 02 | 登录与认证 | 02-login.spec.ts | 3 |
| 03 | 角色绑定 | 03-bindRole.spec.ts | 3 |
| 04 | 每日签到 | 04-signIn.spec.ts | 5 |
| 05 | 幸运转盘 | 05-lottery.spec.ts | 7 |
| 06 | 累计充值 | 06-recharge.spec.ts | 6 |
| 07 | 拼图游戏 | 07-puzzle.spec.ts | 7 |
| 08 | 充值抽奖 | 08-rechargeLottery.spec.ts | 6 |
| 09 | 感谢礼包 | 09-thankYou.spec.ts | 4 |
| 10 | 多语言切换 | 10-language.spec.ts | 7 |
| 11 | 兼容性响应式 | 11-compatibility.spec.ts | 5 |

**总计：58 条测试用例**

## 测试设备/浏览器

| 项目名 | 设备 | 说明 |
|--------|------|------|
| mobile-chrome | iPhone 14 | 移动端冒烟测试 |
| desktop-chrome | Desktop Chrome (1920x1080) | PC 端冒烟测试 |

## 认证说明

由于项目使用第三方 OAuth 登录（Facebook/Google/Apple），自动化测试通过以下方式模拟登录：

1. **Token 注入**：直接在 localStorage 设置 `accessToken`
2. **API Mock**：通过 Playwright 的 route 功能拦截 API 返回模拟数据

如需测试真实登录流程，设置环境变量 `E2E_ACCESS_TOKEN` 为有效的 token。

## 注意事项

- 数据库清理脚本仅用于**测试环境**
- 测试默认以 mock 模式运行，不依赖真实后端
- 如需对接真实 API，移除 `setupAllMocks()` 调用并设置有效 token
- 测试报告保存在 `reports/` 目录下
