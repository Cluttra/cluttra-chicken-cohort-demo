# Poultry Cohort Operations Simulator

Interactive bilingual demo for weekly chicken, goose and duck cohort planning. It supports a percentage utilisation mix (roasting, meat/fattening, liver/force-fed and breeder where applicable), then aggregates flock survival, feed demand, labour, health events and direct OPEX. CSV export is included.

The scope is deliberately operational: no animal-sale revenue, processing revenue, whole-project profitability, IRR or investor-return calculation is included.

## Important model boundary

This is a decision-support prototype. The vaccination and veterinary events are editable placeholders, not prescriptions. They must be validated for the selected genetics, production system, epidemiological situation and jurisdiction by the responsible veterinarian.

## Local development

Requirements: Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

Production verification:

```bash
npm run build
```

## GitHub → Cloudflare deployment

This repository builds to a Cloudflare-compatible ESM Worker via Vinext.

1. Create an empty GitHub repository and push this project to its `main` branch.
2. In Cloudflare, open **Workers & Pages**, choose **Create application**, then **Import a repository**.
3. Select the GitHub repository and use Node.js 22.13 or newer.
4. Build command: `npm run build`.
5. Deploy command: `npx wrangler deploy`.
6. The included `wrangler.jsonc` publishes `dist/server/index.js` together with the static client assets from `dist/client`.
7. Add a custom domain in the Cloudflare deployment settings if required.

No database, XML file, API key or backend is required for this demo. Assumptions currently live in `app/page.tsx`; an ERP implementation should move them into governed master-data tables and versioned veterinary/feed programmes.

## Model basis

- Aviagen Ross 308 technical portal: https://ross-intl.aviagen.com/eu/brands/ross/products/ross-308
- Hy-Line management guide: https://www.hyline.com/varieties/guide
- Waterfowl cycle, feed, labour and breeder assumptions: the supplied `Kazakh-Hungarian Waterfowl Project v4.xlsx`, especially `Investor View` and `Cohort Assumptions`.
- Waterfowl mortality: midpoint planning assumptions from the supplied large-farm mortality guidance. Losses are converted to phase-specific weekly survival rates, not spread as one flat percentage.
- The goose meat/fattening mortality target is an explicit extrapolation from roasting-goose guidance because the supplied table does not give a separate long-cycle meat-goose benchmark.
