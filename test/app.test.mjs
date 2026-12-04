import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
test('ThreadSpace has a server-rendered no-React entrypoint', async () => { const server = await readFile(resolve(import.meta.dirname, '../server.mjs'), 'utf8'); const html = await readFile(resolve(import.meta.dirname, '../public/index.html'), 'utf8'); assert.match(server, /createServer/); assert.match(html, /ThreadSpace/); assert.doesNotMatch(server + html, /from ['"]react/); });
test('ThreadSpace documents the hot formula in its API', async () => { const server = await readFile(resolve(import.meta.dirname, '../server.mjs'), 'utf8'); assert.match(server, /Hot = score/); });
test('ThreadSpace uses SQLite storage with a JSON migration fallback', async () => { const storage = await readFile(resolve(import.meta.dirname, '../storage.mjs'), 'utf8'); assert.match(storage, /node:sqlite/); assert.match(storage, /db\.json/); });
test('ThreadSpace exposes local-first community and event feature fields', async () => { const seed = await readFile(resolve(import.meta.dirname, '../seed.mjs'), 'utf8'); const server = await readFile(resolve(import.meta.dirname, '../server.mjs'), 'utf8'); assert.match(seed, /welcome:/); assert.match(seed, /tags:/); assert.match(seed, /events:/); assert.match(server, /\/api\/events/); });
test('ThreadSpace exposes profile safety, export, analytics, and filtered search contracts', async () => { const server = await readFile(resolve(import.meta.dirname, '../server.mjs'), 'utf8'); assert.match(server, /follow|block|mute/); assert.match(server, /\/api\/export/); assert.match(server, /\/analytics/); assert.match(server, /\/api\/search/); });
