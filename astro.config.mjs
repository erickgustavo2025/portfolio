import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://erickgustavo.vercel.app',
  // Nada embutido na página: assim o cabeçalho de segurança só libera arquivos do próprio site.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
