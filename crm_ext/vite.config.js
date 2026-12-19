import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import frappeui from 'frappe-ui/vite'
import path from 'path'

// One ES module and one stylesheet, at fixed names, that msuite_campaigns adds
// to every /crm page (see msuite_campaigns/crm_ext.py).
export default defineConfig({
  plugins: [
    // only the ~icons/lucide/* imports; the rest is for a standalone app
    frappeui({
      lucideIcons: true,
      codeLanguages: false,
      frappeProxy: false,
      jinjaBootData: false,
      buildConfig: false,
    }),
    vue(),
  ],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(import.meta.dirname, 'src') },
      // pages route through CRM's own router; see src/shims/vue-router.js
      { find: /^vue-router$/, replacement: path.resolve(import.meta.dirname, 'src/shims/vue-router.js') },
    ],
    dedupe: ['vue', 'frappe-ui', 'reka-ui', '@vueuse/core'],
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: path.resolve(import.meta.dirname, '../msuite_campaigns/public/crm_ext'),
    emptyOutDir: true,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/main.js'),
      formats: ['es'],
      fileName: () => 'crm_ext.js',
      cssFileName: 'crm_ext',
    },
    minify: true,
    rolldownOptions: {
      output: { codeSplitting: false },
    },
  },
})
