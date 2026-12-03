# ThreadSpace

ThreadSpace is an isolated Reddit-style discussion app because the parent REA repository is a TypeScript MCP/CLI project with a static documentation website, not a web application. It uses Node.js/npm, built-in HTTP, server-delivered HTML, and vanilla JavaScript; it has no React dependency.

Run with cd threadspace, npm run seed, then npm start, and open http://localhost:4173. Configuration is optional; .env.example documents PORT. Data persists in data/db.json. npm run seed replaces that local database with five original communities, Alice and Bob, sample posts, and nested comments. Seed passwords are alice123 and bob123.

Run npm test for repeatable checks. Hot sorting is applied before results are returned. Its score is score minus 0.35 times log10(hours since posting + 2); New sorts by timestamp and Top by score. Votes are unique per user/item and switching direction changes a score by two. Deleted comments keep child comments and display a deleted placeholder. The API checks authorship, membership, moderator scope, private bookmarks, safe user text rendering, and HTTP(S) links.
