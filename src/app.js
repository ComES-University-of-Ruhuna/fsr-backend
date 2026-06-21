import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';

import { loadDb } from './db.js';
import { openapiSpec } from './openapi.js';

import teamRoutes from './routes/team.js';
import projectsRoutes from './routes/projects.js';
import galleryRoutes from './routes/gallery.js';
import newsRoutes from './routes/news.js';
import sponsorsRoutes from './routes/sponsors.js';
import applicationsRoutes from './routes/applications.js';
import contactRoutes from './routes/contact.js';
import adminRoutes from './routes/admin.js';

export function createApp() {
  const app = express();

  const corsOrigin = process.env.CORS_ORIGIN ?? '*';
  const allowList =
    corsOrigin === '*'
      ? true
      : corsOrigin.split(',').map((o) => o.trim()).filter(Boolean);

  app.set('trust proxy', 1);
  app.use(cors({ origin: allowList }));
  app.use(express.json({ limit: '256kb' }));
  if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

  // Warm the DB / write seed file on first boot.
  loadDb();

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'fsr-backend', time: new Date().toISOString() });
  });

  // OpenAPI spec + interactive Swagger UI.
  app.get('/api/docs.json', (req, res) => res.json(openapiSpec));
  app.use(
    '/api/docs',
    swaggerUi.serve,
    swaggerUi.setup(openapiSpec, {
      customSiteTitle: 'FSR API — Swagger UI',
      customCss: `
        .topbar { display: none; }
        .swagger-ui .info .title { color: #C9A227; }
        body { background: #0F0F11; }
      `,
      swaggerOptions: { persistAuthorization: true, displayRequestDuration: true },
    })
  );

  const writeLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many submissions. Please try again later.' },
  });

  app.use('/api/team', teamRoutes);
  app.use('/api/projects', projectsRoutes);
  app.use('/api/gallery', galleryRoutes);
  app.use('/api/news', newsRoutes);
  app.use('/api/sponsors', sponsorsRoutes);
  app.use('/api/applications', writeLimiter, applicationsRoutes);
  app.use('/api/contact', writeLimiter, contactRoutes);
  app.use('/api/admin', adminRoutes);

  app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, _next) => {
    console.error('[error]', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

export const app = createApp();
export default app;
