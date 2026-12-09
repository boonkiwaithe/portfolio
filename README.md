# carloswaithe.com

Portfolio site. Astro (static) → Cloudflare Pages.

## Add or edit work

One file per piece of work in `src/content/work/`. Copy an existing file, change the fields:

- `tier`: `selected` (large tile + own page), `more` (small tile), `credit` (production credits list)
- `order`: position within its tier
- `videos`: first is the main one. `provider`: `vimeo` | `youtube` | `stream`; `id`: the video ID; `aspect`: `16:9` | `9:16` | `1:1` | `4:5`
- `poster` (optional): put a still in `src/assets/posters/` and reference it as `../../assets/posters/name.jpg`

Commit to `main` → the live site updates in about a minute.

Site-wide text (headline, about, email, links, showreel, CV) lives in `src/site.config.ts`.

## Local

```bash
npm install
npm run dev
```
