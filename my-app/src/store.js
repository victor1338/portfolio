// Guestbook store — full CRUD, persisted in the visitor's browser.
// Deliberately dependency-free: no third-party JSON host survives without
// an account today (jsonblob 403, kvdb 500, extendsclass 401, dummyjson
// mutations don't persist). localStorage means the demo works for every
// visitor, offline included. Small artificial latency keeps the loading
// states honest.

const KEY = 'portfolio-guestbook-v1';

function seed() {
  const s = [{
    id: 1,
    comment: 'First! This guestbook is a demo — comments live in your browser.',
    create: new Date().toISOString(),
  }];
  localStorage.setItem(KEY, JSON.stringify(s));
  return s;
}

function read() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(d)) return d;
  } catch (e) { /* fall through to seed */ }
  return seed();
}

function write(s) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

const delay = (v, ms = 180) => new Promise(r => setTimeout(() => r(v), ms));

export const list = () => delay(read());

export const get = (id) => delay(read().find(c => c.id === Number(id)));

export const add = (comment) => {
  const s = read();
  const c = {
    id: s.reduce((m, x) => Math.max(m, x.id), 0) + 1,
    comment,
    create: new Date().toISOString(),
  };
  write([...s, c]);
  return delay(c);
};

export const patch = (id, comment) => {
  const s = read().map(c => c.id === Number(id) ? { ...c, comment, update: new Date().toISOString() } : c);
  write(s);
  return delay(s.find(c => c.id === Number(id)));
};

export const remove = (id) => {
  write(read().filter(c => c.id !== Number(id)));
  return delay({ ok: true });
};
