import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function githubPagesSpaFallback() {
  let outDir;
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
    },
  };
}

// The deploy workflow passes the GitHub Pages base path (e.g. "/repo-name"
// for project pages, or "" for a custom domain) via BASE_PATH.
const basePath = process.env.BASE_PATH || '/';
const base = basePath.endsWith('/') ? basePath : `${basePath}/`;

export default defineConfig({
  base,
  plugins: [react(), githubPagesSpaFallback()],
  build: { outDir: 'build' },
});
