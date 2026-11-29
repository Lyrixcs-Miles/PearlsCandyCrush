# Pearl's Candy Crush Corner

A browser-based storefront for Pearl's Candy Crush Corner, built with React, Vite and Tailwind CSS.

> **Coming soon.** No products are listed yet, so the site shows a "coming soon" page until the candy line-up is added.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # type-check
npm run build   # production build in dist/
```

## Adding products

Products are defined in the `IMAGES` array at the top of `src/App.tsx`. Each entry needs:

| Field    | Purpose                                   |
| -------- | ----------------------------------------- |
| `src`    | Image path, e.g. `images/gummy-bears.png` |
| `name`   | Display name (also used for the URL slug) |
| `bg`     | Page background colour for this product   |
| `panel`  | Card/panel colour for this product        |
| `swatch` | Small colour dot used in selectors        |

The carousel and product pages adapt to however many products are listed. Checkout links per product go in `src/checkout.ts`, keyed by slug.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**.
