import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "chrome75",
  },
  server: {
    port: 5173,
    host: true,
    allowedHosts: ["790a-2405-201-a807-8a7e-9473-97e5-a475-3b0c.ngrok-free.app"],
  },
})
