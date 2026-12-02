# AquaFlow — Pure Bottled Drinking Water Supply & Bulk Distribution

A responsive, frontend-only React + Vite website built for **AquaFlow** packaged drinking water supply, wholesale enquiries, and bulk distribution. All business information, product options, supply services, SEO settings, and WhatsApp enquiry numbers are centralized for quick editing—with no backend, database, API keys, or authentication required.

---

## Key Features

- **Frontend-Only Architecture**: React 19, Vite 8, Tailwind CSS v4, React Router v7, Framer Motion, GSAP ScrollTrigger, and Three.js (`@react-three/fiber` / `@react-three/drei`).
- **Interactive 3D Bottle Experience**:
  - Hero interactive 3D PET bottle with drag rotation and GSAP cap opening/closing animation (`Open Bottle` / `Close Bottle`), procedural HDR softbox reflections (zero external `.hdr`/`.glb` network dependencies), adaptive mobile rendering quality, offscreen GPU pause (`useInViewport`), and automatic static image fallback when WebGL is unavailable.
  - Five-scene scroll-controlled 3D bottle journey (`ScrollBottleExperience`) with pinned desktop choreography, sticky mobile flow, and `prefers-reduced-motion` stepper controls.
- **Product Showcase & Details Modal**: Filterable categories (`Small Bottles`, `Regular Bottles`, `Large Bottles`, `Bulk Jars`), gallery thumbnails, optional `3D Bottle` preview toggle, direct WhatsApp button, and pre-filled `"Request Quote"` scrolling cleanly to the contact form.
- **Supply, Bulk Order, Quality & About Sections**: Editable supply service cards, animated SVG delivery route line, water wave and liquid transitions, company detail placeholders, and responsive condensation photography.
- **Frontend WhatsApp Contact System**: 10-field quotation form with client-side validation that formats enquiries directly into a WhatsApp chat (`https://wa.me/...`), plus a floating WhatsApp button, mobile quick-enquiry bar, and Deep Ocean footer.
- **SEO & Search Engine Readiness**: Configurable `<title>`, meta descriptions, canonical URLs, Open Graph (`og:*`), Twitter Card tags, JSON-LD structured data, `robots.txt`, `sitemap.xml`, and SVG/PNG favicons synced automatically during `vite build`.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start Vite dev server
npm run dev

# 3. Lint source files (Oxlint)
npm run lint

# 4. Build optimized production bundle to dist/
npm run build

# 5. Preview built dist/ output locally
npm run preview
```

---

## Pre-Deployment Content Customization

Before deploying live, replace the editable placeholder values with confirmed company information:

1. **Company Contact, Social Links, WhatsApp & SEO (`src/data/siteConfig.js`)**:
   - Update `contact.whatsappNumber` (digits with country code, e.g. `'919876543210'`), `contact.phoneNumber`, `contact.email`, `contact.address`, and `contact.hoursPlaceholder`.
   - Update `brandName`, `companyDescription`, and `socialLinks`.
   - Update `seo.siteUrl` (`https://your-confirmed-domain.com`) plus route titles and meta descriptions if desired (during `npm run build`, Vite automatically updates `dist/index.html`, `dist/robots.txt`, and `dist/sitemap.xml` from `SITE_CONFIG.seo`).
   - Also update `public/robots.txt` and `public/sitemap.xml` if you want the committed files in `public/` to reflect the live domain in `npm run dev`.
2. **Products & Photography (`src/data/products.js` & `src/assets/images/products/`)**:
   - Toggle `enabled: false` on any bottle size not supplied, or edit product descriptions and packaging options.
3. **Supply Services, Bulk Enquiries, About & Quality (`src/data/supply.js`, `src/data/bulkEnquiry.js`, `src/data/about.js`, `src/data/quality.js`)**:
   - Enable only confirmed supply categories (`confirmed: true`) and fill in verified company story, experience, location, and licensing placeholders.

---

## Deploying to Vercel

This project includes a pre-configured [`vercel.json`](./vercel.json) with Vite framework settings, asset caching headers, and SPA fallback rewrites (`/(.*) -> /index.html`) so deep routes (`/products`, `/packaging`, `/supply`, `/enquiry`) resolve properly on direct page loads and refreshes.

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Push this repository to **GitHub**, **GitLab**, or **Bitbucket** (make sure `node_modules/` and `dist/` remain gitignored).
2. Sign in to [Vercel](https://vercel.com/) and click **Add New... → Project**.
3. Import your repository. Vercel will detect `vercel.json` automatically; verify the build configuration matches:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
   - **Environment Variables**: None required (100% static frontend).
4. Click **Deploy**.
5. Once live, copy your assigned domain (or custom domain), set it as `SITE_CONFIG.seo.siteUrl` in `src/data/siteConfig.js`, commit, and redeploy so canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml` point to your production URL.

### Option B: Manual Deploy via Vercel CLI

```bash
# Install Vercel CLI globally (once)
npm install -g vercel

# Verify local lint and production build first
npm run lint
npm run build

# Link project and create a preview deployment
vercel

# Promote/deploy to production when ready
vercel --prod
```

---

## Project Structure

```text
├── index.html                  # Base HTML document with static SEO, OG, Twitter & favicon links
├── package.json                # Project dependencies and build scripts
├── vercel.json                 # Vercel static SPA rewrites & immutable asset cache headers
├── vite.config.js              # Vite 8 config, manual chunk splitting & SEO build sync plugin
├── public/                     # Static public assets (favicons, og-image.jpg, robots.txt, sitemap.xml)
└── src/
    ├── assets/images/          # Compressed product and brand photography
    ├── components/
    │   ├── layout/             # Navbar, PageLayout, Footer, FloatingWhatsApp, MobileQuickEnquiry
    │   ├── products/           # ProductCard and accessible ProductModal (Gallery + 3D toggle)
    │   ├── seo/                # Dynamic per-route SeoHead metadata updater
    │   ├── supply/             # Animated DeliveryRouteLine SVG
    │   ├── three/              # Procedural Three.js 3D bottles, GSAP cap animation & WebGL fallback
    │   ├── ui/                 # Typography, Button, Badge, BrandMark primitives
    │   └── water/              # WaterWave, WaterTransition, WaterSplash & FloatingDroplets
    ├── data/                   # Centralized editable site, product, supply, and enquiry data
    ├── hooks/                  # useInViewport, useActiveSection, useMediaQuery, useScrollPosition
    ├── pages/                  # Route pages (Home, Products, Packaging, Supply, Enquiry, NotFound)
    ├── sections/home/          # Page sections (Hero, ScrollBottle, Products, About, Quality, Supply, Bulk, Contact)
    ├── styles/                 # Tailwind v4 theme, fluid typography & reduced-motion water keyframes
    └── utils/                  # Scroll, WhatsApp URL/message builders, form validation & SEO helpers
```
