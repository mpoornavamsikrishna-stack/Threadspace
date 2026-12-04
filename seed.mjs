import { saveDatabase } from './storage.mjs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scryptSync, randomBytes } from 'node:crypto';

const here = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(here, 'data/db.json');
const now = new Date().toISOString();
const password = (value) => { const salt = randomBytes(16).toString('hex'); return `${salt}:${scryptSync(value, salt, 32).toString('hex')}`; };
const users = [
  { id: 'u-alice', username: 'alice', displayName: 'Alice Chen', bio: 'Building kind corners of the internet.', password: password('alice123'), createdAt: now },
  { id: 'u-bob', username: 'bob', displayName: 'Bob Rivera', bio: 'Curious about tools, cities, and better questions.', password: password('bob123'), createdAt: now }
];
const communities = [
  ['signal-garden', 'Signal Garden', 'A calm place for thoughtful technology conversations.', 'Share sources, name assumptions, and leave room for nuance.', 'u-alice'],
  ['tiny-habits', 'Tiny Habits', 'Small experiments that make ordinary days better.', 'Be specific, be honest, and no shame for missed streaks.', 'u-bob'],
  ['field-notes', 'Field Notes', 'Observations from walks, work, and the wider world.', 'No doxxing. Credit the people and places you write about.', 'u-alice'],
  ['maker-table', 'Maker Table', 'Show what you are making and learn in public.', 'Ask before critiquing. Celebrate useful failures.', 'u-bob'],
  ['slow-questions', 'Slow Questions', 'Big questions, patient discussion, no hot takes required.', 'Assume good faith and steelman before disagreeing.', 'u-alice']
].map(([slug, name, description, rules, creatorId], index) => ({ id: `c-${index + 1}`, slug, name, description, rules, welcome: `Welcome to ${name}. Start by introducing yourself and sharing one useful thing.`, tags: index % 2 ? ['learning', 'local'] : ['technology', 'design'], creatorId, createdAt: now }));
const memberships = communities.flatMap((c, index) => [{ userId: c.creatorId, communityId: c.id, role: 'owner' }, ...(index === 0 ? [{ userId: 'u-bob', communityId: c.id, role: 'member' }] : [])]);
const posts = [
  { id: 'p-1', communityId: 'c-1', authorId: 'u-alice', title: 'What makes a tool feel trustworthy?', body: 'I keep coming back to the same three signals: it explains its choices, it fails visibly, and it leaves me in control. What signals do you look for?', url: '', kind: 'text', poll: null, pinned: true, locked: false, createdAt: now, updatedAt: now, deleted: false },
  { id: 'p-2', communityId: 'c-2', authorId: 'u-bob', title: 'The two-minute reset that actually stuck', body: 'Before closing my laptop, I write the next physical action on a card. It is tiny, but tomorrow-me always knows where to begin.', url: '', kind: 'text', createdAt: new Date(Date.now() - 3600000).toISOString(), updatedAt: now, deleted: false },
  { id: 'p-3', communityId: 'c-4', authorId: 'u-alice', title: 'A small desk lamp with a big difference', body: 'I built a warm, dimmable lamp from a thrifted shade and a $9 microcontroller. The wiring diagram is in the comments.', url: '', kind: 'text', createdAt: new Date(Date.now() - 7200000).toISOString(), updatedAt: now, deleted: false }
];
const comments = [
  { id: 'cm-1', postId: 'p-1', parentId: null, authorId: 'u-bob', body: 'Visible failure is underrated. It makes the edges of a system legible.', createdAt: now, deleted: false },
  { id: 'cm-2', postId: 'p-1', parentId: 'cm-1', authorId: 'u-alice', body: 'Exactly. Good error messages are a form of respect.', createdAt: now, deleted: false }
];
const db = { users, communities, memberships, posts, comments, votes: [], bookmarks: [], notifications: [], reports: [], events: [], follows: [], blocks: [], mutes: [], auditLog: [] };
saveDatabase(db);
console.log(`Seeded ${db.communities.length} communities, ${db.posts.length} posts, and nested discussions into SQLite`);
