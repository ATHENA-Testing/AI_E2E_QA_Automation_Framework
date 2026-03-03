// client/vite.config.mts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      // Choose ONE mapping for @shared based on where the files live:
      // If you have a repo-level shared folder:
      '@shared': path.resolve(__dirname, '../shared'),
      // If your shared constants live under client/src/shared instead, use:
      // '@shared': path.resolve(__dirname, 'src/shared'),
    },
  },
})