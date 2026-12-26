import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT || 3001);

function createEmptyState() {
  return {
    tasks: [],
    habits: [],
    timeline: [],
    waterGlasses: 0,
    pagesRead: 0,
    calendarEvents: [],
    dayMoods: {},
    boardNotes: [],
    journalEntries: [],
    quotes: [],
    dashboardHabits: [],
    roadmapItems: [],
    projects: [],
    activeProjectId: null,
    pinnedProjectId: null,
    streakDays: 0,
    streakCheckedInToday: false,
    dailySteps: 0,
    claimedBadges: [],
    books: [],
    selectedBookId: null,
    themeId: 'vellum-light',
  };
}

function hashPin(pin, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(pin), salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPin(pin, salt, expectedHash) {
  const candidate = crypto.scryptSync(String(pin), salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

function normalizeUsername(raw) {
  return String(raw || '').trim().toLowerCase();
}

function isValidUsername(username) {
  return /^[a-z0-9._-]{2,32}$/.test(username);
}

function isValidPin(pin) {
  return /^\d{4}$/.test(String(pin || ''));
}

function publicUser(u) {
  return {
    id: u.id,
    username: u.username,
    displayName: u.displayName,
    role: u.role,
    createdAt: u.createdAt,
  };
}

function makeUserRecord({ username, displayName, pin, role = 'user' }) {
  const clean = normalizeUsername(username);
  const { salt, hash } = hashPin(pin);
  const now = new Date().toISOString();
  return {
    id: `u_${crypto.randomBytes(8).toString('hex')}`,
    username: clean,
    displayName: String(displayName || clean).trim(),
    role: role === 'admin' ? 'admin' : 'user',
    pinSalt: salt,
    pinHash: hash,
    createdAt: now,
    updatedAt: now,
    state: createEmptyState(),
  };
}

function loadDb() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const db = {
      users: [
        makeUserRecord({ username: 'danush', displayName: 'Danush', pin: '0001', role: 'admin' }),
        makeUserRecord({ username: 'testuser', displayName: 'Test User', pin: '9000', role: 'user' }),
      ],
      sessions: {},
    };
    saveDb(db);
    return db;
  }
  const raw = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  raw.users = Array.isArray(raw.users) ? raw.users : [];
  raw.sessions = raw.sessions && typeof raw.sessions === 'object' ? raw.sessions : {};
  return raw;
}

function saveDb(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
}

const db = loadDb();

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    const LIMIT = 5 * 1024 * 1024; // 5 MB for sketches/journal images
    req.on('data', chunk => {
      total += chunk.length;
      if (total > LIMIT) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function getAuthSession(req) {
  const auth = req.headers.authorization || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const token = match[1].trim();
  const sess = db.sessions[token];
  if (!sess) return null;
  const user = db.users.find(u => u.id === sess.userId);
  if (!user) return null;
  return { token, user };
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function serveStatic(req, res, pathname) {
  if (!fs.existsSync(DIST_DIR)) {
    return sendJson(res, 404, { error: 'Not found. Run `npm run dev` or `npm run build`.' });
  }
  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);
  if (!filePath.startsWith(DIST_DIR)) {
    return sendJson(res, 403, { error: 'Forbidden' });
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
  const { pathname } = url;
  const method = req.method || 'GET';

  try {
    // Health
    if (method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, users: db.users.length });
    }

    // Step 1: Check username exists (one-time per device setup)
    if (method === 'POST' && pathname === '/api/auth/check-username') {
      const body = await readJsonBody(req);
      const username = normalizeUsername(body.username);
      if (!username) return sendJson(res, 400, { error: 'Please enter a username.' });
      const user = db.users.find(u => u.username === username);
      if (!user) return sendJson(res, 404, { error: 'Username not found. Contact admin to create an account.' });
      return sendJson(res, 200, {
        exists: true,
        username: user.username,
        displayName: user.displayName,
        role: user.role,
      });
    }

    // Step 2: Login with username + 4-digit PIN
    if (method === 'POST' && pathname === '/api/auth/login') {
      const body = await readJsonBody(req);
      const username = normalizeUsername(body.username);
      const pin = String(body.pin || '');
      if (!username || !isValidPin(pin)) {
        return sendJson(res, 400, { error: 'Enter your username and 4-digit PIN.' });
      }
      const user = db.users.find(u => u.username === username);
      if (!user || !verifyPin(pin, user.pinSalt, user.pinHash)) {
        return sendJson(res, 401, { error: 'Incorrect PIN. Please try again.' });
      }
      const token = crypto.randomBytes(32).toString('hex');
      db.sessions[token] = { userId: user.id, createdAt: new Date().toISOString() };
      saveDb(db);
      return sendJson(res, 200, {
        token,
        user: publicUser(user),
        state: user.state || createEmptyState(),
      });
    }

    // Logout
    if (method === 'POST' && pathname === '/api/auth/logout') {
      const sess = getAuthSession(req);
      if (sess) {
        delete db.sessions[sess.token];
        saveDb(db);
      }
      return sendJson(res, 200, { ok: true });
    }

    // Get current profile & state
    if (method === 'GET' && pathname === '/api/profile') {
      const sess = getAuthSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
      return sendJson(res, 200, {
        user: publicUser(sess.user),
        state: sess.user.state || createEmptyState(),
      });
    }

    // Save current user's planner state
    if (method === 'PUT' && pathname === '/api/profile/state') {
      const sess = getAuthSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
      const body = await readJsonBody(req);
      if (!body.state || typeof body.state !== 'object') {
        return sendJson(res, 400, { error: 'Missing state object.' });
      }
      sess.user.state = { ...createEmptyState(), ...body.state };
      sess.user.updatedAt = new Date().toISOString();
      saveDb(db);
      return sendJson(res, 200, { ok: true, updatedAt: sess.user.updatedAt });
    }

    // ADMIN: List users
    if (method === 'GET' && pathname === '/api/admin/users') {
      const sess = getAuthSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
      if (sess.user.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required.' });
      return sendJson(res, 200, { users: db.users.map(publicUser) });
    }

    // ADMIN: Create (register) a new user
    if (method === 'POST' && pathname === '/api/admin/users') {
      const sess = getAuthSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
      if (sess.user.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required.' });
      const body = await readJsonBody(req);
      const username = normalizeUsername(body.username);
      const pin = String(body.pin || '');
      const displayName = String(body.displayName || username).trim();
      const role = body.role === 'admin' ? 'admin' : 'user';

      if (!isValidUsername(username)) {
        return sendJson(res, 400, { error: 'Username must be 2-32 chars (letters, numbers, ., _, -).' });
      }
      if (!isValidPin(pin)) {
        return sendJson(res, 400, { error: 'PIN must be exactly 4 digits.' });
      }
      if (db.users.some(u => u.username === username)) {
        return sendJson(res, 409, { error: `User "${username}" already exists.` });
      }
      const user = makeUserRecord({ username, displayName, pin, role });
      db.users.push(user);
      saveDb(db);
      return sendJson(res, 201, { user: publicUser(user) });
    }

    // ADMIN: Update user (displayName or reset 4-digit PIN)
    if (method === 'PATCH' && pathname.startsWith('/api/admin/users/')) {
      const sess = getAuthSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
      if (sess.user.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required.' });
      const targetName = normalizeUsername(decodeURIComponent(pathname.slice('/api/admin/users/'.length)));
      const target = db.users.find(u => u.username === targetName);
      if (!target) return sendJson(res, 404, { error: 'User not found.' });
      const body = await readJsonBody(req);
      if (body.displayName !== undefined) {
        target.displayName = String(body.displayName).trim() || target.username;
      }
      if (body.pin !== undefined && body.pin !== '') {
        if (!isValidPin(body.pin)) return sendJson(res, 400, { error: 'PIN must be exactly 4 digits.' });
        const { salt, hash } = hashPin(body.pin);
        target.pinSalt = salt;
        target.pinHash = hash;
      }
      target.updatedAt = new Date().toISOString();
      saveDb(db);
      return sendJson(res, 200, { user: publicUser(target) });
    }

    // ADMIN: Delete user
    if (method === 'DELETE' && pathname.startsWith('/api/admin/users/')) {
      const sess = getAuthSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Unauthorized' });
      if (sess.user.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required.' });
      const targetName = normalizeUsername(decodeURIComponent(pathname.slice('/api/admin/users/'.length)));
      if (targetName === sess.user.username) {
        return sendJson(res, 400, { error: 'You cannot delete your own admin account.' });
      }
      const idx = db.users.findIndex(u => u.username === targetName);
      if (idx === -1) return sendJson(res, 404, { error: 'User not found.' });
      const [removed] = db.users.splice(idx, 1);
      for (const [tok, s] of Object.entries(db.sessions)) {
        if (s.userId === removed.id) delete db.sessions[tok];
      }
      saveDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, { error: 'API route not found.' });
    }

    return serveStatic(req, res, pathname);
  } catch (err) {
    console.error('[server error]', err);
    return sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
});

const HOST = process.env.HOST || '0.0.0.0';

server.listen(PORT, HOST, () => {
  console.log(`Daybook backend listening on http://${HOST}:${PORT}`);
  console.log(`Database file: ${DB_PATH}`);
});
