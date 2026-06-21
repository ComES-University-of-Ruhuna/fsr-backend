import { Router } from 'express';
import { loadDb, saveDb, nextId } from '../db.js';
import { isEmail, isNonEmptyString, sanitize } from '../utils/validate.js';

const router = Router();

const ALLOWED_DIVISIONS = [
  'Mechanical',
  'Electrical',
  'Simulation',
  'Operations',
  'Undecided',
];

router.post('/', (req, res) => {
  const {
    fullName,
    email,
    indexNumber,
    academicYear,
    division,
    subteam,
    skills,
    motivation,
  } = req.body ?? {};

  if (!isNonEmptyString(fullName, 200))
    return res.status(400).json({ error: 'Full name is required.' });
  if (!isEmail(email))
    return res.status(400).json({ error: 'A valid email is required.' });
  if (!isNonEmptyString(motivation, 5000))
    return res.status(400).json({ error: 'Motivation statement is required.' });
  if (division && !ALLOWED_DIVISIONS.includes(division))
    return res.status(400).json({ error: 'Invalid division.' });

  const db = loadDb();
  const record = {
    id: nextId('applications'),
    fullName: sanitize(fullName, 200),
    email: sanitize(email, 200),
    indexNumber: sanitize(indexNumber ?? '', 60),
    academicYear: sanitize(academicYear ?? '', 60),
    division: sanitize(division ?? 'Undecided', 60),
    subteam: sanitize(subteam ?? '', 120),
    skills: sanitize(skills ?? '', 2000),
    motivation: sanitize(motivation, 5000),
    createdAt: new Date().toISOString(),
  };
  db.applications.push(record);
  saveDb();

  res.status(201).json({
    ok: true,
    message:
      'Application received. Recruitment will contact shortlisted candidates by email.',
    id: record.id,
  });
});

export default router;
