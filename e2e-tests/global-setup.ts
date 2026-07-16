import { execSync } from 'child_process';
import path from 'path';

/**
 * Playwright 全局 setup
 * 在所有测试执行前清空测试数据库数据
 */
async function globalSetup() {
  console.log('\n🗄️  正在执行数据库清理脚本...\n');

  const cleanupScript = path.resolve(__dirname, '../scripts/db-cleanup/cleanup.sh');

  try {
    const output = execSync(cleanupScript, {
      encoding: 'utf-8',
      env: {
        ...process.env,
        DB_HOST: process.env.DB_HOST || '10.1.1.25',
        DB_USER: process.env.DB_USER || 'root',
        DB_PASS: process.env.DB_PASS || '123456',
        DB_NAME: process.env.DB_NAME || 'activity',
      },
    });
    console.log(output);
    console.log('✅ 数据库清理完成\n');
  } catch (error) {
    console.error('❌ 数据库清理失败:', (error as Error).message);
    console.error('⚠️  如果不需要清理数据库，可设置环境变量 SKIP_DB_CLEANUP=true');

    if (process.env.SKIP_DB_CLEANUP !== 'true') {
      throw error;
    }
  }
}

export default globalSetup;
