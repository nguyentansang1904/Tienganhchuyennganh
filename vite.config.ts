import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

/** Gộp JS + CSS vào một file index.html để mở trực tiếp từ USB, không cần máy chủ. */
function singleFile(): Plugin {
  return {
    name: 'single-file',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html'];
      if (page?.type !== 'asset') return;
      let html = String(page.source);
      for (const [name, file] of Object.entries(bundle)) {
        if (name === 'index.html') continue;
        const path = name.replace(/[.]/g, '\\.');
        if (file.type === 'chunk') {
          const code = file.code.replace(/<\/script/gi, '<\\/script');
          html = html.replace(new RegExp(`<script[^>]*src="\\./${path}"[^>]*></script>`), () => `<script type="module">${code}</script>`);
        } else if (name.endsWith('.css')) {
          html = html.replace(new RegExp(`<link[^>]*href="\\./${path}"[^>]*>`), () => `<style>${file.source}</style>`);
        } else continue;
        delete bundle[name];
      }
      page.source = html;
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), singleFile()],
  build: { target: 'es2022', modulePreload: false, chunkSizeWarningLimit: 1500 },
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  server: { port: 3100 },
});
