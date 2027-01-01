import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import contact from './api/contact.mjs';

export default defineConfig(({ mode }) => {
  const mailSettings = loadEnv(mode, '.', ['RESEND_API_KEY', 'CONTACT_FROM_EMAIL']);

  return {
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'studio-contact',
      configureServer(server) {
        server.middlewares.use('/api/contact', (req, res) => void contact(req, res, mailSettings));
      },
      configurePreviewServer(server) {
        server.middlewares.use('/api/contact', (req, res) => void contact(req, res, mailSettings));
      },
    },
  ],
  };
});
