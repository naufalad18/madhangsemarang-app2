import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['.ngrok-free.dev'], // ← tambahkan baris ini
    host: true, // biar bisa diakses dari luar localhost
  },
})
