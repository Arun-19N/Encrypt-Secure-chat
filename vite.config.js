import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  // In development (npm run dev), base is '/'
  // In production build (npm run build), base is the repo name
  const base = command === 'serve' 
    ? '/' 
    : '/Encrypt-Secure-chat/'
  
  return {
    plugins: [react()],
    base: base,
  }
})