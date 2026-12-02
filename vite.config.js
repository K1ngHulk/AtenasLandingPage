import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import contactHandler from './api/contact.js';

const MAX_BODY_BYTES = 16 * 1024;

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let raw = '';

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      raw += chunk;
    });

    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

/**
 * Expone /api/contact en desarrollo usando el mismo handler serverless de producción.
 */
function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.url && req.url !== '/' && req.url !== '') {
          return next();
        }

        try {
          req.body = req.method === 'POST' ? await readJsonBody(req) : {};
        } catch (error) {
          const isTooLarge = error.message === 'PAYLOAD_TOO_LARGE';
          return sendJson(res, isTooLarge ? 413 : 400, {
            ok: false,
            error: isTooLarge ? 'La solicitud excede el tamaño permitido.' : 'JSON inválido.',
          });
        }

        const compatRes = {
          status(code) {
            res.statusCode = code;
            return this;
          },
          setHeader(name, value) {
            res.setHeader(name, value);
            return this;
          },
          json(payload) {
            sendJson(res, res.statusCode || 200, payload);
            return this;
          },
        };

        try {
          await contactHandler(req, compatRes);
        } catch (error) {
          console.error('[api/contact] Error inesperado:', error);
          sendJson(res, 500, { ok: false, error: 'Error interno al procesar la solicitud.' });
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  Object.assign(process.env, env);

  const base =
    process.env.VITE_BASE_PATH ||
    (process.env.GITHUB_ACTIONS ? '/AtenasLandingPage/' : '/');

  return {
    base,
    plugins: [react(), tailwindcss(), localContactApiPlugin()],
  };
});
