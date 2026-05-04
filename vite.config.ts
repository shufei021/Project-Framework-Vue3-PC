import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { resolve } from 'path'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import viteCompression from 'vite-plugin-compression'
import { viteMockServe } from 'vite-plugin-mock'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const isMock = env.VITE_USE_MOCK === 'true'
  
  return {
    plugins: [
      vue(),
      vueJsx(),
      createSvgIconsPlugin({
        iconDirs: [resolve(process.cwd(), 'src/assets/svgs')],
        symbolId: 'icon-[name]'
      }),
      AutoImport({
        imports: ['vue', 'vue-router', 'pinia', '@vueuse/core', { 'vue-i18n': ['useI18n', 't'] }],
        dts: 'src/types/auto-imports.d.ts',
        resolvers: [ElementPlusResolver()]
      }),
      Components({
        dts: 'src/types/components.d.ts',
        resolvers: [ElementPlusResolver()]
      }),
      viteCompression({
        algorithm: 'gzip',
        ext: '.gz'
      }),
      isMock && viteMockServe({
        mockPath: 'src/mock',
        enable: mode === 'development',
        logger: true
      })
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
        '#': resolve(__dirname, 'types')
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/assets/styles/variables.scss" as *;`
        }
      }
    },
    server: {
      port: 3000,
      open: true,
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          bypass: (req) => {
            if (isMock) {
              const mockPaths = [
                '/api/user/login',
                '/api/user/info',
                '/api/user/logout',
                '/api/user/list',
                '/api/dashboard/overview',
                '/api/dashboard/salesTrend',
                '/api/dashboard/category',
                '/api/dashboard/orders',
                '/api/dashboard/announcements'
              ]
              const url = new URL(req.url || '', `http://${req.headers.host}`)
              if (mockPaths.includes(url.pathname)) {
                return url.pathname
              }
            }
            return null
          }
        }
      }
    },
    build: {
      outDir: 'dist',
      sourcemap: env.VITE_BUILD_SOURCEMAP === 'true',
      chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: '[ext]/[name]-[hash].[ext]',
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('vue') || id.includes('vue-router') || id.includes('pinia')) {
                return 'vue'
              }
              if (id.includes('element-plus')) {
                return 'elementPlus'
              }
              if (id.includes('echarts') || id.includes('vue-echarts')) {
                return 'echarts'
              }
              return 'vendor'
            }
          }
        }
      }
    }
  }
})