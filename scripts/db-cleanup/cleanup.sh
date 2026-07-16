#!/bin/bash
# 活动数据库清理脚本
# 用途：在执行 Playwright 自动化测试前清空测试数据库数据
# 使用方式：./scripts/db-cleanup/cleanup.sh
#
# 环境变量（可选，未设置时使用默认值）：
#   DB_HOST - 数据库主机 (默认: 10.1.1.25)
#   DB_USER - 数据库用户 (默认: root)
#   DB_PASS - 数据库密码 (默认: 123456)
#   DB_NAME - 数据库名称 (默认: activity)

set -e

DB_HOST="${DB_HOST:-10.1.1.25}"
DB_USER="${DB_USER:-root}"
DB_PASS="${DB_PASS:-123456}"
DB_NAME="${DB_NAME:-activity}"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=========================================="
echo "  活动数据库清理脚本"
echo "=========================================="
echo "目标数据库: ${DB_HOST} / ${DB_NAME}"
echo "执行时间: $(date '+%Y-%m-%d %H:%M:%S')"
echo "------------------------------------------"

mysql -h "$DB_HOST" -u"$DB_USER" -p"$DB_PASS" "$DB_NAME" < "$SCRIPT_DIR/cleanup.sql"

echo "=========================================="
echo "  数据库清理完成！"
echo "=========================================="
