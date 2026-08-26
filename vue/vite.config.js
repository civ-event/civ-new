import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import vue2 from '@vitejs/plugin-vue2';
import { viteMockServe } from 'vite-plugin-mock';

const require = createRequire(import.meta.url);
const rootDir = path.dirname(fileURLToPath(import.meta.url));
const vue3Runtime = path.resolve(rootDir, 'node_modules/vue/dist/vue.runtime.esm-bundler.js');
const vue2Runtime = path.resolve(rootDir, 'node_modules/vue2/dist/vue.runtime.esm.js');
const vue2Compiler = require('vue2/compiler-sfc');

function isTapzenRelated(id = '') {
  const normalized = String(id).replace(/\\/g, '/');
  return (
    normalized.includes('/@oasis-games/front-components-tapzen-net/')
    || normalized.includes('/src/login/')
    || normalized.includes('plugin-vue2:')
  );
}

/** 仅让公共登录组件（Vue2）解析到 vue2，主应用仍用 Vue3 */
function vue2AliasForTapzen() {
  return {
    name: 'vue2-alias-for-tapzen',
    enforce: 'pre',
    resolveId(id, importer) {
      if (id !== 'vue' || !importer) return null;
      if (isTapzenRelated(importer)) {
        return vue2Runtime;
      }
      return null;
    },
  };
}

/**
 * 包装 @vitejs/plugin-vue2：只处理 tapzen / login island。
 * 原插件对 `?vue` 虚拟模块不过滤，会误伤 Vue3 的 App.vue。
 */
function vue2TapzenOnly() {
  const inner = vue2({
    compiler: vue2Compiler,
    include: [
      /node_modules[\\/]@oasis-games[\\/]front-components-tapzen-net[\\/].*\.vue$/,
      /src[\\/]login[\\/].*\.vue$/,
    ],
  });

  return {
    name: 'vite:vue2-tapzen-only',
    configResolved: inner.configResolved?.bind(inner),
    configureServer: inner.configureServer?.bind(inner),
    buildStart: inner.buildStart?.bind(inner),
    handleHotUpdate(ctx) {
      if (!isTapzenRelated(ctx.file)) return;
      return inner.handleHotUpdate.call(this, ctx);
    },
    async resolveId(id, importer, options) {
      if (!isTapzenRelated(id) && !isTapzenRelated(importer || '')) return null;
      if (!inner.resolveId) return null;
      return inner.resolveId.call(this, id, importer, options);
    },
    load(id, options) {
      if (!isTapzenRelated(id)) return null;
      if (!inner.load) return null;
      return inner.load.call(this, id, options);
    },
    async transform(code, id, options) {
      if (!isTapzenRelated(id)) return null;
      if (!inner.transform) return null;
      return inner.transform.call(this, code, id, options);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const useMock = env.VITE_USE_MOCK === 'true';

  return {
    plugins: [
      vue2AliasForTapzen(),
      vue2TapzenOnly(),
      vue({
        exclude: [
          /node_modules[\\/]@oasis-games[\\/]front-components-tapzen-net/,
          /src[\\/]login[\\/]/,
        ],
      }),
      viteMockServe({
        mockPath: 'mock',
        enable: command === 'serve' && useMock,
        watchFiles: true,
      }),
    ],
    resolve: {
      alias: [
        { find: 'vue2', replacement: vue2Runtime },
        { find: 'vue', replacement: vue3Runtime },
      ],
    },
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },
    optimizeDeps: {
      exclude: ['@oasis-games/front-components-tapzen-net'],
    },
    server: {
      host: '0.0.0.0',
      port: 5176,
      proxy: {
        '/api': {
          target: 'https://activity-api-test.mars-era.cn',
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
