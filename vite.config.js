/*
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-12-03 10:55:17
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2025-12-04 11:57:32
 * @FilePath: /google-hotel-web/vite.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineConfig } from 'vite'
import path from 'path'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
// import PrerenderSpaPlugin from "prerender-spa-plugin";
// import path from "path";
// https://vite.dev/config/
var proxyUrl = 'http://system-gw.dev.arltr.cn'
var proxyUrlQc = 'http://system-gw.qc.arltr.cn'
var proxyUrlZs = 'http://sys-gw.prod.arltr.cn'

const testUrl = 'http://127.0.0.1:4523/m1/7479701-7214944-default'
export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  plugins: [
    vue(),
    AutoImport({
      imports: ['vue', 'vue-router'],
      dirs: ['./src/composables', './src/utils'],
      dts: './src/auto-imports.d.ts',
      eslintrc: {
        enabled: true,
        filepath: './.eslintrc-auto-import.json',
        globalsPropValue: true,
      },
    }),
    // new PrerenderSpaPlugin({
    //   staticDir: path.join(__dirname, "dist"),
    //   routes: ["/", "/home", "/test", "/about"],
    //   renderer: new PrerenderSpaPlugin.PuppeteerRenderer({
    //     timeout: 0,
    //     maxConcurrentRoutes: 1,
    //     renderAfterTime: 5000,
    //     headless: false,
    //   }),
    // }),
  ],
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          'arcoblue-6': '#3872E4',
          'primary-6': 'rgb(var(--arcoblue-6))',
          'primary-color': 'rgb(var(--arcoblue-6))',
          'success-color': 'rgb(var(--green-6))',
          'warn-color': 'rgb(var(--red-6))',
          'error-color': 'rgb(var(--red-6))',
          'border-color-base': '#F3F4F8',
          'warning-color': '#faad14',
          'text-color-second': 'var(--color-neutral-6)',
        },
        javascriptEnabled: true,
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        token: path.resolve(__dirname, 'token.html'),
        index: path.resolve(__dirname, 'index.html'),
      },
      output: {
        dir: path.resolve(__dirname, './dist'),
      },
    },
  },
  server: {
    host: true,
    open: true,
    port: 5900,
    proxy: {
      // '^/app/google/common': {
      //   // target: 'http://192.168.8.34:8055',
      //   target: testUrl,
      //   changeOrigin: true,
      //   rewrite: (path) => {
      //     return path.replace(/^\/app\/google\/common/, '')
      //   },
      // },
      '^/app': {
        target: proxyUrl,
        // target: 'https://jms.hitrips.cn',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
