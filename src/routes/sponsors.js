import { Router } from 'express';
import { loadDb, saveDb, nextId } from '../db.js';
import { isEmail, isNonEmptyString, sanitize } from '../utils/validate.js';

const router = Router();

const ALLOWED_TIERS = ['Platinum', 'Gold', 'Silver', 'Bronze', 'Custom'];

router.get('/', (req, res) => {
  const db = loadDb();
  res.json(db.sponsors);
});

router.post('/inquiry', (req, res) => {
  const { company, contactName, email, phone, budgetTier, message } = req.body ?? {};

  if (!isNonEmptyString(company, 200))
    return res.status(400).json({ error: 'Company is required.' });
  if (!isNonEmptyString(contactName, 200))
    return res.status(400).json({ error: 'Contact name is required.' });
  if (!isEmail(email))
    return res.status(400).json({ error: 'A valid email is required.' });
  if (budgetTier && !ALLOWED_TIERS.includes(budgetTier))
    return res.status(400).json({ error: 'Invalid budget tier.' });

  const db = loadDb();
  const record = {
    id: nextId('inquiries'),
    company: sanitize(company, 200),
    contactName: sanitize(contactName, 200),
    email: sanitize(email, 200),
    phone: sanitize(phone ?? '', 60),
    budgetTier: sanitize(budgetTier ?? 'Custom', 60),
    message: sanitize(message ?? '', 5000),
    createdAt: new Date().toISOString(),
  };
  db.inquiries.push(record);
  saveDb();

  res.status(201).json({
    ok: true,
    message: 'Thank you — our Public Relations team will reach out shortly.',
    id: record.id,
  });
});

export default router;
