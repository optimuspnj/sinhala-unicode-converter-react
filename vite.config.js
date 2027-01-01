import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Must match the GitHub repository name for GitHub Pages project sites.
const repoName = 'sinhala-unicode-converter-react';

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

export default defineConfig(({ command, isPreview }) => ({
  // Project pages are served from /<repo>/, while the dev server stays at /.
  base: command === 'build' || isPreview ? `/${repoName}/` : '/',
  plugins: [react(), githubPagesSpaFallback()],
  build: { outDir: 'build' },
}));
