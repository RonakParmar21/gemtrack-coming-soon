import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleContactRequest } from './server/smtp-handler.mjs';

function attachContactMiddleware(middlewares: Connect.Server, mode: string) {
  middlewares.use('/api/contact', async (req, res) => {
    const env = loadEnv(mode, process.cwd(), '');
    await handleContactRequest(req, res, env);
  });
}

function devSmtpMiddlewarePlugin(): Plugin {
  return {
    name: 'gemtrack-dev-smtp-middleware',
    configureServer(server) {
      attachContactMiddleware(server.middlewares, server.config.mode);
    },
    configurePreviewServer(server) {
      attachContactMiddleware(server.middlewares, server.config.mode);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devSmtpMiddlewarePlugin()],
  base: '/',
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/motion') ||
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/lenis')
          ) {
            return 'vendor-motion';
          }
          if (id.includes('node_modules/react')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
});
