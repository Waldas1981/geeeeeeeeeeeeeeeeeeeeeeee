import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages hosts this project beneath the repository path; local previews use /.
  base: process.env.NODE_ENV === 'production' ? '/geeeeeeeeeeeeeeeeeeeeeeee/' : '/',
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
