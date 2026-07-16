-- 活动数据库清理脚本
-- 用途：在执行 Playwright 自动化测试前清空测试数据库数据
-- 使用方式：mysql -h 10.1.1.25 -uroot -p123456 < cleanup.sql

USE activity;

DELETE FROM lotteries;
DELETE FROM lottery_records;
DELETE FROM recharge_reward_records;
DELETE FROM request_logs;
DELETE FROM requests;
DELETE FROM tickets;
DELETE FROM tasks;
DELETE FROM user_recharge_records;
DELETE FROM monthly_sign_in_records;
DELETE FROM flower_delivery_addresses;
DELETE FROM users;
DELETE FROM user_puzzle_reward_record;
DELETE FROM user_puzzle_progress;

SELECT 'Database cleanup completed successfully.' AS status;
