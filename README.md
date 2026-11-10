# Deeplite Foods — Corporate Website

A production-oriented corporate website for **Deeplite Foods Pvt. Ltd.**, built with Astro, TypeScript and Tailwind CSS. The site presents the company’s brands, product portfolio, manufacturing/quality approach, domestic distribution opportunity and export enquiry route.

## Stack

- Astro 6.4.8 (static output)
- TypeScript (strict)
- Tailwind CSS v4 via PostCSS
- Self-hosted Fraunces and Manrope variable fonts
- Vanilla TypeScript for navigation, product filters, reveal motion and form validation
- No React, Vue or other client frameworks

> Astro 6 is pinned because the local environment runs Node `22.23.1`; Astro 7 currently requires Node `>=22.23.4`. If you upgrade Node, Astro 7 can be adopted later.

## Commands

```bash
npm install
npm run dev
npm run check       # Astro / TypeScript diagnostics
npm run build       # production build to dist/
npm run preview
npm run verify:links
```

Set the deployment URL before building:

```bash
SITE_URL=https://www.devakfoods.com npm run build
```

## Environment

Copy `.env.example` to `.env` and fill in the values that apply.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Canonical production origin, used for canonical URLs, sitemap and structured data. |
| `PUBLIC_DISTRIBUTOR_FORM_ENDPOINT` | Optional POST endpoint for distributor applications. |
| `PUBLIC_EXPORT_FORM_ENDPOINT` | Optional POST endpoint for export enquiries. |
| `PUBLIC_CONTACT_FORM_ENDPOINT` | Optional POST endpoint for general contact enquiries. |

### Forms

- Forms validate required fields, email and phone numbers in the browser and expose accessible inline errors.
- If an endpoint is configured, the form posts `FormData` to that endpoint and shows a success message only after a successful response.
- If an endpoint is **not** configured, the form opens the visitor’s email app with the enquiry pre-filled. The page explicitly states that no data is stored by the website.
- No email delivery, CRM integration or WhatsApp integration is claimed or preconfigured.
- A temporary mock endpoint was used during development to test success and failure states. Production delivery must be verified after a real endpoint is supplied.

## Assets and provenance

The supplied catalogue (`Deeplite.pdf`) is image/vector-based and has no text layer. Assets were inspected visually and extracted from individual page elements, not embedded as full-page screenshots.

| Asset group | Source |
| --- | --- |
| Deeplite logo / wordmark / monogram | Catalogue page 15 |
| Devak and Shuddhi logos | Catalogue page 14 |
| Hero sweets plate | Catalogue page 1 |
| Product pack shots (khakhra, soan papdi, chikki, sweets, ghee, papad, puja oil) | Catalogue pages 6–13 |
| Lab, production-line and sweets photography | Catalogue pages 2 and 5 |
| Downloadable B2B catalogue | Optimised copy of the supplied `Deeplite.pdf` |

Product images were extracted with their soft masks, trimmed, and stored in `src/assets/products`. Logos are stored in `src/assets/brand`.

## Content notes — confirm before launch

The following information is based on the supplied catalogue and brief. It should be approved by Deeplite Foods before publication:

- **Contact details:** address, phone `1800 210 0599`, email `info@devakfoods.com`, website `www.devakfoods.com`. The address is displayed with a Google Maps search link; verify the exact address/spellings and whether the map link should remain.
- **Leadership:** Jyot Poojara and Tejas Poojara profiles and quotes come from the catalogue. Approve the final wording and supply portrait photography.
- **Devak:** the supplied catalogue contains no Devak-packaged SKUs. The Devak page therefore presents brand positioning and a range enquiry route rather than invented products.
- **Pack sizes:** pack sizes and variant names were transcribed from the catalogue. The Soan Papdi 190 g and ₹5 pack formats are shown in the catalogue; confirm their exact trade availability.
- **Claims:** no certifications, distribution figures, export markets, manufacturing capacity, founding dates or financial information have been invented. Certification/market details are intentionally left to company confirmation.
- **Product descriptions:** short descriptions are factual catalogue summaries. Nutritional data, ingredients and technical specifications are not published because they were not supplied.

## Assets still needed from the company

- High-resolution individual pack shots (many catalogue cut-outs are only 240–675 px wide).
- Approved leadership portraits.
- Wide factory / facility exterior photography and additional production/QA images.
- Devak product range pack shots, when available.
- Verified certification/registration badges and the approvals to display them.
- Verified domestic distribution figures and export market list, if they should be published.
- Final approved product copy, ingredients, nutritional information and technical specifications.

## Project structure

```text
src/
  assets/            brand, product, company and manufacturing imagery
  components/
    forms/           FormField, DistributorForm, ExportEnquiryForm, ContactForm
    layout/          MainHeader, MobileNavigation, MainFooter, Breadcrumbs
    navigation/      NavDropdown
    products/        ProductCard, ProductGrid, ProductFilter, CategoryCard
    sections/        Homepage sections
    seo/             Seo metadata and structured data
    ui/              Buttons, headings, icons, brand/contact cards, CTA
  data/              site, navigation, brands, categories, products, company
  layouts/           MainLayout
  pages/             all site routes, product routes, robots and sitemap endpoints
  scripts/           reveal, filters, forms, navigation
  styles/            global.css
public/              fonts, favicons, OG image, B2B catalogue download
```

## Product catalogue

The catalogue is centralised in `src/data/products.ts`. Each product supports:

- name, slug, category, brand and image alt text
- short summary and longer description
- flavour variants (where applicable)
- pack sizes and pack format notes
- one or more catalogue images

The products page filters by category and brand, and searches across product names, variants, pack sizes and descriptions. Filters are progressive: all products are present in the HTML if JavaScript is unavailable.

## Deployment

The site builds to static files and can be hosted on any static host (Netlify, Vercel, Cloudflare Pages, S3/CDN, Nginx). Configure the build command as `npm run build` and publish `dist/`.
