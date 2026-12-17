# Open Ledger · VT copy-trading guide

A one-page, static guide for people who want to copy a strategy on VT Markets without being sold a fairy tale.

## Stack

Plain HTML, CSS, and a little vanilla JavaScript. No framework, no build step, no dependencies.

```
index.html          landing page: hero, 6-step walkthrough, strategy notes, risk, FAQ
guides/             the field manual: hub + 4 long-form guide pages
styles.css          the design system
script.js           link config, guide filters, scroll progress, reveal animations
assets/             favicon, screens/ (official screenshots from the PDFs), web/ (screens pulled from VT Markets' online guides)
```

## The guides

- `guides/index.html` - hub with category tabs
- `guides/account.html` - register, verify, open a trading account, demo
- `guides/funding.html` - deposit, withdraw, delays
- `guides/copy-trading.html` - Copy Trading account, discover, review, subscribe, manage
- `guides/strategies.html` - metrics, mistakes, diversification, basics

## The official screenshots

The screens in `assets/screens/` were extracted from VT Markets' official help-guide PDFs and placed inside the matching walkthrough steps as horizontally scrollable strips. The screens in `assets/web/` were pulled from VT Markets' own online guides (registration, verification, funding, demo, copy trading, strategy selection) and used on the guide pages. They belong to VT Markets and are reproduced for instruction; replace or remove them if your use requires it.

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
