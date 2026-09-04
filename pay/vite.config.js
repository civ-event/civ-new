import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [vue()],
    server: {
      host: '0.0.0.0',
      port: 8091,
      proxy: {
        '/pay-api': {
          target: env.VITE_PAY_API_TARGET || 'https://pay-api-test.mars-era.cn',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/pay-api/, ''),
        },
      },
    },
  };
});
