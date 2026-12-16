# Open Ledger · VT copy-trading guide

A one-page, static guide for people who want to copy a strategy on VT Markets without being sold a fairy tale.

## Stack

Plain HTML, CSS, and a little vanilla JavaScript. No framework, no build step, no dependencies.

```
index.html    all content and the illustrated screens
styles.css    the design system
script.js     link config, scroll progress, reveal animations
assets/       favicon
```

## Before deploying: set your links

Open `script.js` and edit the `LINKS` object at the top:

```js
const LINKS = {
  affiliate: "https://your-vtmarkets-affiliate-link",
  strategy:  "https://your-strategy-or-copy-trading-link",
  instagram: "",
  x: "",
  tiktok: "",
  youtube: "",
};
```

Every button with `data-link="affiliate"` or `data-link="strategy"` is updated automatically. Empty social links are hidden.

## Swapping the illustrated screens for real screenshots

Each step contains a `.phone` mockup. To use a real screenshot, replace the mockup inside the `.screen-panel` with:

```html
<img src="assets/step-1.png" alt="VT Markets sign-up screen" width="540" height="1080">
```

Keep the `figcaption` honest ("VT Markets sign-up screen" rather than "Illustrative screen").

## Local preview

```sh
python3 -m http.server 4173
# then open http://localhost:4173
```

## Deploy

Any static host works. On Vercel: `vercel deploy --prod` from this folder.

## Legal notes

The page includes a risk warning, a "not financial advice" notice, and an affiliate disclosure. It is a template, not legal advice: check the rules for financial promotion in your country before publishing.
