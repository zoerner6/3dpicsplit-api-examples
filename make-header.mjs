/* global URL, fetch, process, console, setTimeout */
// Turn photos into 3D website headers with the 3D Pic Split API.
// Usage: DEPTHLINE_KEY=dl_live_... node make-header.mjs <photo-url> "<headline>"
// Writes header.html (paste-ready) next to this file.
import { writeFileSync } from 'node:fs';

const API = 'https://3dpicsplit.com/api/v1';
const key = process.env.DEPTHLINE_KEY;
if (!key) throw new Error('Set DEPTHLINE_KEY (make one under Plan & API keys at https://3dpicsplit.com/app/)');
const headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };

async function call(method, path, body) {
  const res = await fetch(API + path, { method, headers, body: body && JSON.stringify(body) });
  const json = res.status === 204 ? null : await res.json();
  if (!res.ok) throw new Error(`${json.error}: ${json.message}`);
  return json;
}

export async function makeHeader(imageUrl, headline) {
  let hero = await call('POST', '/heroes', { imageUrl, settings: { headline } });
  while (hero.status === 'queued' || hero.status === 'working') {
    await new Promise((r) => setTimeout(r, 5000));
    hero = await call('GET', `/heroes/${hero.id}`);
  }
  if (hero.status === 'failed') throw new Error(hero.error);
  return hero;
}

const [imageUrl, headline = 'Your headline here'] = process.argv.slice(2);
if (imageUrl) {
  const hero = await makeHeader(imageUrl, headline);
  const { html, tags } = await call('GET', `/heroes/${hero.id}/embed`);
  writeFileSync(new URL('header.html', import.meta.url), `<!doctype html>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n${tags}\n${html}\n`);
  console.log(`Done: header ${hero.id}, ${hero.layers.length} layers. Open header.html.`);
}
