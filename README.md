# 3D Pic Split API examples

![A 3D header made from one photo, moving with the mouse](demo.gif)

Turn one photo into a layered 3D website header: the photo is split into depth layers, the hidden parts behind each layer are filled in, and your headline sits between the layers as real text. The header moves with the mouse, the scroll and phone tilt.

These scripts use the [3D Pic Split](https://3dpicsplit.com) REST API. Your first header is free.

## Setup

1. Make a free account at [3dpicsplit.com](https://3dpicsplit.com) and create an API key under **Plan & API keys**.
2. Node 18 or newer (uses built-in `fetch`). No dependencies.

```bash
export DEPTHLINE_KEY=dl_live_...
```

## One header

```bash
node make-header.mjs https://example.com/storefront.jpg "Open late on Fridays"
```

Writes `header.html`: open it in a browser, or paste the markup into any page.

## A batch

Copy `clients.example.json` to `clients.json`, fill in your photos and headlines, then:

```bash
node batch.mjs
```

One HTML file per client lands in `out/`.

## How the API works

| Call | What it does |
|---|---|
| `POST /api/v1/heroes` | Start a header from `imageUrl`, `imageBase64` or a text `prompt`. Answers `202`. 1 credit. |
| `GET /api/v1/heroes/{id}` | Check it. `status` goes `queued` → `working` → `done` (about 1 to 2 minutes). |
| `GET /api/v1/heroes/{id}/embed` | Paste-ready HTML. `?h=2` for an H2 headline. |
| `GET /api/v1/heroes/{id}/export` | ZIP with `index.html`, `hero.css`, `hero.js` and the layers. |
| `PATCH /api/v1/heroes/{id}` | Change text, position, motion or height. Free. |

Errors come back as `{"error": "code", "message": "..."}`; `402 credits` means you're out of credits.

The full spec is in [`openapi.json`](openapi.json) (OpenAPI 3.1), and the [docs](https://3dpicsplit.com/docs/) cover the embed code, WordPress plugin and Elementor widget.

## License

MIT for the example code. The API is a paid service with a free first header.
