import { Router } from 'express';
import { loadDb, saveDb, nextId } from '../db.js';
import { isEmail, isNonEmptyString, sanitize } from '../utils/validate.js';

const router = Router();

router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body ?? {};
  if (!isNonEmptyString(name, 200))
    return res.status(400).json({ error: 'Name is required.' });
  if (!isEmail(email))
    return res.status(400).json({ error: 'A valid email is required.' });
  if (!isNonEmptyString(message, 5000))
    return res.status(400).json({ error: 'Message is required.' });

  const db = loadDb();
  const record = {
    id: nextId('messages'),
    name: sanitize(name, 200),
    email: sanitize(email, 200),
    subject: sanitize(subject ?? '', 200),
    message: sanitize(message, 5000),
    createdAt: new Date().toISOString(),
  };
  db.messages.push(record);
  saveDb();

  res.status(201).json({
    ok: true,
    message: 'Message sent. We will respond from contact.formulastudent.ruhuna@gmail.com.',
    id: record.id,
  });
});

export default router;
