import { Router } from 'express';
import { loadDb } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  const db = loadDb();
  res.json(db.team);
});

export default router;
