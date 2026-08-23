import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base ('./') means the build works no matter what the repo name is,
// or whether it's served at the root of a domain or in a GitHub Pages
// subpath like https://username.github.io/repo-name/. Combined with the
// HashRouter used in src/main.jsx, this makes routing "just work" on GitHub
// Pages without any extra configuration. See README.md for details.
export default defineConfig({
  base: './',
  plugins: [react()],
})
