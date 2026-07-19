import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/',
  resolve: {
    alias: {
      'react-icons/hi': path.resolve(__dirname, 'node_modules/react-icons/hi/index.js'),
      'react-icons/fa': path.resolve(__dirname, 'node_modules/react-icons/fa/index.js'),
    },
  },
})
