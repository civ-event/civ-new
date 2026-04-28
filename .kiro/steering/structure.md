# 项目结构

```
src/
├── main.js              # 应用入口，注册插件和全局配置
├── App.vue              # 根组件，仅包含 router-view 和全局样式
├── api/
│   ├── request.js       # Axios 实例封装（get/post/put），含拦截器和统一错误处理
│   └── index.js         # API 接口定义（签到、充值、抽奖等）
├── views/
│   ├── Home.vue         # 主页面，根据 ismobile 状态切换 PC/移动端布局，管理所有弹窗
│   ├── Index.vue        # 移动端主布局（导航栏 + 各活动模块组合）
│   ├── Pc.vue           # PC 端主布局
│   ├── Part1-4.vue      # 移动端各活动区块
│   ├── PcPart1-4.vue    # PC 端各活动区块
│   ├── PuzzlePart.vue / PcPuzzlePart.vue      # 拼图活动
│   ├── RechargePart.vue / PcRechargePart.vue   # 累充活动
│   ├── RechargeLotteryPart.vue / PcRechargeLotteryPart.vue  # 充值抽奖
│   └── ThankYouPart.vue / PcThankYouPart.vue   # 感谢礼包
├── components/          # 可复用弹窗和 UI 组件（规则弹窗、记录弹窗、奖励弹窗等）
├── store/
│   └── index.js         # Vuex 单文件 store（state/mutations/actions 全部集中）
├── router/
│   └── index.js         # 路由配置，每种语言一个路径，全部指向 Home 组件
├── langs/
│   ├── index.js         # 语言包汇总导出
│   └── {lang}.js        # 各语言翻译文件（en/es/de/fr/ru/pt/ja/ko/tw/th/zh）
├── utils/
│   ├── px2rem.js        # 移动端 rem 适配（基准 750px）
│   ├── facebook.js      # Facebook SDK 初始化
│   ├── jsBridge.js      # 原生 App 通信桥接
│   ├── jsonp.js         # JSONP 数据上报
│   ├── PixiSpineApp.js  # Pixi.js Spine 动画封装
│   └── flexible.js      # 弹性布局工具
└── assets/
    ├── pc/              # PC 端图片资源
    │   └── common/      # 公共资源（按模块分子目录：1/2/3/float/header/puzzle）
    └── wap/             # 移动端图片资源
        ├── common/      # 公共资源
        └── {lang}/      # 各语言专属图片（含本地化文字的图片）
```

## 架构模式

- PC 和移动端使用独立的视图组件（`Pc*.vue` vs `Part*.vue`），通过 `ismobilejs` 在 Home.vue 中切换
- 所有弹窗状态集中在 Vuex store 中管理，通过 `showXxxDialog` 布尔值控制显隐
- 图片资源按平台（pc/wap）和语言分目录存放
- i18n 采用自定义方案：`src/langs/` 下的 JS 对象，通过 Vuex getter `language` 访问
- 移动端使用 `px2rem` 做 rem 适配，设计稿基准宽度 750px
- API 层统一封装在 `src/api/request.js`，错误处理包含 403 自动跳转登录和活动过期检测
