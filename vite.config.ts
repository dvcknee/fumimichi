import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { createApiApp } from './src/server/app';
import { createNodeSqliteDatabase } from './src/server/node_sqlite';

const DEV_MAX_BODY_BYTES = 512 * 1024;

function localApiPlugin(): Plugin {
  let apiHandler: ((req: IncomingMessage, res: ServerResponse, next: () => void) => void) | null = null;

  const ensureHandler = () => {
    if (apiHandler) return apiHandler;
    const dbPath = path.resolve(process.cwd(), '.local/fumimichi.sqlite');
    const db = createNodeSqliteDatabase(dbPath);
    const app = createApiApp();

    apiHandler = async (req, res, next) => {
      if (!req.url?.startsWith('/api/')) {
        next();
        return;
      }

      const chunks: Buffer[] = [];
      let receivedBytes = 0;
      for await (const chunk of req) {
        const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        receivedBytes += buf.byteLength;
        if (receivedBytes > DEV_MAX_BODY_BYTES) {
          res.statusCode = 413;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Payload exceeds maximum byte limit.' }));
          return;
        }
        chunks.push(buf);
      }
      const bodyBuffer = Buffer.concat(chunks);

      const headers = new Headers();
      for (const [key, val] of Object.entries(req.headers)) {
        if (Array.isArray(val)) {
          for (const item of val) headers.append(key, item);
        } else if (typeof val === 'string') {
          headers.set(key, val);
        }
      }

      const host = req.headers.host ?? 'localhost:5173';
      const method = req.method ?? 'GET';
      const webReq = new Request(`http://${host}${req.url}`, {
        method,
        headers,
        body: method === 'GET' || method === 'HEAD' ? undefined : bodyBuffer,
      });

      const webRes = await app.fetch(webReq, { DB: db });
      res.statusCode = webRes.status;
      webRes.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      const outBuf = Buffer.from(await webRes.arrayBuffer());
      res.end(outBuf);
    };

    return apiHandler;
  };

  return {
    name: 'fumimichi-local-d1-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        ensureHandler()(req, res, next);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        ensureHandler()(req, res, next);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (
            norm.includes('/node_modules/react/') ||
            norm.includes('/node_modules/react-dom/') ||
            norm.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          if (
            norm.endsWith('/src/content/unit_set_manifest.ts') ||
            norm.endsWith('/src/content/manifest.ts') ||
            norm.endsWith('/src/content/syllabus.ts')
          ) {
            return 'curriculum-manifest';
          }
          return undefined;
        },
      },
    },
  },
});
