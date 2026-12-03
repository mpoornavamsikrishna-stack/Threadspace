import { DatabaseSync } from 'node:sqlite';
import { existsSync, readFileSync } from 'node:fs';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const sqlitePath = resolve(root, 'data/threadspace.sqlite');
const legacyPath = resolve(root, 'data/db.json');
const empty = { users: [], communities: [], memberships: [], posts: [], comments: [], votes: [], bookmarks: [] };

function open() {
  mkdirSync(dirname(sqlitePath), { recursive: true });
  const database = new DatabaseSync(sqlitePath);
  database.exec('CREATE TABLE IF NOT EXISTS app_state (id INTEGER PRIMARY KEY CHECK (id = 1), payload TEXT NOT NULL)');
  return database;
}

export function loadDatabase() {
  const database = open();
  const row = database.prepare('SELECT payload FROM app_state WHERE id = 1').get();
  if (!row && existsSync(legacyPath)) {
    const legacy = JSON.parse(readFileSync(legacyPath, 'utf8'));
    database.prepare('INSERT INTO app_state (id, payload) VALUES (1, ?)').run(JSON.stringify(legacy));
    return legacy;
  }
  return row ? JSON.parse(row.payload) : structuredClone(empty);
}

export function saveDatabase(databaseState) {
  const database = open();
  database.prepare('INSERT INTO app_state (id, payload) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload').run(JSON.stringify(databaseState));
}
