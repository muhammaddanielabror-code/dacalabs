import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {fileURLToPath} from 'node:url';

export default defineConfig({
  plugins:[react(),tailwindcss()],
  build:{rollupOptions:{input:{
    home:fileURLToPath(new URL('./index.html',import.meta.url)),
    pricelist:fileURLToPath(new URL('./pricelist/index.html',import.meta.url)),
  }}},
});
