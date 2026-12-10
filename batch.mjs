/* global URL, fetch, process, console */
// Make a 3D header for every row of clients.json: [{ "id": "acme", "photo": "https://...", "headline": "..." }]
// Usage: DEPTHLINE_KEY=dl_live_... node batch.mjs
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { makeHeader } from './make-header.mjs';

const API = 'https://3dpicsplit.com/api/v1';
const clients = JSON.parse(readFileSync(new URL('clients.json', import.meta.url), 'utf8'));
mkdirSync(new URL('out/', import.meta.url), { recursive: true });

for (const c of clients) {
  try {
    const hero = await makeHeader(c.photo, c.headline);
    const res = await fetch(`${API}/heroes/${hero.id}/embed`, { headers: { Authorization: `Bearer ${process.env.DEPTHLINE_KEY}` } });
    const { html, tags } = await res.json();
    writeFileSync(new URL(`out/${c.id}.html`, import.meta.url), `${tags}\n${html}\n`);
    console.log(`${c.id}: done`);
  } catch (e) {
    console.log(`${c.id}: ${e.message}`);
  }
}
