# Magpie EV

Product catalog for brand-new electric vehicles worldwide. Browse inventory and contact via WhatsApp — no online checkout.

## Stack

- Next.js 16 (App Router)
- TypeScript, Tailwind CSS v4
- next-intl (English active; more locales stubbed in switcher)
- next-themes (light / dark / system)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — middleware redirects to `/en`.

## Import catalog from Excel

Price lists in `d:\Magpie EV\` (parent folder):

- `Alice BYD price list 2026.xlsx`
- `Alice Vehicle PriceList 2026.xlsx`
- `ZEEKR 9X  17.05.2026.xlsx`
- `Voyah.xlsx` (re-export if corrupt)

After updating spreadsheets, run:

```bash
npm run import:catalog
```

This regenerates `src/data/imported-catalog.json` (127+ vehicles with colours, trims, USD/CNY prices).

Vehicle photos are downloaded per model line into `public/images/vehicles/` (via [imagin.studio](https://imagin.studio) renders). Re-run after import:

```bash
npm run import:images
```

## Customize

- **Inventory**: re-run `npm run import:catalog` or edit `src/data/imported-catalog.json`
- **Brands**: derived from import in `imported-catalog.json`
- **Contact defaults**: `src/config/site.ts`
- **UI copy**: `messages/en.json`
- **Colors**: `src/app/globals.css` (Stripe-inspired tokens)

## Production

```bash
npm run build
npm start
```
