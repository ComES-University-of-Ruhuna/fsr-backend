import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seedData } from './data/seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Default location: ../data next to the source.
// On Vercel (and any read-only FS), point DATA_DIR at /tmp so writes succeed.
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : process.env.VERCEL
    ? '/tmp/fsr-data'
    : path.resolve(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

let cache = null;
let writeQueue = Promise.resolve();

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function defaultShape() {
  return {
    team: seedData.team,
    projects: seedData.projects,
    gallery: seedData.gallery,
    sponsors: seedData.sponsors,
    news: seedData.news,
    inquiries: [],
    applications: [],
    messages: [],
  };
}

export function loadDb() {
  if (cache) return cache;
  ensureDir();
  if (!fs.existsSync(DB_PATH)) {
    cache = defaultShape();
    fs.writeFileSync(DB_PATH, JSON.stringify(cache, null, 2));
    return cache;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    cache = { ...defaultShape(), ...JSON.parse(raw) };
  } catch {
    cache = defaultShape();
  }
  return cache;
}

export function saveDb() {
  const data = cache ?? defaultShape();
  writeQueue = writeQueue.then(
    () =>
      new Promise((resolve) => {
        fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), () => resolve());
      })
  );
  return writeQueue;
}

export function nextId(collection) {
  const db = loadDb();
  const list = db[collection] ?? [];
  const max = list.reduce((m, item) => Math.max(m, Number(item.id) || 0), 0);
  return max + 1;
}
