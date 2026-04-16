# 产品概述

本项目是手游《Influencer Story: Rise to Fame》的线上活动推广页面，由 Oasis Games（Future Fusion Energy 品牌）发行。

该网站是一个限时周年庆/运营活动页面，包含以下功能模块：
- 每日签到奖励（连续签到累计系统）
- 幸运转盘/抽奖（免费抽奖和付费抽奖）
- 累计充值里程碑奖励（499、999、1999、2999、4999、9999 多档位）
- 拼图小游戏（多关卡进度和碎片收集）
- 充值抽奖及累计抽奖次数里程碑奖励
- 感谢礼包领取
- 社交分享（Facebook、Twitter/X、Discord）

页面完全响应式，PC 端固定宽度 1920px，移动端（WAP）基于 750px rem 适配。支持 11 种语言，使用 URL 路径进行语言路由（如 `/en`、`/ja`、`/zh`）。

用户通过第三方登录组件（`@oasis-games/front-components-tapzen-net`）认证，支持 Facebook、Google 和 Apple 登录。登录后需绑定游戏服务器/角色才能参与活动。

所有活动数据通过 REST API 管理（基础 URL 通过 `VUE_APP_URL` 环境变量配置）。认证 token 存储在 localStorage 中，通过 `accessToken` 请求头发送。

# 通用规则

- 所有对话和回复必须使用中文
