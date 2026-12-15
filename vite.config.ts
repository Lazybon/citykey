import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

const onRegRu = process.env.CITYKEY_TARGET === 'regru'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  define: {
    __LEADS_ENDPOINT__: JSON.stringify(onRegRu ? '/api/leads.php' : '/api/leads'),
    __TELEGRAM_ENABLED__: onRegRu
      ? process.env.REGRU_TELEGRAM_ENABLED === 'true'
      : Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim() && process.env.TELEGRAM_CHAT_ID?.trim()),
  },
  plugins: [inspectAttr(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
