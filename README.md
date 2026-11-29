# Pearl's Candy Crush Corner

The online menu for Pearl's Candy Crush Corner: ice pops, slushies and sweet treats in Orlando West. Customers fill a bag and send the order to Pearl's on WhatsApp.

Built with React, Vite and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # type-check
npm run build   # production build in dist/
```

## Editing the shop

| What                             | Where                |
| -------------------------------- | -------------------- |
| Products, prices, descriptions   | `src/products.ts`    |
| Slushie flavours                 | `FLAVOURS` in `src/products.ts` |
| WhatsApp number, address, tagline | `src/config.ts`     |
| Product photos                   | `public/images/`     |
| Colours and fonts                | top of `src/index.css` |

Product image paths are relative (for example `images/slushie.webp`, no leading slash) so the site works when served from a sub-path such as GitHub Pages.

## How ordering works

The bag is saved in the visitor's browser. **Send order on WhatsApp** opens WhatsApp with a message listing each item, its quantity, any slushie flavours and the total, addressed to the number in `src/config.ts`. Nothing is paid on the site.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`.
