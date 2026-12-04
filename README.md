# ThreadSpace

ThreadSpace is a local-first Reddit-style community app built from the REA repository's actual runtime constraints. It uses **Node.js 22.5+**, npm, the built-in `node:http` server, built-in SQLite (`node:sqlite`) with a legacy JSON migration fallback, server-rendered HTML, CSS, and minimal vanilla JavaScript. It has no React dependency. The implementation lives in [server.mjs](./server.mjs), [storage.mjs](./storage.mjs), [public/app.js](./public/app.js), and [public/styles.css](./public/styles.css).

## Run locally

```sh
cd threadspace
npm install
copy .env.example .env       # Windows; optional
# cp .env.example .env       # macOS/Linux; optional
npm run seed
npm start
```

Open <http://localhost:4173>. Set `PORT=4174` in `.env` or the shell when another process owns 4173. The repeatable seed creates five original communities, Alice and Bob, posts, nested discussions, memberships, roles, and events. Seed passwords are `alice123` and `bob123`.

Run the checks with `npm test`.

## Included product behavior

- Public Popular/Home/community/post feeds with shareable routes, New/Top/Hot sorting, search filters, discovery, responsive mobile layout, dark mode, PWA shell, and keyboard-visible focus states.
- Accounts, profiles, private bookmarks, export, follow/block/mute toggles, notification inbox/preferences, rate limits, CSRF validation, safe text/link handling, and image upload validation.
- Communities with owner/moderator/contributor/member roles, onboarding/welcome metadata, tags, rules, join/leave, events with RSVP/reminders, analytics, reports, audit records, and moderator actions.
- Discussions with nested replies, deleted-comment placeholders, safe Markdown preview, polls, drafts/autosave, comment sorting, edit history, post locking, archived flags, and permalink URLs.
- Votes are one-per-user/item; removing an active vote returns to neutral and switching direction changes score by two. Hot is calculated as `score - 0.35 × log10(hours since posting + 2)` before pagination.

## Local-first integration seams

[adapters.mjs](./adapters.mjs) provides explicit local fallbacks for email, browser push, AI summaries, and federation. They return local/no-delivery results until a deployment supplies real providers; replacing an adapter does not change the app's domain endpoints.

## Data and security notes

Runtime state is stored in `data/threadspace.sqlite`; `data/db.json` is only read for one-time migration compatibility. `npm run seed` intentionally replaces local seed state. Server authorization checks authorship, membership, moderator scope, and bookmark ownership. For production, put the app behind HTTPS, replace in-memory sessions/rate limits with shared durable services, configure object storage, add a mail/push provider, and review operational backups/observability.
