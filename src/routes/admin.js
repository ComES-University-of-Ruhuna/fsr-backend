import { Router } from 'express';
import { loadDb } from '../db.js';
import { adminAuth } from '../middleware/auth.js';

const router = Router();

router.use(adminAuth);

router.get('/inquiries', (req, res) => {
  const db = loadDb();
  res.json(db.inquiries);
});

router.get('/applications', (req, res) => {
  const db = loadDb();
  res.json(db.applications);
});

router.get('/messages', (req, res) => {
  const db = loadDb();
  res.json(db.messages);
});

export default router;
