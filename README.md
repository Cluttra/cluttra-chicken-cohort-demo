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

## 2026 Hungarian demo cost basis

- Compound feed: HUF 138.21–146.56/kg by phase, based on AKI PÁIR October 2026 broiler-feed sales prices.
- Gavage maize: HUF 82.25/kg, based on the AKI PÁIR 2026 week-47 domestic feed-maize producer price. This is a raw-maize proxy, not a disclosed integrator contract price.
- Labour: HUF 3,700/hour total employer planning cost, derived from 2026 agricultural earnings and rounded for demo use.
- Water and sewer: HUF 1,212.44/m³ net reference (HUF 258.44 water + HUF 954 sewer). Farms using a private well or without sewer discharge require a different tariff.
- Electricity: HUF 85/kWh planning reference, derived from the Eurostat 2026-H1 Hungarian non-household average and rounded to HUF.
- Heat: HUF 35/kWh and bedding: HUF 70/kg are explicit editable demo assumptions because large-farm contract prices are not public.

Feed and drinking water scale with biological consumption. Labour includes a fixed weekly supervision floor and a 0.88 scale exponent; electricity uses 0.85 and heat 0.82 to represent building-level fixed loads and economies of scale. These are transparent modelling assumptions, not claimed MasterFood or KEL-FÉDER cost data.

## Cost chart and currency

The weekly chart has a multi-select cost filter for feed, water, veterinary and labour cost. Selected cost components are shown as one stacked bar, while live stock remains a separate bar on the right-hand scale.

Hungarian mode displays HUF. English mode converts every displayed and exported cost to EUR using the latest ECB daily HUF/EUR reference rate from `EXR.D.HUF.EUR.SP00.A`. The Worker-side `/api/ecb-rate` endpoint caches the latest observation; if the ECB cannot be reached, the app uses the dated fallback of 369.65 HUF/EUR from 4 December 2026 and labels it as a fallback.
