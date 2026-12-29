// MtlMaison client portal storage: one SQLite-backed Durable Object holds accounts, sessions, requests and messages.
import { DurableObject } from 'cloudflare:workers';

const DAY = 86400000;
const now = () => Date.now();
const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
const token = (n = 32) => hex(crypto.getRandomValues(new Uint8Array(n)));
const STATUSES = ['new', 'searching', 'price_sent', 'changes', 'accepted', 'preparing', 'ready', 'done', 'closed'];

async function hashPw(pw, saltHex) {
  const salt = saltHex ? Uint8Array.from(saltHex.match(/../g).map((h) => parseInt(h, 16))) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256);
  return { hash: hex(bits), salt: hex(salt) };
}
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

export class Store extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, name TEXT DEFAULT '', phone TEXT DEFAULT '', lang TEXT DEFAULT 'en',
        sizes TEXT DEFAULT '', pw TEXT, salt TEXT, role TEXT DEFAULT 'client', news INTEGER DEFAULT 0, fails INTEGER DEFAULT 0, locked INTEGER DEFAULT 0, created INTEGER);
      CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, uid INTEGER NOT NULL, exp INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS requests (ref TEXT PRIMARY KEY, uid INTEGER, email TEXT, name TEXT, phone TEXT, lang TEXT, method TEXT, place TEXT, note TEXT, items TEXT,
        status TEXT DEFAULT 'new', prices TEXT DEFAULT '[]', total TEXT DEFAULT '', pnote TEXT DEFAULT '', visit TEXT DEFAULT '', history TEXT DEFAULT '[]', created INTEGER, updated INTEGER);
      CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, uid INTEGER NOT NULL, ref TEXT DEFAULT '', sender TEXT NOT NULL, body TEXT NOT NULL, created INTEGER, seen INTEGER DEFAULT 0);
      CREATE TABLE IF NOT EXISTS tokens (token TEXT PRIMARY KEY, kind TEXT NOT NULL, email TEXT DEFAULT '', uid INTEGER, ref TEXT DEFAULT '', exp INTEGER NOT NULL);
    `);
    try { this.sql.exec('ALTER TABLE users ADD COLUMN verified INTEGER DEFAULT 1'); } catch (e) { /* already there */ }
  }
  one(q, ...a) { const r = this.sql.exec(q, ...a).toArray(); return r[0] || null; }
  all(q, ...a) { return this.sql.exec(q, ...a).toArray(); }
  pubUser(u) { return u && { id: u.id, email: u.email, name: u.name, phone: u.phone, lang: u.lang, sizes: u.sizes, role: u.role, news: !!u.news, created: u.created }; }
  pubReq(r) { return r && { ref: r.ref, uid: r.uid, email: r.email, name: r.name, phone: r.phone, lang: r.lang, method: r.method, place: r.place, note: r.note,
    items: JSON.parse(r.items || '[]'), status: r.status, prices: JSON.parse(r.prices || '[]'), total: r.total, pnote: r.pnote, visit: r.visit, history: JSON.parse(r.history || '[]'), created: r.created, updated: r.updated }; }
  log(ref, status) {
    const r = this.one('SELECT history FROM requests WHERE ref = ?', ref); if (!r) return;
    const h = JSON.parse(r.history || '[]'); h.push({ s: status, t: now() });
    this.sql.exec('UPDATE requests SET status = ?, history = ?, updated = ? WHERE ref = ?', status, JSON.stringify(h), now(), ref);
  }
  newSession(uid, remember) { const t = token(); this.sql.exec('INSERT INTO sessions (token, uid, exp) VALUES (?, ?, ?)', t, uid, now() + (remember ? 30 : 1) * DAY); return t; }
  cleanup() { this.sql.exec('DELETE FROM sessions WHERE exp < ?', now()); this.sql.exec('DELETE FROM tokens WHERE exp < ?', now()); }

  // ---------- requests from the cart form ----------
  async addRequest(r) {
    this.cleanup();
    const email = r.email.toLowerCase();
    // signed in: the request joins that account. Signed out: only an account whose email is proven gets it.
    const u = r.uid ? this.one('SELECT id, pw FROM users WHERE id = ?', r.uid) : this.one('SELECT id, pw FROM users WHERE email = ? AND verified = 1', email);
    const status = r.items.length && r.items.every((i) => i.special) ? 'searching' : 'new';
    this.sql.exec('INSERT INTO requests (ref, uid, email, name, phone, lang, method, place, note, items, status, history, created, updated) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      r.ref, u ? u.id : null, email, r.name, r.phone, r.lang, r.method, r.place, r.note, JSON.stringify(r.items), status, JSON.stringify([{ s: 'new', t: now() }].concat(status === 'searching' ? [{ s: 'searching', t: now() }] : [])), now(), now());
    if (u && u.pw) return { hasAccount: true };
    const claim = token(24);
    this.sql.exec("INSERT INTO tokens (token, kind, email, ref, exp) VALUES (?, 'claim', ?, ?, ?)", claim, email, r.ref, now() + 14 * DAY);
    return { hasAccount: false, claim, taken: !!(!r.uid && this.one('SELECT id FROM users WHERE email = ? AND pw IS NOT NULL', email)) };
  }

  // ---------- accounts ----------
  async signup({ email, password, name, phone, lang, news }) {
    this.cleanup();
    const mail = String(email || '').toLowerCase();
    if (this.one('SELECT id FROM users WHERE email = ?', mail)) return { error: 'exists' };
    const h = await hashPw(password);
    this.sql.exec('INSERT INTO users (email, name, phone, lang, pw, salt, news, verified, created) VALUES (?,?,?,?,?,?,?,0,?)', mail, name || '', phone || '', lang || 'en', h.hash, h.salt, news ? 1 : 0, now());
    const u = this.one('SELECT id FROM users WHERE email = ?', mail);
    return { session: this.newSession(u.id, true) };
  }
  // link a request to the signed-in account, with the claim token from its confirmation screen
  claimFor(uid, claim) {
    const tk = this.one("SELECT * FROM tokens WHERE token = ? AND kind = 'claim' AND exp > ?", String(claim || ''), now()); if (!tk) return { error: 'expired' };
    const u = this.one('SELECT email FROM users WHERE id = ?', uid); if (!u) return { error: 'expired' };
    if (u.email !== tk.email) return { error: 'nomatch' };
    this.sql.exec('UPDATE requests SET uid = ? WHERE ref = ? AND uid IS NULL', uid, tk.ref);
    this.sql.exec('UPDATE users SET verified = 1 WHERE id = ?', uid);
    this.sql.exec('DELETE FROM tokens WHERE token = ?', claim);
    return { ok: true, ref: tk.ref };
  }
  async createSpace({ claim, ref, email, password, name, lang }) {
    let mail = '', viaRef = '';
    if (claim) { const t = this.one("SELECT * FROM tokens WHERE token = ? AND kind = 'claim' AND exp > ?", claim, now()); if (!t) return { error: 'expired' }; mail = t.email; }
    else {
      const r = this.one('SELECT email FROM requests WHERE ref = ?', String(ref || '').toUpperCase());
      if (!r || r.email !== String(email || '').toLowerCase()) return { error: 'nomatch' };
      mail = r.email; viaRef = ref;
    }
    let u = this.one('SELECT * FROM users WHERE email = ?', mail);
    if (u && u.pw) return { error: 'exists' };
    if (u) this.sql.exec('UPDATE users SET verified = 1 WHERE id = ?', u.id);
    const h = await hashPw(password);
    if (!u) {
      const last = this.one('SELECT name, phone, lang FROM requests WHERE email = ? ORDER BY created DESC LIMIT 1', mail) || {};
      this.sql.exec('INSERT INTO users (email, name, phone, lang, pw, salt, created) VALUES (?,?,?,?,?,?,?)', mail, name || last.name || '', last.phone || '', lang || last.lang || 'en', h.hash, h.salt, now());
      u = this.one('SELECT * FROM users WHERE email = ?', mail);
    } else this.sql.exec('UPDATE users SET pw = ?, salt = ? WHERE id = ?', h.hash, h.salt, u.id);
    this.sql.exec('UPDATE requests SET uid = ? WHERE email = ? AND uid IS NULL', u.id, mail);
    if (claim) this.sql.exec('DELETE FROM tokens WHERE token = ?', claim);
    return { session: this.newSession(u.id, true), viaRef };
  }
  async login({ email, password, remember }) {
    this.cleanup();
    const u = this.one('SELECT * FROM users WHERE email = ?', String(email || '').toLowerCase());
    if (!u || !u.pw) { await hashPw(password || 'x'); return { error: 'wrong' }; }
    if (u.locked > now()) return { error: 'locked' };
    const h = await hashPw(password, u.salt);
    if (!same(h.hash, u.pw)) {
      const f = u.fails + 1;
      this.sql.exec('UPDATE users SET fails = ?, locked = ? WHERE id = ?', f >= 8 ? 0 : f, f >= 8 ? now() + 15 * 60000 : 0, u.id);
      return { error: f >= 8 ? 'locked' : 'wrong' };
    }
    this.sql.exec('UPDATE users SET fails = 0, locked = 0 WHERE id = ?', u.id);
    return { session: this.newSession(u.id, !!remember), role: u.role };
  }
  logout(t) { this.sql.exec('DELETE FROM sessions WHERE token = ?', String(t || '')); return true; }
  whoami(t) {
    if (!t) return null;
    const s = this.one('SELECT uid FROM sessions WHERE token = ? AND exp > ?', String(t), now()); if (!s) return null;
    return this.pubUser(this.one('SELECT * FROM users WHERE id = ?', s.uid));
  }
  forgot(email) {
    const u = this.one('SELECT id, name, lang FROM users WHERE email = ? AND pw IS NOT NULL', String(email || '').toLowerCase()); if (!u) return null;
    const t = token(24); this.sql.exec("INSERT INTO tokens (token, kind, uid, exp) VALUES (?, 'reset', ?, ?)", t, u.id, now() + 2 * 3600000);
    return { token: t, name: u.name, lang: u.lang };
  }
  async resetPw({ token: t, password }) {
    const r = this.one("SELECT uid FROM tokens WHERE token = ? AND kind = 'reset' AND exp > ?", String(t || ''), now()); if (!r) return { error: 'expired' };
    const h = await hashPw(password);
    this.sql.exec('UPDATE users SET pw = ?, salt = ?, fails = 0, locked = 0 WHERE id = ?', h.hash, h.salt, r.uid);
    this.sql.exec('DELETE FROM sessions WHERE uid = ?', r.uid); this.sql.exec('DELETE FROM tokens WHERE token = ?', t);
    return { session: this.newSession(r.uid, true) };
  }
  adminCode() { const c = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)); this.sql.exec("DELETE FROM tokens WHERE kind = 'admin'"); this.sql.exec("INSERT INTO tokens (token, kind, exp) VALUES (?, 'admin', ?)", c, now() + 15 * 60000); return c; }
  async adminSetup({ email, code, password, name }) {
    const c = this.one("SELECT token FROM tokens WHERE token = ? AND kind = 'admin' AND exp > ?", String(code || ''), now()); if (!c) return { error: 'code' };
    const mail = String(email).toLowerCase(), h = await hashPw(password);
    const u = this.one('SELECT id FROM users WHERE email = ?', mail);
    if (u) this.sql.exec("UPDATE users SET pw = ?, salt = ?, role = 'admin' WHERE id = ?", h.hash, h.salt, u.id);
    else this.sql.exec("INSERT INTO users (email, name, pw, salt, role, created) VALUES (?, ?, ?, ?, 'admin', ?)", mail, name || 'MtlMaison', h.hash, h.salt, now());
    this.sql.exec("DELETE FROM tokens WHERE kind = 'admin'");
    const id = this.one('SELECT id FROM users WHERE email = ?', mail).id;
    return { session: this.newSession(id, true) };
  }

  // ---------- client space ----------
  me(uid) {
    const u = this.one('SELECT * FROM users WHERE id = ?', uid); if (!u) return null;
    return { user: this.pubUser(u), requests: this.all('SELECT * FROM requests WHERE uid = ? ORDER BY created DESC', uid).map((r) => this.pubReq(r)),
      messages: this.all('SELECT id, ref, sender, body, created, seen FROM messages WHERE uid = ? ORDER BY created ASC', uid) };
  }
  updateMe(uid, f) { this.sql.exec('UPDATE users SET name = ?, phone = ?, lang = ?, sizes = ?, news = ? WHERE id = ?', f.name, f.phone, f.lang, f.sizes, f.news ? 1 : 0, uid); return true; }
  async changePw(uid, oldPw, newPw) {
    const u = this.one('SELECT pw, salt FROM users WHERE id = ?', uid); if (!u) return { error: 'wrong' };
    if (!same((await hashPw(oldPw, u.salt)).hash, u.pw)) return { error: 'wrong' };
    const h = await hashPw(newPw); this.sql.exec('UPDATE users SET pw = ?, salt = ? WHERE id = ?', h.hash, h.salt, uid); return { ok: true };
  }
  deleteMe(uid) {
    this.sql.exec("UPDATE requests SET uid = NULL, email = '', name = '', phone = '', place = '', note = '' WHERE uid = ?", uid);
    this.sql.exec('DELETE FROM messages WHERE uid = ?', uid); this.sql.exec('DELETE FROM sessions WHERE uid = ?', uid); this.sql.exec('DELETE FROM users WHERE id = ?', uid);
    return true;
  }
  respond(uid, ref, choice, msg) {
    const r = this.one('SELECT ref, status FROM requests WHERE ref = ? AND uid = ?', ref, uid); if (!r) return { error: 'notfound' };
    this.log(ref, choice === 'in' ? 'accepted' : 'changes');
    if (msg) this.sql.exec("INSERT INTO messages (uid, ref, sender, body, created) VALUES (?, ?, 'client', ?, ?)", uid, ref, msg, now());
    return { ok: true };
  }
  clientMsg(uid, ref, body) {
    if (ref && !this.one('SELECT ref FROM requests WHERE ref = ? AND uid = ?', ref, uid)) ref = '';
    this.sql.exec("INSERT INTO messages (uid, ref, sender, body, created) VALUES (?, ?, 'client', ?, ?)", uid, ref || '', body, now());
    this.sql.exec("UPDATE messages SET seen = 1 WHERE uid = ? AND sender = 'boutique'", uid);
    return { ok: true };
  }
  seen(uid, who) { this.sql.exec('UPDATE messages SET seen = 1 WHERE uid = ? AND sender = ?', uid, who === 'client' ? 'boutique' : 'client'); return true; }

  // ---------- owner ----------
  adminData() {
    return { requests: this.all('SELECT * FROM requests ORDER BY created DESC LIMIT 500').map((r) => this.pubReq(r)),
      users: this.all("SELECT * FROM users WHERE role = 'client' ORDER BY created DESC LIMIT 1000").map((u) => this.pubUser(u)),
      messages: this.all('SELECT id, uid, ref, sender, body, created, seen FROM messages ORDER BY created ASC LIMIT 3000') };
  }
  setPrice(ref, prices, total, note) {
    const r = this.one('SELECT uid FROM requests WHERE ref = ?', ref); if (!r) return { error: 'notfound' };
    this.sql.exec('UPDATE requests SET prices = ?, total = ?, pnote = ? WHERE ref = ?', JSON.stringify(prices), total, note, ref);
    this.log(ref, 'price_sent');
    if (r.uid && note) this.sql.exec("INSERT INTO messages (uid, ref, sender, body, created) VALUES (?, ?, 'boutique', ?, ?)", r.uid, ref, note, now());
    return { ok: true };
  }
  setStatus(ref, status) { if (STATUSES.indexOf(status) < 0) return { error: 'status' }; this.log(ref, status); return { ok: true }; }
  setVisit(ref, visit) { this.sql.exec('UPDATE requests SET visit = ?, updated = ? WHERE ref = ?', visit, now(), ref); return { ok: true }; }
  adminMsg(uid, ref, body) {
    if (!this.one('SELECT id FROM users WHERE id = ?', uid)) return { error: 'notfound' };
    this.sql.exec("INSERT INTO messages (uid, ref, sender, body, created) VALUES (?, ?, 'boutique', ?, ?)", uid, ref || '', body, now());
    this.sql.exec("UPDATE messages SET seen = 1 WHERE uid = ? AND sender = 'client'", uid);
    return { ok: true };
  }
  resetLink(uid) {
    if (!this.one('SELECT id FROM users WHERE id = ?', uid)) return { error: 'notfound' };
    const t = token(24); this.sql.exec("INSERT INTO tokens (token, kind, uid, exp) VALUES (?, 'reset', ?, ?)", t, uid, now() + 2 * DAY); return { token: t };
  }
}
