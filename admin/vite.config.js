import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

   server: {
    port: 5180,       // FIXED PORT
    strictPort: true // agar port busy hua to Vite dusra port nahi lega
   }
})
