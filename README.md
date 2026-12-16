# Open Ledger · VT copy-trading guide

A one-page, static guide for people who want to copy a strategy on VT Markets without being sold a fairy tale.

## Stack

Plain HTML, CSS, and a little vanilla JavaScript. No framework, no build step, no dependencies.

```
index.html    all content, the illustrated walkthrough and the screenshot gallery
styles.css    the design system
script.js     link config, scroll progress, reveal animations
assets/       favicon and screens/ (official VT Markets screenshots, WebP)
```

## The official screenshots

The 16 screens in `assets/screens/` were extracted from VT Markets' official help-guide PDFs (registration, live account opening, copy-trading subscription) and placed inside the matching walkthrough steps as horizontally scrollable strips. They belong to VT Markets and are reproduced for instruction; replace or remove them if your use requires it.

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

## Adding more screenshots

Where no official screen exists, the step keeps a `.phone` illustration. To add a real screen to a step, drop a WebP into `assets/screens/` and add a card inside that step's `.shot-strip`:

```html
<figure class="shot">
  <img src="assets/screens/your-screen.webp" alt="What the screen shows" width="810" height="900" loading="lazy" decoding="async">
  <b>Card title</b>
</figure>
```

Add class `wide` for landscape screenshots or `solo` when it is the only one. Keep the `figcaption` honest about what is official and what is illustrated.

## Local preview

```sh
python3 -m http.server 4173
# then open http://localhost:4173
```

## Deploy

Any static host works. On Vercel: `vercel deploy --prod` from this folder.

## Legal notes

The page includes a risk warning, a "not financial advice" notice, and an affiliate disclosure. It is a template, not legal advice: check the rules for financial promotion in your country before publishing.
