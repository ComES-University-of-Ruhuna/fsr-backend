import { Router } from 'express';
import { loadDb } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  const db = loadDb();
  const sorted = [...db.news].sort((a, b) => (a.date < b.date ? 1 : -1));
  res.json(sorted);
});

export default router;
