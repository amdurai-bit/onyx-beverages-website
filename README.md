# Onyx Beverages website

A single-page website in Tamil and English, built with React, TypeScript (TSX) and Vite.

## Put it online

`npm run build` makes the `dist` folder, which is the finished website. It is not stored on GitHub.

- **Netlify (no code needed):** open https://app.netlify.com/drop and drag the `dist` folder in.
- **cPanel or other hosting:** copy everything inside `dist` to `public_html`.
- **Netlify from GitHub (updates by itself):** import this repository in Netlify. `netlify.toml` already holds the build settings, and every change saved to the `main` branch goes live.
- **Vercel or Cloudflare Pages from GitHub:** build command `npm run build`, output folder `dist`.

## Change the details

- `src/company.ts`: phone numbers, WhatsApp number, email, FSSAI licence number, map location and the product list.
- `src/i18n.ts`: all other wording in English and Tamil.
- `src/assets`: the product photos. To add a product, put its photo here and add it to the list in `src/company.ts`.

The page description and phone numbers for search engines are in `index.html`.

## Run and build

Needs Node.js 22 or later.

```
npm install
npm run dev      # work on it locally
npm run build    # type-check and rebuild dist
```

## How ordering works

The order form writes a message and opens it in WhatsApp or SMS on the customer's phone.
The customer presses send. Setting `email` in `src/company.ts` adds a "Send by email" button.
No order data is stored on the website, so no server is needed.

Add `?lang=ta` or `?lang=en` to the web address to share a link that opens in that language.
