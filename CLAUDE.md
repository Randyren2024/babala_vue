# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev        # Start Vite dev server
npm run build      # Type-check + build (runs vue-tsc --build then vite build)
npm run build-only # Build without type-checking
npm run preview    # Preview production build locally
npm run type-check # vue-tsc --build (type-check only)
npm run images     # Convert product images via scripts/convert-images.mjs
```

## Architecture

**Stack:** Vue 3 + TypeScript + Vite + Ant Design Vue + vue-i18n + vue-router + @vueuse/motion

### Source Layout

```
src/
├── main.ts                 # App entry: registers Antd, router, i18n, MotionPlugin
├── App.vue                 # Root: a-config-provider (theme + locale), router-view, WhatsAppFloat
├── router/index.ts         # Routes: /, /products, /products/:id, /about, /contact, /faq, /oem
├── types/product.ts        # Product type definitions + getImagePath helper
├── data/products.ts        # All product data (5 products: my-108, my-208, my-330, my-405, my-408)
├── i18n/
│   ├── index.ts            # createI18n with en/zh-CN/vi, locale switcher, persisted to localStorage
│   └── locales/
│       ├── en.ts           # English translations (main locale, fallback)
│       ├── zh-CN.ts        # Chinese translations
│       └── vi.ts           # Vietnamese translations
├── assets/styles/
│   └── global.css          # CSS variables, utility classes (.glass, .btn-pill*, .card-hover, .gradient-text)
├── components/
│   ├── layout/
│   │   ├── AppHeader.vue   # Sticky header, nav menu (desktop), drawer (mobile), language switcher
│   │   └── AppFooter.vue   # Footer with links, products, contact info
│   └── common/
│       ├── HeroRibbon.vue  # Decorative ribbon for hero sections
│       └── WhatsAppFloat.vue # Floating WhatsApp button
└── views/
    ├── HomeView.vue        # Hero + product carousel + featured products grid + strengths + CTA
    ├── ProductsView.vue    # Category filter tabs + product grid
    ├── ProductDetailView.vue # Full product detail: carousel, features, specs, variants, learn-more, FAQs
    ├── AboutView.vue       # Brand story, factory images, certifications, values
    ├── ContactView.vue     # Contact form + info
    ├── FAQView.vue         # FAQ accordion
    └── OemView.vue         # OEM/ODM services, process steps, why choose, CTA
```

### Key Patterns

- **i18n:** All UI text goes through `$t()` / `useI18n()` with locale persisted in `localStorage('babala-lang')`. Default locale is English.
- **Product data:** Static data in `src/data/products.ts` typed as `Product[]`. Each product has specs, features, images with categories (main/accessory/detail/animation/anti-counterfeit/layered).
- **Images:** Product images follow `/images/{productId}/{category}/{filename}` convention. Fallback from .webp to .png in logo components.
- **Routing:** Products use route guard `beforeEnter` for `/products/:id` validation against valid product IDs.
- **WhatsApp:** All "Get Quote" / "Contact Us" buttons open `wa.me/8613819896337` with an i18n message.
- **Motion:** `@vueuse/motion` for scroll-triggered fade/slide animations via `v-motion-fade-visible` and `v-motion-slide-visible-*` directives.
- **Theme:** CSS custom properties in `global.css` (--babala-*, --gradient-*, --shadow-*). Ant Design theme configured in App.vue via `a-config-provider`.
- **Product detail Learn More cards:** Hardcoded in `ProductDetailView.vue` (not from i18n or data). Data source: Excel quotations file in `product_files/`.

### Routes & Valid Product IDs

`my-108`, `my-208`, `my-330`, `my-405`, `my-408` — validated in router guard at `/products/:id`.

## Product Data Source

Product specifications and feature descriptions originate from:
`product_files/Quotations 报价单/沃伦科技飞利浦灭蚊蝇器2026最新报价表.xlsx`

The "Learn More" section cards in ProductDetailView are hardcoded English expansions of the Chinese features from column 6 ("功能/特点") of this spreadsheet, plus two additional cards (tool-free maintenance, multi-scenario deployment).
