# 技术栈

- 框架：Vue 2.6（Options API）
- 状态管理：Vuex 3
- 路由：Vue Router 3（history 模式）
- 构建工具：Vue CLI 4.5（`@vue/cli-service`）
- 样式：SCSS（`sass` + `sass-loader`）
- 代码规范：ESLint + Prettier（`plugin:vue/essential` + `eslint:recommended` + `@vue/prettier`）
- 转译：Babel（`@vue/cli-plugin-babel`）
- Node 版本要求：12（见 build.json）

## 主要依赖

| 库 | 用途 |
|---|---|
| `axios` + `qs` | HTTP 请求（封装在 `src/api/request.js`） |
| `moment` | 日期时间格式化 |
| `animejs` | 动画效果 |
| `pixi.js` + `pixi-spine` | Spine 骨骼动画渲染 |
| `html2canvas` | 页面截图 |
| `vue-clipboard2` | 剪贴板复制 |
| `vue-meta-info` | HTML meta 标签管理 |
| `flag-icon-css` | 语言选择器国旗图标 |
| `ismobilejs` | 设备类型检测（PC/移动端） |
| `@oasis-games/front-components-tapzen-net` | 第三方登录组件（Facebook/Google/Apple） |

## 常用命令

```bash
npm run serve    # 本地开发服务器
npm run build    # 生产环境构建（输出到 dist/）
npm run release  # 同 build
npm run lint     # ESLint 检查及自动修复
```

## 代码规范

- 生产环境中 `console` 和 `debugger` 会触发 warn
- 使用 Prettier 格式化
- Vue 模板遵循 `plugin:vue/essential` 规则
- 浏览器兼容：> 1%，最近 2 个版本，非已停止维护的浏览器
