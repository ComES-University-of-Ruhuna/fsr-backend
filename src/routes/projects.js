import { Router } from 'express';
import { loadDb } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  const db = loadDb();
  res.json(db.projects);
});

router.get('/:slug', (req, res) => {
  const db = loadDb();
  const project = db.projects.find((p) => p.slug === req.params.slug);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

export default router;
