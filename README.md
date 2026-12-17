# Blair & Patterson — Kitchen Guide-Price Funnel

Two-page lead funnel. Plain HTML/CSS/vanilla JS, bundled with Vite, deployed as a Cloudflare Worker (static assets).

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1: opt-in (GHL survey) |
| `/price-guide` | `price-guide.html` | Page 2: guide prices + GHL calendar |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide` |
| any missing URL | `404.html` | Not found page |

Everything sits at the top level (no folders) so GitHub's web upload can't overwrite files.

## Commands

```bash
npm install
npm run dev       # local dev server (/, /price-guide, /guide-price all work)
npm run build     # outputs to dist/
npm run preview   # serves dist/ with the same clean URLs
npx wrangler deploy
```

## Cloudflare

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Custom domain: `price-guide.<domain>`
- `wrangler.jsonc` serves `./dist`, with `auto-trailing-slash` and `404-page`.

## Placeholders to replace (search for `PLACEHOLDER`)

- Guide prices for the 4 tiers on `price-guide.html` (`£X,XXX`)
- "% of customers" stat line on each tier card

## Rules for future edits

- Page 1: every button/link scrolls to `#form`. No links to other pages, no prices.
- Page 2: nav CTA is "Book My Call" and goes to `#calendar`. The calendar section is always visible.
- No phone, email, address, `tel:` or `mailto:` anywhere.
- Footer is plain text only: logo, name, services line, © year. No links, no coverage area.
- GHL embeds are pasted verbatim. Don't rebuild them.
- Accent orange `#b85814` is for buttons and badges only.
- The GHL survey's redirect (set in GoHighLevel) should point to `https://price-guide.<domain>/price-guide`.
