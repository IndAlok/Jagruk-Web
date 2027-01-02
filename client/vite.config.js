import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react({ include: /\.jsx?$/ })],
  // keeps jsx in .js files and process.env.REACT_APP_* working as before.
  esbuild: { loader: 'jsx', include: /src\/.*\.jsx?$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
  define: { 'process.env': loadEnv(mode, process.cwd(), 'REACT_APP_') },
  build: { outDir: 'build', assetsDir: 'static', target: 'es2017' },
  server: { port: 3000, open: true },
}))
