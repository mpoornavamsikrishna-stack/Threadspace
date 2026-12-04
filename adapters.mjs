// Local-first integration seams. Production deployments can replace these with
// SMTP, Web Push, an AI provider, or ActivityPub without changing domain APIs.
export const adapters = {
  email: { async send({ to, subject, text }) { return { delivered: false, mode: 'local', to, subject, text }; } },
  push: { async notify({ userId, title, body }) { return { delivered: false, mode: 'local', userId, title, body }; } },
  ai: { async summarize(text) { return { summary: String(text || '').split(/\s+/).slice(0, 40).join(' '), mode: 'local-extractive' }; } },
  federation: { async publish(activity) { return { published: false, mode: 'local', activity }; } }
};
