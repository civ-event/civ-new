# 数据库清理脚本

## 用途

在执行 Playwright 自动化测试前，清空测试数据库中的活动相关数据，确保测试环境干净。

## 数据库连接信息

| 项目 | 默认值 |
|------|--------|
| 主机 | 10.1.1.25 |
| 用户名 | root |
| 密码 | 123456 |
| 数据库 | activity |

## 使用方式

### 方式一：直接执行 Shell 脚本

```bash
./scripts/db-cleanup/cleanup.sh
```

### 方式二：使用环境变量覆盖默认配置

```bash
DB_HOST=10.1.1.25 DB_USER=root DB_PASS=123456 ./scripts/db-cleanup/cleanup.sh
```

### 方式三：直接执行 SQL 文件

```bash
mysql -h 10.1.1.25 -uroot -p123456 < scripts/db-cleanup/cleanup.sql
```

### 方式四：通过 npm 脚本执行

```bash
npm run db:cleanup
```

## 清理的数据表

| 表名 | 说明 |
|------|------|
| lotteries | 抽奖记录 |
| lottery_records | 抽奖结果记录 |
| recharge_reward_records | 充值奖励记录 |
| request_logs | 请求日志 |
| requests | 请求记录 |
| tickets | 抽奖券 |
| tasks | 任务记录 |
| user_recharge_records | 用户充值记录 |
| monthly_sign_in_records | 每日签到记录 |
| flower_delivery_addresses | 送花地址 |
| users | 用户表 |
| user_puzzle_reward_record | 拼图奖励记录 |
| user_puzzle_progress | 拼图进度 |

## 注意事项

- 此脚本仅用于**测试环境**，请勿在生产环境执行
- 执行后所有用户数据将被清空，需要重新登录和绑定角色
- 确保 MySQL 客户端已安装且网络可达目标数据库
