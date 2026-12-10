import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// يجعل الموقع المبني يعمل أيضاً بفتح index.html بالنقر المزدوج (بدون خادم)،
// وعلى أي استضافة ثابتة، حتى لو رُفع داخل مجلد فرعي.
const fileFriendly = () => ({
  name: 'file-friendly',
  enforce: 'post',
  transformIndexHtml(html) {
    return html
      .replace(/<script type="module" crossorigin/g, '<script defer')
      .replace(/ crossorigin/g, '')
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), fileFriendly()],
  build: {
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
})
