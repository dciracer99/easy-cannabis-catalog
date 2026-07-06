# Easy Cannabis Catalog

A free, **open-source private wholesale catalog** for cannabis distributors and
brands. Give licensed retail buyers a clean, premium menu they can browse from a
link — brands, product lines, strains, case sizes, and pricing — with no cart,
no checkout, and no backend to maintain.

**Open source by Bud Technology and Dylan Iskander.** MIT licensed — use it,
rebrand it, ship it.

- ⚡ **Static site** — React + Vite + Tailwind CSS. No database, no server.
- 🗂️ **All data in two JSON files** — edit `brands.json` and `products.json`,
  rebuild, done.
- 🔒 **Private by default** — client-side access code gate, `noindex` meta,
  `robots.txt` disallow.
- 🆓 **Free hosting** — deploys in one drag-and-drop to Netlify or Cloudflare
  Pages.
- 🧩 **Modular branding** — company name, logo, access code, contact email,
  price visibility, and footer text all live in one config file.

> Ships with **fictional demo data** so you can see every feature working.
> Replace it with your own menu before going live.

---

## Quick start

```bash
npm install
npm run dev      # local preview at http://localhost:5173  (access code: demo)
```

Deploy:

```bash
npm run build    # outputs the finished site to dist/
```

Drag the `dist` folder onto [Netlify Drop](https://app.netlify.com/drop) or
Cloudflare Pages → *Upload assets*. That's the whole deployment.

---

## Make it yours (5 minutes)

### 1. Branding — [`src/config.js`](src/config.js)

```js
export const COMPANY_NAME = 'Your Distro Co.'
export const LOGO_IMAGE = '/my-logo.png'   // or null for a text wordmark
export const ACCESS_PASSWORD = 'your-code'
export const SALES_EMAIL = 'sales@yourdomain.com'
export const SHOW_PRICES = true            // false hides all pricing
export const FOOTER_TEXT = '...'
```

### 2. Brands — [`src/data/brands.json`](src/data/brands.json)

One entry per brand: name, tagline, description, category tags, logo, hero
image, optional sell-sheet links. Add `"menuStatus": "coming-soon"` to show a
"Menu soon" badge while you wait on a brand's data. Add `"logoBg": "dark"` if a
brand's logo is light-colored and needs a dark tile.

### 3. Products — [`src/data/products.json`](src/data/products.json)

Each entry is a **product line** (e.g. "Live Resin Cartridge 1g") with its
available strains/flavors as a list — so a 20-strain line is one clean card,
not 20. Supported fields: size, case size, wholesale price, THC/CBD,
availability (`In Stock`, `Limited`, `Promo`, `Coming Soon`, `Out of Stock`),
and tags (`New`, `Bestseller`, `Promo`, `Limited`, `Sample`).

### 4. Images — drop files, no config

| What | Where | Name |
|---|---|---|
| Brand logo | `public/images/brands/` | `<brand-id>-logo.png` |
| Brand hero banner | `public/images/brands/` | `<brand-id>-hero.jpg` (1600×600) |
| Product photo | `public/images/products/` | `<product-id>.jpg` |
| Sell sheets (PDF) | `public/media/` | anything — link it in `brands.json` |

Missing images never break the site — cards show a clean lettered placeholder
until you add the file.

---

## Features

- Access-code entry page (client-side gate) with compliance footer
- Brand grid with search (matches brands, products, *and* strains) + category filters
- Featured & New section driven by product tags
- Brand pages: hero banner, logo, description, sell sheets, per-category menu
- Product cards: photo, size, case size, price, availability, strain preview
- Product detail modal: full spec grid, strain chips, compliance notes,
  contact-sales mailto
- "Menu coming soon" state for brands you're still onboarding
- Dark, premium B2B aesthetic — deliberately not a consumer dispensary look

## A note on the access gate

The password is a **courtesy gate, not security**. It keeps the catalog out of
search engines and casual view; it does not protect against a determined
visitor. Don't publish anything behind it that you couldn't tolerate a
competitor seeing, and swap in real auth if you outgrow it.

## License

MIT © Bud Technology & Dylan Iskander. See [LICENSE](LICENSE).
