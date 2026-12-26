# SIMCON Technology Pvt. Ltd. — Project Context & Handover

> **Generated:** 2026-12-26 (read-only audit; no existing project files modified, nothing installed)
> **Workspace root:** `d:\Work\simcon-technology-website`
> **Note:** No passwords, API keys, tokens, or `.env` values are included in this document. Missing items are marked `not found`.

---

## 1. Overview

| Item | Value |
|---|---|
| **Package name** | `simcon-technology-website` (`v1.0.0`, `"type": "module"`) |
| **Description** | `SIMCON Technology Pvt. Ltd. - Corporate Website` |
| **React** | `^19.3.0` (installed: `19.3.0`) |
| **React DOM** | `^19.3.0` (installed: `19.3.0`) |
| **Vite** | `^5.4.14` (installed: `5.4.14`, `@vitejs/plugin-react` `^4.3.4` / installed `4.3.4`) |
| **Language** | TypeScript (`^7.0.2`, installed `7.0.2`; `strict: true`, `jsx: "react-jsx"`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`, path alias `@/*` -> `./src/*`) |
| **Styling method** | Tailwind CSS v4 (`^4.3.3`, installed `4.3.3`) via `@tailwindcss/vite` Vite plugin (`^4.3.3`) + `@import "tailwindcss";` and `@theme` tokens in `src/index.css`; `postcss` (`8.5.28`) and `autoprefixer` (`10.6.1`) listed in `devDependencies` (no `postcss.config.*` or `tailwind.config.*` file found); inline `<style>` tag inside `IndiaMap.tsx` for Leaflet popup/attribution overrides |
| **UI & Mapping libraries** | `lucide-react` (`^1.48.0`, installed `1.48.0`) for icons; `leaflet` (`^1.9.4`, installed `1.9.4`, `@types/leaflet` `^1.9.22`) for OpenStreetMap interactive hub map; custom inline SVGs for WhatsApp icon, topographic contours, radial chart, blueprint grids, steel I-beam, pile, stone column |
| **Animation libraries** | `framer-motion` (`^13.4.4`, installed `13.4.4`) is listed in `package.json` and `vite.config.ts` `manualChunks`, **but has 0 imports in `src/`**. All active animations are custom CSS transitions/keyframes (`@keyframes floatSubtle`, `simconPulse`, `simconProgress`), `IntersectionObserver` scroll reveals (`ScrollObserver.tsx`), and `requestAnimationFrame` loops (`AnimatedCounter.tsx`, `FinancialGrowth.tsx`, `FivePillarsSection.tsx`, `ScrollProgressBar.tsx`) |
| **Routing** | `react-router-dom` (`^7.18.4`, installed `7.18.4`) using `BrowserRouter` (`Router`), `Routes`, `Route`, `Link`, `Navigate`, `useLocation`, `useNavigate`, `useParams`, `useSearchParams` |
| **Forms backend** | Google Apps Script Web App via `fetch()` POST (`Content-Type: text/plain;charset=utf-8`) in `src/utils/formSubmission.ts`, configured by `VITE_GOOGLE_SCRIPT_URL` (falls back to a simulated 700ms success when unset) |
| **State management** | Local React `useState`/`useEffect`/`useRef` only (no Redux, Zustand, or Context store) |
| **Backend / SSR / Testing / Linting** | `not found` (pure client-side SPA; no ESLint, Prettier, Vitest, Jest, Playwright, or Cypress configs) |

### `package.json` Scripts

```json
{
  "dev": "vite",
  "build": "tsc && vite build",
  "preview": "vite preview"
}
```

### `package.json` Dependencies

```json
{
  "@types/leaflet": "^1.9.22",
  "framer-motion": "^13.4.4",
  "leaflet": "^1.9.4",
  "lucide-react": "^1.48.0",
  "react": "^19.3.0",
  "react-dom": "^19.3.0",
  "react-router-dom": "^7.18.4"
}
```

### `package.json` DevDependencies

```json
{
  "@tailwindcss/vite": "^4.3.3",
  "@types/node": "^26.6.3",
  "@types/react": "^19.3.0",
  "@types/react-dom": "^19.3.0",
  "@vitejs/plugin-react": "^4.3.4",
  "autoprefixer": "^10.6.1",
  "postcss": "^8.5.28",
  "tailwindcss": "^4.3.3",
  "typescript": "^7.0.2",
  "vite": "^5.4.14"
}
```

### Build Configuration (`vite.config.ts`)
- Plugins: `tailwindcss()`, `react()`
- Path alias: `'@'` → `path.resolve(__dirname, './src')`
- Rollup `manualChunks`:
  - `'vendor-react'`: `['react', 'react-dom', 'react-router-dom']`
  - `'vendor-icons'`: `['lucide-react']`
  - `'vendor-motion'`: `['framer-motion']`

---

## 2. Folder Structure

*(Excludes `node_modules`, `.git`, `dist`, `build`, `.vite`, `.next`, `.cache`, `__pycache__`. Sizes shown in bytes for files. Total non-excluded entries: 332.)*

```text
simcon-technology-website/
├── .env (138)
├── .gitignore (564)
├── DEPLOYMENT_GUIDE.md (8977)
├── index.html (2608)
├── package-lock.json (91938)
├── package.json (820)
├── README.md (9885)
├── Small_Profile_Simcon.pdf (124258814)
├── tsconfig.json (609)
├── tsconfig.node.json (233)
├── URL_MIGRATION_GUIDE.md (8376)
├── vercel.json (96)
├── vite.config.ts (603)
├── Website_Prototype.docx (194550)
├── aws/
│   ├── cloudfront-function-rewrite.js (2492)
│   ├── cloudfront-response-headers-policy.json (1272)
│   └── s3-bucket-policy.json (493)
├── public/
│   ├── 404.html (260)
│   ├── _redirects (1003)
│   ├── favicon.ico (10967)
│   ├── favicon.png (524931)
│   ├── robots.txt (70)
│   ├── sitemap.xml (5312)
│   └── assets/
│       ├── about/ [EMPTY]
│       ├── careers/
│       │   └── careers-engineers-banner.jpg (797312)
│       ├── certificates/
│       │   ├── nabl-tc-13273-qr-code.png (8686)
│       │   ├── nabl-tc-5077-qr-code.png (8698)
│       │   ├── nabl-tc-9050-qr-code.png (8652)
│       │   ├── simcon-nabl-accreditation-tc-13273-lucknow.jpg (206283)
│       │   ├── simcon-nabl-accreditation-tc-5077-gandhidham.jpg (206029)
│       │   └── simcon-nabl-accreditation-tc-9050-ahmedabad.jpg (210750)
│       ├── clients/ (79 PNG files; full list with sizes in Section 8)
│       ├── hero/
│       │   └── simcon-geotechnical-drilling-rig-hero.jpg (1031090)
│       ├── images/ [EMPTY]
│       ├── leadership/
│       │   ├── bharat-dhumania.jpeg (2109598)
│       │   ├── bhavesh-dodiya.jpeg (48325)
│       │   ├── kalpana-maheshwari.jpeg (436344)
│       │   ├── kannan-iyer.jpeg (1709381)
│       │   ├── komal-rajwani.jpeg (20052)
│       │   ├── kunal-shah.jpeg (208364)
│       │   ├── shailesh-gandhi.jpeg (257972)
│       │   ├── shiv-mishra.jpeg (113455)
│       │   ├── shubham-sadh.jpeg (217599)
│       │   └── vinesh-maheshwari.jpeg (1647055)
│       ├── logo/
│       │   └── simcon-technology-logo.png (419827)
│       ├── offices/ [EMPTY]
│       ├── projects/
│       │   ├── adani-thermal-power-concrete-core-extraction.png (971962)
│       │   ├── adani-thermal-power-rebound-hammer-test.png (1071353)
│       │   ├── adani-thermal-power-ultrasonic-pulse-velocity.png (973058)
│       │   ├── dedicated-freight-corridor-geotechnical-site.png (2651740)
│       │   ├── geotechnical-drilling-rig-highway.png (2590263)
│       │   ├── lucknow-airport-catering-foundation-investigation.jpeg (202920)
│       │   ├── mumbai-ahmedabad-bullet-train-pier-testing.png (2542066)
│       │   ├── nhai-expressway-geotechnical-site-drilling.png (2844255)
│       │   ├── petrochemical-refinery-rotary-core-drilling.png (530009)
│       │   ├── project-airport-terminal-apron.png (1347014)
│       │   ├── project-bhopal-metro.jpg (1042004)
│       │   ├── project-bullet-train-pier-testing.png (1218224)
│       │   ├── project-highway-bridge-load-test.png (1079196)
│       │   ├── project-iffco-pile-testing.jpg (440060)
│       │   ├── project-indore-metro.jpg (983834)
│       │   ├── project-khavda-hybrid-power.jpg (977894)
│       │   ├── project-railway-bridge-pier-foundation.png (1929907)
│       │   ├── project-rishikesh-tunnel.jpg (1138029)
│       │   └── project-sabarmati-bullet-train-hub.png (787647)
│       ├── services/
│       │   ├── field-testing/ (9 PNG files)
│       │   ├── geophysical/ (7 PNG files)
│       │   ├── geotechnical/ [EMPTY]
│       │   ├── material-testing/ [EMPTY]
│       │   ├── materials/ (14 image files + matrices/ with 6 PNG files)
│       │   ├── ndt/ (6 JPEG files)
│       │   ├── rock-testing/ (6 PNG files)
│       │   ├── soil-testing/ (5 PNG files)
│       │   ├── structural/ [EMPTY]
│       │   └── structural-health/ (3 image files)
│       ├── team/ (17 image files)
│       └── workflow/
│           ├── analyse.jpg (2395411)
│           ├── design.jpg (952804)
│           └── investigate.jpg (918855)
└── src/
    ├── App.tsx (6039)
    ├── index.css (11263)
    ├── main.tsx (250)
    ├── vite-env.d.ts (213)
    ├── components/
    │   ├── cards/
    │   │   ├── ChemicalTestingShowcase.tsx (11626)
    │   │   └── TeamCard.tsx (2456)
    │   ├── common/
    │   │   ├── AnimatedCounter.tsx (2480)
    │   │   ├── CertificateModal.tsx (9973)
    │   │   ├── IndiaMap.tsx (12268)
    │   │   ├── PageLoader.tsx (2268)
    │   │   ├── RibbonSteps.tsx (8150)
    │   │   ├── ScrollObserver.tsx (2653)
    │   │   ├── ScrollProgressBar.tsx (1297)
    │   │   ├── ScrollReveal.tsx (1434) [UNUSED]
    │   │   ├── ScrollToTopButton.tsx (1518)
    │   │   ├── SectionHeading.tsx (1446)
    │   │   ├── SEOHead.tsx (3575)
    │   │   └── WhatsAppButton.tsx (2235)
    │   ├── layout/
    │   │   ├── Footer.tsx (19169)
    │   │   └── Header.tsx (97702)
    │   ├── sections/
    │   │   ├── CareersCallout.tsx (4386)
    │   │   ├── ClientLogoWall.tsx (4411)
    │   │   ├── ComprehensiveServices.tsx (18322)
    │   │   ├── EngineeringFramework.tsx (5775)
    │   │   ├── FeaturedProject.tsx (3926)
    │   │   ├── FinalCTA.tsx (4456)
    │   │   ├── FinancialGrowth.tsx (12469)
    │   │   ├── FivePillarsSection.tsx (17918)
    │   │   ├── HeroSection.tsx (4564)
    │   │   ├── HeroStats.tsx (3954)
    │   │   ├── NablAccreditations.tsx (10962)
    │   │   ├── NablParametersRadial.tsx (21095)
    │   │   ├── OurReachSection.tsx (1555)
    │   │   ├── RecentProjectsPreview.tsx (4885)
    │   │   └── WhySimcon.tsx (25733)
    │   └── services/
    │       ├── GeophysicalTestingCarousel.tsx (13129)
    │       ├── GeotechTestingCarousel.tsx (16024)
    │       ├── MaterialTestingCarousel.tsx (12168)
    │       ├── NdtTestingCarousel.tsx (11965)
    │       └── ServiceParameterInspector.tsx (28104) [UNUSED]
    ├── data/
    │   ├── careers.ts (4096)
    │   ├── certificates.ts (4968)
    │   ├── clients.ts (14956)
    │   ├── company.ts (6360)
    │   ├── insights.ts (5255)
    │   ├── migration.ts (3739)
    │   ├── offices.ts (2682)
    │   ├── parameters.ts (15281) [check usage - see Section 9]
    │   ├── projects.ts (19702)
    │   ├── searchIndex.ts (68529)
    │   ├── seo.ts (6070)
    │   ├── services.ts (24451)
    │   └── team.ts (11321)
    ├── pages/
    │   ├── About.tsx (24123)
    │   ├── Accreditations.tsx (10496)
    │   ├── Approvals.tsx (5889)
    │   ├── Careers.tsx (17057)
    │   ├── Clients.tsx (5412)
    │   ├── Contact.tsx (20478)
    │   ├── Expertise.tsx (9794)
    │   ├── Home.tsx (1861)
    │   ├── InsightDetail.tsx (4393)
    │   ├── Insights.tsx (4011)
    │   ├── Leadership.tsx (310)
    │   ├── Legal.tsx (34050)
    │   ├── NotFound.tsx (2561)
    │   ├── ProjectDetail.tsx (60899)
    │   ├── Projects.tsx (33763)
    │   ├── Reach.tsx (9603)
    │   ├── ServiceDetail.tsx (49940)
    │   ├── Services.tsx (38003)
    │   ├── Team.tsx (18605)
    │   └── services/
    │       ├── GeophysicalServices.tsx (36736)
    │       ├── GeotechnicalServices.tsx (38146)
    │       ├── index.ts (238)
    │       ├── MaterialTestingServices.tsx (44885)
    │       └── NdtServices.tsx (39558)
    └── utils/
        └── formSubmission.ts (2876)
```

---

## 3. Routes and Pages

Global shell (`src/App.tsx`): every route is wrapped inside `<Router>` with `<ScrollToTop />`, `<PageLoader />`, `<ScrollObserver />`, `<ScrollProgressBar />`, `<SEOHead />`, `<Header />`, `<main className="flex-grow">`, `<Footer />`, and bottom-right floating `<ScrollToTopButton />` + `<WhatsAppButton />`.

| URL Pattern | Component File | Sections (in order) |
|---|---|---|
| `/` | `src/pages/Home.tsx` | 1. `HeroSection` (with `HeroStats`) · 2. `WhySimcon` · 3. `EngineeringFramework` · 4. `ComprehensiveServices` (carousel) · 5. `FeaturedProject` (MAHSR) · 6. `NablAccreditations` (3 cert cards) · 7. `RecentProjectsPreview` (4 cards) · 8. `FinancialGrowth` (animated bar chart) · 9. `OurReachSection` (`IndiaMap` + `RibbonSteps`) · 10. `ClientLogoWall` (16 logos) · 11. `CareersCallout` · 12. `FinalCTA` · Modal: `CertificateModal` |
| `/about` | `src/pages/About.tsx` | 1. Company History & Corporate Overview Hero (narrative, milestones 2008/2024, photo + floating cards + 4 value pillars ribbon) · 2. `WhySimcon` (`#why-simcon`) · 3. Vision & Mission (`#vision-mission`) · 4. `FivePillarsSection` (`#core-values`) · 5. The SIMCON Philosophy (dark navy section) · 6. `FinancialGrowth` · 7. Explore About Us quick-links ribbon (3 parallelogram cards) |
| `/about/leadership` | `src/pages/Leadership.tsx` | Immediately runs `navigate('/about/team', { replace: true })`; renders `Team` during mount |
| `/about/team` | `src/pages/Team.tsx` | 1. Hero · 2. Leadership & Commitment (`#leadership`: Chairman's Message + MD card + Core Team: 4 branch incharges & 3 technical advisors) · 3. 125+ Multidisciplinary Technical Composition (7 org breakdown cards) · 4. Our Team — 18 Specialists Directory (`#specialists`, filterable by department + bottom ISO callout) |
| `/about/accreditations` | `src/pages/Accreditations.tsx` | Same as `/accreditations` |
| `/about/approvals` | `src/pages/Approvals.tsx` | Same as `/approvals` |
| `/services` | `src/pages/Services.tsx` | 1. Hero Header (blueprint grid + 4 metrics) · 2. Sticky Quick-Jump Discipline Navigator (4 pillars + Matrix link) · 3. 4 Bespoke Architectural Discipline Hubs (alternating image/content cards) · 4. Interactive Testing Capability Matrix (`#testing-matrix`, 4-tab table) · 5. NABL Accreditation & QA Banner · 6. Client Authorities Trust Strip (8 tiles) · 7. Bottom Consultation & RFP Gateway |
| `/services/geotechnical-services` | `src/pages/services/GeotechnicalServices.tsx` | 1. Diagonal Split-Screen Hero · 2. Methodology & Geotechnical Workflow (6-step interlocking chevrons / mobile stack) · 3. Comprehensive Parameter Breakdown (`#parameter-breakdown`, 3 pillar checklists: 14 soil + 13 rock + 13 field) + `GeotechTestingCarousel` (16 slides) · 4. Software Tools & Numerical Analysis Platforms (5 tools) · 5. Compliant Standards & Test Codes (8 tiles) · 6. Featured Geotechnical Case Studies (3 cards) · 7. CTA Ribbon |
| `/services/geotechnical-investigation` | `src/pages/services/GeotechnicalServices.tsx` | Legacy alias rendering `GeotechnicalServices` |
| `/services/geophysical-survey` | `src/pages/services/GeophysicalServices.tsx` | 1. Diagonal Split-Screen Hero · 2. Methodology & Tomographic Inversion Workflow (6-step chevrons) · 3. 10 Specialized Non-Invasive Exploration Methods (`#geophysical-methods`, 2-col grid) · 4. `GeophysicalTestingCarousel` (8 slides) · 5. Software Tools & Numerical Inversion Platforms (5 tools) · 6. Compliant Standards & Test Codes (6 tiles) · 7. Featured Geophysical Case Studies (3 cards) · 8. CTA Ribbon |
| `/services/ndt-structural-integrity` | `src/pages/services/NdtServices.tsx` | 1. Diagonal Split-Screen Hero · 2. Methodology & Structural Audit Workflow (6-step chevrons) · 3. Two Sub-Sections (`#ndt-disciplines`: 8 Concrete & Masonry NDT cards + 5 Deep Foundation & Bridge Load Diagnostic cards) · 4. `NdtTestingCarousel` (8 slides) · 5. Software Tools & Numerical Processing Consoles (3 tools) · 6. Compliant Standards & Test Codes (6 tiles) · 7. Featured Structural Diagnostics Case Studies (3 cards) · 8. CTA Ribbon |
| `/services/structural-health-assessment` | `src/pages/services/NdtServices.tsx` | Legacy alias rendering `NdtServices` |
| `/services/material-testing-services` | `src/pages/services/MaterialTestingServices.tsx` | 1. Diagonal Split-Screen Hero · 2. Methodology & Quality Assurance Workflow (6-step chevrons) · 3. 6 Physical & Mechanical Testing Disciplines (`#material-disciplines`, 6 tests each = 36 cards) · 4. `ChemicalTestingShowcase` (`#chemical-testing`, 6 matrix cards + popup modal + 17 parameters) · 5. `MaterialTestingCarousel` (8 slides) · 6. Software Tools & Numerical Processing Consoles (3 tools) · 7. Compliant Standards & Test Codes (9 tiles) · 8. Featured Material Quality Validation Case Studies (3 cards) · 9. CTA Ribbon |
| `/services/material-testing` | `src/pages/services/MaterialTestingServices.tsx` | Legacy alias rendering `MaterialTestingServices` |
| `/services/:slug` | `src/pages/ServiceDetail.tsx` | Dynamic fallback: looks up `SERVICES` by `slug`; if not found, redirects via `<Navigate to="/services" replace />`. Sections: 1. Diagonal Hero · 2. Methodology & Technical Approach (6-step linear grid) · 3. Detailed Parameter Breakdown (`#parameter-breakdown`, clickable tests opening inspection modal) · 4. Software Expertise & Numerical Tools · 5. Related Infrastructure Projects (3 cards) · 6. Bottom CTA Ribbon · 7. Test Inspection Modal |
| `/expertise` | `src/pages/Expertise.tsx` | 1. Hero · 2. Core Specialized Competencies (6 domain cards) · 3. Software Arsenal (7 tool cards) · 4. Consultation CTA |
| `/projects` | `src/pages/Projects.tsx` | 1. Hero Header (blueprint grid + 4 metrics) · 2. Flagship National Showcase (MAHSR Bullet Train spotlight with thumbnail switcher, shown when `All` and empty search) · 3. Sticky Explorer Controls (search input + sector pills) · 4. Editorial Showcase Grid (14 or 15 compact image-overlay cards) · 5. Client & Authority Trust Strip (8 tiles) · 6. Bottom Consultation & RFP Ribbon |
| `/projects/:slug` | `src/pages/ProjectDetail.tsx` | Redirects to `/projects` if slug not found. Sections: 1. Executive Engineering Dossier Header & Split Scrim Hero (with auto-advancing crossfade slideshow + print/share buttons) · 2. Technical Telemetry HUD Ribbon (5 cells) · 3. Main Dossier Body (Left: 01 Challenge, 02 Scope milestones, 03 Certified Outcome & Deliverables, 04 Field Photo Gallery; Right sticky sidebar: Quick-Spec Sheet, Services Deployed links, Consultation Card, Return Link) · 4. Prev/Next Project Navigator · 5. Related Infrastructure Case Studies (4 cards) · 6. Full-screen Photo Lightbox Modal |
| `/accreditations` | `src/pages/Accreditations.tsx` | 1. Hero · 2. Official Laboratory Accreditations (3 full-width cert cards with QR codes + View Certificate button) · 3. `NablParametersRadial` (581 radial wheel + 4 bottom KPI cards) · Modal: `CertificateModal` |
| `/approvals` | `src/pages/Approvals.tsx` | 1. Hero · 2. Institutional Empanelments (6 cards) · 3. Tender Support CTA |
| `/clients` | `src/pages/Clients.tsx` | 1. Hero · 2. Sticky Sector Filter Tabs (8 categories) · 3. Clients Logo Grid (up to 79 logo cards) · 4. Bottom CTA |
| `/reach` | `src/pages/Reach.tsx` | 1. Hero · 2. Interactive Regional Network (`#interactive-network`, `IndiaMap`) · 3. Headquarters & Regional Facilities (4 office cards) · 4. `RibbonSteps` |
| `/careers` | `src/pages/Careers.tsx` | 1. Hero · 2. Work Environment / Culture Highlights (4 cards) · 3. Active Technical Positions (4 job cards) + Sticky Online Application Form |
| `/insights` | `src/pages/Insights.tsx` | 1. Hero · 2. Articles Directory (3 insight cards) |
| `/insights/:slug` | `src/pages/InsightDetail.tsx` | Redirects to `/insights` if slug not found. Sections: 1. Header · 2. Article Content (Core Technical Summary callout + body paragraphs + navigation/CTA) |
| `/contact` | `src/pages/Contact.tsx` | 1. Hero · 2. Two-Column Contact (Left: direct phone/email/WhatsApp + SLA box; Right: Project Enquiry Form) · 3. Our Four Regional Laboratories & Hubs (4 office cards) |
| `/privacy-policy` | `src/pages/Legal.tsx` | 1. Hero with interactive 3-tab policy switcher · 2. Privacy Policy content (7 sections) · 3. Quick Contact & Legal Office Card · 4. Collapsible SEO & URL Migration Directory (21-row 301 table) |
| `/terms` | `src/pages/Legal.tsx` | Same shell as `/privacy-policy`, rendering Terms & Conditions (7 sections) |
| `/cookie-policy` | `src/pages/Legal.tsx` | Same shell as `/privacy-policy`, rendering Cookie Policy (4 sections) |
| `*` | `src/pages/NotFound.tsx` | Centered 404 Error screen with 3 action buttons (`Return Home`, `Explore Services`, `View Projects`) |

---

## 4. Content (Exact Visible Text, Grouped by Page, Section & Source File)

> All visible copy, button labels, navigation links, form labels, placeholders, aria-labels, tooltips, error/success states, and image `alt` text are reproduced verbatim. Where a component renders an array from `src/data/*.ts`, the full exact data items are placed in **Section 4C: Shared Data Registries** to avoid repeating identical long arrays across multiple pages.

### 4A. Global Layout & Shared Components

#### Page Loader — `src/components/common/PageLoader.tsx`
- `role="status"` `aria-label="Loading page"`
- Image alt: `SIMCON Technology - Geotechnical & Material Testing Engineering` (`/assets/logo/simcon-technology-logo.png`)

#### Floating Action Buttons — `src/components/common/ScrollToTopButton.tsx`, `src/components/common/WhatsAppButton.tsx`
- Scroll-to-top button `aria-label`: `Back to top`
- WhatsApp button `aria-label`: `Chat with SIMCON on WhatsApp`
- WhatsApp prefilled message: `Hello SIMCON Technology, I would like to enquire about engineering testing and geotechnical services.`
- WhatsApp URL number: `+91 70690 42756` (from `COMPANY_INFO.whatsappNumber`, stripped to `917069042756`)

#### Navbar / Header — `src/components/layout/Header.tsx`
- Brand Link `aria-label`: `SIMCON Technology Home`
- Logo `alt`: `SIMCON Technology - Geotechnical & Material Testing Engineering` (`/assets/logo/simcon-technology-logo.png`)
- **Desktop Nav (`aria-label="Main Navigation"`):**
  - `About Us` (`/about`)
  - `Our Services` (`/services`)
  - `Our Projects` (`/projects`)
  - `Our Clients` (`/clients`)
  - `Careers` (`/careers`)
  - `Contact Us` (`/contact`)
- **Desktop Utilities:**
  - Tablet search button `aria-label`: `Search SIMCON services`, `title`: `Search services & tests`
  - Inline search input placeholder: `Search services, tests, codes...`, `aria-label`: `Search SIMCON services and tests`
  - Clear search button `aria-label`: `Clear search`
  - Search dropdown header: `Matches ({searchResults.length})`
  - Result level badges: `Discipline`, `Sub-Discipline`
  - Empty search text: `No parameters found matching "{searchQuery}"`
  - CTA button: `Enquire Now` (`/contact#enquiry`)
- **Mobile Top Bar Controls:**
  - Search button `aria-label`: `Search`
  - CTA: `Enquire` (`/contact#enquiry`)
  - Menu toggle `aria-label`: `Open Navigation` / `Close Navigation`
- **Mobile Search Bar:**
  - Input placeholder: `Search services, tests, codes (e.g. MASW, Triaxial, PIT)...`
- **Mega-Menu 1: About Us**
  - Heading: `About SIMCON Technology`
  - Top-right link: `Discover Simcon's 18-Year Legacy` (`/about`)
  - Card 1 — `Brief` | Eyebrow: `Identity & Vision` | Copy: `Evidence-based geotechnical engineering, testing integrity, and institutional growth since 2008.` | Links: `Who We Are & Evolution` (`/about#our-story`), `Why Simcon (Evidence-Based)` (`/about#why-simcon`), `Vision, Mission & Core Values` (`/about#vision-mission`), `Director's Commitment` (`/about#directors-message`) | CTA: `Company Profile` (`/about`)
  - Card 2 — `Our Team` | Eyebrow: `Technical Council` | Copy: `Senior project directors, IIT/NIT emeritus advisors, and 18 certified laboratory specialists.` | Links: `Chairman's Message & MD` (`/about/team#chairman`), `Regional Branch Incharges` (`/about/team#core-team`), `IIT/NIT Advisory Council` (`/about/team#advisors`), `18 Specialists Directory` (`/about/team#specialists`) | CTA: `Meet Our Leadership` (`/about/team`)
  - Card 3 — `NABL Accreditations` | Eyebrow: `ISO/IEC 17025 Certified` | Copy: `NABL accredited testing facilities operating across 581 standard parameters.` | Links: `ISO/IEC 17025 Certificates` (`/accreditations`), `Scope (581 Parameters)` (`/accreditations#scope`), `3 Central Testing Labs` (`/reach`), `Quality & Traceability Audits` (`/about/team#standards`) | CTA: `Accreditation Details` (`/accreditations`)
  - Card 4 — `Approvals & Empanelment` | Eyebrow: `Government & Defense` | Copy: `Empanelled with NHAI, RVNL, MES, CPWD, Indian Railways, and major national authorities.` | Links: `NHAI & RVNL Empanelment` (`/approvals`), `MES & CPWD Defense Approvals` (`/approvals`), `PSU & Corporate Approvals` (`/clients`), `Technical Insights & Briefs` (`/insights`) | CTA: `View All Approvals` (`/approvals`)
- **Mega-Menu 2: Our Services (Tabbed)**
  - Left column label: `Major Disciplines` | Bottom link: `Full Catalog (581 Tests)` (`/services`)
  - **Tab 1: `Geotechnical Services`** | Subtitle: `Soil, Rock & Foundation Exploration` | Tagline: `Subsurface soil mechanics, rock geomechanics, and advanced in-situ foundation penetration testing.` | Subservices: `Soil Laboratory Testing` (`#soil-testing`), `Rock Laboratory Testing` (`#rock-testing`), `Advanced In-Situ Field Testing` (`#field-testing`) | Right Card: `PILLAR 01` · `Subsurface Certainty For High-Stakes Projects` · `Equipped with hydraulic diamond coring rigs and automated triaxial shear testing ensuring reliable foundation design.` · Button: `Talk to Geotechnical Experts` (`/contact#enquiry`) · Footer: `NABL ACCREDITED • PAN-INDIA RIGS`
  - **Tab 2: `Geophysical Survey`** | Subtitle: `Non-Invasive Subsurface Exploration` | Tagline: `Non-invasive subsurface imaging, seismic profiling, electrical tomography, and underground utility mapping.` | Subservices: `Multichannel Analysis of Surface Waves (MASW)` (`#masw`), `Seismic Refraction Tomography (SRT)` (`#srt`), `Crosshole & Downhole Seismic Tests (CHST/DHT)` (`#chst`), `Downhole Seismic Test (DHT)` (`#dht`), `Electrical Resistivity Tomography (2D/3D ERT)` (`#ert`), `Vertical Electrical Sounding (VES)` (`#ves`), `Ground Penetrating Radar (GPR Utility Mapping)` (`#gpr`), `Thermal Resistivity Testing` (`#thermal`), `Borehole Deviation Test` (`#borehole-deviation`), `Geo-Mapping – Open Pit Foundation` (`#open-pit-geo-mapping`) | Right Card: `PILLAR 02` · `Continuous Non-Invasive Subsurface Imaging` · `Profile subsurface stratigraphy, detect buried cavities, evaluate bedrock rippability, and map utilities without disturbance.` · Button: `Schedule Geophysical Survey` (`/contact#enquiry`) · Footer: `10 METHODS • RAPID MOBILIZATION`
  - **Tab 3: `NDT & Structural Integrity`** | Subtitle: `Deep Foundation & Diagnostics` | Tagline: `Non-destructive testing, pile integrity evaluation, bridge proof load testing, and structural health diagnostics.` | Subservices: `Low Strain Pile Integrity Testing (PIT)` (`#ndt-testing`), `Half-Cell Potential Testing` (`#ndt-testing`), `Rebound Hammer Testing` (`#ndt-testing`), `Cover Meter / Profometer Test` (`#ndt-testing`), `Span & Bridge Proof Load Testing` (`#structural-health`), `Carbonation Depth Test` (`#ndt-testing`), `Ultrasonic Pulse Velocity (UPV)` (`#ndt-testing`), `Cross-Hole Sonic Logging (CHSL / CHUM)` (`#ndt-testing`) | Right Card: `PILLAR 03` · `Acoustic & Ultrasonic Structural Diagnostics` · `Objective diagnostics on highway bridges, metro stations, deep piles, and industrial plants using calibrated sensors.` · Button: `Request Structural Diagnostics` (`/contact#enquiry`) · Footer: `IS, ASTM & IRC COMPLIANT • NABL CERTIFIED`
  - **Tab 4: `Material Testing Services`** | Subtitle: `Civil & Chemical Laboratory` | Tagline: `Central NABL laboratory testing for civil construction materials and comprehensive analytical chemical assaying.` | Subservices: `Cementitious Material Testing` (`#cementitious`), `Aggregate Testing (Fine & Coarse)` (`#aggregates`), `Bituminous material testing` (`#bituminous`), `Masonry Material Testing (Brick, Block, Paver & Tile Tests)` (`#masonry`), `Concrete Testing (Fresh & Hardened)` (`#concrete`), `Steel Rebar, Metals & Weld Testing` (`#steel-metals`), `Chemical Testing (Across 6 Matrices)` (`#chemical-testing`) | Right Card: `PILLAR 04` · `One Central Lab. 581+ Testing Parameters.` · `State-of-the-art central testing facilities equipped with automated compression frames, servo UTMs, and chemical assaying.` · Button: `Submit Samples for Testing` (`/contact#enquiry`) · Footer: `581+ PARAMETERS • ISO/IEC 17025`
  - Middle bottom link: `Explore All {currentService.title} Scope`
- **Mega-Menu 3: Our Clients**
  - Heading: `Our Reach & Client Partnerships` | Top link: `View All 79+ Corporate & Government Partners` (`/clients`)
  - Card 1 — `Our Reach` | `4 Regional Hubs` | `Central testing facilities and nationwide field deployment rigs delivering rapid sample turnaround.` | Links: `Central Testing Hubs` (`/reach#laboratories`), `Pan-India Site Mobilization` (`/reach#mobilization`), `24-48h Specimen Logistics` (`/reach#logistics`) | CTA: `Explore Pan-India Footprint` (`/reach`)
  - Card 2 — `Clients & Empanelments` | `PSU & EPC Partners` | `Direct statutory approvals and empanelments with ministries, railways, defense, and top developers.` | Links: `Central Ministries & PSUs`, `EPC Infrastructure Majors`, `Highways, Railways & Ports` (all `/clients`) | CTA: `View Client Categories` (`/clients`)
  - Card 3 — `Trusted By Leading Infrastructure Organizations` | `Government, PSUs & EPC Majors` | Badge: `6,480+ Projects` | 8 Logos (`alt` & `title`): `Larsen & Toubro`, `NHAI`, `RVNL`, `Adani`, `Tata Consulting Engineers`, `Military Engineer Services`, `CPWD`, `Indian Railways` | CTA: `View All 79+ Partners` (`/clients`)
- **Mobile Drawer Links:**
  - `About Us` accordion → `Company Overview (18-Year Legacy)`, `Company Profile` (`View Page →`), `• Who We Are & 18-Year History`, `• Why Simcon (Evidence-Based)`, `• Vision, Mission & Core Values`, `• Director's Commitment`, `Leadership & Technical Council` (`View Page →`), `• Chairman's Message & MD`, `• Regional Branch Incharges`, `• IIT/NIT Emeritus Advisory Council`, `• 18 Specialists Directory`, `NABL Accreditations (ISO/IEC 17025)` (`View Page →`), `• ISO/IEC 17025:2017 Certificates`, `• 581 Parameters Testing Scope`, `• 3 Permanent Testing Laboratories`, `Approvals & Empanelment` (`View Page →`), `• NHAI & RVNL Empanelment`, `• MES & CPWD Defense Approvals`, `• PSU & Corporate Approvals`
  - `Our Services` accordion → `All Services Directory Overview →`, `Geotechnical Services` (`View →`: `• Soil Laboratory Testing`, `• Rock Laboratory Testing`, `• Advanced In-Situ Field Testing`, `• Static & Dynamic Pile Load Tests`), `Geophysical Survey` (`View →`: `• MASW & Seismic Refraction (SRT)`, `• Electrical Resistivity Tomography (2D/3D ERT)`, `• Ground Penetrating Radar (GPR)`, `• Thermal Resistivity & Downhole Seismics`), `NDT & Structural Integrity` (`View →`: `• Low Strain Pile Integrity (PIT)`, `• Rebound Hammer & UPV Scanning`, `• Half-Cell Corrosion Diagnostics`, `• Bridge Load Proof Tests & Structural Audits`), `Material Testing Services` (`View →`: `• Cementitious Material Testing`, `• Aggregate Testing (Fine & Coarse)`, `• Bituminous Binder & Asphalt Testing`, `• Concrete Testing (Fresh & Hardened)`, `• Steel, Rebar & Welds Testing`, `• Masonry Material Testing`, `• Chemical Testing (6 Matrices)`)
  - `Our Projects (6,480+ Track Record)`
  - `Our Clients` accordion → `All Clients & Partners Overview`, `Our Reach (Pan-India 4 Hubs)` (`View Page →`), `79+ Corporate & PSU Partners` (`View Page →`)
  - `Careers`, `Contact Us`
  - Drawer Footer: `+91 90999 81808`, button `Enquire Now`

#### Footer — `src/components/layout/Footer.tsx`
- **Top Action Bar:**
  - Eyebrow: `Technical Consultation & Rapid Scoping`
  - Heading (`h3`): `Planning an Infrastructure Project or Testing Campaign?`
  - Copy: `Connect directly with our senior geotechnical engineers and accredited laboratory directors for rapid mobilization across India.`
  - Button 1 (`aria-label="Direct WhatsApp Consultation"`): `WhatsApp Direct` (prefilled message: `Hello SIMCON, I would like to discuss a geotechnical investigation/testing requirement.`)
  - Button 2: `Request Technical Proposal` (`/contact`)
- **Column 1 — Brand:**
  - Link `aria-label`: `SIMCON Technology Home` | Logo `alt`: `SIMCON Technology - Geotechnical & Material Testing Engineering`
  - Copy: `National geotechnical engineering consultancy delivering precision ground investigations, 581 NABL-accredited laboratory diagnostics, and evidence-based geotechnical recommendations for complex infrastructure projects across India.`
  - Label: `NABL Accredited Testing Facilities (ISO/IEC 17025)`
  - Badges: `Gandhidham (TC-5077)`, `Ahmedabad (TC-9050)`, `Lucknow (TC-13273)` (all link to `/accreditations`)
  - Line: `Approved Testing Consultant: NHAI • RVNL • MES • CPWD • AUDA`
- **Column 2 — `Engineering Disciplines`:**
  - `Geotechnical Engineering & Coring` (`/services/geotechnical-services`)
  - `Geophysical Surveys (MASW / ERT / SRT)` (`/services/geophysical-survey`)
  - `Material Testing (581 NABL Params)` (`/services/material-testing-services`)
  - `Structural Health & NDT Diagnostics` (`/services/ndt-structural-integrity`)
  - `Advanced In-Situ Field Testing` (`/services/geotechnical-services#field-testing`)
  - `Analytical Chemistry & Water Testing` (`/services/material-testing-services#chemical-testing`)
  - `Numerical Modeling & FEM Design` (`/expertise`)
- **Column 3 — `Company`:**
  - `Overview & History` (`/about`), `Leadership & Team` (`/about/team`), `NABL Accreditations` (`/accreditations`), `Approvals & Empanelment` (`/approvals`), `Key Projects Portfolio` (`/projects`), `Client Partners` (`/clients`), `Careers & Openings` (`/careers`), `Technical Insights` (`/insights`)
- **Column 4 — `Central Connect`:**
  - `Central Phone:` `+91 90999 81808`
  - `Official Email:` `info@simcon.co.in`
  - `Operations:` `Mon – Sat: 9:00 – 19:00`
  - Link: `Submit Inquiry Form` (`/contact`)
- **Regional Hubs Directory:**
  - Eyebrow: `NATIONAL FOOTPRINT & LABORATORIES`
  - Heading (`h3`): `Regional Operating Hubs & Accredited Testing Facilities`
  - Right tag: `4 Strategic Locations • Multi-Rig Field Mobilization`
  - Renders 4 offices from `OFFICES` (Section 4C)
- **Bottom Legal Bar:**
  - `© {currentYear} SIMCON Technology Pvt. Ltd.. All rights reserved.` *(Note: double period rendered because `COMPANY_INFO.name` ends in `Ltd.`)*
  - `Foundational Est. 2008 / Inc. 2024`
  - `ISO/IEC 17025:2017 & ISO 9001:2015`
  - Links: `Privacy Policy` (`/privacy-policy`), `Terms & Conditions` (`/terms`), `Cookie Policy` (`/cookie-policy`)

#### Certificate Modal — `src/components/common/CertificateModal.tsx`
- Header title: `NABL Accreditation Certificate — {code}` | Subtitle: `{standard} • {location}`
- Action link: `Open Original` (`title="Open full resolution certificate in new tab"`)
- Close button `aria-label`: `Close certificate modal`
- Arrows: `aria-label="View previous certificate"` / `title="Previous certificate"`, `aria-label="View next certificate"` / `title="Next certificate"`
- Image `alt`: `NABL Certificate {code} - {location}`
- Details card heading: `Certificate Details`
- Key-value labels: `Laboratory`, `NABL Certificate No.`, `Standard`, `Valid Until`, `Scope`, `Scope Summary:`
- Status badge: `Active & NABL Accredited` | Counter: `{n} of {total}`

#### Interactive India Map — `src/components/common/IndiaMap.tsx`
- Project pins popup: `{pin.name}` / `Project Deployment Site` for: `MAHSR Bullet Train`, `Rishikesh Tunnel`, `Khavda Hybrid Park`, `Adani Korba Thermal`, `Hingoli Solar Park`, `Deendayal Port`, `Bhopal Metro`
- Office pin popup: `{city}, {state}` / `{role}`
- Map Legend: `Active Regional Hub`, `Project Site Deployments`
- Details Panel: `REGIONAL HUB — {CITY}`, badge `NABL {nablCode}`, heading `{city}, {state}`, subheading `Key Capabilities at this Hub`, switcher label `Select Regional Office`, buttons: `Gandhidham`, `Ahmedabad`, `Lucknow`, `Indore`

#### Ribbon Steps — `src/components/common/RibbonSteps.tsx`
1. `4` | `Strategic Hubs` — `Corporate HQ in Gandhidham with regional operating hubs in Ahmedabad, Lucknow, and Indore.`
2. `NABL` | `Accredited Laboratories` — `ISO/IEC 17025 accredited facilities validating over 581 chemical & geotechnical parameters.`
3. `Pan-India` | `Field Testing Operations` — `Continuous nationwide mobilization for rotary drilling, geophysical profiling, and NDT.`
4. `Rapid` | `Mobilization to Sites` — `Immediate dispatch of heavy investigation rigs and certified field engineers within 48–72h.`

---

### 4B. Page-by-Page Visible Content

#### Home Page (`/`) — `src/pages/Home.tsx`
1. **`HeroSection.tsx`**
   - Image `alt`: `SIMCON Geotechnical Deep Foundation Drilling Operations` (`/assets/hero/simcon-geotechnical-drilling-rig-hero.jpg`)
   - `h1`: `ENGINEERING` / `THE GROUND` / `BENEATH` / `EVERY DECISION.`
   - Body: `Geotechnical investigation, testing and engineering services for complex infrastructure. Backed by NABL-accredited central testing laboratories, IIT & NIT advisory rigor, and over 18 years of national project execution.`
   - Button: `Explore Our Capabilities` (`/services`)
   - **`HeroStats.tsx`:** `18+` `Years of Experience`, `6,480+` `Projects Completed`, `125+` `Team Members`, `2,00,000+` `Running Meters`
2. **`WhySimcon.tsx`** *(reused on `/about`)*
   - Eyebrow: `ENGINEERING INTEGRITY`
   - `h2`: `Engineering Decisions Built on Evidence.`
   - Subtitle: `At SIMCON Technology, we believe foundational decisions must be driven by verifiable technical facts and strict ethics – never by commercial pressure.`
   - Dome photo `alt`: `SIMCON Civil Engineers inspecting viaduct infrastructure` (`/assets/careers/careers-engineers-banner.jpg`)
   - 3 Left items:
     - `Modern Digitalized Testing Labs` — `Automated triaxial compression, digital consolidation, and servo-controlled UTM setups.`
     - `NABL Accreditation (581 Parameters)` — `ISO/IEC 17025:2017 accredited laboratories in Gandhidham, Ahmedabad, and Lucknow.`
     - `IIT & NIT Academic Guidance` — `Senior engineering decisions guided by doctorate advisors with deep research expertise in soil mechanics.`
   - 3 Right items:
     - `Advanced Numerical Modeling` — `Full in-house modeling using PLAXIS 2D, LPILE, StoneC, and LIQSVS.`
     - `Rapid Pan-India Mobilization` — `Four strategic regional hubs and owned drilling fleet.`
     - `Rigorous Chain of Custody` — `Systematic undisturbed core sampling, electronic tracking, and verifiable reporting.`
   - Quote box: `Engineering decisions must be driven by facts, technical competence and ethics – not by commercial pressure.` | Author `Mr. Vinesh Maheshwari` (`alt`: `Mr. Vinesh Maheshwari`) | Title `Managing Director (B.Tech., MBA)` | Pill: `Evidence Driven`
3. **`EngineeringFramework.tsx`**
   - Eyebrow: `METHODOLOGICAL RIGOR`
   - `h2`: `Investigate. Analyse. Design.`
   - Subtitle: `Our recurring engineering framework unites subsurface investigation, scientific numerical interpretation, and actionable engineering recommendations.`
   - Card 1: `PHASE // 01` · `INVESTIGATE` · `Field & Laboratory Exploration` · `Subsurface boreholes, rotary rock drilling, non-invasive geophysics, in-situ and laboratory dynamic parameters, and precision laboratory testing.` · Label: `Core Disciplines & Scope:` · Items: `Field Investigations`, `NABL Laboratory Testing`, `Geophysical Surveys`, `In-situ Dynamic Testing` · Image `alt`: `INVESTIGATE`
   - Card 2: `PHASE // 02` · `ANALYSE` · `Scientific & Numerical Modelling` · `Finite-element soil-structure interaction, liquefaction potential assessment, seismic site characterization, and settlement modelling.` · Items: `PLAXIS 2D Numerical Modelling`, `LPILE Lateral Pile Analysis`, `Liquefaction Potential Assessment`, `Geotechnical Data Interpretation` · Image `alt`: `ANALYSE`
   - Card 3: `PHASE // 03` · `DESIGN` · `Engineering Support & Solutions` · `Optimized foundation recommendations, ground improvement schemes, retaining structures, and actionable design support for contractors and EPCs.` · Items: `Foundation Recommendations`, `Ground Improvement Design`, `Retaining & Deep Excavation Support`, `Technical Design Support` · Image `alt`: `DESIGN`
4. **`ComprehensiveServices.tsx`**
   - Eyebrow: `INTEGRATED SOLUTIONS` | `h2`: `Four Core Engineering Disciplines.` | Link: `All 581 Parameters` (`/services`)
   - Arrows `aria-label`: `Previous service`, `Next service` | Dots `aria-label`: `Go to {title} slide`
   - Slide badges: `DISCIPLINE {number}` · `{category}`, `NABL ISO/IEC 17025`, `PRIMARY TESTING RIGS & SETUP`, `DISCIPLINE 0{n} OF 04`, `STANDARDS:`, CTAs `Explore {shortTitle} Scope`, `Request Quotation` (`/contact#enquiry`)
   - **Slide 01:** `Geotechnical Services` | `Soil, Rock & Foundation Exploration` | `Geotechnical Engineering` | `NABL-accredited soil and rock laboratory mechanics, deep rotary diamond core drilling, and field penetration testing delivering verifiable ground parameters for heavy infrastructure.` | Chips: `Soil Laboratory Testing (14 NABL Tests)`, `Rock Core Geomechanics (13 NABL Tests)`, `Advanced In-Situ Testing (SPT, SPLT & DPLT)`, `Deep Rotary Diamond Core Drilling` | Standards: `IS 1892`, `IS 2131`, `IS 2720`, `IS 13030`, `ASTM D422` | Rig: `Hydraulic Rotary Diamond Core Rigs · Digital Triaxial Console`
   - **Slide 02:** `Geophysical Survey` | `Non-Invasive Subsurface Exploration` | `Subsurface Geophysics` | `High-resolution non-invasive seismic imaging, electrical resistivity tomography, and radar exploration providing continuous subsurface cross-sections without site disruption or excavation.` | Chips: `MASW (Vs30) & Seismic Refraction (SRT)`, `Electrical Resistivity (2D/3D ERT Tomography)`, `Ground Penetrating Radar (GPR Utility Mapping)`, `Downhole & Crosshole Seismics (CHST/DHT)` | Standards: `ASTM D5777`, `ASTM D4428`, `ASTM D6432`, `IS 15681`, `IS 1893` | Rig: `24-Channel Digital Seismograph · 2D/3D Multi-Electrode ERT · GPR Cart`
   - **Slide 03:** `NDT & Structural Integrity Assessment` (`shortTitle`: `NDT & Structural Integrity`) | `Deep Foundation & Diagnostics` | `Structural Diagnostics & NDT` | `Rigorous non-destructive testing, acoustic pile integrity evaluation, bridge proof load deflection verification, and comprehensive structural condition audits using calibrated digital instrumentation.` | Chips: `Low Strain Pile Integrity Testing (PIT)`, `Cross-Hole Sonic Logging (CHSL / CHUM)`, `Rebound Hammer & Ultrasonic UPV Scanning`, `Bridge & Span Proof Load Deflection Tests` | Standards: `IS 13311`, `IS 14893`, `ASTM D5882`, `ASTM C876`, `IRC:SP:51` | Rig: `Acoustic PIT Sensors · UPV Transducers · Proceq Covermeter`
   - **Slide 04:** `Material Testing Services` | `Civil & Chemical Laboratories` | `Construction Material Testing` | `Central NABL ISO/IEC 17025 accredited laboratories validating 581+ parameters across cement, aggregates, bitumen, fresh/hardened concrete, steel rebars, and analytical wet chemistry.` | Chips: `Cementitious & Aggregates Testing (25 Tests)`, `Reinforcing Steel Rebars & Welds (14 Tests)`, `Bituminous Binder & Asphalt Mix (19 Tests)`, `Chemical Testing (Across 6 Matrices)` | Standards: `IS 269`, `IS 383`, `IS 516`, `IS 1786`, `IS 456`, `ASTM C39` | Rig: `2000 kN Servo UTM · Auto Compressive Console · Spectrophotometer`
5. **`FeaturedProject.tsx`**
   - `h2`: `Mumbai–Ahmedabad High Speed Rail`
   - Body: `SIMCON provided comprehensive subsurface geotechnical investigation, deep rock core drilling, and High Strain Dynamic Pile Load Testing (PDA) for India's pioneer Bullet Train project (MAHSR Sabarmati Hub and C6 Package).`
   - Metadata boxes: `CLIENT & PARTNER`: `NHSRCL / L&T` · `SECTOR`: `High Speed Transit` · `TECHNICAL SCOPE`: `PDA & Soil Testing` · `STANDARDS`: `Japanese Shinkansen Criteria`
   - CTAs: `View Project Case Study` (`/projects/mahsr-bullet-train-sabarmati`), `All Projects (6,480+) →` (`/projects`)
   - Image `alt`: `Mumbai-Ahmedabad High Speed Rail Bullet Train Project by SIMCON`
6. **`NablAccreditations.tsx`**
   - Eyebrow: `ISO/IEC 17025:2017 VALIDATED` | `h2`: `NABL Accredited Testing Facilities.` | Subtitle: `Accredited under ISO/IEC 17025:2017 for 581 distinct parameters across physical, mechanical, and chemical testing.`
   - KPI badges: `581+` `Distinct Parameters`, `3` `Accredited Facilities`, `ISO/IEC 17025:2017` `Compliant`
   - 3 Cert cards from `ACCREDITATIONS` (Section 4C): QR panel label `Scan to Verify Scope` / `Official NABL Scope & Parameters` | Button: `View Certificate` | Status: `Active NABL` | Image `alt`: `Certificate {code} - {location}`, `Official QR code for {code}`
   - Bottom link: `Explore Complete Testing Scope & All 581 Parameters` (`/accreditations`)
7. **`RecentProjectsPreview.tsx`**
   - `SectionHeading`: `PROJECT ARCHIVE` | `Proven Track Record in Complex Ground.` | `A curated look into our recent national engineering testing and foundation investigation engagements.`
   - Link: `Browse All Projects (6,480+)` (`/projects`)
   - Renders first 4 projects from `PROJECTS` (`PROJECTS.slice(0, 4)`) with overlay button `View Project`
8. **`FinancialGrowth.tsx`** *(reused on `/about`)*
   - Eyebrow: `FINANCIAL INTEGRITY` | `h2`: `Financial Stability Built on Technical Trust.`
   - Body: `COMPANY_INFO.financialGrowth.description` (see Section 4C)
   - KPIs: `Current Turnover (FY 2025-26)` `₹18.01 Cr` | `Organic Expansion` `20x+`
   - Milestone: `2024 Milestone:` `Evolved into SIMCON Technology Pvt. Ltd. — Same Foundation. Greater Possibilities.` | Subtext: `Transitioned from specialized consulting practice to corporatized engineering entity.`
   - Chart Header: `Revenue Trajectory` / `Annual Turnover Growth (Cr ₹)`
   - Chart Data: `2013–14: 0.86`, `2017–18: 3.40`, `2020–21: 7.80`, `2023–24: 14.20`, `2025–26: 18.01`
   - Chart Footer: `* Baseline: ₹0.86 Cr (FY14) → Projected ₹18.01 Cr (FY26)` | `Zero Long-Term Debt`
9. **`OurReachSection.tsx`**
   - Eyebrow: `OPERATING REACH` | `h2`: `Strategic Regional Hubs. Pan-India Execution.` | Subtitle: `With permanent testing laboratories and hubs in Gandhidham, Ahmedabad, Lucknow, and Indore, we mobilize specialized crews to any site nationwide.`
   - Renders `IndiaMap` + `RibbonSteps`
10. **`ClientLogoWall.tsx`**
    - Eyebrow: `CLIENT TRUST & REPUTATION` | `h2`: `Trusted by Premier Infrastructure Organizations.` | Subtitle: `We are proud to work with leading organizations across government, public and private infrastructure sectors.`
    - Renders first 16 featured clients from `CLIENTS` (`CLIENTS.filter(c => c.featured).slice(0, 16)`) in 2 rows of 8
    - Link: `VIEW FULL CLIENT & PARTNER DIRECTORY` (`/clients`)
11. **`CareersCallout.tsx`**
    - `h3`: `Build Your Engineering Career on Solid Ground.`
    - Body: `Join an established team of doctorates, postgraduates, and testing professionals working on India's most challenging transit and geotechnical projects.`
    - Button: `EXPLORE OPEN POSITIONS` (`/careers`)
    - Mobile image `alt`: `Simcon Engineers inspecting viaduct transit project`
12. **`FinalCTA.tsx`**
    - Eyebrow: `ENGINEERING CONSULTATION` | `h2`: `Let's Talk About Your Project.`
    - Body: `Whether planning deep foundation investigations, highway material testing, or non-destructive structural diagnostics, our engineering directors are ready to assist.`
    - Phone: `CALL US` `+91 90999 81808` | Email: `WRITE TO US` `info@simcon.in` *(mismatch bug! see Section 9)* | Button: `Enquire Now` (`/contact`)

#### About Page (`/about`) — `src/pages/About.tsx`
- **Hero:** Eyebrow `COMPANY HISTORY` | `h1`: `18+ Years of Uncompromising Engineering Integrity.`
  - Para 1: `Founded in 2008 with a steadfast commitment to evidence-based geotechnical engineering, SIMCON has executed over 6,480 projects across railway tunnels, metro rail corridors, airports, deep sea ports, and high-speed transit networks.`
  - Para 2: `In 2024, our operations corporatized into SIMCON Technology Pvt. Ltd., unifying our expansive testing capabilities under a single modern structure while retaining the identical core leadership, academic advisors, and foundational values that defined our inception.`
  - Milestones: `2008` `Foundational Establishment` | `2024` `SIMCON Technology Pvt. Ltd.`
  - Link: `Explore Our Journey` (`#why-simcon`)
  - Floating card: `6,480+` `Projects Executed` | Main image `alt`: `SIMCON Geotechnical Investigation and Deep Drilling Rig Operations` | Caption bar: `2,00,000+` `Running Meters Tested`, button `aria-label="Explore fleet operations"`
  - Overlaid dark card: `01 Railway Tunnels`, `02 Metro Rail Corridors`, `03 Airports`, `04 Deep Sea Ports`, `05 High-Speed Transit Networks`
  - Bottom 4 value pillars: `Evidence-Based Approach` (`Data-driven engineering solutions`), `Advanced Testing Capabilities` (`State-of-the-art infrastructure`), `Experienced Leadership` (`Expert team and advisors`), `Trusted by Leading Clients` (`Across key infrastructure sectors`)
- **WhySimcon (`#why-simcon`)** — same as Home
- **Vision & Mission (`#vision-mission`):**
  - `Our Vision: The Preferred Partner in Technical Safety` — `"{COMPANY_INFO.vision}"`
  - `Our Mission: Empowering Clients to Build Durably` — `"{COMPANY_INFO.mission}"`
- **Five Pillars (`#core-values`, `src/components/sections/FivePillarsSection.tsx`):**
  - Eyebrow `PRINCIPLES` | `h2`: `The Five Pillars of SIMCON.` | Subtitle: `Our core values govern every laboratory test, borehole log, and engineering recommendation we issue.`
  - 5 items from `COMPANY_INFO.coreValues` (Section 4C): `01 INTEGRITY`, `02 HUMANITY`, `03 COMMITMENT`, `04 PROSPERITY`, `05 EXCELLENCE`
- **The SIMCON Philosophy:**
  - Eyebrow: `FOUNDING PHILOSOPHY & ETHOS` | `h2`: `The SIMCON Philosophy: Engineering Without Compromise` | Link: `Read Chairman's Full Address` (`/about/team#leadership`)
  - Quote: `"{COMPANY_INFO.directorsMessage.quote}"`
  - Body: `Founded in 2008, SIMCON was built on a singular conviction: infrastructure safety requires uncompromised ground truth. Across 6,480+ mega projects nationwide, our recommendations are backed 100% by certified field exploration and NABL-accredited laboratory data.`
  - Signature: `Mr. Vinesh Maheshwari` · `Managing Director (B.Tech., MBA) • 18+ Years Founding Leadership`
  - 3 pillars: `Zero Commercial Compromise` (`Recommendations driven strictly by verified field and laboratory data.`), `581 NABL Parameters` (`ISO/IEC 17025 accredited multi-laboratory testing benchmarks.`), `Committed Timelines` (`Milestone-driven delivery for critical infrastructure networks.`)
- **FinancialGrowth** — same as Home
- **Explore About Us:** `Explore` / `About Us` / `Discover our engineering professionals, NABL-accredited facilities, and approved authority empanelments.`
  - `01 Our Team` — `Executive leadership, branch directors, doctorate advisors, and 125+ engineering professionals.` (`/about/team`)
  - `02 NABL Accreditations` — `ISO/IEC 17025 accredited testing laboratories across 581 parameters in Gandhidham, Ahmedabad, and Lucknow.` (`/accreditations`)
  - `03 Approvals & Empanelment` — `Approved testing consultant for NHAI, RVNL, MES, CPWD, AUDA, and key public sector undertakings.` (`/approvals`)

#### Team Page (`/about/team` & `/about/leadership`) — `src/pages/Team.tsx`
- **Hero:** Badge `SIMCON Leadership & Engineering Force` | `h1`: `Our Team & Executive Leadership` | Subtitle: `125+ dedicated engineering professionals, geotechnical researchers, materials technologists, and NABL-accredited laboratory specialists guided by decades of proven integrity.`
- **Leadership & Commitment (`#leadership`):**
  - `h2`: `LEADERSHIP & COMMITMENT` | Subtitle: `Ethical leadership, academic rigor, and dedicated branch stewardship across India.`
  - Left card: `CHAIRMAN'S MESSAGE` + `CHAIRMAN_DETAILS` (Section 4C) + footer `SIMCON TECHNOLOGY PVT. LTD.` / `EST. 2008`
  - Right top card: Dr. Kalpana Maheshwari from `LEADERSHIP` (Section 4C)
  - Right bottom card: `OUR CORE TEAM` → `REGIONAL BRANCH INCHARGES` (4 cards) + `TECHNICAL ADVISORS & CONSULTING COUNCIL` (3 cards)
- **Org Structure:** `h2`: `125+ Multidisciplinary Technical Composition` | Subtitle: `Qualified geotechnical specialists, materials scientists, geophysicists, and NABL certified testing crew.` | 7 cards from `ORG_STRUCTURE.breakdown` (note: template prepends literal `"0"` before `item.count`, displaying `03`, `03`, `017`, `035`, `026`, `024`, `012`! See Section 9)
- **Specialists (`#specialists`):** `h2`: `OUR TEAM` | Subtitle: `DEDICATED PEOPLE ACROSS SECTIONS AND SPECIALITIES`
  - Filter buttons: `All Specialists (18)`, `Geotech Section`, `Material Testing`, `Field Testing`, `Geophysical Section`, `Corporate Management`
  - Renders `SPECIALIST_TEAM` via `TeamCard.tsx` (`alt`: `{name} - {designation} at SIMCON`)
  - Bottom callout: `All field investigators and laboratory testing supervisors hold certified training, strict compliance with ISO/IEC 17025, and operate under senior academic advisory oversight.` | Link: `View NABL Accreditations →` (`/about/accreditations`)

#### Expertise Page (`/expertise`) — `src/pages/Expertise.tsx`
- **Hero:** `h1`: `Technical Expertise & Numerical Modeling.` | Body: `Transforming raw subsurface exploration data into verified foundation engineering recommendations through advanced computational modeling and doctorate-level oversight.`
- **Core Specialized Competencies:** `ENGINEERING CAPABILITIES` | `Core Specialized Competencies` | `Our geotechnical consulting practice bridges investigative testing with practical structural and civil engineering execution.`
  - `DOMAIN 01` — `Shallow & Deep Foundation Engineering`: `Bearing capacity optimization, settlement prognosis, axial and lateral pile capacity evaluation, and Combined Piled-Raft Foundation (CPRF) analysis.` (Bullets: `Axial capacity curves for bored and driven piles`, `Non-linear lateral deflection and bending moment modeling using LPILE`, `Settlement reduction via piled rafts`, `High-capacity socketed barrettes in layered bedrock`)
  - `DOMAIN 02` — `Numerical Modelling & Soil–Structure Interaction`: `Advanced 2D finite-element simulation of complex construction sequencing, staged excavations, and foundation response using PLAXIS 2D.` (Bullets: `Non-linear soil plasticity and hardening soil models (HS / HS Small)`, `Groundwater seepage and consolidation coupling`, `Tunnel portal and shaft excavation distress assessment`, `Underground metro station box modeling`)
  - `DOMAIN 03` — `Geotechnical Earthquake Engineering`: `Site-specific seismic hazard evaluation, liquefaction triggering analysis, and dynamic response parameters.` (Bullets: `Liquefaction potential assessment via cyclic stress ratio methods (LIQSVS)`, `Shear wave velocity (Vs30) profiling from MASW surveys`, `Ground shaking amplification analysis for transit viaducts`, `Post-liquefaction settlement and lateral spreading evaluations`)
  - `DOMAIN 04` — `Retaining & Deep Excavation Systems`: `Design validation for diaphragm walls, soldier piles, secant pile walls, and temporary earth support systems in congested urban areas.` (Bullets: `Multi-strutted excavation deformation tracking`, `Ground anchor and tieback load distribution`, `Basal heave stability in soft cohesive strata`, `Impact assessment on adjacent high-rise structures`)
  - `DOMAIN 05` — `Ground Improvement & Soil Stabilization`: `Remedial and ground modification engineering for marginal coastal deposits, high water table zones, and loose alluvial strata.` (Bullets: `Stone column vibro-replacement design (StoneC)`, `Prefabricated Vertical Drain (PVD) surcharge consolidation`, `Lime, cement, and chemical grouting stabilization`, `Engineered soil replacement for foundation preparation`)
  - `DOMAIN 06` — `Geosynthetics Engineering`: `Reinforced Soil (RE) wall design, basal reinforcement over soft ground, slope stabilization, and geomembrane liners.` (Bullets: `Mechanically Stabilized Earth (MSE) bridge approaches`, `Geogrid basal reinforcement for heavy container yards`, `Slope bio-engineering and geotextile filtration`, `Pavement subgrade reinforcement reducing asphalt thickness`)
- **Software Arsenal:** `SOFTWARE TOOLS` | `Industry-Standard Computational Platforms` | `Our engineers utilize globally validated engineering software to simulate complex soil-structure behavior.`
  - `PLAXIS 2D`: `Finite-element soil–structure interaction, staged excavation, and creep modeling.`
  - `LPILE`: `Lateral load-deflection and p-y curve analysis of deep pile foundations.`
  - `StoneC`: `Vibro-replacement stone-column design, spacing, and settlement reduction factors.`
  - `LIQSVS`: `Liquefaction-potential assessment and cyclic resistance ratio evaluation.`
  - `OpenGround`: `Digital borehole database, spatial georeferencing, and 3D subsurface stratigraphy.`
  - `gINT`: `Borehole-data logging, fence diagram generation, and geotechnical reporting.`
  - `AutoCAD`: `Precision engineering drawings, cross-sections, and foundation layout drafting.`
- **CTA:** `Need Numerical Modeling for Complex Foundations?` | `Consult directly with our doctorate advisors and modeling specialists for finite element soil-structure analysis.` | Button: `Consult Our Modeling Team` (`/contact`)

#### Accreditations Page (`/accreditations` & `/about/accreditations`) — `src/pages/Accreditations.tsx`
- **Hero:** Eyebrow `ISO/IEC 17025:2017 CERTIFICATION` | `h1`: `NABL Accreditations & ISO/IEC 17025 Standards.` | Body: `National Accreditation Board for Testing and Calibration Laboratories (NABL) certificates across our Gandhidham, Ahmedabad, and Lucknow laboratories validating over 581 individual testing parameters.`
- **Certificates:** `VERIFIED CREDENTIALS` | `Official Laboratory Accreditations` | `Inspect the authentic certificates issued to SIMCON testing facilities by NABL under the ISO/IEC 17025:2017 global benchmark.` | Renders 3 cards from `ACCREDITATIONS` with: `Valid Until:`, `Active NABL Accreditation`, `Accredited Testing Fields & Parameters:`, `Scan to Verify Scope`, `Official NABL Scope & Parameters`, button `View Certificate`, hover label `Inspect Certificate`
- **`NablParametersRadial.tsx`:**
  - Eyebrow: `TESTING DISCIPLINE QUANTIFICATION` | `h2`: `581 Distinct NABL Accredited Parameters.` | Body: `Our accredited testing scopes span all vital civil engineering disciplines to satisfy NHAI, RVNL, MES, and EPC tender mandates across India.`
  - Left cards: `3 Central NABL Laboratories` (`Operating ISO/IEC 17025 accredited facilities in Gandhidham (TC-5077), Ahmedabad (TC-9050), and Lucknow (TC-13273).`), `Comprehensive Code Standards` (`Rigorous physical, mechanical, and analytical chemical testing in strict compliance with IS, ASTM, BS, IRC, DIN & AASHTO.`)
  - Radial wheel center: `581` `DISTINCT PARAMETERS` | 8 spokes: `79 Soil Laboratory Mechanics`, `22 Rock Mechanics & Geotechnical Laboratory`, `29 In-Situ Geotechnical Field Testing`, `335 Construction Material Testing (Concrete, Aggregate, Bitumen)`, `70 Steel, Rebars, Metals & Weld Testing`, `25 Chemical Analysis & Construction Water`, `15 Non-Destructive Testing (NDT) & Structural Diagnostics`, `07 Geophysical Subsurface Survey` *(sum = 582; see Section 9)*
  - Bottom 4 KPI boxes: `581+` `NABL Parameters`, `8` `Core Disciplines`, `3` `Accredited Labs`, `ISO/IEC 17025` `Quality Standard`

#### Approvals Page (`/approvals` & `/about/approvals`) — `src/pages/Approvals.tsx`
- **Hero:** Eyebrow `STATUTORY EMPANELMENTS` | `h1`: `Government Approvals & Authority Empanelments.` | Body: `SIMCON Technology is formally approved and empaneled by leading central government bodies, public transit boards, and state infrastructure authorities for third-party engineering testing and geotechnical exploration.`
- **Empanelments:** `VERIFIED EMPANELMENTS` | `Institutional Empanelments` | `Our laboratories and drilling units meet the stringent pre-qualification standards required for strategic national infrastructure.` | Renders 6 cards from `APPROVALS_EMPANELMENTS` (Section 4C) with badges `Empaneled & Verified`, footer `Source: SIMCON Profile`, link `Tender Collaboration →` (`/contact`)
- **CTA:** `Need Pre-Qualification Credentials for an Upcoming Tender?` | `Our business development and quality directors provide certified empanelment copies and NABL parameter certificates for EPC bidding.` | Button: `Contact Business Development` (`/contact`)

#### Clients Page (`/clients`) — `src/pages/Clients.tsx`
- **Hero:** `h1`: `Partnerships Built on Engineering Trust.` | Body: `For over 18 years, India's premier public infrastructure authorities, transit corporations, energy conglomerates, and Tier-1 EPC contractors have relied on SIMCON for definitive ground investigation and materials testing.`
- **Filter bar:** Label `Sector:` | Categories from `CLIENT_CATEGORIES` (Section 4C)
- **Grid:** Counter `Showing {filteredClients.length} Organizations in {activeCategory}` | Renders `CLIENTS` cards (logo `alt`: `{client.name}`)
- **CTA:** `Ready to Partner with SIMCON Technology?` | `Discuss testing parameters, pre-qualification documents, or site exploration schedules with our team.` | Button: `Get Started` (`/contact`)

#### Reach Page (`/reach`) — `src/pages/Reach.tsx`
- **Hero:** Breadcrumb `Home > Our Reach` | Eyebrow `PAN-INDIA PRESENCE` | `h1`: `National Reach. Four Strategic Hubs.` | Body: `With our corporate headquarters in Gandhidham and regional operating facilities in Ahmedabad, Lucknow, and Indore, SIMCON maintains continuous field testing operations across India.`
- **Interactive Network (`#interactive-network`):** `PAN-INDIA EXPLORATION NETWORK` | `Interactive Regional Network` | `Select an operating hub to view address details, contact channels, and specialized laboratory testing capabilities.` | Renders `IndiaMap`
- **Facilities:** `OPERATING BASES` | `Headquarters & Regional Facilities` | `Complete contact information and facility accreditations for each permanent SIMCON location.` | 4 cards from `OFFICES` with badge `NABL {nablCode}` and button `View Facility Details`
- **`RibbonSteps`**

#### Careers Page (`/careers`) — `src/pages/Careers.tsx`
- **Hero:** Breadcrumb `Home > Careers` | Eyebrow `CAREERS & TALENT` | `h1`: `Build Your Career with SIMCON Technology.` | Body: `Join an engineering enterprise guided by IIT & NIT doctorates, operating modern digitalized testing laboratories and executing strategic infrastructure projects across India.`
- **Culture:** `WORK ENVIRONMENT` | `Why Engineers Build Their Future Here` | `Our people-first philosophy pairs challenging technical assignments with long-term professional stability and academic mentoring.` | 4 cards from `WORK_CULTURE_HIGHLIGHTS` (Section 4C)
- **Vacancies:** `CURRENT VACANCIES` | `Active Technical Positions` | 4 cards from `CAREER_OPENINGS` (Section 4C) with label `Key Responsibilities:`
- **Application Form:**
  - Eyebrow `ONLINE APPLICATION` | `h3`: `Submit Your Candidacy` | Subtitle: `No account or login required. Submit details directly to SIMCON HR.`
  - Hidden honeypot input: `name="website"`, `aria-hidden="true"`
  - Labels & placeholders:
    - `Full Name *` (`#name`, placeholder `e.g. Ramesh Sharma`)
    - `Email Address *` (`#email`, placeholder `engineer@domain.com`)
    - `Phone Number *` (`#phone`, placeholder `+91 98765 43210`)
    - `Position Applied For *` (`#position`, `<select>`: 4 opening titles + `General Engineering Candidacy`)
    - `Total Experience *` (`#experience`, placeholder `e.g. 4 Years`)
    - `Professional Background / Note` (`#message`, placeholder `Brief summary of degrees, past projects, key software/lab competencies...`)
  - Submit button: `Submit Application` / `Submitting Application...`
  - Footnote: `Direct encrypted submission • Private & Confidential`
  - Error fallback: `Something went wrong. Please try again or email hr@simcon.co.in directly.` (or timeout message from `formSubmission.ts`)
  - Success state: `Application Successfully Received` | `Thank you. Our human resources department has received your profile and will contact you regarding potential interviews.` | Button: `Submit Another Application`

#### Insights Page (`/insights`) & Detail (`/insights/:slug`) — `src/pages/Insights.tsx`, `src/pages/InsightDetail.tsx`
- **Insights Hero:** `h1`: `Engineering Insights & Methodologies.` | Body: `Concise technical briefings authored by SIMCON specialists on in-situ foundation testing, seismic shear wave characterization, and laboratory quality standards.`
- **Cards:** 3 articles from `INSIGHTS` (Section 4C), label `Key Takeaways:`, link `Read Full Note`
- **InsightDetail:** Breadcrumb `Home / Insights / {article.title}` | Box `Core Technical Summary:` | Body paragraphs | Links: `All Technical Briefings` (`/insights`), `Consult Our Authors` (`/contact`)

#### Contact Page (`/contact`) — `src/pages/Contact.tsx`
- **Hero:** Breadcrumb `Home > Contact Us` | Eyebrow `DIRECT CONSULTATION & SCOPING` | `h1`: `Connect with Our Engineering Teams.` | Body: `Reach our geotechnical specialists and NABL-accredited laboratory directors in Gandhidham, Ahmedabad, Lucknow, and Indore to initiate project discussions or request formal testing quotations.`
- **Left Column:** `TECHNICAL CONSULTATION` | `Let's Talk About Your Project.` | `Every infrastructure project begins with an accurate understanding of subsurface ground behavior. Our senior advisors provide immediate technical guidance for your borehole plans, pile testing programs, and laboratory scopes.`
  - Channels: `CENTRAL TELEPHONE ENQUIRY` `+91 90999 81808`, `OFFICIAL COMMUNICATIONS` `info@simcon.co.in`, `WHATSAPP TECHNICAL CHAT` `+91 70690 42756 →`
  - SLA box: `Rapid Response SLA:` `Formal technical proposals and test schedules are processed within 24 business hours across our 4 regional hubs.`
- **Right Column — Project Enquiry Form:**
  - Eyebrow `PROJECT ENQUIRY` | `h3`: `Request an Engineering Proposal` | Subtitle: `Submit site details to connect with the relevant regional laboratory manager.`
  - Hidden honeypot input: `name="website"`, `aria-hidden="true"`
  - Labels & placeholders:
    - `Contact Person *` (`#contact-name`, placeholder `e.g. D. K. Sharma`)
    - `Organization / Client Name *` (`#contact-company`, placeholder `e.g. NHAI / L&T / Adani Ports`)
    - `Corporate Email *` (`#contact-email`, placeholder `patel@company.com`)
    - `Phone Number *` (`#contact-phone`, placeholder `+91 98765 43210`)
    - `Service Required *` (`#contact-service`, `<select>`: all 7 `SERVICES` titles including the 3 legacy aliases! + `Numerical Modeling & PLAXIS` + `Comprehensive Tender Testing Package` — note default state value is `'Geotechnical Investigation'`)
    - `Project Site Location *` (`#contact-location`, placeholder `e.g. Mundra, Gujarat`)
    - `Project Specifications / Message *` (`#contact-message`, placeholder `Specify borehole depths, estimated pile counts, required NABL parameters, or mobilization timeline...`)
  - Submit button: `Get Started` / `Submitting Enquiry...`
  - Footnote: `Official tender and engineering proposals treated under standard non-disclosure confidentiality.`
  - Error fallback: `Something went wrong. Please try again or reach our team directly at info@simcon.co.in` (or timeout message from `formSubmission.ts`)
  - Success state: `Thank You. Your Enquiry Has Been Received.` | `A technical director will review your project parameters and respond within one business day.` | Button: `Submit Another Inquiry`
- **Regional Offices Grid:** `OPERATING BASES` | `Our Four Regional Laboratories & Hubs` | `Direct postal addresses and regional email channels for our certified testing facilities.` | Renders 4 offices from `OFFICES`

#### Form Submission Timeout Message (`src/utils/formSubmission.ts`)
- `Submission confirmation timed out. Your details may have been received — please contact us directly to confirm.`

#### Legal Pages (`/privacy-policy`, `/terms`, `/cookie-policy`) — `src/pages/Legal.tsx`
- **Hero Breadcrumb:** `Home > Legal > {tab.label}`
- **Meta strip:** `Effective Date:` `November 2024` • `Governance:` `SIMCON Technology Pvt. Ltd.` • `Version 2.4`
- **Tabs:**
  - `Privacy Policy` — `Data protection, engineering confidentiality & DPDP compliance`
  - `Terms & Conditions` — `Terms of web use, engineering disclaimers & IP rights`
  - `Cookie Policy` — `Minimal functional storage, no third-party ad tracking`
- **Privacy Policy:** Badge `DATA PRIVACY & DPDP ACT COMPLIANCE` | `h1`: `Privacy Policy & Data Governance` | Subtitle: `Governance framework detailing personal data protection, engineering confidentiality protocols, and statutory compliance under Indian information technology and data protection laws.`
  - Compliance box: `Statutory Compliance Statement` — `SIMCON Technology Pvt. Ltd. operates this portal in strict accordance with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (SPDI), and the Digital Personal Data Protection (DPDP) Act, 2023.`
  - Sections `1. Information We Collect`, `2. Engineering Test Data Confidentiality & Non-Disclosure`, `3. Purpose & Legal Basis for Processing`, `4. Data Security & Storage Safeguards`, `5. Data Retention Protocols`, `6. Your Legal Rights` (`Right to Access`, `Right to Rectification`, `Right to Erasure`, `Withdrawal of Consent`), `7. Grievance Officer & Contact Information` (`Grievance Redressal Officer — Legal & Compliance`, `info@simcon.co.in`, `+91 90999 81808`, Gandhidham address). *(Full legal paragraphs are in `src/pages/Legal.tsx` lines 163–284.)*
- **Terms & Conditions:** Badge `LEGAL TERMS & ENGINEERING DISCLAIMER` | `h1`: `Terms & Conditions of Service` | Subtitle: `Terms of service, engineering advisory disclaimers, intellectual property governance, and jurisdictional framework for SIMCON corporate web assets.`
  - Disclaimer box: `Engineering Disclaimer & Foundation Advice Notice`
  - Sections `1. Acceptance & Scope of Terms`, `2. Proprietary Technical Content & Intellectual Property`, `3. NABL Accredited Scope & Test Standard Representation` (cites `TC-5077 Gandhidham, TC-9050 Ahmedabad, TC-13273 Lucknow`), `4. Permitted Use & Conduct`, `5. Tender Pre-Qualification & Third-Party Materials`, `6. Limitation of Liability`, `7. Governing Law & Jurisdiction` (Gandhidham (Kachchh) or Ahmedabad, Gujarat, India). *(Full text in `src/pages/Legal.tsx` lines 287–360.)*
- **Cookie Policy:** Badge `TRANSPARENCY & COOKIE UTILIZATION` | `h1`: `Cookie & Web Storage Policy` | Subtitle: `Information regarding minimal functional cookie utilization, local session storage, and our zero third-party advertising tracking commitment.`
  - Guarantee box: `Zero Cross-Site Ad Tracking Guarantee`
  - Sections `1. What Are Cookies & Web Storage?`, `2. Cookies We Utilize` (`Essential Technical & Functional Cookies (Strictly Necessary)`, `Performance & Diagnostic Telemetry`), `3. Third-Party Embedded Content & Assets` (OpenStreetMap/Leaflet, Google Fonts Plus Jakarta Sans), `4. How You Can Control or Disable Cookies` (Chrome, Firefox, Safari, Edge). *(Full text in `src/pages/Legal.tsx` lines 363–446.)*
- **Bottom Legal Card:** `Need Legal Clarification or Commercial Documentation?` | `Our compliance directors and quality management heads are available to address tender non-disclosure agreements and formal data protection queries.` | Buttons: `Email Legal Office` (`mailto:info@simcon.co.in`), `All Locations` (`/contact`)
- **Collapsible Migration Accordion:** `Technical Architecture: SEO & URL Migration Directory (301 Mappings)` | Subtitle: `Permanent redirection index mapping legacy web routes to canonical URLs` | Table headers: `Historical Legacy URL`, `New Canonical URL`, `Status`, `Mapping Rationale` | 21 rows from `URL_MIGRATION_MAP`

#### 404 Page (`*`) — `src/pages/NotFound.tsx`
- Badge: `ERROR 404 · PAGE NOT FOUND`
- `h1`: `THIS PATH DOESN'T LEAD ANYWHERE.`
- Body: `The requested coordinate or document address could not be resolved in the SIMCON technical repository.`
- Buttons: `Return Home` (`/`), `Explore Services` (`/services`), `View Projects` (`/projects`)
- Footer stamp: `SIMCON TECHNOLOGY PVT. LTD.`

#### Services Directory (`/services`) — `src/pages/Services.tsx`
- **Hero:** Breadcrumb `Home > Our Services` | Eyebrow `ACCREDITED ENGINEERING & IN-SITU EXPLORATION DIRECTORY` | `h1`: `Specialized Geotechnical, Geophysical & NDT Services` | Subtitle: `From rotary rock diamond coring and seismic wave velocity profiling to non-destructive bridge proof loading and NABL-accredited central materials laboratories—SIMCON delivers verified empirical parameters across 4 specialized civil engineering pillars.`
  - Metrics ribbon: `4` `Core Disciplines`, `580+` `Test Parameters`, `6,480+` `Projects Delivered`, `ISO/IEC` `17025 Accredited`
- **Sticky Quick-Jump Navigator:** Label `Jump to Pillar:` | Links: `01. Geotechnical`, `02. Geophysical Survey`, `03. NDT`, `04. Material Testing` | Right link: `Testing Matrix` (`#testing-matrix`)
- **4 Discipline Hub Cards:** Badges `PILLAR 0{n}`, `ISO 17025`, label `Accredited In-Situ & Laboratory Methods:`, `Applicable Codes:`, footer `NABL ISO/IEC 17025 Accredited Laboratory Parameters`
  - **01 Geotechnical Services:** Equipment `HYDRAULIC ROTARY DIAMOND RIG • IN-SITU PENETRATION` | Codes: `IS 1892`, `IS 2131`, `IS 2720`, `ASTM D1586`, `IS 1888` | Pills: `Deep Rotary Rock Coring`, `Energy-Calibrated SPT`, `Shelby Undisturbed Sampling`, `Automated Triaxial Shear`, `Plate Load Testing`, `Menard Pressuremeter` | Button: `Explore Geotechnical Services Hub`
  - **02 Geophysical Survey:** Equipment `24-CHANNEL SEISMOGRAPH • DUAL-FREQUENCY GPR RADAR` | Codes: `ASTM D5777`, `ASTM G57`, `ASTM D6432`, `IS 15736`, `FAA AC 150` | Pills: `MASW Surface Wave Velocity (Vs30)`, `Seismic Refraction Tomography (SRT)`, `2D & 3D Electrical Resistivity (ERT)`, `Ground Penetrating Radar (GPR)`, `Crosshole / Downhole Seismic`, `Thermal Resistivity Testing` | Button: `Explore Geophysical Survey Hub`
  - **03 NDT & Structural Integrity Assessment:** Equipment `HIGH-STRAIN PDA RIG • CROSS-HOLE SONIC CHSL ANALYZER` | Codes: `ASTM D4945`, `ASTM D6760`, `IS 2911 (Part 4)`, `IS 13311`, `IS 516` | Pills: `High-Strain Dynamic Pile Testing (PDA)`, `Cross-Hole Sonic Logging (CHSL)`, `Low Strain Integrity (PIT)`, `Ultrasonic Pulse Velocity (UPV)`, `Rebar Corrosion Half-Cell Potential`, `Bridge Proof Load Testing` | Button: `Explore NDT Diagnostics & Pile Hub`
  - **04 Material Testing Services:** Equipment `2000 kN SERVO-HYDRAULIC UTM • NABL DURABILITY LAB` | Codes: `IS 516`, `IS 1786`, `IS 2386`, `IS 4031`, `ASTM C1202` | Pills: `Concrete Compressive & Durability (RCPT)`, `Rebar Tensile Yield & Bend/Re-bend`, `Aggregate Grading & Soundness`, `Bitumen Rheology & Marshall Stability`, `Analytical Wet Chemistry across 6 Matrices`, `Cement Setting & Blaine Fineness` | Button: `Explore Material Testing & Chemical Hub`
- **Interactive Testing Capability Matrix (`#testing-matrix`):**
  - Eyebrow `NATIONAL TECHNICAL COMPLIANCE DIRECTORY` | `h2`: `Interactive Testing Capability Matrix` | Subtitle: `Explore empirical testing protocols, governing IS / ASTM standards, and field applications across SIMCON's 4 core accredited disciplines.` | Pill: `580+ Accredited Parameters` | Badge: `NABL ISO/IEC 17025 Compliant`
  - 4 Tabs: `Geotechnical & Soil Mechanics`, `Geophysical Subsurface Profiling`, `NDT & Deep Foundation Integrity`, `Construction Materials & Chemistry`
  - Table headers: `Test / Method Name`, `Governing Standard`, `Target Matrix / Medium`, `Engineering Application`
  - **Tab 0 (`Geotechnical & Soil Mechanics Matrix` — `NABL laboratory geomechanical testing & in-situ subsurface borehole parameters`):**
    1. `Standard Penetration Test (SPT)` | `IS 2131 / ASTM D1586` | `In-situ Borehole Soil` | `N-value, relative density & allowable bearing pressure`
    2. `Diamond Rotary Core Drilling` | `IS 1892 / IS 6926` | `Nx/Bx Intact Rock Core` | `RQD, core recovery & lithological stratigraphy`
    3. `Direct Shear & Vane Shear Test` | `IS 2720 (Part 13 & 30)` | `Undisturbed Shelby Tubes` | `Cohesion (c) and angle of internal friction (φ)`
    4. `Triaxial Compression (UU / CU / CD)` | `IS 2720 (Part 11 & 12)` | `Remolded / Undisturbed Soil` | `Effective shear strength parameters under pore pressure`
    5. `One-Dimensional Consolidation` | `IS 2720 (Part 15)` | `Cohesive Silt & Clay` | `Compression index (Cc) & settlement prediction`
    6. `Plate Load Test (Static Modulus)` | `IS 1888 / IS 5249` | `Subgrade & Foundation Bed` | `Modulus of subgrade reaction (k) & safe bearing capacity`
    7. `Menard Pressuremeter Test` | `IS 1892 / ASTM D4719` | `In-situ Borehole Cavity` | `Menard modulus (Em) & limit pressure (Pl)`
    8. `Unconfined Compressive Strength (UCS)` | `IS 2720 (Part 10) / IS 9143` | `Intact Cylindrical Rock Core` | `Crushing strength & rock mass classification`
  - **Tab 1 (`Geophysical Subsurface Exploration Matrix` — `Non-destructive acoustic, seismic, electromagnetic, and radar profiling`):**
    1. `Multichannel Analysis of Surface Waves (MASW)` | `ASTM D5777 / IBC 2021` | `Surface Geophone Spread` | `1D/2D Shear wave velocity (Vs30) & seismic site class`
    2. `Seismic Refraction Tomography (SRT)` | `ASTM D5777 / IS 15736` | `Linear Geophone Array` | `Bedrock profile, rippability & overburden thickness`
    3. `2D & 3D Electrical Resistivity (ERT)` | `ASTM G57 / IS 15736` | `Multi-Electrode Earth Array` | `Lithological boundary, aquifer & cavity detection`
    4. `Ground Penetrating Radar (GPR)` | `ASTM D6432 / FAA AC 150` | `Pavement / Concrete / Earth` | `Subsurface utilities, void cavities & rebar spacing`
    5. `Crosshole / Downhole Seismic Testing` | `ASTM D4428 / ASTM D7400` | `Cased In-Situ Boreholes` | `True in-situ dynamic Young’s modulus & Poisson’s ratio`
    6. `Thermal Resistivity Survey` | `IEEE 442 / ASTM D5334` | `Subsurface Soil & Backfill` | `Underground HV cable corridor heat dissipation`
  - **Tab 2 (`NDT & Deep Foundations Diagnostic Matrix` — `Acoustic, wave-equation, and dynamic load structural verification`):**
    1. `High Strain Dynamic Pile Load Test (PDA)` | `ASTM D4945 / IS 2911 (Part 4)` | `Bored / Driven Piles` | `Ultimate bearing capacity, skin friction & CAPWAP signal match`
    2. `Cross-Hole Sonic Logging (CHSL)` | `ASTM D6760 / IS 14893` | `Water-Filled Access Tubes` | `3D concrete uniformity, necking & pile shaft anomalies`
    3. `Low Strain Pile Integrity Test (PIT)` | `ASTM D5882 / IS 14893` | `Finished Pile Head` | `Pile continuity, length verification & toe reflection`
    4. `Ultrasonic Pulse Velocity (UPV)` | `IS 13311 (Part 1) / ASTM C597` | `Structural Concrete Elements` | `Homogeneity, internal cracks & honeycombing mapping`
    5. `Digital Rebound Hammer Test` | `IS 13311 (Part 2) / ASTM C805` | `Hardened Concrete Surface` | `Comparative surface hardness & compressive estimation`
    6. `Half-Cell Potential Corrosion Survey` | `ASTM C876` | `Reinforced Concrete Beams/Piers` | `Electrochemical probability of active rebar corrosion`
    7. `Bridge Span Proof Load Testing` | `IRC:SP:51 / IRC:SP:37` | `Superstructure Spans` | `Elastic deflection, load recovery & structural soundness`
  - **Tab 3 (`Construction Materials & Chemical Matrix` — `NABL-certified physical, mechanical, and analytical chemical testing across 6 matrices`):**
    1. `Concrete Compressive Strength (Cube/Core)` | `IS 516 / ASTM C39` | `150mm Cubes / Drilled Cores` | `Characteristic 7, 14 & 28-day crushing strength`
    2. `Rapid Chloride Penetration Test (RCPT)` | `ASTM C1202 / AASHTO T277` | `100mm Concrete Discs` | `Durability rating & chloride ion permeability resistance`
    3. `Steel Rebar Tensile, Yield & Bend Test` | `IS 1786 / ISO 6892-1` | `TMT Thermo-Mechanically Treated Rebars` | `0.2% Proof stress, ultimate tensile & elongation`
    4. `Aggregate Crushing, Impact & Abrasion` | `IS 2386 (Part 4) / ASTM C131` | `Coarse Road / Concrete Aggregate` | `Mechanical toughness, Los Angeles abrasion & resistance`
    5. `Cement Physical & Setting Time Assays` | `IS 4031 / IS 269` | `OPC, PPC & Slag Cement` | `Blaine fineness, initial/final setting & Le Chatelier expansion`
    6. `Bitumen Rheology & Marshall Stability` | `IS 73 / ASTM D6927` | `VG-30/40 Bitumen & Asphalt Mix` | `Penetration, softening point, viscosity & flow value`
    7. `Analytical Water & Soil Chemical Assays` | `IS 3025 / IS 456 / IS 2720` | `Construction Water & Soil Strata` | `Chloride, sulphate, pH, organic impurities & salinity`
- **NABL Banner:** `CENTRAL NABL ACCREDITED TESTING INFRASTRUCTURE` | `h3`: `Dual NABL Certificates: TC-13273 & TC-5077` *(omits Ahmedabad TC-9050! see Section 9)* | Body: `Every geotechnical borehole log, dynamic pile test curve, and material strength report is executed by certified testing engineers using NABL-calibrated equipment. Reports feature digital QR-coded verification to guarantee anti-tamper authenticity across client audits.` | Buttons: `Inspect NABL Scope & Certs` (`/about/accreditations`), `Request Testing Quote` (`/contact`)
- **Trust Strip:** `REPUTED NATIONAL AUTHORITIES & EPC PARTNERS` | `Approved Testing Partner for India's Marquee Infrastructure` | Tiles: `NHSRCL` (`High Speed Rail Bullet Train`), `L&T Construction` (`Heavy Civil Infrastructure`), `RVNL` (`Rail Vikas Nigam Limited`), `MPMRCL` (`Metro Rail Corporation`), `AAI` (`Airports Authority of India`), `NTPC` (`National Thermal Power Corp`), `Adani Group` (`Ports & Thermal Energy`), `Deendayal Port` (`Kandla Port Authority`)
- **Bottom Gateway:** `Need Field Investigation or Tender Testing Programs?` | `Consult SIMCON's senior geotechnical engineers and certified testing directors to review your borehole recommendations, dynamic testing protocols, or NABL laboratory pricing.` | Buttons: `REQUEST TECHNICAL QUOTATION` (`/contact`), `EXPLORE CASE STUDIES` (`/projects`)

#### Geotechnical Services (`/services/geotechnical-services` & `/services/geotechnical-investigation`) — `src/pages/services/GeotechnicalServices.tsx`
- **Hero:** Breadcrumb `Home > Services > Geotechnical Services` | Eyebrow `DISCIPLINE 01 • GEOTECHNICAL ENGINEERING` | `h1`: `Geotechnical Services` | Subtitle: `NABL-accredited soil & rock laboratory testing, deep rotary core drilling, and advanced in-situ field testing providing verifiable foundation parameters across India.` | Badges: `NABL Accredited (ISO/IEC 17025)`, `1000+ Boreholes & Field Tests`, `Pan-India Hydraulic Rig Fleet` | Vertical tagline: `BUILDING SAFER FOUNDATIONS THROUGH DATA` | Image `alt`: `SIMCON Geotechnical Investigation Drilling Rig and Subsurface Exploration Operations`
- **Workflow:** `h2`: `Methodology & Geotechnical Workflow.` | Body: `From initial geological mapping and deep hydraulic rock diamond coring to fully automated triaxial shear testing and finite element settlement modeling, our geotechnical approach eliminates subsurface uncertainty for complex infrastructure.` | Link: `Explore All 40+ Parameters` (`#parameter-breakdown`)
  - 01 `Site Reconnaissance & Geological Mapping`: `Desk study, terrain inspection, and borehole layout grid formulation conforming to IS 1892.`
  - 02 `Deep Rotary Core Drilling & SPT`: `Continuous coring in hard rock, weathered strata, and energy-calibrated SPT recording.`
  - 03 `Undisturbed Sampling (UDS)`: `Shelby tubes and stationary piston samplers for shear and consolidation specimens.`
  - 04 `NABL Laboratory Soil & Rock Testing`: `Automated triaxial compression (UU/CU/CD), Hoek cell rock triaxial, and oedometer testing.`
  - 05 `Advanced In-Situ Field Testing`: `Plate load tests, ECPTU piezocone, Menard pressuremeter, and static/dynamic pile tests.`
  - 06 `Engineering Analysis & Bearing Capacity Advisory`: `PLAXIS FE modeling, settlement calculation, liquefaction analysis, and certified reports.`
- **Parameter Breakdown (`#parameter-breakdown`):** `h2`: `Comprehensive Geotechnical Parameter Breakdown (40+ Tests)` | Subtitle: `Physical, mechanical, consolidation, and foundation parameters executed in strict accordance with IS, ASTM, and BS standards across our NABL-accredited facilities.` | Renders 3 `subDisciplines` from `SERVICES[0]` (Section 4C), footer `ISO/IEC 17025 Validated`
- **Carousel (`GeotechTestingCarousel.tsx`):** `h3`: `NABL Testing Procedures & Apparatus Slideshow` | `Continuous 4-up automatic slideshow of calibrated testing machines, intact rock specimens, and in-situ foundation penetration setups with testing labels and standard test codes.` | Filters: `All Tests (16)`, `Soil Testing`, `Rock Mechanics`, `Field Testing` | Button on hover: `Inquire Test` | 16 slides:
  1. `Grain Size Analysis (Sieve & Hydrometer)` | `Soil Testing` | `IS 2720 (Part 4) / ASTM D422`
  2. `Automated Triaxial Shear (UU, CU, CD)` | `Soil Testing` | `IS 2720 (Parts 11 & 12) / ASTM D2850`
  3. `1D Consolidation (Oedometer) & Swell` | `Soil Testing` | `IS 2720 (Part 15) / ASTM D2435`
  4. `Soil Compaction (Standard & Modified Proctor)` | `Soil Testing` | `IS 2720 (Parts 7 & 8) / ASTM D698`
  5. `Constant & Falling Head Permeability` | `Soil Testing` | `IS 2720 (Part 17) / ASTM D2434`
  6. `Uniaxial Compressive Strength (UCS) of Rock` | `Rock Mechanics` | `IS 9143 / ASTM D7012`
  7. `Point Load Strength Index (Is50)` | `Rock Mechanics` | `IS 8764 / ASTM D5731`
  8. `Rock Triaxial Compression (Hoek Cell)` | `Rock Mechanics` | `IS 13047 / ASTM D7012`
  9. `Slake Durability Index Test` | `Rock Mechanics` | `IS 10050 / ASTM D4644`
  10. `Intact Rock Core & Petrographic Logging` | `Rock Mechanics` | `IS 4144 / IS 13030`
  11. `Static / Dynamic Cone Penetration (SCPT/DCPT)` | `Field Testing` | `IS 4968 / ASTM D3441`
  12. `Static & Cyclic Plate Load Test (PLT)` | `Field Testing` | `IS 1888 / ASTM D1194`
  13. `High-Tonnage Static Pile Load Test (SPLT)` | `Field Testing` | `IS 2911 (Part 4) / ASTM D1143`
  14. `Standard Penetration Testing (SPT)` | `Field Testing` | `IS 2131 / ASTM D1586`
  15. `Piezocone Penetration Test (ECPTU)` | `Field Testing` | `ASTM D5778 / ISO 22476-1`
  16. `Crosshole Seismic Field Velocity (CHST)` | `Field Testing` | `ASTM D4428`
- **Software Tools:** `Software Tools & Numerical Analysis Platforms` | `Advanced finite element, deep excavation, and lateral pile deflection modeling tools utilized to deliver validated geotechnical designs.` | Renders 5 `softwareTools` from `SERVICES[0]` (Section 4C)
- **Compliant Standards:** `Compliant Standards & Test Codes` | `Engineering analysis and testing conducted in accordance with applicable Indian and international standards.` | 8 cards: `IS 1892` (`Subsurface Investigation for Foundations`), `IS 2131` (`Standard Penetration Test for Soils (SPT)`), `IS 2720` (`Methods of Test for Soils (Lab & Field)`), `IS 13030` (`Determination of Rock Porosity & Density`), `IS 2911` (`Design & Construction of Pile Foundations`), `ASTM D422` (`Particle-Size Analysis of Soils`), `ASTM D1586` (`Penetration Test & Split-Barrel Sampling`), `ASTM D2166` (`Unconfined Compressive Strength of Soil`)
- **Case Studies:** `Featured Geotechnical Case Studies` | Link `All Projects` | CTA `Read Geotechnical Investigation` | 3 related projects from `PROJECTS` (`mahsr-bullet-train-sabarmati`, `bhopal-metro-rail`, `rishikesh-karnaprayag-railway-tunnel`)
- **CTA Ribbon:** `Require Geotechnical Investigations for Your Site?` | `Contact our geotechnical specialists in Gandhidham, Ahmedabad, Lucknow, or Indore for rapid rig mobilization, rotary core drilling, and NABL soil & rock laboratory testing programs.` | Button: `REQUEST GEOTECH QUOTATION` (`/contact?service=geotechnical-services`)

#### Geophysical Survey (`/services/geophysical-survey`) — `src/pages/services/GeophysicalServices.tsx`
- **Hero:** Breadcrumb `Home > Services > Geophysical Survey` | Eyebrow `DISCIPLINE 02 • SUBSURFACE GEOPHYSICS` | `h1`: `Geophysical Survey` | Subtitle: `Non-invasive subsurface imaging, seismic profiling, electrical resistivity, and ground penetrating radar delivering continuous cross-sectional strata models without excavation.` | Badges: `ASTM / IS / IEEE Standards`, `10 Non-Invasive Exploration Methods`, `Rapid Pan-India Mobilization` | Vertical tagline: `DECODING SUBSURFACE THROUGH WAVE DYNAMICS` | Image `alt`: `SIMCON MASW 2D Seismic Imaging Profile`
- **Workflow:** `Methodology & Tomographic Inversion Workflow.` | Body: `By measuring wave velocity, electrical conductivity, and dielectric permittivity across continuous arrays, SIMCON constructs continuous subsurface stratigraphic sections, identifying fault lines, cavities, buried utilities, and bedrock depth.` | Link: `Explore 10 Exploration Methods` (`#geophysical-methods`)
  - 01 `Survey Line Planning & Alignment Georeferencing` — `GPS coordinates, topography check, and multi-channel geophone spread formulation.`
  - 02 `Sensor Spread & Electrode Deployment` — `24/48-channel high-frequency geophone arrays and multi-electrode resistivity cables.`
  - 03 `Wave Generation & Energy Pulsing` — `Accelerated weight drops, sledgehammers, and high-frequency GPR antenna impulses.`
  - 04 `Dispersion & Time-Travel Signal Acquisition` — `Digital acquisition consoles capturing P-wave and Rayleigh surface wave records.`
  - 05 `2D/3D Tomographic Inversion Modeling` — `GeoGiga & IGIS inversion algorithms converting wave times into shear wave (Vs30) & resistivity profiles.`
  - 06 `Lithological & Geotechnical Correlation` — `Borehole cross-correlation, cavity identification, rippability charts, and certified reports.`
- **10 Methods (`#geophysical-methods`):** Eyebrow `GEOPHYSICAL SURVEY SERVICES` | `h2`: `10 Specialized Non-Invasive Exploration Methods` | Subtitle: `Advanced acoustic, electromagnetic, and electrical tomography techniques executed by certified geophysicists in strict accordance with international standards.`
  - `01 Multichannel Analysis of Surface Waves (MASW)` — `Rayleigh surface wave dispersion curve inversion for 2D shear wave velocity (Vs30) profiles and seismic site classification.`
  - `02 Seismic Refraction Test (SRT)` — `P-wave velocity tomographic profiling for bedrock depth, rippability for mechanical excavation, and geological fault delineation.`
  - `03 Crosshole Seismic Test (CHST)` — `Borehole-to-borehole acoustic pulse transit time for high-resolution in-situ compression and shear wave speeds.`
  - `04 Downhole Seismic Test (DHT)` — `Surface impulse source with borehole triaxial geophone receiver array for vertical velocity stratification.`
  - `05 Electrical Resistivity Tomography – 2D & 3D ERT Survey` — `Multi-electrode apparent resistivity inversion mapping of lithology, groundwater aquifers, saline intrusion, and fracture zones.`
  - `06 Vertical Electrical Sounding (VES)` — `Schlumberger electrode array for 1D vertical electrical resistivity stratification.`
  - `07 Ground Penetrating Radar Test (GPR)` — `High-frequency electromagnetic reflection imaging to detect utility networks, voids/cavities, and asphalt pavement thickness.`
  - `08 Thermal Resistivity Test` — `Transient needle probe method for soil thermal conductivity and thermal runaway resistance for underground power cables.`
  - `09 Borehole Deviation Test` — `Gyroscopic/magnetic borehole inclinometer profiling of vertical alignment, drift, and spatial trajectory of deep boreholes.`
  - `10 Geo-Mapping – Open Pit Foundation` — `Photogrammetric and scanline structural discontinuity mapping for rock slope stability and open-pit bench design.`
- **Carousel (`GeophysicalTestingCarousel.tsx`):** `h3`: `Geophysical Acquisition & Tomographic Profiling Slideshow` | Filters: `All Methods (8)`, `Seismic Profiling`, `Electrical & Radar`, `Borehole & In-Situ` | Button: `Inquire Method` | 8 slides (`MASW 2D Seismic Imaging Profile`, `Seismic Refraction Tomography (SRT)`, `Crosshole Seismic Velocity Testing (CHST)`, `MASW Dispersion Curve Analysis`, `Shear Wave Velocity (Vs30) Profile`, `Multi-Channel Geophone Spread Deployment`, `Seismic Impulsive Energy Wave Generation`, `2D Subsurface Stratigraphic Section`)
- **Software Tools:** `Software Tools & Numerical Inversion Platforms` | 5 tools (`GeoGiga Seismic Pro`, `Object Mapper`, `IGIS`, `Thermtest`, `Lakkolit`)
- **Compliant Standards:** 6 tiles (`ASTM D5777`, `ASTM D4428`, `ASTM D6432`, `IS 15681`, `IS 1893`, `IEEE 442`)
- **Case Studies:** `Featured Geophysical Case Studies` | CTA `Read Geophysical Investigation` | 3 projects (`rishikesh-karnaprayag-railway-tunnel`, `ahmedabad-svpi-airport-gpr`, `khavda-200mw-hybrid-project`)
- **CTA Ribbon:** `Need Non-Invasive Subsurface Mapping for Your Site?` | Button: `SCHEDULE GEOPHYSICAL SURVEY` (`/contact?service=geophysical-survey`)

#### NDT & Structural Integrity (`/services/ndt-structural-integrity` & `/services/structural-health-assessment`) — `src/pages/services/NdtServices.tsx`
- **Hero:** Breadcrumb `Home > Services > NDT & Structural Integrity` | Eyebrow `DISCIPLINE 03 • STRUCTURAL DIAGNOSTICS & NDT` | `h1`: `NDT & Structural Integrity Assessment` | Subtitle: `Non-destructive testing, deep foundation pile integrity evaluation, highway bridge proof load testing, and structural health diagnostics on high-consequence infrastructure.` | Badges: `NABL Scope & IRC:SP:51`, `Pile PIT / CHSL & UPV`, `Pan-India Field Diagnostics` | Vertical tagline: `ASSURING STRUCTURAL LONGEVITY THROUGH NDT` | Image `alt`: `SIMCON Concrete Rebound Hammer NDT Testing`
- **Workflow:** `Methodology & Structural Audit Workflow.` | 6 steps: `01 Visual Distress & Crack Mapping`, `02 Sensor Calibration & Surface Preparation`, `03 Acoustic & Ultrasonic Pulse Probing`, `04 Electrochemical & Rebar Cover Profiling`, `05 Bridge Proof Load & Deflection Testing`, `06 Condition Diagnostics & Retrofitting Advisory`
- **Sub-Section 1 (`#ndt-disciplines`):** `DISCIPLINE 01 • IN-SITU PHYSICAL & ACOUSTIC DIAGNOSTICS` | `Non-Destructive Testing (Concrete & Masonry)` | 8 cards: `Low Strain Pile Integrity Test (PIT)`, `Ultrasonic Pulse Velocity (UPV)`, `Digital Rebound Hammer Test`, `Half-Cell Corrosion Potential Test`, `Cover Meter & Profometer Rebar Scanning`, `Carbonation Depth & Phenolphthalein Assay`, `Cross-Hole Sonic Logging (CHSL / CHUM)`, `Core Extraction & Laboratory Compressive Strength`
- **Sub-Section 2:** `DISCIPLINE 02 • STRUCTURAL HEALTH & LOAD PROOFING` | `Deep Foundation & Bridge Load Diagnostics` | 5 cards: `Span Proof Load & Deflection Testing`, `Span Deflection & 24-Hour Elastic Recovery Verification`, `Vibration & Dynamic Response Monitoring`, `Distress, Cracking & Spalling Root-Cause Analysis`, `Structural Capacity Assessment & Retrofitting Solutions`
- **Carousel (`NdtTestingCarousel.tsx`):** Header `Diagnostic Apparatus & Field Setups (8 Procedures)` | Button `Inquire Test` | 8 slides (`Rebound Hammer Concrete Testing`, `Ultrasonic Pulse Velocity (UPV)`, `Low Strain Pile Integrity Test (PIT)`, `Span Proof Load & Deflection Testing`, `Half-Cell Corrosion Potential Mapping`, `Substructure Pier Integrity Assessment`, `Combined SONREB Method (UPV + Rebound)`, `Structural Vibration & Dynamic Response`)
- **Software Tools:** `Software Tools & Numerical Processing Consoles` | 3 tools: `PIT-W`, `CHA-W`, `Proceq Live`
- **Compliant Standards:** 6 tiles (`IS 13311 (Parts 1 & 2)`, `IS 14893`, `ASTM D5882`, `ASTM D6760`, `ASTM C876`, `IRC:SP:51`)
- **Case Studies:** `Featured Structural Diagnostics Case Studies` | CTA `Read Structural Audit` | 3 projects (`adani-thermal-power-plant`, `secr-railway-tunnels-bridges`, `pitol-jhabua-bridge-testing`)
- **CTA Ribbon:** `Require NDT Testing or Structural Integrity Audits?` | Button: `REQUEST NDT QUOTATION` (`/contact?service=ndt-structural-integrity`)

#### Material Testing Services (`/services/material-testing-services` & `/services/material-testing`) — `src/pages/services/MaterialTestingServices.tsx`
- **Hero:** Breadcrumb `Home > Services > Material Testing Services` | Eyebrow `DISCIPLINE 04 • CONSTRUCTION MATERIAL & CHEMICAL TESTING` | `h1`: `Material Testing Services` | Subtitle: `NABL-accredited central testing laboratory validating 581+ parameters across cement, aggregates, bitumen, masonry, concrete, steel rebars, and chemical assaying across 6 matrices.` | Badges: `NABL Accredited (ISO/IEC 17025)`, `581+ Standardized Tests`, `Pan-India Sample Pickups` | Vertical tagline: `VALIDATING QUALITY ACROSS EVERY MATRIX` | Image `alt`: `SIMCON Servo-Hydraulic Universal Testing Machine UTM for Steel Rebar`
- **Workflow:** `Methodology & Quality Assurance Workflow.` | 6 steps: `01 Chain of Custody & Sample Barcoding`, `02 Curing & Environmental Conditioning`, `03 Servo-Hydraulic UTM & Compression Loading`, `04 Durability & Microstructure Testing`, `05 Analytical Wet Chemistry & Spectrometry`, `06 ISO/IEC 17025 Certified Reporting`
- **6 Physical & Mechanical Disciplines (`#material-disciplines`, 6 test cards each = 36 cards):**
  - `DISCIPLINE 01` — `Fresh & Hardened Concrete Testing` (Cube/Cylinder Compression, RCPT, Flexural, DIN 1048 Water Permeability, Slump/Flow, Core Compressive Strength)
  - `DISCIPLINE 02` — `Steel Reinforcement Rebar & Prestressing Strands` (Tensile & 0.2% Proof Stress — notes `1000 kN UTM`, Mandrel Bend & Re-Bend, Agt Elongation, Coupler Tensile, 7-ply Prestressing Strand Tensile, Nominal Mass)
  - `DISCIPLINE 03` — `Cementitious Binders (OPC, PPC, Fly Ash & GGBS)` (Mortar Cube Compression, Vicat Consistency & Setting, Blaine Fineness, Le Chatelier/Autoclave Soundness, Density/Specific Gravity, Fly Ash & GGBS Activity Index)
  - `DISCIPLINE 04` — `Coarse & Fine Mineral Aggregate Testing` (Sieve Analysis, ACV/AIV, Los Angeles Abrasion, Flakiness & Elongation, Specific Gravity & Water Absorption, Soundness Na₂SO₄/MgSO₄)
  - `DISCIPLINE 05` — `Bituminous Binders & Asphalt Mix Design` (Penetration, Ductility, Ring & Ball Softening Point, Viscosity VG-10/30/40, Marshall Stability & Flow, Stripping Value & Binder Content)
  - `DISCIPLINE 06` — `Masonry, Clay Bricks & Concrete Blocks` (Burnt Clay Brick Compression, Solid/Hollow Concrete Block, 24-Hour Water Absorption, Efflorescence, Paver Block Strength, AAC Block Tests)
- **Chemical Testing Showcase (`#chemical-testing`, `src/components/cards/ChemicalTestingShowcase.tsx`):**
  - Section wrapper heading: `DISCIPLINE 07 • CHEMICAL ASSAYS ACROSS 6 MATRICES` | `Analytical Chemical Assaying Across 6 Construction Matrices`
  - Component banner `h2`: `Chemical Testing` | Body: `NABL ISO/IEC 17025 accredited analytical wet chemistry, spectrophotometric analysis, and elemental composition testing across 6 civil engineering matrices.` | Image `alt`: `SIMCON Chemical Testing Laboratory` | Tag: `Analytical Laboratory Setup`
  - Subheading: `MATERIALS / MATRICES COVERED` | 6 interactive matrix cards (popup modal shows `Matrix Category`, description, `Key Chemical Parameters Tested:`, `NABL ISO/IEC 17025 Accredited`, `Close`):
    1. `Cement & Cementitious Materials`
    2. `Aggregates & Concrete`
    3. `Admixtures`
    4. `Soil, Bentonite & Polymer`
    5. `Construction Water & Drinking Water`
    6. `Steel, Metals & Alloys`
  - Parameter banner: `17 ACCREDITED CHEMICAL TESTING PARAMETERS` | `pH • Chloride • Sulphate / SO₃ • Alkali Content • Loss on Ignition • Insoluble Residue • Free Lime • Moisture Content` / `Major Oxides (SiO₂, Al₂O₃, CaO, MgO, Fe₂O₃) • Organic Matter • Alkali–Aggregate Reactivity • Acidity / Alkalinity • TDS / TSS` / `Total Hardness • Fixed & Volatile Residue • Steel / Alloy Composition • Zinc Coating Mass`
  - Governing standards pills: `IS 4032 (Cement)`, `IS 2720 (Soil)`, `IS 3025 (Water)`, `IS 228 / IS 1786 (Steel)`, `IS 383 (Aggregates)`, `ASTM C114`
- **Carousel (`MaterialTestingCarousel.tsx`):** Header `Automated Test Machines & Lab Apparatus (8 Key Benchmarks)` | Button `Inquire Test` | 8 slides (`Universal Testing Machine (UTM) Tensile Test` — notes `1000 kN`, `Concrete Cube Compressive Strength`, `Rapid Chloride Penetration Test (RCPT)`, `TMT Steel Rebar Bend & Re-Bend Test`, `Aggregate Crushing & Impact Testing`, `Bitumen Ductility & Penetration Testing`, `Marshall Stability & Flow Test`, `Cement Fineness (Blaine Air Permeability)`)
- **Software Tools:** `Servo-Hydraulic UTM Console`, `Digital Compression Console`, `Spectrophotometric Assay System`
- **Compliant Standards:** 9 tiles (`IS 269 / IS 12269`, `IS 383`, `IS 516`, `IS 1786`, `IS 14268`, `IS 456`, `ASTM C39`, `ASTM C1202`, `ASTM A370`)
- **Case Studies:** `Featured Material Quality Validation Case Studies` | CTA `Read Material Audit` | 3 projects (`deendayal-port-oil-jetty`, `auda-elevated-corridor`, `mundra-petrochem-investigation`)
- **CTA Ribbon:** `Submit Samples for NABL Material Testing?` | Button: `SUBMIT TESTING REQUEST` (`/contact?service=material-testing-services`)

#### Projects Page (`/projects`) — `src/pages/Projects.tsx`
- **Hero:** Breadcrumb `Home > Projects & Case Studies` | Eyebrow `NATIONAL INFRASTRUCTURE REPOSITORY • 18+ STATES & UTS` | `h1`: `Infrastructure Case Studies & Testing Portfolio` | Subtitle: `From India's pioneer high-speed bullet train corridor and strategic Himalayan railway tunnels to international airport aprons, deep-water oil jetties, and renewable energy parks—explore certified geotechnical, geophysical, and structural testing case studies executed across 6,480+ projects.`
  - Metrics: `6,480+` `Projects Delivered`, `18+` `States & UTs`, `1,000+` `Field Boreholes`, `ISO/IEC` `17025 Accredited`
- **Flagship Showcase (`mahsr-bullet-train-sabarmati`):** Badges `FLAGSHIP NATIONAL INFRASTRUCTURE`, `PRJ-MAHSR-01`, `2021-2024` | Metadata labels `Authority & EPC`, `Alignment Corridor`, `Standard Criteria` (`Japanese Shinkansen / IRS`) | CTA: `Explore Bullet Train Case Study` | Caption: `Verified NABL Field & Dynamic Testing` | Photo badge: `Sabarmati Hub & C6 Package` | Thumbnail bar: `Views:` (`aria-label="View photo angle {n}"`, `alt="Angle {n}"`)
- **Search & Filter Bar:** Placeholder `Search by project name, client authority, test type, or location...` | `aria-label="Clear search"` | Button `Reset Filters` | Label `Sector:` | Categories from `PROJECT_CATEGORIES`
- **Grid:** Empty state `No matching case studies found` / `Try adjusting your search keywords or clearing the sector filter to see all infrastructure records.` / `Reset Search Filters`. Cards show project code (`PRJ-MAHSR-01`..`PRJ-IFFCO-15`), year, category, client, location, title, first 2 services, description, pill `View Case Study`, tag `NABL Validated`.
- **Trust Strip:** `GOVERNMENT & INFRASTRUCTURE PARTNERS` | `Trusted by National Authorities & EPC Giants` | 8 tiles (`NHSRCL`, `L&T Construction`, `RVNL`, `MPMRCL`, `AAI`, `Deendayal Port`, `NTPC`, `Adani Group`)
- **Bottom Ribbon:** `Need Field Investigation or Tender Testing Programs?` | Buttons: `REQUEST TECHNICAL QUOTATION` (`/contact`), `NABL ACCREDITATIONS` (`/about/accreditations`)

#### Project Detail Page (`/projects/:slug`) — `src/pages/ProjectDetail.tsx`
- **Hero:** Breadcrumb `Home > Projects > {projectCode}` | Badges `DOSSIER REF: {projectCode}`, `{category}`, `NABL ISO 17025 ACCREDITED` | Eyebrow `NATIONAL INFRASTRUCTURE CASE STUDY` | `h1`: `{project.title}` | Trust strip: `NABL Laboratory Validated`, `Conforms to {technicalStandards}`, `Delivered: {year}` | Buttons: `Request Similar Testing`, `Print Dossier`, `Share` / `Link Copied!` | Photo badge: `ON-SITE INVESTIGATION RIGGING` | Button: `Inspect Full Photo` | Thumbnail bar: `Views:`
- **Telemetry HUD (5 cells):** `Client Authority / EPC`, `Location & Stratigraphy`, `Primary Methodology`, `Design Codes & Norms`, `QA Accreditation` (`ISO/IEC 17025 Certified` / `NABL QR-Coded Traceability`)
- **Left Body:**
  - `01 / THE CIVIL ENGINEERING CHALLENGE` — `Ground Risks, Structural Tolerances & Operational Constraints` (uses `project.challenge` or auto-generated category-based text)
  - `02 / TECHNICAL EXECUTION & SCOPE` — `SIMCON Engineering Investigation Protocol` (`{n} Verified Scope Milestones`, items labeled `Scope Item {n}`)
  - `03 / CERTIFIED OUTCOME & FIELD VERDICT` — `Validated Structural Compliance & Engineering Verdict` (uses `project.outcome` or auto-generated text + 3 deliverable badges: `Deliverable 01: Empirical Load Curves`, `Deliverable 02: NABL QR Report Sheet`, `Deliverable 03: Director Sign-Off`)
  - `PHOTOGRAPHIC FIELD EVIDENCE` — `On-Site Testing Rig & Equipment Gallery` (`Plate 0{n}`, `Click to enlarge photo {n}`)
- **Right Sticky Sidebar:** `Project Technical Specifications` (`Sector Discipline`, `Client / Authority`, `Location`, `Delivery Period`, `Governing Code`, `QA Accreditation`) | `Services Deployed on this Site` (`{n} Methods`, links to service pages — **contains broken paths; see Section 9**) | Consultation card `TECHNICAL CONSULTATION` / `Planning a similar infrastructure development?` / `Request Project Quotation` | Link `Return to Infrastructure Project Explorer`
- **Prev/Next Navigator:** `← Previous Case Study`, `All 15 Projects`, `Next Case Study →`
- **Related Portfolio:** `RELATED ENGINEERING PORTFOLIO` | `Other Infrastructure Case Studies` | `Explore All 15 Projects` | 4 cards
- **Lightbox Modal:** `role="dialog"` | `aria-label="Close photo view"`, `aria-label="Previous image"`, `aria-label="Next image"`, `alt="Enlarged Project Field Investigation"`

### 4C. Shared Data Registries (`src/data/*.ts`, Exact Verbatim Content)

#### `src/data/company.ts` — `COMPANY_INFO`
- `name`: `SIMCON Technology Pvt. Ltd.`
- `shortName`: `SIMCON`
- `tagline`: `Engineering the Ground Beneath Every Decision`
- `subTagline`: `Geotechnical investigation, testing and engineering services for complex infrastructure.`
- `foundedYear`: `2008` | `incorporatedYear`: `2024`
- `headquarters`: `Gandhidham, Gujarat, India`
- `websiteUrl`: `https://www.simcon.co.in`
- `officialEmail`: `info@simcon.co.in`
- `officialPhone`: `+91 90999 81808`
- `whatsappNumber`: `+91 70690 42756`
- **Stats:** `18+` `Years of Experience` (`Founded in 2008 with continuous technical excellence`) · `6,480+` `Projects Completed` (`Across rail, metro, highways, energy and industrial sectors`) · `125+` `Team Members` (`Engineers, geologists, chemists & field specialists`) · `2,00,000+` `Running Meters` (`Drilling and subsurface geotechnical investigation completed`) · `581` `NABL Parameters` (`Accredited testing parameters across all facilities`)
- **Vision:** `To emerge as the most trusted and preferred partner by delivering advanced engineering solutions that ensure safety, enhance durability and uphold integrity.`
- **Mission:** `To provide innovative, precise and reliable engineering solutions that empower our clients to build with safety, durability and sustainability.`
- **Core Values (`coreValues`):**
  - `INTEGRITY` (`Evidence-Based`): `We act with honesty, transparency, and accountability in every test result and recommendation.`
  - `HUMANITY` (`People-Centered`): `We lead with empathy, respect and care for our people, our partners, and the communities impacted by our work.`
  - `COMMITMENT` (`Dedicated`): `We stay dedicated to growth, quality execution, rigorous standards and long-term client success.`
  - `PROSPERITY` (`Value Creation`): `We create sustainable growth and lasting value through sound engineering and mutual trust.`
  - `EXCELLENCE` (`Highest Standards`): `We strive for the best in everything we do — from field sampling to numerical modeling and final reporting.`
- **Director's Message (`directorsMessage`):**
  - Author: `Mr. Vinesh Maheshwari` | Title: `Managing Director` | Credentials: `B.Tech., MBA`
  - Quote: `Engineering decisions must be driven by facts, technical competence and ethics — not by commercial pressure.`
  - Content (3 paragraphs):
    1. `Over the past two decades, the consulting industry has become increasingly competitive, yet confidence in the quality and integrity of technical services has not grown at the same pace. At SIMCON Technology, we believe engineering decisions must be driven by facts, technical competence and ethics & not by commercial pressure.`
    2. `Our recommendations are based on genuine results from our own field investigations and laboratory testing, supported by qualified professionals, advanced resources and NABL-accredited facilities. We are committed to delivering technically sound, honest and reliable solutions within committed timelines.`
    3. `For us, credibility is earned through the accuracy of our work and the integrity with which we deliver it.`
- **Financial Growth (`financialGrowth`):**
  - `enabled`: `true` | `title`: `Financial Growth` | `subtitle`: `A Track Record of Sustainable Growth Built on Technical Trust`
  - `currentTurnover`: `₹18.01 Cr` (`FY 2025-26`) | `baselineTurnover`: `₹0.86 Cr` (`FY 2013-14`) | `multiplier`: `20x+` | `evolutionYear`: `2024`
  - `evolutionText`: `Evolved into SIMCON Technology Pvt. Ltd. — Same Foundation. Greater Possibilities.`
  - `description`: `From a strong foundation to an expanding engineering enterprise, our journey reflects the trust of our clients, the commitment of our team, and the measurable value we deliver across every infrastructure project.`

#### `src/data/offices.ts` — `OFFICES` (4 locations)
| ID | City, State | Role | Address | Phone | Email | `nablCode` | Capabilities |
|---|---|---|---|---|---|---|---|
| `gandhidham` | Gandhidham, Gujarat | Headquarters & Central Laboratory | `Plot 52, Ward 6 (Industrial), Gandhidham, Kachchh, Gujarat 370201` | `+91 70690 42756` | `info_kutch@simcon.co.in` | `TC-5077` | Full Scope Geotechnical Soil & Rock Laboratory; Chemical Testing & Water Analysis; Advanced Field Testing & Drilling Fleet; Geophysical Survey Base; Construction Material Testing |
| `ahmedabad` | Ahmedabad, Gujarat | Regional Office & Testing Facility | `21, Krishna Park, R.C Technical Road, Chanakyapuri, Gota, Ahmedabad, Gujarat 382481` | `+91 92743 81479` | `info_ahd@simcon.co.in` | `TC-9050` | Soil & Rock Mechanics Laboratory; Construction Material Testing; NDT & Structural Health Assessment; Numerical Modeling & Engineering Design; Metro & Rail Transit Project Support |
| `lucknow` | Lucknow, Uttar Pradesh | Northern Regional Office & Laboratory | `Khasra No. 1, Sarai Shekh, Satrik Road, Opp. Yadav Market, Chinhat, Lucknow, Uttar Pradesh 226028` | `+91 92743 81491` | `info_lko@simcon.co.in` | `NABL-13273` | NABL-Accredited Material & Soil Testing; Highways & Expressway Geotechnical Investigation; Railway & Mountain Tunnel Testing; In-situ Deep Foundation Testing; Pavement Evaluation & Core Recovery |
| `indore` | Indore, Madhya Pradesh | Central India Regional Office | `AG-166, Scheme 54, SICA School Road, Vijay Nagar, Indore, Madhya Pradesh 452010` | `+91 92743 81495` | `info_mp@simcon.co.in` | *(none)* | Metro Rail Project Mobilization (MPMRCL); Geotechnical Investigation & Pressuremeter Testing; Geophysical Investigation (MASW / ERT / SRT); Industrial Corridor Testing; Field Exploration Supervision |

#### `src/data/certificates.ts` — `ACCREDITATIONS` & `APPROVALS_EMPANELMENTS`
**`ACCREDITATIONS` (3 labs; all under `ISO/IEC 17025:2017` / `National Accreditation Board for Testing and Calibration Laboratories (NABL)`):**
1. `TC-5077` | `Gandhidham (Kachchh, Gujarat)` | Valid Until: `20/11/2029` | Scope: `Geotechnical, Soil, Rock & Construction Material Testing` | Description: `Accredited for comprehensive geotechnical soil and rock testing, chemical analysis, physical mechanics, and civil engineering materials.` | Featured: `Soil Laboratory Mechanics (Consolidation, Triaxial, UCS)`, `Rock Physical & Mechanical Properties`, `Chemical Testing & Water Quality`, `Building & Pavement Materials`
2. `TC-9050` | `Ahmedabad (Gujarat)` | Valid Until: `30/11/2028` | Scope: `Geotechnical, Structural and Material Testing` | Description: `Accredited testing facility catering to transit infrastructure, high-speed rail, metro corridors, and industrial structures.` | Featured: `Construction Material Testing (Concrete, Cement, Aggregate)`, `Non-Destructive Testing (UPV, Rebound Hammer, Cover)`, `Reinforcing Steel & Coupler Mechanical Testing`, `Soil Mechanics & Foundation Testing`
3. `NABL-13273` | `Lucknow (Uttar Pradesh)` | Valid Until: `08/11/2029` | Scope: `Highways, Pavements & Geotechnical Material Testing` | Description: `Accredited regional laboratory supporting major expressway, railway corridor, and infrastructure projects across Northern India.` | Featured: `Aggregate & Bituminous Testing`, `Compressive Strength & Core Analysis`, `Highway & Pavement Geotechnical Testing`, `In-situ Field Density & Moisture Tests`

**`APPROVALS_EMPANELMENTS` (6 items):**
1. `National Highways Authority of India (NHAI)` | `Central Government / Highways` — `Empaneled for geotechnical exploration, material testing, and third-party quality testing on national highway corridors.`
2. `Rail Vikas Nigam Limited (RVNL)` | `Ministry of Railways` — `Approved testing and geotechnical services for major railway lines, bridges, and mountain tunnels.`
3. `Military Engineer Services (MES)` | `Ministry of Defence` — `Approved agency for subsurface exploration, soil bearing capacity evaluation, and laboratory testing for defense infrastructure.`
4. `Ahmedabad Urban Development Authority (AUDA)` | `Urban Development Authority` — `Approved agency for elevated corridor pile testing, dynamic load testing, and road infrastructure quality assessment.`
5. `Deendayal Port Authority (Kandla)` | `Major Ports Authority` — `Empaneled for offshore/nearshore geotechnical investigations, jetty backup land exploration, and terminal material testing.`
6. `Gujarat Maritime Board (GMB)` | `State Maritime Authority` — `Approved for coastal geotechnical surveys, landside bearing capacity testing, and marine structure foundation checks.`

#### `src/data/team.ts` — `CHAIRMAN_DETAILS`, `ORG_STRUCTURE`, `LEADERSHIP`, `SPECIALIST_TEAM`
- **`CHAIRMAN_DETAILS`:** `Mr. Vinesh Maheshwari` (`B.Tech., MBA`), `Chairman & Managing Director`, quote: `Expertise Ethics Excellence for a Better Tomorrow`, message paragraphs identical to `COMPANY_INFO.directorsMessage.content`.
- **`ORG_STRUCTURE` (`totalCount`: `125+`; sum of 7 counts = `120`):**
  - `Doctorates` (`3`): `IIT/NIT research background leading complex geotechnical & numerical analysis`
  - `Consultant Engineers` (`3`): `Senior advisory board with decades of infrastructure and testing experience`
  - `Postgraduate Engineers` (`17`): `M.Tech / M.E. geotechnical, structural, and highway specialists`
  - `Graduate Engineers` (`35`): `B.Tech / B.E. engineers running tests, simulations and site projects`
  - `Diploma Engineers` (`26`): `Skilled site & laboratory supervisors managing continuous daily operations`
  - `Skilled Technicians` (`24`): `NABL-trained laboratory and field equipment operators`
  - `Site Engineers` (`12`): `Dedicated on-ground personnel mobilized across India`
- **`LEADERSHIP` (10 entries):**
  - `Mr. Vinesh Maheshwari` — `Chairman & Managing Director` (`B.Tech., MBA`, `18+ Years`) — `Founder & Chairman steering SIMCON's growth from a boutique geotechnical firm into a national engineering testing enterprise.`
  - `Dr. Kalpana Maheshwari` — `Managing Director` (`B.E., M.E., PhD`, `18+ Years`) — `Managing Director with deep academic and technical acumen in civil engineering, overseeing quality benchmarks and NABL compliance.`
  - `Mr. Kunal Shah` — `Branch Incharge - Gandhidham` — `Leads operations, central testing facility logistics, and port/marine geotechnical assignments at Gandhidham HQ.`
  - `Mr. Bhavesh Dodiya` — `Branch Incharge - Ahmedabad` — `Heads the Ahmedabad regional facility, managing transit infrastructure projects, high-speed rail, and urban development contracts.`
  - `Mr. Shiv Mishra` — `Branch Incharge - Lucknow` — `Directs Northern India operations, expressway testing, and railway tunneling projects from the Lucknow center.`
  - `Mr. Shubham Sadh` — `Branch Incharge - Indore` — `Heads Central India projects, metro rail testing packages (MPMRCL), and regional industrial corridor investigations.`
  - `Mrs. Komal Rajwani` — `Manager - Accounts & HR` (`9 Years with SIMCON`) — `Oversees corporate governance, talent acquisition, human capital development, and financial administration across all branches.`
  - `Dr. Shailesh Gandhi` — `Technical Advisor - Geotech` (`Ph.D. (Geotechnical Engineering)`) — `Senior advisor with exhaustive experience in ground improvement, port foundations, and complex soil-structure interaction.`
  - `Dr. Kannan Iyer` — `Technical Advisor - Geotech` (`Ph.D. (Geotechnical Engineering)`) — `Distinguished geotechnical academic and consultant guiding numerical modeling, deep foundation systems, and seismic engineering.`
  - `Mr. Bharat Dhumania` — `Technical Advisor - Material` (`Senior Civil & Material Specialist`) — `Materials engineer advising on high-performance concrete mix design, asphalt rheology, and advanced metallurgical tests.`
- **`SPECIALIST_TEAM` (18 entries):**
  1. `Dr. Shashank Singh` | `Geotech Section` | `1 Year with SIMCON`
  2. `Mrs. Deepa Jethva` | `Geotech Section` | `13 Years with SIMCON`
  3. `Mr. Kanti Parmar` | `Material Testing Section` | `11 Years with SIMCON`
  4. `Mrs. Komal Rajwani` | `Manager - Accounts & HR` | `9 Years with SIMCON`
  5. `Mr. Hasmukh Jogani` | `Material Testing Section` | `9 Years with SIMCON`
  6. `Mr. Amit Pratap Singh` | `Field Testing Section` | `9 Years with SIMCON`
  7. `Mr. Akshay Maddhasiya` | `Material Testing Section` | `6 Years with SIMCON`
  8. `Mr. Manu Dangar` | `Geotech Section` | `5 Years with SIMCON`
  9. `Mr. Arunesh Tiwari` | `Field Testing Section` | `4 Years with SIMCON`
  10. `Mr. Utsav Patel` | `Geophysical Section` | `3 Years with SIMCON`
  11. `Mrs. Vidhi Bhavsar` | `Material Testing Section` | `2 Years with SIMCON`
  12. `Dr. Ujjawal Prakash` | `Geotech Section` | `1 Year with SIMCON`
  13. `Mr. Mayank Gupta` | `Geotech Section` | `5 Years with SIMCON`
  14. `Mr. Dinesh Prajapat` | `Field Testing Section` | `5 Years with SIMCON`
  15. `Mr. Dinesh Prajapati` | `Geotech Section` | `5 Years with SIMCON`
  16. `Mr. Suryapratap Singh Sisodiya` | `Field Testing Section` | `4 Years with SIMCON`
  17. `Mr. Sujeet Sharma` | `Material Testing Section` | `3 Years with SIMCON`
  18. `Mr. Smeet Mehta` | `Material Testing Section` | `2 Years with SIMCON`

#### `src/data/careers.ts`
- **`WORK_CULTURE_HIGHLIGHTS` (4):**
  1. `IIT & NIT Academic Guidance` — `Work directly alongside doctorate advisors and senior consultants solving challenging ground and foundation problems.`
  2. `NABL-Accredited Excellence` — `Operate within rigorously audited ISO/IEC 17025:2017 compliant laboratories with high-precision digital equipment.`
  3. `National Infrastructure Projects` — `Direct hands-on experience on India's flagship High-Speed Bullet Train, metro networks, deep tunnels, and major ports.`
  4. `Long-term Career Stability` — `Over 50% of our core engineering leads have built their careers at SIMCON for 5 to 13+ years.`
- **`CAREER_OPENINGS` (4):**
  1. `Senior Geotechnical Engineer` | `Geotech Section` | `Ahmedabad / Gandhidham` | `4-8 Years` | `M.Tech / M.E. in Geotechnical Engineering` — `Lead geotechnical investigation programs, foundation capacity analysis, PLAXIS 2D finite-element modeling, and technical client reporting.`
  2. `Field Geophysicist` | `Geophysical Section` | `Pan-India Mobilization (Base: Ahmedabad / Gandhidham)` | `2-5 Years` | `M.Sc. / M.Tech in Applied Geophysics` — `Execute and interpret MASW, Seismic Refraction (SRT), Crosshole Seismic, and Electrical Resistivity Tomography (ERT) surveys.`
  3. `Materials Testing Lead / Senior Chemist` | `Material Testing Section` | `Gandhidham / Lucknow` | `3-6 Years` | `B.E. Civil / M.Sc. Chemistry` — `Oversee NABL-accredited physical and chemical testing of concrete, aggregates, bitumen, reinforcing steel, and cementitious materials.`
  4. `In-Situ Field Testing Engineer` | `Field Testing Section` | `Multiple Sites (Pan-India)` | `2-5 Years` | `Diploma / B.E. Civil Engineering` — `Manage on-site execution of static/dynamic pile load tests, plate load tests, pressuremeter testing, and pile integrity tests.`
  *(Full responsibility bullets are verbatim in `src/data/careers.ts` lines 31–92.)*

#### `src/data/insights.ts` — `INSIGHTS` (3 articles)
1. `seismic-site-classification-masw` — `Non-Invasive Shear-Wave Profiling (MASW) in High-Speed Rail Corridors` | `Technical Paper` | `January 2025` | `6 min read` | Summary: `How Multichannel Analysis of Surface Waves (MASW) provides continuous Vs30 shear-wave velocity stratification for seismic design without operational disruption.`
2. `pile-load-testing-kentledge-vs-dynamic` — `Static Kentledge vs. High Strain Dynamic Pile Testing (PDA) in Deep Foundations` | `Methodology` | `November 2024` | `8 min read` | Summary: `Comparative analysis of static vertical pile load testing and high-strain dynamic testing with CAPWAP signal matching for infrastructure foundations.`
3. `nabl-iso-17025-testing-integrity` — `Technical Integrity in Laboratory Material Testing: The ISO/IEC 17025 Benchmark` | `Engineering Note` | `August 2024` | `5 min read` | Summary: `Why NABL accreditation under ISO/IEC 17025:2017 provides the vital chain of custody and measurement traceability required by EPC contractors and government authorities.`
*(Full article body paragraphs & takeaways are verbatim in `src/data/insights.ts` lines 15–75.)*

#### `src/data/projects.ts` — `PROJECTS` (15 projects)
Categories (`PROJECT_CATEGORIES`): `All`, `Metro & Bullet Train`, `Railway`, `Aviation`, `Roads & Highways`, `Ports & Marine`, `Energy`, `Industrial`, `Structural Health Assessment`.

| # | Slug | Title | Category | Client | Location | Year |
|---|---|---|---|---|---|---|
| 1 | `mahsr-bullet-train-sabarmati` | Mumbai-Ahmedabad High Speed Rail (MAHSR Sabarmati Hub & C6 Package) | Metro & Bullet Train | National High Speed Rail Corporation (NHSRCL) / L&T Construction | Sabarmati & Gujarat Corridor | 2021-2024 |
| 2 | `bhopal-metro-rail` | Bhopal Metro Rail Viaduct & Elevated Stations | Metro & Bullet Train | Madhya Pradesh Metro Rail Corporation Limited (MPMRCL) | Bhopal, Madhya Pradesh | 2024-2025 |
| 3 | `indore-metro-rail-in04` | Indore Metro Rail Project (Packages IN04 & IN05R) | Metro & Bullet Train | MPMRCL / Rail Vikas Nigam Limited (RVNL) / HCC | Indore, Madhya Pradesh | 2024-2025 |
| 4 | `rishikesh-karnaprayag-railway-tunnel` | Rishikesh-Karnaprayag Himalayan Railway Tunnel Project | Railway | Rail Vikas Nigam Limited (RVNL) / Dilip Buildcon Ltd. | Uttarakhand Himalayan Belt | 2023-2024 |
| 5 | `secr-railway-tunnels-bridges` | South East Central Railway Tunnels T14, T15 & T16 | Railway | South East Central Railway (SECR) | Central Railway Zone | 2024 |
| 6 | `pitol-jhabua-bridge-testing` | Railway Major Bridge No. 60 (Pitol - Jhabua Section) | Railway | Ministry of Railways | Pitol - Jhabua Section, Madhya Pradesh | 2025 |
| 7 | `ahmedabad-svpi-airport-gpr` | Sardar Vallabhbhai Patel International Airport (SVPI) | Aviation | Airports Authority of India (AAI) / Adani Airport Holdings | Ahmedabad, Gujarat | 2022-2023 |
| 8 | `lucknow-airport-inflight-kitchen` | Lucknow International Airport (Inflight Kitchen Facility) | Aviation | Adani Airport Holdings Limited | Lucknow, Uttar Pradesh | 2025 |
| 9 | `deendayal-port-oil-jetty` | Deendayal Port Authority - Oil Jetty No. 07 & Green Hydrogen Area | Ports & Marine | Deendayal Port Authority (Kandla) | Kandla, Gujarat | 2024-2025 |
| 10 | `dp-world-township-cfs` | DP World Logistics Township & Container Freight Station (CFS) | Ports & Marine | DP World | Mundra / Gandhidham Belt, Gujarat | 2025 |
| 11 | `khavda-200mw-hybrid-project` | NTPC 200MW Khavda Hybrid Power Project (Phase II) | Energy | NTPC / Dineshchandra R. Agrawal Infracon Pvt. Ltd. | Khavda Renewable Energy Park, Kutch, Gujarat | 2024-2025 |
| 12 | `adani-thermal-power-plant` | Adani Thermal Power Plant - Structural Health Assessment | Structural Health Assessment | Adani Power Limited | Korba, Chhattisgarh | 2023-2024 |
| 13 | `auda-elevated-corridor` | AUDA Elevated Corridor (Iscon Junction to Sanand Cross Road) | Roads & Highways | Ahmedabad Urban Development Authority (AUDA) | Ahmedabad, Gujarat | 2024 |
| 14 | `mundra-petrochem-investigation` | Mundra Petrochemical Complex & Township | Industrial | Adani Group / Keller Ground Engineering India | Mundra, Kutch, Gujarat | 2023-2025 |
| 15 | `iffco-kandla-pile-testing` | IFFCO Chemical Complex Pile Dynamic Load Testing | Industrial | Indian Farmers Fertiliser Cooperative (IFFCO) | Kandla, Gujarat | 2024 |

*(Full descriptions, scopes, challenges, solutions, outcomes, and SEO fields are verbatim in `src/data/projects.ts` lines 34–405.)*

#### `src/data/services.ts` — `SERVICES` (4 core + 3 legacy aliases = 7 entries)
- Core entries: `geotechnical-services` (`01`, 3 sub-disciplines: 14 soil + 13 rock + 13 field tests; 5 software tools), `geophysical-survey` (`02`, 10 methods; 5 software tools), `ndt-structural-integrity` (`03`, 8 NDT + 4 structural health items; 3 software tools), `material-testing-services` (`04`, 7 sub-disciplines: 10 cementitious + 15 aggregates + 19 bituminous + 14 masonry + 15 concrete + 14 steel/weld + 17 chemical across 6 matrices; 2 software tools).
- Legacy alias entries (shown in Contact page `<select>` dropdown!): `geotechnical-investigation` (`Geotechnical Investigation`), `material-testing` (`Construction Material Testing`), `structural-health-assessment` (`Structural Health Assessment & NDT`).

#### `src/data/clients.ts` — `CLIENTS` (79 entries, all `featured: true`)
Categories (`CLIENT_CATEGORIES`): `All`, `Government & Public Sector`, `Railways & Transit`, `Infrastructure & EPC`, `Energy & Power`, `Ports & Maritime`, `Industrial & Petrochemical`, `Engineering & Consulting`.
1. Airports Authority of India (AAI) · 2. Military Engineer Services (MES) · 3. Rail Vikas Nigam Limited (RVNL) · 4. Western Railway · 5. Gujarat Energy Transmission Corporation Limited (GETCO) · 6. Bharat Petroleum Corporation Limited (BPCL) · 7. TÜV SÜD · 8. Cemindia Projects Limited · 9. Bureau Veritas · 10. Sangath Pro · 11. S & R Geotechniques Pvt. Ltd. (SRGPL) · 12. DRA · 13. WAPCOS Limited · 14. Reliance Industries Limited · 15. Indian Railways · 16. Western Coalfields Limited · 17. Indian Oil Corporation Limited (IOCL) · 18. Central Public Works Department (CPWD) · 19. Engineers India Limited (EIL) · 20. Gujarat Industries Power Company Limited (GIPCL) · 21. Jyoti Limited · 22. Kalpataru Projects International Limited · 23. Megha Engineering & Infrastructures Limited (MEIL) · 24. Aarvee Associates · 25. NCC Limited · 26. Sanghi Cement · 27. Afcons Infrastructure Limited · 28. Indian Farmers Fertiliser Cooperative Limited (IFFCO) · 29. Gujarat Industrial Development Corporation (GIDC) · 30. Bharat Heavy Electricals Limited (BHEL) · 31. National Highways Authority of India (NHAI) · 32. Power Grid Corporation of India Limited · 33. Steel Authority of India Limited (SAIL) · 34. Gujarat Maritime Board · 35. URC Construction · 36. STUP Consultants · 37. Vopak · 38. KEC International Limited · 39. Balkrishna Industries Limited (BKT) · 40. Essar · 41. B&R · 42. Gas Authority of India Limited (GAIL) · 43. Keller Ground Engineering India · 44. Larsen & Toubro (L&T) · 45. Adani Group · 46. Hindustan Petroleum Corporation Limited (HPCL) · 47. Welspun · 48. Inox Wind · 49. Montecarlo Limited · 50. Sardar Sarovar Narmada Nigam Limited (SSNNL) · 51. Tata Consulting Engineers Limited · 52. Patel Infrastructure Limited · 53. Madhya Pradesh Metro Rail Corporation (MPMRCL) · 54. Indian Space Research Organisation (ISRO) · 55. NTPC Limited · 56. Hindustan Construction Company (HCC) · 57. SCC · 58. AECOM · 59. Toyo Engineering · 60. Susten · 61. Cushman & Wakefield · 62. Aegis · 63. UltraTech Cement · 64. IVRCL · 65. Pioneer Wincon · 66. Shapoorji Pallonji · 67. BMS Projects · 68. World Resources Institute (WRI) · 69. Gannon Dunkerley · 70. GSPC LNG · 71. Dilip Buildcon Limited · 72. KP · 73. Thermax Babcock & Wilcox Energy Solutions · 74. Rachana · 75. Sterling & Wilson · 76. Kintech · 77. Ambica Steels Limited · 78. CEA · 79. Sterlite Power.

---

## 5. Design System

### 5A. Colours (`src/index.css` `@theme` tokens)

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#062B5C` | Deep engineering navy (heroes, headings, buttons, footer, theme-color) |
| `--color-primary-dark` | `#041B3B` | Darker navy (`CareersCallout`, `About` philosophy banner) |
| `--color-primary-light` | `#0A3D7E` | Gradient stops / secondary dark navy |
| `--color-secondary` | `#D71920` | SIMCON accent red (CTAs, tags, active dots, punctuation dots) |
| `--color-secondary-dark` | `#B51319` | Red hover state |
| `--color-secondary-light` | `#EA3E45` | Red light hover state |
| `--color-blue` | `#1268B3` | Tech blue accent (eyebrows, active tabs, icons, scrollbar) |
| `--color-blue-light` | `#2B7EC8` | Icon highlights on dark surfaces |
| `--color-blue-subtle` | `#EBF4FC` | Soft blue icon/badge tint |
| `--color-background` | `#F7F8FA` | Default page body background |
| `--color-surface` | `#FFFFFF` | Cards, header, white sections |
| `--color-surface-alt` | `#EFF2F6` | Alternate surface token |
| `--color-text` | `#17212B` | Body text color |
| `--color-text-muted` | `#536271` | Secondary body copy |
| `--color-text-on-dark` | `#FFFFFF` | Text on navy surfaces |
| `--color-border` | `#E2E8F0` | Hairline borders |
| `--color-border-dark` | `#1E334D` | Footer top border |
| `--color-success` | `#059669` | Success token |
| `--color-warning` | `#D97706` | Warning token |
| `--color-error` | `#D71920` | Error token |

**Additional ad-hoc hex colors used directly in JSX/CSS:**
- Backgrounds/surfaces: `#F8FAFC`, `#F1F3F7`, `#F1F5F9`, `#F1F6FC`, `#F4F7FB`, `#EEF4FA`, `#E6F0F8`, `#EDF3FA`, `#EEF5FC`, `#E2F0FD`, `#E1EDFC`, `#F0F7FF`, `#FBFBFC`, `#031B34`, `#04162E`, `#082347`, `#0A3D78`, `#0A3B7E`, `#D9ECFB`, `#BCE0FA`, `#4A9BE8`, `#0A5094`, `#FFF0F1`
- Accents/icons/borders: `#25D366` / `#20ba59` (WhatsApp), `#60A5FA` / `#93C5FD` / `#38BDF8` / `#4A8BE2` / `#1D4ED8` / `#1E60FF` (blue tints & charts), `#2563EB`, `#E11D48`, `#4F46E5`, `#16A34A` (`WhySimcon` dot/icon accents), `#C8DEF4`, `#B8DCF7`, `#98CAF2`, `#C4DEF7`, `#D9E8F7`, `#CBD5E1`, `#3B82F6`
- Note: Tailwind default `slate-*`, `blue-*`, `sky-*`, `emerald-*`, `amber-*`, `red-*`, `cyan-*`, `indigo-*` utilities are also used extensively.

### 5B. Fonts & Typography
- **Google Fonts loaded (`index.html`):** `Plus Jakarta Sans` (`ital,wght@0,300..800;1,300..800`) via `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap`
- **All three font variables point to `Plus Jakarta Sans` (`src/index.css`):**
  - `--font-sans`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
  - `--font-display`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
  - `--font-mono`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` *(NOTE: there is NO actual monospace font loaded; `font-mono` renders `Plus Jakarta Sans`)*
- **Headings base rule:** `h1–h6` use `var(--font-display)`, `letter-spacing: -0.028em`, color `#062B5C` (overridden to `#ffffff` inside `.text-white`).
- **Utility classes:** `.btn-primary`, `.btn-secondary`, `.btn-outline`, `.technical-tag` (`0.72rem`, `0.12em` tracking, uppercase, `#D71920`), `.bg-tech-grid` / `.bg-tech-grid-light` / `.bg-tech-grid-dark` (`36px × 36px` grid), `.shadow-navy-card`, `.glass-card-dark`, `.bg-contour-pattern`, `.no-scrollbar` / `.scrollbar-none`.
- **Custom scrollbars:** `9px`, gradient thumb `#1268B3 → #062B5C` (hover `#D71920 → #062B5C`), track `#F1F5F9`.

### 5C. Spacing & Layout Conventions
- **Primary page container:** `max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16` (used across Header, Footer, and nearly all page sections). Narrow reading containers: `max-w-3xl` (`InsightDetail`), `max-w-4xl` (`Legal`, CTAs), `max-w-2xl` (`NotFound`), `max-w-6xl` (`Insights`).
- **Header height CSS variable (`src/index.css`):** `--header-height: 72px` (default `<640px`), `76px` (`≥640px`), `80px` (`≥1024px`). However, almost all inner pages hardcode `pt-[72px]` instead of `pt-[var(--header-height)]` (only `Home.tsx` uses `pt-[var(--header-height,72px)]`).
- **Hero height:** `.hero-section` uses `min-height: auto` below `1024px`, and `calc(100vh|100dvh|100svh - var(--header-height, 80px))` on `≥1024px`.
- **Scroll reveal system (`src/index.css` + `ScrollObserver.tsx`):** `.reveal`, `.reveal-up`, `.reveal-left`, `.reveal-right`, `.reveal-scale`, `.reveal-fade`, `.reveal-img`, stagger presets `.stagger-1` (0.06s) through `.stagger-8` (0.48s), `prefers-reduced-motion: reduce` disables transitions/animations.

### 5D. Breakpoints
- **Tailwind CSS v4 defaults (no overrides found):**
  - `sm`: `640px`
  - `md`: `768px`
  - `lg`: `1024px`
  - `xl`: `1280px`
  - `2xl`: `1536px`
- **Custom CSS media queries (`src/index.css`):** `min-width: 640px` and `min-width: 1024px` (for `--header-height` and `.hero-section`), plus `prefers-reduced-motion: reduce`.
- **JS resize breakpoints in all 4 testing carousels (`GeotechTestingCarousel`, `GeophysicalTestingCarousel`, `NdtTestingCarousel`, `MaterialTestingCarousel`):** `<640px` → 1 card, `640–1023px` → 2 cards, `1024–1279px` → 3 cards, `≥1280px` → 4 cards.

### 5E. Every Card Layout Used Across the Site

| File | Section | Number of Cards | Grid / Layout | What They Show |
|---|---|---|---|---|
| `src/components/layout/Header.tsx` | About Us mega-menu | 4 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` | Brief, Our Team, NABL Accreditations, Approvals & Empanelment quick-link cards |
| `src/components/layout/Header.tsx` | Our Services mega-menu | 1 callout card | `col-span-3` right panel | Active pillar summary, CTA button, and stat footer |
| `src/components/layout/Header.tsx` | Our Clients mega-menu | 3 (+ 8 logo tiles) | `lg:grid-cols-12` (3 + 3 + 6 cols) | Our Reach, Clients & Empanelments, and Trusted By 8-logo showcase (`grid-cols-4`) |
| `src/components/layout/Footer.tsx` | Top Action Bar | 1 banner card | Flex row inside rounded panel | Fast technical consultation & WhatsApp / Proposal CTAs |
| `src/components/sections/HeroStats.tsx` | Hero bottom stats | 4 cells in 1 glass card | `grid-cols-2 md:grid-cols-4` | 18+ yrs, 6,480+ projects, 125+ team, 2,00,000+ running meters |
| `src/components/sections/WhySimcon.tsx` | Quote + mobile features | 1 quote card (+ 6 feature items on `<1024px`) | Centered card; `grid-cols-1 sm:grid-cols-2` mobile | MD quote card; 6 integrity highlights |
| `src/components/sections/EngineeringFramework.tsx` | Workflow phases | 3 | `grid-cols-1 md:grid-cols-3` | 01 INVESTIGATE, 02 ANALYSE, 03 DESIGN cards with 16:10 photo + bullets |
| `src/components/sections/ComprehensiveServices.tsx` | Core disciplines carousel | 4 (+ 2 clones for infinite loop) | Full-width 12-col split slide (`7 img + 5 text`) | Rotating showcase of 4 core engineering pillars |
| `src/components/sections/FeaturedProject.tsx` | Metadata grid | 4 mini cards | `grid-cols-2` | Client, Sector, Technical Scope, Standards for MAHSR |
| `src/components/sections/NablAccreditations.tsx` | NABL labs | 3 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` | Gandhidham, Ahmedabad, Lucknow certs with thumbnail, QR code, View button |
| `src/components/sections/RecentProjectsPreview.tsx` | Project archive | 4 | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | Image-overlay project cards with hover details (`PROJECTS.slice(0, 4)`) |
| `src/components/sections/FinancialGrowth.tsx` | Revenue chart panel | 1 chart card | `lg:col-span-7` | Animated 5-bar turnover chart (FY14–FY26) |
| `src/components/sections/NablParametersRadial.tsx` | Left highlights + mobile + bottom KPIs | 2 desktop + 8 mobile + 4 bottom | Stacked; `sm:grid-cols-2` mobile; `grid-cols-2 sm:grid-cols-4` bottom | Lab/code highlights; 8 discipline counts on `<1024px`; 4 summary KPIs |
| `src/components/sections/ClientLogoWall.tsx` | Client logos | 16 logo cells (2 rows of 8) | `grid-cols-2 sm:grid-cols-4 lg:grid-cols-8` | First 16 featured client logos (border-divided wall) |
| `src/components/common/IndiaMap.tsx` | Selected hub card | 1 | `lg:col-span-5` | Active office address, phone, email, NABL badge, capabilities, hub switcher |
| `src/components/common/RibbonSteps.tsx` | Mobile/tablet reach steps | 4 | `grid-cols-1 sm:grid-cols-2 lg:hidden` (desktop uses chevron ribbon) | 4 Strategic Hubs, NABL Labs, Pan-India Ops, Rapid Mobilization |
| `src/components/common/CertificateModal.tsx` | Certificate details panel | 1 | `lg:col-span-5` inside modal | Metadata key-value card + scope summary |
| `src/components/cards/ChemicalTestingShowcase.tsx` | Matrices covered | 6 | `grid-cols-2 sm:grid-cols-3 lg:grid-cols-6` | 6 chemical testing matrices with 16:10 image, label & detail popup |
| `src/components/cards/TeamCard.tsx` | Used by `Team.tsx` | 18 (filterable) | `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6` | Specialist portrait (4:4.5), name, section, tenure |
| `src/components/services/GeotechTestingCarousel.tsx` | Testing apparatus slideshow | 16 (filterable, 1–4 visible) | Horizontal sliding track | Image-overlay cards with category pill, standard & Inquire button |
| `src/components/services/GeophysicalTestingCarousel.tsx` | Geophysical slideshow | 8 (filterable, 1–4 visible) | Horizontal sliding track | Same image-overlay card pattern |
| `src/components/services/NdtTestingCarousel.tsx` | NDT slideshow | 8 (1–4 visible) | Horizontal sliding track | Same image-overlay card pattern |
| `src/components/services/MaterialTestingCarousel.tsx` | Material testing slideshow | 8 (1–4 visible) | Horizontal sliding track | Same image-overlay card pattern |
| `src/pages/About.tsx` | Hero overlays + Vision/Mission + Explore | 2 overlay + 2 V/M + 3 quick-nav | Floating; `md:grid-cols-2`; `md:grid-cols-3` | 6,480+ stat & 5-sector card; Vision & Mission; skewed parallelogram nav cards |
| `src/pages/Team.tsx` | Leadership + Org + Specialists | 1 Chairman + 1 MD + 4 Branch + 3 Advisors + 7 Org + 18 Specialists | `5+7` split; `grid-cols-2 sm:grid-cols-4`; `sm:grid-cols-3`; `lg:grid-cols-7`; `lg:grid-cols-6` | Full leadership hierarchy, headcount breakdown, and filterable specialist team |
| `src/pages/Expertise.tsx` | Competencies + Software | 6 domain + 7 software | `md:grid-cols-2 lg:grid-cols-3`; `sm:grid-cols-2 lg:grid-cols-4` | Engineering domains with bullet lists; software tools |
| `src/pages/Accreditations.tsx` | Official certs | 3 full-width cards | Stacked `space-y-8` (`lg:grid-cols-12`, 3+9 split) | Certificate scan preview, validity, parameters, QR code, View button |
| `src/pages/Approvals.tsx` | Institutional empanelments | 6 | `md:grid-cols-2 lg:grid-cols-3` | Agency name, authority type, scope summary, Tender Collaboration link |
| `src/pages/Clients.tsx` | Client directory | up to 79 (filterable) | `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5` | Centered logo (`max-h-16`), client name, category label |
| `src/pages/Reach.tsx` | Facilities | 4 | `sm:grid-cols-2 lg:grid-cols-4` | Office cards with top color accent bar, NABL badge, contact links, scroll-to-map button |
| `src/pages/Careers.tsx` | Culture + Jobs + Form | 4 culture + 4 jobs + 1 form | `sm:grid-cols-2 lg:grid-cols-4`; `lg:col-span-6` + `lg:col-span-6` | Culture highlights; job descriptions/responsibilities; sticky application form |
| `src/pages/Insights.tsx` | Articles directory | 3 | `md:grid-cols-3` | Category, read time, title, summary, 2 takeaways, date, Read Full Note link |
| `src/pages/Contact.tsx` | Direct info + Form + Offices | 1 channel card + 1 form card + 4 office cards | `lg:col-span-5` + `lg:col-span-7`; `sm:grid-cols-2 lg:grid-cols-4` | Phone/email/WhatsApp; RFQ enquiry form; 4 office cards |
| `src/pages/Services.tsx` | Metrics + Discipline Hubs + Trust Strip | 4 metric + 4 hub + 8 trust | `sm:grid-cols-4`; stacked 12-col (`5+7`); `grid-cols-2 sm:grid-cols-4 lg:grid-cols-8` | Hero KPIs; 4 alternating service showcase cards; authority name tiles |
| `src/pages/services/GeotechnicalServices.tsx` | Parameter pillars + Standards + Projects (+ mobile steps) | 3 pillar + 8 standard + 3 project (+ 6 mobile steps) | `md:grid-cols-2 lg:grid-cols-3`; `lg:grid-cols-4`; `md:grid-cols-3` | Soil/rock/field checklists; notched IS/ASTM tiles; featured case studies |
| `src/pages/services/GeophysicalServices.tsx` | Methods + Standards + Projects (+ mobile steps) | 10 method + 6 standard + 3 project (+ 6 mobile steps) | `lg:grid-cols-2`; `lg:grid-cols-3`; `md:grid-cols-3` | 10 numbered methods; notched code tiles; featured case studies |
| `src/pages/services/NdtServices.tsx` | Concrete NDT + Bridge + Standards + Projects | 8 NDT + 5 Bridge + 6 standard + 3 project (+ 6 mobile steps) | `lg:grid-cols-2`; `lg:grid-cols-3`; `md:grid-cols-3` | Numbered NDT/diagnostic cards; notched code tiles; featured case studies |
| `src/pages/services/MaterialTestingServices.tsx` | 6 test groups + Standards + Projects | 36 test (6×6) + 9 standard + 3 project (+ 6 mobile steps) | `lg:grid-cols-2`; `lg:grid-cols-3`; `md:grid-cols-3` | Numbered material test cards; notched code tiles; featured case studies |
| `src/pages/ServiceDetail.tsx` | Parameters + Software + Projects | 1–3 parameter + 3–5 software + 3 project | `lg:grid-cols-3` / `lg:grid-cols-2`; `lg:grid-cols-5`; `md:grid-cols-3` | Clickable test lists with modal; software boxes; related projects |
| `src/pages/Projects.tsx` | Metrics + Spotlight + Grid + Trust Strip | 4 metric + 1 spotlight + 14/15 project + 8 trust | `sm:grid-cols-4`; 12-col; `sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`; `lg:grid-cols-8` | Flagship MAHSR card; hover-overlay case study tiles; authority tiles |
| `src/pages/ProjectDetail.tsx` | Telemetry + Scope + Deliverables + Sidebar + Related | 5 telemetry + N scope + 3 deliverable + 3 sidebar + 4 related | `lg:grid-cols-5`; stacked; `sm:grid-cols-3`; `sm:grid-cols-2 lg:grid-cols-4` | Dossier metadata cells, phased scope, outcomes, spec sheet, related tiles |
| `src/pages/Legal.tsx` | Policy Tabs + Rights + Storage + Contact | 3 tabs + 4 rights + 2 cookie + 1 contact | `sm:grid-cols-3`; `sm:grid-cols-2`; stacked | Interactive policy switcher and legal callout cards |

---

## 6. Current SEO

### 6A. Static `index.html` Tags (Served Before JS Executes)
- `<title>`: `Simcon Technology Pvt Ltd`
- `<link rel="icon" type="image/png" href="/favicon.png" />`
- `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`
- `<meta name="title" content="SIMCON Technology | Geotechnical, Material Testing & Engineering Services" />`
- `<meta name="description" content="SIMCON Technology Pvt. Ltd. provides NABL-accredited geotechnical investigation, advanced field testing, geophysical surveys, material testing, and structural health assessment across India." />`
- `<meta name="keywords" content="geotechnical investigation, NABL accredited lab, soil testing, rock testing, geophysical survey, pile load test, NDT testing, material testing, structural health assessment, Gandhidham, Ahmedabad, Lucknow, Indore" />`
- `<meta name="author" content="SIMCON Technology Pvt. Ltd." />`
- `<meta name="robots" content="index, follow" />`
- `<meta name="theme-color" content="#062B5C" />`
- **Open Graph:**
  - `og:type`: `website`
  - `og:url`: `https://www.simcon.co.in/`
  - `og:title`: `SIMCON Technology | Engineering the Ground Beneath Every Decision`
  - `og:description`: `NABL-accredited geotechnical investigation, testing and engineering services for complex infrastructure.`
  - `og:image`: `https://www.simcon.co.in/og-image.jpg` *(FILE MISSING from `public/`!)*
- **Twitter:** *(uses `property="twitter:*"` instead of standard `name="twitter:*"`)*
  - `twitter:card`: `summary_large_image`
  - `twitter:url`: `https://www.simcon.co.in/`
  - `twitter:title`: `SIMCON Technology | Engineering the Ground Beneath Every Decision`
  - `twitter:description`: `NABL-accredited geotechnical investigation, testing and engineering services for complex infrastructure.`
  - `twitter:image`: `https://www.simcon.co.in/og-image.jpg` *(FILE MISSING from `public/`!)*
- **Canonical URL in static `index.html`:** `not found` (injected only client-side by `SEOHead.tsx`)
- **Structured data (JSON-LD) in static `index.html`:** `not found` (injected only client-side by `SEOHead.tsx`)

### 6B. Dynamic Client-Side SEO (`src/components/common/SEOHead.tsx` + `src/data/seo.ts`)
- Dynamically sets `document.title`, `meta[name="description"]`, `meta[name="keywords"]`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`, and `<link rel="canonical">`.
- `BASE_URL` = `https://www.simcon.co.in`.
- Route titles defined in `src/data/seo.ts` (17 keys: `/`, `/about`, `/about/leadership`, `/about/team`, `/services`, `/expertise`, `/projects`, `/accreditations`, `/approvals`, `/clients`, `/reach`, `/careers`, `/insights`, `/contact`, `/privacy-policy`, `/terms`, `/cookie-policy`).
- **Missing `PAGE_SEO` entries** (fall back to `DEFAULT_SEO` unless overridden via `customSeo`): `/about/accreditations`, `/about/approvals`, `*` (404). Service/Project/Insight/Reach pages pass `customSeo`.
- **JSON-LD (`#seo-structured-data`):** Injects Schema.org `Organization` or `ProfessionalService` (when `structuredDataType === "LocalBusiness"`) with `name`, `alternateName`, `url`, `logo` (`https://www.simcon.co.in/favicon.svg` — **FILE MISSING from `public/`!**), `foundingDate: "2008"`, `description`, `address` (Gandhidham HQ), `telephone`, `email`, and `sameAs` (`https://www.linkedin.com/company/simcon-technology-pvt-ltd/`, `https://www.facebook.com/profile.php?id=100086505309653`, `https://instagram.com/simcontech`). Note: `SEOHead.tsx` does NOT actually emit `Service`, `Article`, `CollectionPage`, or `BreadcrumbList` schemas despite `seo.ts` declaring those types and `README.md` claiming them.
- **Note on `twitter:url` & `og:url`:** `SEOHead.tsx` updates `og:url` to `seoConfig.canonical`, does NOT update `twitter:url`.

### 6C. `public/robots.txt` (Exact Contents)

```txt
User-agent: *
Allow: /

Sitemap: https://www.simcon.co.in/sitemap.xml
```

### 6D. `public/sitemap.xml` (All 28 URLs Listed; all `lastmod: 2026-09-26`)
- Core: `/`, `/about`, `/about/leadership`, `/about/team`, `/services`
- Services (old/mismatching!): `/services/geotechnical-investigation`, `/services/geophysical-survey`, `/services/forensic-geotechnical-investigation` *(does NOT exist!)*, `/services/material-testing`, `/services/advanced-surveying-mapping` *(does NOT exist!)*, `/services/advanced-field-testing` *(does NOT exist!)*, `/services/instrumentation-monitoring` *(does NOT exist!)*, `/services/structural-health-assessment`
- Expertise: `/expertise`
- Projects: `/projects`, `/projects/mahsr-bullet-train-sabarmati`, `/projects/bhopal-metro-rail`, `/projects/indore-metro-rail-in04`, `/projects/rishikesh-karnaprayag-railway-tunnel`, `/projects/ahmedabad-svpi-airport-gpr`, `/projects/adani-thermal-power-plant` *(missing 9 of 15 projects!)*
- Other: `/accreditations`, `/approvals`, `/clients`, `/reach`, `/careers`, `/insights`, `/contact`
- **Omitted active URLs:** `/services/geotechnical-services`, `/services/ndt-structural-integrity`, `/services/material-testing-services`, `/privacy-policy`, `/terms`, `/cookie-policy`, 9 project detail routes, and all 3 `/insights/:slug` routes.

### 6E. Heading Structure (`<h1>` per Page)
- `/` → `<h1>`: `ENGINEERING THE GROUND BENEATH EVERY DECISION.` (then `<h2>` sections)
- `/about` → `<h1>`: `18+ Years of Uncompromising Engineering Integrity.`
- `/about/team` → `<h1>`: `Our Team & Executive Leadership`
- `/services` → `<h1>`: `Specialized Geotechnical, Geophysical & NDT Services`
- `/services/geotechnical-services` → `<h1>`: `Geotechnical Services`
- `/services/geophysical-survey` → `<h1>`: `Geophysical Survey`
- `/services/ndt-structural-integrity` → `<h1>`: `NDT & Structural Integrity Assessment`
- `/services/material-testing-services` → `<h1>`: `Material Testing Services` *(note: `ChemicalTestingShowcase` renders an `<h2>`, fine)*
- `/expertise` → `<h1>`: `Technical Expertise & Numerical Modeling.`
- `/projects` → `<h1>`: `Infrastructure Case Studies & Testing Portfolio`
- `/projects/:slug` → `<h1>`: `{project.title}`
- `/accreditations` → `<h1>`: `NABL Accreditations & ISO/IEC 17025 Standards.`
- `/approvals` → `<h1>`: `Government Approvals & Authority Empanelments.`
- `/clients` → `<h1>`: `Partnerships Built on Engineering Trust.`
- `/reach` → `<h1>`: `National Reach. Four Strategic Hubs.`
- `/careers` → `<h1>`: `Build Your Career with SIMCON Technology.`
- `/insights` → `<h1>`: `Engineering Insights & Methodologies.`
- `/insights/:slug` → `<h1>`: `{article.title}`
- `/contact` → `<h1>`: `Connect with Our Engineering Teams.`
- `/privacy-policy` | `/terms` | `/cookie-policy` → `<h1>`: policy title
- `*` (404) → `<h1>`: `THIS PATH DOESN'T LEAD ANYWHERE.`
- **Minor heading-level skips:** e.g., `Footer.tsx` uses `<h3>` and `<h4>` directly; `HeroStats`/`CareersCallout` use `<h3>` without preceding `<h2>`; `Services.tsx` jumps from `<h2>` to `<h3>` inside cards.

### 6F. Is Page Content Present in Built HTML?
**NO — client-side JavaScript only (pure SPA).**
Both the existing `dist/index.html` and a fresh build output (`vite build --outDir <scratch>`) contain an empty `<div id="root"></div>` with zero pre-rendered page HTML, no SSR, no SSG/prerendering plugin (e.g. no `vite-ssg` or `react-snap`), no route-level HTML files, and no static canonical/JSON-LD tags. Search crawlers that do not execute JavaScript only see the `<title>Simcon Technology Pvt Ltd</title>` and homepage meta tags from `index.html`.

---

## 7. Deployment

### 7A. Vercel Configuration (`vercel.json`, exact contents)

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```
*(No legacy 301 redirects, headers, or `www`→apex rules are configured in `vercel.json` — only the SPA catch-all rewrite.)*

### 7B. AWS & Static Hosting Configs Also Present in Repo
- **`aws/cloudfront-function-rewrite.js`** (CloudFront Viewer Request, `cloudfront-js-2.0`):
  1. Redirects `www.simcon.co.in` → `https://simcon.co.in` + `uri` (`301 Moved Permanently`)
  2. Applies 21 legacy `.html` → clean route `301` redirects (matching `src/data/migration.ts`)
  3. Bypasses URIs containing `.` (static files) and rewrites extension-less routes to `/index.html`
- **`aws/cloudfront-response-headers-policy.json`** (`SIMCON-SecurityHeaders-Policy`):
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
  - `ContentTypeOptions`: override `true`
  - `FrameOptions`: `DENY`
  - `ReferrerPolicy`: `strict-origin-when-cross-origin`
  - `ContentSecurityPolicy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://script.google.com https://script.googleusercontent.com; frame-ancestors 'none';`
  - Custom header `Permissions-Policy`: `camera=(), microphone=(), geolocation=()`
- **`aws/s3-bucket-policy.json`**: OAC read-only policy for `arn:aws:s3:::simcon-technology-website-prod/*` (contains placeholders `<AWS_ACCOUNT_ID>` and `<CLOUDFRONT_DISTRIBUTION_ID>`).
- **`public/_redirects`**: 21 legacy `.html` `301` redirects + `/* /index.html 200` fallback (for Netlify/Cloudflare Pages). *Note: unlike `URL_MIGRATION_GUIDE.md`'s example, `public/_redirects` does NOT contain the `https://www.simcon.co.in/*` domain canonicalization rule.*
- **`public/404.html`**: Static HTML fallback executing `window.location.replace('/')`.
- **`DEPLOYMENT_GUIDE.md` & `URL_MIGRATION_GUIDE.md`**: Document AWS S3 + CloudFront + GoDaddy/Route 53 setup. *(Outdated note: `DEPLOYMENT_GUIDE.md` still references Formspree `https://formspree.io` in CSP and env setup, whereas actual code & `cloudfront-response-headers-policy.json` use Google Apps Script.)*

### 7C. Environment Variable NAMES Only (NO Values)
- **Found in `.env` (138 bytes, gitignored):**
  - `VITE_GOOGLE_SCRIPT_URL`
- **Declared in `src/vite-env.d.ts` (`ImportMetaEnv`):**
  - `VITE_GOOGLE_SCRIPT_URL` *(actively used in `src/utils/formSubmission.ts`)*
  - `VITE_FORMSPREE_ENDPOINT` *(declared, NOT referenced anywhere in `src/`)*
- **Other `.env*` files (`.env.local`, `.env.production`, `.env.example`):** `not found`

---

## 8. Assets & Project Size Breakdown

### 8A. Overall Folder Size Explanation (`1,338.83 MB` / `1,403,860,067` bytes total)

| Folder / Root File | Bytes | Size (MB) | Notes |
|---|---|---|---|
| `.git/` | 819,681,564 | **781.71 MB** | **Largest folder** — dominated by 2 huge objects: `.git\objects\6b\1297d012f5b0953821479d2c1e5234c12a006b` (**511.87 MB**) and `.git\objects\24\e01ae26269903e2d1802bd7bd0ab1b4f87e5a4` (**116.78 MB**), plus earlier ~2.5–3 MB image blobs |
| `dist/` | 168,321,456 | **160.52 MB** | **34+ MB larger than `public/`** because stale assets from earlier builds remain inside `dist/` (e.g., `simcon_hero_bg.jpg`, `simcon-pan-india-project-map.png`, `Simcon_logo_3.png`, old `project-metro-bullet-train-*.png`, `field-testing-*.png`, etc.) |
| `node_modules/` | 157,846,791 | **150.53 MB** | Installed npm dependencies |
| `public/` | 132,302,875 | **126.17 MB** | 193 image files in `public/assets/` (**125.66 MB** / 131,760,332 bytes) + favicons, `404.html`, `robots.txt`, `sitemap.xml`, `_redirects` |
| `Small_Profile_Simcon.pdf` | 124,258,814 | **118.50 MB** | Source company profile PDF in project root (gitignored) |
| `src/` | 1,124,913 | **1.07 MB** | Application source code |
| `Website_Prototype.docx` | 194,550 | **0.19 MB** | Prototype document in project root (gitignored; not referenced by app) |
| `aws/` | 4,257 | **0.00 MB** | 3 AWS config files |

### 8B. Videos
- **Video files (`.mp4`, `.webm`, `.mov`, `.avi`, `.mkv`, `.ogg`, `.gif`) in project (excluding `node_modules` & `.git`):** **0 / not found**

### 8C. Largest Files (Excluding `node_modules`, `.git`, `dist`, `build`)

| # | Relative Path | Bytes | Size (MB) |
|---|---|---|---|
| 1 | `Small_Profile_Simcon.pdf` | 124,258,814 | 118.50 MB |
| 2 | `public/assets/services/field-testing/cone-penetration-probing.png` | 3,092,220 | 2.95 MB |
| 3 | `public/assets/projects/nhai-expressway-geotechnical-site-drilling.png` | 2,844,255 | 2.71 MB |
| 4 | `public/assets/services/structural-health/structural-vibration-monitoring.png` | 2,672,312 | 2.55 MB |
| 5 | `public/assets/projects/dedicated-freight-corridor-geotechnical-site.png` | 2,651,740 | 2.53 MB |
| 6 | `public/assets/projects/geotechnical-drilling-rig-highway.png` | 2,590,263 | 2.47 MB |
| 7 | `public/assets/projects/mumbai-ahmedabad-bullet-train-pier-testing.png` | 2,542,066 | 2.42 MB |
| 8 | `public/assets/services/geophysical/masw-seismic-imaging-2d.png` | 2,537,162 | 2.42 MB |
| 9 | `public/assets/services/field-testing/scpt-rig-field-operation.png` | 2,495,397 | 2.38 MB |
| 10 | `public/assets/services/materials/universal-testing-machine-utm-steel.png` | 2,463,055 | 2.35 MB |
| 11 | `public/assets/services/ndt/rebound-hammer-concrete-testing.jpeg` | 2,438,972 | 2.33 MB |
| 12 | `public/assets/workflow/analyse.jpg` | 2,395,411 | 2.28 MB |
| 13 | `public/assets/team/hasmukh-jogani.png` | 2,262,120 | 2.16 MB |
| 14 | `public/assets/leadership/bharat-dhumania.jpeg` | 2,109,598 | 2.01 MB |
| 15 | `public/assets/projects/project-railway-bridge-pier-foundation.png` | 1,929,907 | 1.84 MB |
| 16 | `public/assets/team/manu-dangar.jpeg` | 1,769,199 | 1.69 MB |
| 17 | `public/assets/leadership/kannan-iyer.jpeg` | 1,709,381 | 1.63 MB |
| 18 | `public/assets/leadership/vinesh-maheshwari.jpeg` | 1,647,055 | 1.57 MB |
| 19 | `public/assets/services/materials/rcpt-durability-chloride-migration.png` | 1,421,795 | 1.36 MB |
| 20 | `public/assets/services/materials/concrete-batch-slump-flow.png` | 1,388,904 | 1.32 MB |

### 8D. `public/assets/` Subfolder Summary (193 image files total; 0 unused)

| Subfolder | Files | Size (MB) |
|---|---|---|
| `clients/` | 79 | 45.20 MB |
| `services/` | 56 | 36.85 MB |
| `projects/` | 19 | 24.15 MB |
| `leadership/` | 10 | 6.45 MB |
| `team/` | 17 | 6.18 MB |
| `workflow/` | 3 | 4.07 MB |
| `hero/` | 1 | 0.98 MB |
| `careers/` | 1 | 0.76 MB |
| `certificates/` | 6 | 0.62 MB |
| `logo/` | 1 | 0.40 MB |
| `about/` | 0 | 0 MB *(empty folder)* |
| `images/` | 0 | 0 MB *(empty folder)* |
| `offices/` | 0 | 0 MB *(empty folder)* |
| *(also empty inside `services/`)* | 0 | `geotechnical/`, `material-testing/`, `structural/` |

### 8E. Complete Image Asset List (`public/`, bytes & KB)

- `public/favicon.ico` — 10,967 B (10.7 KB)
- `public/favicon.png` — 524,931 B (512.6 KB) *(note: very large for a favicon!)*
- **Careers:** `careers-engineers-banner.jpg` (797,312 B / 778.6 KB)
- **Certificates:** `nabl-tc-13273-qr-code.png` (8,686 B / 8.5 KB) · `nabl-tc-5077-qr-code.png` (8,698 B / 8.5 KB) · `nabl-tc-9050-qr-code.png` (8,652 B / 8.4 KB) · `simcon-nabl-accreditation-tc-13273-lucknow.jpg` (206,283 B / 201.4 KB) · `simcon-nabl-accreditation-tc-5077-gandhidham.jpg` (206,029 B / 201.2 KB) · `simcon-nabl-accreditation-tc-9050-ahmedabad.jpg` (210,750 B / 205.8 KB)
- **Hero:** `simcon-geotechnical-drilling-rig-hero.jpg` (1,031,090 B / 1,006.9 KB)
- **Logo:** `simcon-technology-logo.png` (419,827 B / 410.0 KB)
- **Workflow:** `analyse.jpg` (2,395,411 B / 2,339.3 KB) · `design.jpg` (952,804 B / 930.5 KB) · `investigate.jpg` (918,855 B / 897.3 KB)
- **Leadership (10):** `bharat-dhumania.jpeg` (2,109,598 B) · `bhavesh-dodiya.jpeg` (48,325 B) · `kalpana-maheshwari.jpeg` (436,344 B) · `kannan-iyer.jpeg` (1,709,381 B) · `komal-rajwani.jpeg` (20,052 B) · `kunal-shah.jpeg` (208,364 B) · `shailesh-gandhi.jpeg` (257,972 B) · `shiv-mishra.jpeg` (113,455 B) · `shubham-sadh.jpeg` (217,599 B) · `vinesh-maheshwari.jpeg` (1,647,055 B)
- **Team (17):** `akshay-maddhasiya.jpeg` (41,996 B) · `amit-pratap-singh.jpeg` (42,718 B) · `arunesh-tiwari.jpeg` (29,114 B) · `deepa-jethva.jpeg` (244,421 B) · `dinesh-prajapat-field.jpeg` (30,389 B) · `dinesh-prajapati-geo.jpeg` (46,157 B) · `hasmukh-jogani.png` (2,262,120 B) · `kanti-parmar.jpeg` (65,580 B) · `manu-dangar.jpeg` (1,769,199 B) · `mayank-gupta.jpeg` (37,859 B) · `shashank-singh.jpeg` (228,931 B) · `smeet-mehta.jpeg` (1,018,519 B) · `sujeet-sharma.jpeg` (35,550 B) · `suryapratap-singh.jpeg` (32,174 B) · `ujjawal-prakash.jpeg` (25,301 B) · `utsav-patel.jpeg` (196,331 B) · `vidhi-bhavsar.jpeg` (370,656 B)
- **Projects (19):** `adani-thermal-power-concrete-core-extraction.png` (971,962 B) · `adani-thermal-power-rebound-hammer-test.png` (1,071,353 B) · `adani-thermal-power-ultrasonic-pulse-velocity.png` (973,058 B) · `dedicated-freight-corridor-geotechnical-site.png` (2,651,740 B) · `geotechnical-drilling-rig-highway.png` (2,590,263 B) · `lucknow-airport-catering-foundation-investigation.jpeg` (202,920 B) · `mumbai-ahmedabad-bullet-train-pier-testing.png` (2,542,066 B) · `nhai-expressway-geotechnical-site-drilling.png` (2,844,255 B) · `petrochemical-refinery-rotary-core-drilling.png` (530,009 B) · `project-airport-terminal-apron.png` (1,347,014 B) · `project-bhopal-metro.jpg` (1,042,004 B) · `project-bullet-train-pier-testing.png` (1,218,224 B) · `project-highway-bridge-load-test.png` (1,079,196 B) · `project-iffco-pile-testing.jpg` (440,060 B) · `project-indore-metro.jpg` (983,834 B) · `project-khavda-hybrid-power.jpg` (977,894 B) · `project-railway-bridge-pier-foundation.png` (1,929,907 B) · `project-rishikesh-tunnel.jpg` (1,138,029 B) · `project-sabarmati-bullet-train-hub.png` (787,647 B)
- **Services — `field-testing/` (9):** `anchor-pile-load-test.png` (345,705 B) · `borehole-deviation-inclinometer-test.png` (302,527 B) · `borehole-permeability-packer-test.png` (1,047,416 B) · `cone-penetration-probing.png` (3,092,220 B) · `crosshole-seismic-testing-field.png` (508,000 B) · `field-dcpt-testing-rig.png` (435,744 B) · `high-strain-pile-dynamic-test-dplt.png` (1,240,148 B) · `plate-load-test-setup.png` (830,286 B) · `scpt-rig-field-operation.png` (2,495,397 B)
- **Services — `geophysical/` (7):** `2d-subsurface-stratigraphic-tomogram.png` (604,876 B) · `masw-dispersion-analysis.png` (834,268 B) · `masw-field-geophone-spread.png` (97,618 B) · `masw-seismic-imaging-2d.png` (2,537,162 B) · `seismic-impulsive-energy-generation.png` (1,046,261 B) · `seismic-refraction-tomography.png` (604,876 B) · `shear-wave-velocity-profile.png` (393,647 B)
- **Services — `materials/` (14 + 6 matrices):** `aggregate-crushing-impact-testing.png` (260,815 B) · `bitumen-ductility-penetration.png` (349,211 B) · `blaine-fineness-cement-testing.png` (213,647 B) · `cement-mortar-compressive-strength.jpeg` (260,815 B) · `chemical-testing-banner.png` (282,631 B) · `concrete-batch-slump-flow.png` (1,388,904 B) · `concrete-cube-compression-machine.jpeg` (313,315 B) · `concrete-cube-testing.jpeg` (313,315 B) · `marshall-stability-bituminous-mix.png` (229,141 B) · `rcpt-durability-chloride-migration.png` (1,421,795 B) · `rebar-tensile-yield-test.png` (654,426 B) · `steel-rebar-tensile-test.png` (1,024,263 B) · `tmt-rebar-bend-rebend-test.png` (1,024,263 B) · `universal-testing-machine-utm-steel.png` (2,463,055 B) · `matrices/admixtures.png` (15,709 B) · `matrices/aggregates.png` (31,259 B) · `matrices/cement.png` (24,481 B) · `matrices/soil.png` (28,163 B) · `matrices/steel.png` (29,074 B) · `matrices/water.png` (21,839 B)
- **Services — `ndt/` (6):** `bridge-pier-ndt-testing.jpeg` (226,005 B) · `pile-integrity-pit.jpeg` (334,016 B) · `pile-integrity-test-pit-sonic.jpeg` (334,016 B) · `rebound-hammer-concrete-testing.jpeg` (2,438,972 B) · `rebound-hammer-upv.jpeg` (342,639 B) · `ultrasonic-pulse-velocity-upv.jpeg` (269,439 B)
- **Services — `rock-testing/` (6):** `point-load-test-apparatus.png` (711,147 B) · `point-load-testing-machine.png` (257,153 B) · `rock-core-samples-laboratory.png` (257,153 B) · `rock-slake-durability-test.png` (235,555 B) · `rock-triaxial-hoek-cell.png` (190,360 B) · `ucs-uniaxial-compressive-rock.png` (500,163 B)
- **Services — `soil-testing/` (5):** `consolidation-test-apparatus.png` (394,642 B) · `grain-size-sieve-analysis.png` (511,644 B) · `permeability-lab-test.png` (229,624 B) · `soil-compaction-proctor.png` (252,104 B) · `triaxial-shear-lab.png` (419,386 B)
- **Services — `structural-health/` (3):** `bridge-deflection-load-test.jpeg` (321,302 B) · `half-cell-corrosion-mapping.png` (973,058 B) · `structural-vibration-monitoring.png` (2,672,312 B)
- **Clients (79 PNGs, 45.20 MB total):** `aarvee-associates.png` (464,454 B) · `adani.png` (574,187 B) · `aecom.png` (459,364 B) · `aegis.png` (390,012 B) · `afcons.png` (640,469 B) · `airports-authority-of-india.png` (404,452 B) · `ambica.png` (397,773 B) · `b-and-r.png` (672,248 B) · `bharat-petroleum.png` (552,099 B) · `bhel.png` (700,364 B) · `bkt.png` (883,831 B) · `bms-projects.png` (419,079 B) · `bureau-veritas.png` (594,230 B) · `cea.png` (384,939 B) · `cemindia-projects.png` (480,672 B) · `cpwd.png` (1,109,759 B) · `cushman-wakefield.png` (481,382 B) · `dilip-buildcon.png` (354,721 B) · `dra.png` (622,316 B) · `engineers-india-limited.png` (671,111 B) · `essar.png` (353,466 B) · `gail.png` (1,287,586 B) · `gannon-dunkerley.png` (440,031 B) · `getco.png` (449,550 B) · `gidc.png` (632,217 B) · `gipcl.png` (611,974 B) · `gspc-lng.png` (492,702 B) · `gujarat-maritime-board.png` (687,649 B) · `hcc.png` (595,041 B) · `hindustan-petroleum.png` (640,116 B) · `iffco.png` (866,533 B) · `indian-oil.png` (647,224 B) · `indian-railways.png` (980,444 B) · `inox-wind.png` (447,258 B) · `isro.png` (1,190,041 B) · `ivrcl.png` (562,255 B) · `jyoti-limited.png` (607,243 B) · `kalpataru-projects.png` (435,910 B) · `kec-international.png` (604,617 B) · `keller.png` (494,207 B) · `kintech.png` (596,329 B) · `kp.png` (495,915 B) · `larsen-toubro.png` (444,761 B) · `megha-engineering.png` (703,534 B) · `military-engineer-services.png` (726,979 B) · `montecarlo.png` (353,105 B) · `mp-metro.png` (573,140 B) · `ncc.png` (638,101 B) · `nhai.png` (692,293 B) · `ntpc.png` (863,297 B) · `patel-infrastructure.png` (538,903 B) · `pioneer-wincon.png` (372,890 B) · `power-grid.png` (782,371 B) · `rachana.png` (542,452 B) · `rail-vikas-nigam-limited.png` (450,296 B) · `reliance-industries.png` (449,704 B) · `sail.png` (339,970 B) · `sangath-pro.png` (435,390 B) · `sanghi-cement.png` (907,242 B) · `scc.png` (582,382 B) · `shapoorji-pallonji.png` (354,099 B) · `s-r-geotechniques.png` (664,105 B) · `ssnnl.png` (710,975 B) · `sterling-wilson.png` (327,313 B) · `sterlite-power.png` (371,877 B) · `stup-consultants.png` (569,380 B) · `susten.png` (574,283 B) · `tata-consulting-engineers.png` (420,197 B) · `thermax-babcock-wilcox.png` (506,216 B) · `toyo-engineering.png` (1,058,259 B) · `tuv-sud.png` (629,844 B) · `ultratech-cement.png` (1,197,457 B) · `urc-construction.png` (521,004 B) · `vopak.png` (1,008,958 B) · `wapcos.png` (757,586 B) · `welspun.png` (397,306 B) · `western-coalfields.png` (601,567 B) · `western-railway.png` (721,377 B) · `world-resources-institute.png` (227,995 B)

---

## 9. Problems, Bugs & Warnings Found

### 9A. Build & Typecheck Results
- **`npx tsc --noEmit`:** Exits `0` (no TypeScript errors).
- **`npx vite build` (tested into scratch outDir without altering project `dist/`):** Exits `0` in `34.58s`, produces **1 chunk-size warning**:
  ```text
  (!) Some chunks are larger than 500 kB after minification. Consider:
  - Using dynamic import() to code-split the application
  - Use build.rollupOptions.output.manualChunks to improve chunking
  - Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
  ```
  - Output bundle sizes (fresh build): `index-2uZIAvDZ.js` **1,097.99 kB** (`gzip: 269.37 kB`), `index-DzltnEOU.css` **158.95 kB** (`gzip: 27.59 kB`), `vendor-react` **52.02 kB**, `vendor-icons` **34.21 kB**, `vendor-motion` **0.67 kB**.
- **Stale `dist/` in repo:** Existing `dist/index.html` points to an older build (`index-CzURbRMW.js`, 750.36 KB) and retains ~34 MB of deleted/renamed old assets.

### 9B. Missing Images / Files
1. `/og-image.jpg` — referenced in `index.html` (`og:image`, `twitter:image`) and `src/data/seo.ts` (`DEFAULT_SEO.ogImage`), **does not exist in `public/`**.
2. `/favicon.svg` — referenced in `src/components/common/SEOHead.tsx` JSON-LD (`"logo": ".../favicon.svg"`), **does not exist in `public/`** (only `favicon.ico` and `favicon.png` exist).
3. *All 193 `/assets/...` image paths referenced in `src/` exist in `public/assets/` (0 broken `/assets/` refs, 0 unused files in `public/assets/`).*

### 9C. Broken Routes & Missing Hash Anchors
1. **`src/pages/ProjectDetail.tsx` (`getServiceLink`, lines 132 & 135):** Returns `/services/ndt-services` and `/services/geophysical-services`, neither of which exists in `App.tsx` (actual routes: `/services/ndt-structural-integrity` and `/services/geophysical-survey`). They fall through to `/services/:slug` → `ServiceDetail.tsx` → redirects to `/services`.
2. **29 deep-link hash targets referenced in `Header.tsx`, `Footer.tsx`, and `searchIndex.ts` do NOT exist as `id="..."` on target pages:**
   - `/about`: `#our-story`, `#directors-message` (only `#why-simcon`, `#vision-mission`, `#core-values` exist)
   - `/about/team`: `#chairman`, `#core-team`, `#advisors`, `#standards` (only `#leadership`, `#specialists` exist)
   - `/accreditations`: `#scope`
   - `/contact`: `#enquiry` (only individual input IDs exist)
   - `/reach`: `#laboratories`, `#mobilization`, `#logistics` (only `#interactive-network` exists)
   - `/services/geotechnical-services`: `#soil-testing`, `#rock-testing`, `#field-testing` (only `#parameter-breakdown` exists)
   - `/services/geophysical-survey`: `#masw`, `#srt`, `#chst`, `#dht`, `#ert`, `#ves`, `#gpr`, `#thermal`, `#borehole-deviation`, `#open-pit-geo-mapping` (only `#geophysical-methods` exists)
   - `/services/ndt-structural-integrity`: `#ndt-testing`, `#structural-health` (only `#ndt-disciplines` exists)
   - `/services/material-testing-services`: `#cementitious`, `#aggregates`, `#bituminous`, `#masonry`, `#concrete`, `#steel-metals` (only `#material-disciplines` and `#chemical-testing` exist)
3. **`public/sitemap.xml` mismatches:** Lists 4 non-existent service routes (`/services/forensic-geotechnical-investigation`, `/services/advanced-surveying-mapping`, `/services/advanced-field-testing`, `/services/instrumentation-monitoring`), lists `/about/leadership` (redirects), omits 3 canonical service routes, 9 project detail routes, 3 insight detail routes, and all 3 legal routes.

### 9D. Data, Copy & Config Inconsistencies
1. **Wrong email in `FinalCTA.tsx` (lines 52 & 63):** Links and displays `info@simcon.in` instead of `info@simcon.co.in`!
2. **NABL Lucknow code mismatch:** `TC-13273` (`Footer.tsx`, `NablParametersRadial.tsx`, `Legal.tsx`, `Services.tsx`, certificate image filename) vs `NABL-13273` (`offices.ts`, `certificates.ts`, `insights.ts`, `seo.ts`).
3. **"Dual NABL Certificates" bug in `Services.tsx` line 512:** Displays `Dual NABL Certificates: TC-13273 & TC-5077`, omitting Ahmedabad (`TC-9050`).
4. **UTM capacity mismatch:** `MaterialTestingServices.tsx` & `MaterialTestingCarousel.tsx` state **`1000 kN`**, while `Services.tsx` & `ComprehensiveServices.tsx` state **`2000 kN`**.
5. **Parameter count mismatch:** Site claims `581`, `581+`, and `580+`, while the 8 radial numbers in `NablParametersRadial.tsx` (taken from PDF pages 11, 18, 21, 25) sum to **`582`** (`79+22+29+335+70+25+15+7 = 582`).
6. **`FinancialGrowth.tsx` historical chart differs from PDF Page 9:** Website plots 5 points (`2017–18: 3.40`, `2020–21: 7.80`, `2023–24: 14.20`), while `Small_Profile_Simcon.pdf` Page 9 shows 13 years (`2017-18: 5.33`, `2020-21: 7.30`, `2023-24: 14.38`, etc.).
7. **Clients mismatch vs PDF Page 34:** Website `clients.ts` has **79** entries (`Header.tsx` says `79+`, `README.md` says `84`). PDF Page 34 has **84** logos — missing from website: Kandla Port Trust, H.G. Infra Engg. Ltd., SVNIT Surat, Deendayal Port Authority, Ocean Infra Tech; also `clients.ts` includes `gail.png` in Row 4 Col 2 where PDF Page 34 shows **GPHC**.
8. **`ORG_STRUCTURE` sum vs total:** `Team.tsx` / `team.ts` list `totalCount: "125+"`, while the 7 role counts sum to **`120`** (`3+3+17+35+26+24+12`). Also `Team.tsx` line 289 prepends a literal `'0'` (`0{item.count}`), rendering `017`, `035`, `026`, `024`, `012` instead of `17`, `35`, `26`, `24`, `12`!
9. **Missing Jamnagar contact:** `Small_Profile_Simcon.pdf` Page 36 lists Jamnagar (`Mr. Niraj Mishra`, `+91 99749 62489`, `info@simcon.co.in`), absent from `src/data/offices.ts`.
10. **Canonical host conflict (`www` vs apex):** `aws/cloudfront-function-rewrite.js` 301-redirects `www.simcon.co.in` → `simcon.co.in`, whereas `index.html`, `seo.ts`, `company.ts`, `robots.txt`, and `sitemap.xml` all use `https://www.simcon.co.in`.
11. **Double period in Footer copyright:** `© {currentYear} SIMCON Technology Pvt. Ltd.. All rights reserved.`
12. **Auto-generated `ProjectDetail` boilerplate:** Projects lacking explicit `challenge` / `outcome` fields in `projects.ts` (14 of 15 projects) display generic category-based text generated by `getProjectChallenge()` / `getProjectOutcome()`.
13. **Form submission simulation fallback:** If `VITE_GOOGLE_SCRIPT_URL` is unset at build time, both Contact and Careers forms silently simulate success after 700ms without sending data anywhere.
14. **Sticky header offset inconsistencies:** `Home.tsx` uses `pt-[var(--header-height,72px)]` (72/76/80px), while inner pages hardcode `pt-[72px]` and sticky bars use `top-[56px] sm:top-[64px] lg:top-[68px] xl:top-[72px]` (`Projects.tsx`, `Services.tsx`) or `top-[68px]` (`Clients.tsx`).
15. **Placeholder / sample / unverified text notes:** No `TODO`/`FIXME`/`lorem ipsum` found; 15 `placeholder=` attributes are normal form/search placeholders. `hr@simcon.co.in` in `Careers.tsx` error fallback is not listed on the Contact page or PDF (confirm mailbox exists).
16. **Outdated docs:** `README.md` lists React 18.3.1, TypeScript 5.6.2, React Router DOM v6, Inter & Manrope fonts, Formspree, and `favicon.svg` (all outdated vs actual codebase). `DEPLOYMENT_GUIDE.md` still references Formspree instead of Google Apps Script.

### 9E. Unused Dependencies, Unused Code & Duplicate Assets
- **Unused dependency:** `framer-motion` (`^13.4.4`) has 0 imports in `src/` (only listed in `package.json` and `vite.config.ts`).
- **Unused source files:** `src/components/common/ScrollReveal.tsx`, `src/components/services/ServiceParameterInspector.tsx`, `src/data/parameters.ts`.
- **Duplicate image files in `public/assets/` (identical MD5 hashes — 7 pairs):**
  1. `projects/adani-thermal-power-ultrasonic-pulse-velocity.png` ≡ `services/structural-health/half-cell-corrosion-mapping.png` (`973,058 B`)
  2. `services/geophysical/2d-subsurface-stratigraphic-tomogram.png` ≡ `services/geophysical/seismic-refraction-tomography.png` (`604,876 B`)
  3. `services/materials/aggregate-crushing-impact-testing.png` ≡ `services/materials/cement-mortar-compressive-strength.jpeg` (`260,815 B`, mismatched PNG/JPEG extensions!)
  4. `services/materials/concrete-cube-compression-machine.jpeg` ≡ `services/materials/concrete-cube-testing.jpeg` (`313,315 B`)
  5. `services/materials/steel-rebar-tensile-test.png` ≡ `services/materials/tmt-rebar-bend-rebend-test.png` (`1,024,263 B`)
  6. `services/ndt/pile-integrity-pit.jpeg` ≡ `services/ndt/pile-integrity-test-pit-sonic.jpeg` (`334,016 B`)
  7. `services/rock-testing/point-load-testing-machine.png` ≡ `services/rock-testing/rock-core-samples-laboratory.png` (`257,153 B`)
- **Unoptimized assets:** Client PNG logos alone total **45.20 MB** (many 0.6–1.2 MB each); `public/favicon.png` is **512.6 KB**; 20+ photos exceed 1–3 MB each.
- **No actual monospace font loaded:** `--font-mono` resolves to `Plus Jakarta Sans` everywhere.
- **Minor JSX/a11y notes:** `ChemicalTestingShowcase` matrix cards and popup close/backdrop lack `Escape` key & `role="dialog"` handling; `IndiaMap` hides Leaflet attribution via CSS (`display: none !important`, which may violate OpenStreetMap tile attribution requirements).

---

## 10. Full Verbatim Copy Appendix (For Offline AI Handoff)

> Because the receiving AI assistant cannot access local files, this appendix includes the full verbatim text referenced from Section 4 (`services.ts`, `projects.ts`, `careers.ts`, `insights.ts`, and `Legal.tsx`).

### 10A. `src/data/services.ts` — Full Descriptions, Capabilities, Sub-Disciplines & Software

#### `geotechnical-services` (`01` — Geotechnical Services)
- **shortDescription:** `NABL-accredited soil & rock laboratory testing, deep rotary core drilling, and advanced in-situ field testing across India.`
- **fullDescription:** `SIMCON Technology delivers comprehensive geotechnical engineering investigations across diverse geological strata. Equipped with a modernized fleet of hydraulic rotary diamond coring rigs, calibrated field penetration setups, and central NABL-accredited soil and rock mechanics laboratories, we provide verifiable foundation parameters for railways, metro viaducts, ports, and industrial structures.`
- **keyCapabilities:**
  - `Deep rotary core drilling in hard rock, weathered formations, and cohesive soils`
  - `Standard Penetration Testing (SPT) with continuous energy-calibrated recordings`
  - `Undisturbed soil sampling (Shelby tubes, piston samplers) for lab shear and consolidation`
  - `Comprehensive laboratory soil mechanics & automated triaxial compression tests`
  - `Intact rock mechanics geomechanical testing, Brazilian tensile, and Hoek cell triaxial`
  - `Advanced in-situ pile load testing (static, dynamic, lateral, uplift) and plate load tests`
- **Soil Laboratory Testing** (`Comprehensive physical, mechanical, index, and consolidation properties determined in NABL-accredited laboratories.`):
  `Grain Size Analysis – Sieve & Hydrometer Analysis` | `Atterberg’s Limit Test` | `Specific Gravity Test` | `Relative Density Test` | `Free Swell Index` | `Swelling Pressure Test` | `Compaction Test – Standard & Modified Proctor` | `Laboratory CBR Test – Soaked & Unsoaked` | `Permeability Test` | `Digital Direct Shear Test` | `Laboratory Vane Shear Test` | `Unconfined Compressive Strength (UCS) Test` | `Automatic Triaxial Compression Test – UU, CU & CD` | `Digital Consolidation Test`
- **Rock Laboratory Testing** (`Geomechanical and petrographic testing of rock core specimens for tunnels, deep foundations, and slope stability.`):
  `Petrographic Analysis` | `Density Test` | `Specific Gravity Test` | `Porosity Test` | `Water Absorption Test` | `Slake Durability Index Test` | `Cerchar Abrasivity Index Test` | `Schmidt Impact Hammer Test` | `Point Load Strength Index Test` | `Uniaxial Compressive Strength (UCS) Test` | `Brazilian Tensile Strength Test` | `Modulus of Elasticity & Poisson’s Ratio for Rock` | `Rock Triaxial Compression Test`
- **Advanced Field Testing** (`Specialized in-situ foundation testing and penetration methods validating geotechnical load capacities.`):
  `Static / Dynamic Cone Penetration Test (SCPT/DCPT)` | `Standard Penetration Test (SPT)` | `Modulus of Subgrade Reaction Test (K-Value Test)` | `Field CBR Test` | `Field Vane Shear Test` | `ECPTU – Electrical Cone Penetration Test with Pore Pressure Measurement` | `Field Permeability Test` | `Pressuremeter Test – In-Situ Modulus of Elasticity` | `Bi-Directional Load Test` | `Static/Cyclic Plate Load Test (PLT)` | `Static/Cyclic Pile Load Test – Vertical, Pullout & Lateral (SPLT)` | `High Strain Pile Dynamic Test (DPLT)` | `Block Vibration Test (BVT)`
- **softwareTools:**
  - `PLAXIS 2D`: `Finite-element soil-structure interaction & deep excavation modeling`
  - `LPILE`: `Non-linear lateral load-deflection analysis of deep pile foundations`
  - `StoneC`: `Stone-column design and vibro-replacement ground improvement`
  - `LIQSVS`: `Liquefaction potential assessment and cyclic stress ratio calculations`
  - `OpenGround & gINT`: `Borehole data management, geological logs, and 3D subsurface mapping`
- **standardsAndCodes:** `IS 1892`, `IS 2131`, `IS 2720`, `IS 13030`, `IS 2911`, `ASTM D422`, `ASTM D1586`, `ASTM D2166`

#### `geophysical-survey` (`02` — Geophysical Survey)
- **shortDescription:** `Non-invasive subsurface imaging, seismic profiling, electrical resistivity, and radar surveys for engineering projects.`
- **fullDescription:** `SIMCON provides high-resolution geophysical exploration techniques to profile subsurface stratigraphy, detect buried cavities, evaluate bedrock rippability, and calculate dynamic elastic moduli. Geophysical surveys enable continuous cross-sectional mapping across vast alignments without disturbing existing utilities or active traffic.`
- **keyCapabilities:**
  - `Multichannel Analysis of Surface Waves (MASW) for shear wave velocity (Vs30) & seismic site classification`
  - `Seismic Refraction Tomography (SRT) for bedrock depth, rippability, and fault delineation`
  - `Crosshole Seismic Test (CHST) and Downhole Seismic Test (DHT) for in-situ dynamic elastic parameters`
  - `2D & 3D Electrical Resistivity Tomography (ERT) for lithological variation and water table mapping`
  - `Ground Penetrating Radar (GPR) for underground utility mapping, void detection, and pavement profiling`
  - `Thermal Resistivity Testing for high-voltage underground transmission and renewable power alignments`
- **Geophysical Survey Disciplines** (`10 non-invasive subsurface geophysical exploration methods for linear infrastructure and plant sites.`):
  `Multichannel Analysis of Surface Waves (MASW)` | `Seismic Refraction Test (SRT)` | `Crosshole Seismic Test (CHST)` | `Downhole Seismic Test (DHT)` | `Electrical Resistivity Tomography – 2D & 3D ERT Survey` | `Vertical Electrical Sounding (VES)` | `Ground Penetrating Radar Test (GPR)` | `Thermal Resistivity Test` | `Borehole Deviation Test` | `Geo-Mapping – Open Pit Foundation`
- **softwareTools:**
  - `GeoGiga Seismic Pro`: `Seismic refraction & surface wave dispersion curve inversion`
  - `Object Mapper`: `GPR post-processing, utility trace extraction, and 3D subsurface imaging`
  - `IGIS`: `Electrical Resistivity Tomography (ERT) and VES 2D/3D inversion processing`
  - `Thermtest`: `Thermal conductivity and soil thermal resistivity data analysis`
  - `Lakkolit`: `Downhole and crosshole seismic wave travel-time processing`
- **standardsAndCodes:** `ASTM D5777`, `ASTM D4428`, `ASTM D6432`, `IS 15681`, `IS 1893`, `IEEE 442`

#### `ndt-structural-integrity` (`03` — NDT and Structural Integrity Assessment)
- **shortDescription:** `Non-destructive testing, pile integrity evaluation, bridge proof load testing, and structural condition diagnostics.`
- **fullDescription:** `Aging infrastructure and structures exposed to environmental, thermal, or seismic stresses require objective non-destructive diagnostics. SIMCON provides rigorous field testing on highway bridges, metro stations, industrial plants, and government structures using calibrated acoustic, electromagnetic, and ultrasonic instruments.`
- **keyCapabilities:**
  - `Low Strain Pile Integrity Testing (PIT) for pile shaft continuity and length verification`
  - `Cross-Hole Sonic Logging (CHSL/CHUM) for drilled shaft concrete integrity and defect localization`
  - `Rebound Hammer and Ultrasonic Pulse Velocity (UPV) for in-situ concrete quality mapping`
  - `Half-Cell Potential testing to identify active rebar corrosion zones (ASTM C876)`
  - `Cover Meter / Profometer scanning for rebar diameter and concrete cover depth`
  - `Proof load testing on highway and railway bridge spans with electronic displacement tracking`
  - `Comprehensive structural condition evaluation and life extension advisory`
- **Non-Destructive Testing (NDT):** `Low Strain Pile Integrity Test (PIT)` | `Half-Cell Potential Test` | `Rebound Hammer Test` | `Cover Meter / Profometer Test` | `Span / Bridge Load Test` | `Carbonation Depth Test` | `Ultrasonic Pulse Velocity (UPV)` | `Cross-Hole Sonic Logging Test (CHST/CHUM)`
- **Structural Health Assessment:** `Span Deflection & Proof Load Verification` | `Vibration & Dynamic Response Monitoring` | `Distress, Cracking & Carbonation Root-Cause Analysis` | `Structural Capacity Assessment & Retrofitting Solutions`
- **softwareTools:** `PIT-W` (`Low strain pile integrity acoustic wave velocity signal processing`), `CHA-W` (`Cross-hole sonic logging tomographic imaging and defect mapping`), `Proceq Live` (`Rebound hammer and cover meter digital field data acquisition`)
- **standardsAndCodes:** `IS 13311 (Parts 1 & 2)`, `IS 14893`, `ASTM D5882`, `ASTM D6760`, `ASTM C876`, `IRC:SP:51`

#### `material-testing-services` (`04` — Material Testing Services)
- **shortDescription:** `NABL-accredited laboratory testing of cement, aggregates, bitumen, masonry, concrete, steel rebars, and chemical parameters.`
- **fullDescription:** `SIMCON operates state-of-the-art NABL-accredited central testing laboratories equipped with automated compression testing machines, servo-hydraulic UTMs, bitumen rheometers, and analytical chemistry instruments. We validate over 581 individual parameters in strict compliance with IS, ASTM, BS, and IRC standards.`
- **keyCapabilities:**
  - `Physical and mechanical testing of cementitious binders (OPC, PPC, PSC, fly ash, GGBS)`
  - `Aggregate grading, crushing, impact, abrasion, soundness, and petrographic evaluation`
  - `Bituminous binder rheology, viscosity, penetration, softening point, and Marshall stability`
  - `Masonry testing: compressive strength, water absorption, and efflorescence on bricks, blocks & pavers`
  - `Fresh & hardened concrete testing: core compressive strength, durability, RCPT, and RCMT`
  - `Steel rebar tensile yield strength, bend/re-bend, coupler static tensile, and prestressing strands`
  - `Chemical analysis across 6 matrices: cement, aggregates, admixtures, soil/bentonite, water, and steel`
- **Cementitious Material Testing:** `Compressive Strength Test` | `Standard Consistency Test` | `Initial & Final Setting Time Test` | `Fineness Test – Blaine Air Permeability / Sieve Method` | `Cement Soundness Test – Le Chatelier / Autoclave Method` | `Density / Specific Gravity Test` | `Drying Shrinkage Test` | `Lime Reactivity Test` | `Slag Activity Index Test` | `Moisture Content Determination`
- **Aggregate Testing:** `Sieve Analysis / Grading Test` | `Specific Gravity & Water Absorption Test` | `Bulk Density & Voids Test` | `Aggregate Crushing Value Test` | `Aggregate Impact Value Test` | `Los Angeles / Aggregate Abrasion Value Test` | `Ten Percent Fines Value Test` | `Flakiness Index Test` | `Elongation Index Test` | `Combined Flakiness & Elongation Index Test` | `Aggregate Soundness Test – Na₂SO₄ / MgSO₄` | `Deleterious Materials Determination – Clay Lumps, Soft Particles, Coal & Lignite` | `Fines / Silt Content Determination` | `Sand Equivalent Test` | `Petrographic Examination`
- **Bituminous Material Testing:** `Penetration` | `Ductility` | `Softening Point` | `Absolute Viscosity` | `Kinematic Viscosity` | `Saybolt Furol Viscosity` | `Flash Point` | `Specific Gravity` | `Loss on Heating` | `Solubility` | `Stripping Value` | `Marshall Stability & Flow` | `Binder Content` | `Paraffin Wax Content` | `Particle Charge` | `Residue by Evaporation` | `Residue on 600 µm Sieve` | `Miscibility with Water` | `Low-Temperature Coagulation`
- **Masonry Material Testing (Brick, Block, Paver & Tile Tests):** `Compressive Strength Test` | `Water Absorption Test` | `Density / Dry Density Determination` | `Dimensional Measurement & Tolerance` | `Drying Shrinkage Test` | `Moisture Movement Test` | `Efflorescence Test` | `Abrasion Resistance Test` | `Splitting Tensile Strength Test` | `Flexural Strength / Breaking Load Test` | `Modulus of Rupture Test` | `Surface Quality Assessment` | `Chemical Resistance Test – Tiles` | `Masonry Mortar Compressive Strength Test`
- **Concrete Testing:** `Concrete Slump Test` | `Air Content Test` | `Bleeding Test` | `Initial & Final Setting Time Test` | `Compressive Strength Test – Cube / Cylinder` | `Concrete Core Compressive Strength Test` | `Accelerated Curing Compressive Strength Test` | `Flexural Strength Test` | `Splitting Tensile Strength Test` | `Density Determination` | `Water Permeability / Depth of Water Penetration under Pressure Test` | `Drying Shrinkage / Length Change Test` | `Modulus of Elasticity & Poisson’s Ratio Test` | `Rapid Chloride Penetration Test (RCPT)` | `Rapid Chloride Migration Test (RCMT)`
- **Steel, Metals & Weld Mechanical Testing:** `Tensile Test – Tensile Strength, Yield Strength, 0.2% Proof Stress & Elongation` | `Bend Test / Re-Bend Test` | `Coupler Static Tensile Test` | `Mass per Metre Determination` | `Prestressing Strand Breaking Strength Test` | `Prestressing Strand Dimensional & Mass Verification` | `Face Bend Test` | `Root Bend Test` | `Nick Break / Fracture Test` | `Transverse Bend Test` | `Transverse Tensile Test` | `Charpy Impact Test` | `Rockwell Hardness Test` | `Macroscopic Examination`
- **Chemical Testing** (6 matrices: `Cement & Cementitious Materials`, `Aggregates & Concrete`, `Admixtures`, `Soil, Bentonite & Polymer`, `Construction Water & Drinking Water`, `Steel, Metals & Alloys`): `pH` | `Chloride` | `Sulphate / SO₃` | `Alkali Content` | `Loss on Ignition` | `Insoluble Residue` | `Free Lime` | `Moisture Content` | `Major Oxides (SiO₂, Al₂O₃, CaO, MgO, Fe₂O₃)` | `Organic Matter` | `Alkali–Aggregate Reactivity` | `Acidity / Alkalinity` | `TDS / TSS` | `Total Hardness` | `Fixed & Volatile Residue` | `Steel / Alloy Composition` | `Zinc Coating Mass`
- **standardsAndCodes:** `IS 269`, `IS 383`, `IS 516`, `IS 1786`, `IS 14268`, `IS 456`, `ASTM C39`, `ASTM C1202`, `ASTM A370`

### 10B. `src/data/projects.ts` — Full Descriptions, Services, Scope, Challenge, Solution & Outcome

1. **`mahsr-bullet-train-sabarmati`:** `Geotechnical soil testing, foundation investigation, and dynamic pile testing for viaduct piers and the Sabarmati High Speed Rail Hub for India's pioneer Bullet Train corridor.` | Services: `Subsurface Geotechnical Exploration`, `High Strain Pile Dynamic Testing (PDA)`, `Laboratory Soil & Rock Testing`, `Foundation Recommendations` | Scope: `Deep rotary boreholes along viaduct alignments`; `Standard Penetration Testing and undisturbed Shelby tube sampling`; `High-strain dynamic pile load testing on bored cast-in-situ piles`; `Digital consolidation and triaxial shear parameter evaluation` | Outcome: `Delivered certified foundation parameters adhering to Japanese Shinkansen technical criteria and Indian Railway standards.`
2. **`bhopal-metro-rail`:** `Subcontractor for geotechnical investigation work for part design and construction of elevated viaducts and metro stations across Bhopal Metro network.` | Services: `Geotechnical Investigation`, `Rock Coring & Laboratory Strength Testing`, `Foundation Bearing Capacity Reports` | Scope: `Continuous rock coring in basalt and sedimentary formations`; `UCS and Brazilian tensile testing of rock cores`; `Subsurface profiling for station pier foundation design`
3. **`indore-metro-rail-in04`:** `Specialized pressuremeter testing and geotechnical soil exploration across the 8.65 km project stretch for Indore Metro packages IN04 and IN05R.` | Services: `Menard Pressuremeter Testing`, `Subsurface Geotechnical Profiling`, `Borehole Logging & Testing` | Scope: `In-situ Menard Pressuremeter tests for deformation moduli and creep pressure`; `Rotary drilling in difficult urban corridors`; `Numerical validation of pier settlement estimates`
4. **`rishikesh-karnaprayag-railway-tunnel`:** `Geotechnical and geophysical investigation across complex Himalayan rock formations for deep rail tunnel portals, approach cuttings, and bridge abutments.` | Services: `Standard Penetration Testing (SPT)`, `Ev2 Deformation Modulus Testing`, `Undrained Cohesion Evaluation`, `Geophysical Investigation` | Scope: `Deep mountain geotechnical drilling and geological classification`; `Ev2 cyclic plate load testing for tunnel trackbed stiffness`; `Slope stability modeling of steep mountain approach portals`
5. **`secr-railway-tunnels-bridges`:** `Non-destructive foundation integrity testing and high-strain dynamic load testing for deep foundation shafts on tunnels T14, T15, and T16 and adjacent major bridges.` | Services: `High Strain Pile Dynamic Testing (PDA)`, `Low Strain Pile Integrity Testing (PIT)`, `Cross-Hole Sonic Logging (CHSL)` | Scope: `Sonic wave velocity logging on deep drilled shafts`; `Integrity profiling with PIT-W signal interpretation`; `Verification of pile shaft continuity before rail deck erection`
6. **`pitol-jhabua-bridge-testing`:** `Specialized ultrasonic crosshole sonic logging for deep bridge pier foundation piles to verify concrete integrity and sound bonding in rock sockets.` | Services: `Cross-Hole Ultrasonic / Sonic Logging (CHUM)`, `Structural Soundness Verification` | Scope: `Multi-tube sonic logging across deep riverbed piers`; `Real-time velocity profile tomographic visualization`; `Detailed QA/QC certification for Western Railway`
7. **`ahmedabad-svpi-airport-gpr`:** `Pavement structural overlay evaluation, plate load tests, GPR underground mapping, and geotechnical investigation for the new Air Traffic Control (ATC) and New Terminal Building (NTB).` | Services: `Runway Structural Overlay Investigation`, `Ground Penetrating Radar (GPR) Utility Survey`, `Plate Load Testing`, `ATC & NTB Subsurface Exploration` | Scope: `Non-destructive runway sub-base GPR scanning`; `Plate load testing for subgrade k-value assessment`; `Deep borehole investigation for high-rise ATC tower foundation`
8. **`lucknow-airport-inflight-kitchen`:** `Comprehensive subsurface investigation and foundation capacity recommendations for landside inflight flight catering infrastructure at Lucknow Airport.` | Services: `Soil Investigation`, `Foundation Engineering`, `NABL Laboratory Testing` | Scope: `Soil boring and standard penetration testing`; `Chemical suitability testing of soil and groundwater`; `Safe bearing capacity determination for commercial structures`
9. **`deendayal-port-oil-jetty`:** `Geotechnical exploration at the backup area of Oil Jetty No. 07 and green hydrogen industrial land to support heavy liquid cargo storage tanks.` | Services: `Marine Geotechnical Investigation`, `Tidal Zone Drilling`, `Laboratory Mechanics of Marine Clays` | Scope: `Coastal borehole drilling in intertidal marine sediments`; `Piezometer installation and cyclic consolidation tests`; `Bearing capacity and ground improvement recommendations`
10. **`dp-world-township-cfs`:** `Geotechnical subsurface exploration and yard pavement bearing assessment for DP World's major container freight station and township development.` | Services: `Geotechnical Investigation`, `Heavy Duty Yard Subgrade Evaluation`, `Plate Load Testing` | Scope: `Extensive borehole grid for heavy container stacking yards`; `Cyclic plate load tests to evaluate subgrade resilient modulus`; `Pavement thickness design support`
11. **`khavda-200mw-hybrid-project`:** `Subsurface geotechnical investigation, hydrology drainage modeling, and in-situ field CBR testing for NTPC's 200MW wind-solar hybrid project in Khavda.` | Services: `Hydrology Study`, `Geotechnical Soil Investigation`, `Field CBR Tests for Road Corridors` | Scope: `Hydrological catchment analysis and flood level estimation`; `Boreholes for solar array inverters and transmission lines`; `In-situ field CBR and soil resistivity testing`
12. **`adani-thermal-power-plant`:** `Comprehensive non-destructive diagnostic evaluation and structural health assessment of operational power plant structures, boiler foundation rafts, and cooling systems.` | Services: `Ultrasonic Pulse Velocity (UPV)`, `Rebound Hammer Testing`, `Crack Depth Measurement`, `Condition Assessment & Integrity Review` | Scope: `UPV velocity mapping across heavy concrete pedestals`; `Surface hardness profiling with calibrated rebound hammers`; `Ultrasonic crack depth quantification`; `Detailed structural durability report and maintenance roadmap`
13. **`auda-elevated-corridor`:** `Non-destructive low-strain integrity testing and high-strain dynamic load testing for elevated flyover pier foundations on the 4 km Iscon corridor.` | Services: `Pile Integrity Testing (PIT)`, `High Strain Pile Dynamic Testing (PDA)`, `Quality Assurance Surveillance` | Scope: `100% PIT integrity testing on cast-in-situ foundation piles`; `Dynamic capacity testing using calibrated drop weights`; `Analysis of pile skin friction and end bearing mobilization`
14. **`mundra-petrochem-investigation`:** `Subsurface geotechnical investigation, rotary core drilling, ground improvement quality surveillance, and non-destructive testing for mega petrochemical refinery works.` | Services: `Geotechnical Investigation`, `Laboratory Testing of Collected Samples`, `Third Party Surveillance Testing`, `UPV & Crack Depth Measurement` | Scope: `Extensive deep rotary boring and continuous rock recovery`; `Ground improvement surveillance for stone column installations`; `Laboratory shear and consolidation testing`
15. **`iffco-kandla-pile-testing`:** `High-strain dynamic pile testing on foundation piles supporting heavy chemical storage tanks and process equipment in coastal Kandla.` | Services: `Pile Dynamic Load Testing (PDA Method)`, `CAPWAP Numerical Analysis` | Scope: `Dynamic monitoring of pile driving stresses and energy transfer`; `CAPWAP signal matching to evaluate ultimate pile bearing capacity`; `Skin friction and end-bearing resistance distribution analysis`; `Settlement behavior evaluation under high operational loads` | Challenge: `Heavy chemical bulk storage tanks and dynamic processing units required high-load pile foundations in coastal Kandla, where soft marine clays and high water tables presented settlement risks. Conventional static load tests would have caused multi-week scheduling delays and prohibitive reaction frame costs.` | Solution: `SIMCON deployed High Strain Dynamic Pile Load Testing (PDA Method) conforming to ASTM D4945-17 and IS 2911 (Part 4) using calibrated strain transducers and accelerometers with CAPWAP numerical analysis to determine ultimate resistance within 48 hours.` | Outcome: `Verified ultimate pile capacity exceeding design requirements with negligible permanent settlement under operational load, enabling immediate EPC foundation clearance and commissioning of storage facilities.`

### 10C. `src/data/careers.ts` — Job Responsibilities
- **Senior Geotechnical Engineer:** `Interpret borehole stratigraphy and in-situ test results`; `Perform bearing capacity, settlement, and lateral pile load calculations`; `Model deep excavations and diaphragm walls using PLAXIS 2D / LPILE`; `Review laboratory soil/rock test certificates and compile geotechnical reports`
- **Field Geophysicist:** `Conduct field data acquisition using multi-channel seismographs and resistivity meters`; `Process dispersion curves and inversion models using GeoGiga Seismic Pro and IGIS`; `Produce geological depth sections and shear-wave velocity profiles`; `Coordinate with client geotechnical teams on site`
- **Materials Testing Lead / Senior Chemist:** `Ensure adherence to ISO/IEC 17025:2017 and NABL audit documentation`; `Supervise tensile tests, Charpy impact, concrete durability tests (RCPT/RCMT)`; `Verify calibration of digital universal testing machines and load cells`; `Issue authorized test certificates within strict client turnaround times`
- **In-Situ Field Testing Engineer:** `Setup reaction frames, hydraulic jacks, load cells, and electronic displacement transducers`; `Execute high strain pile dynamic testing (PDA) and low strain integrity tests (PIT)`; `Record field parameters under strict safety standards`; `Daily progress reporting and client coordination`

### 10D. `src/data/insights.ts` — Full Article Body Paragraphs & Takeaways
1. **`seismic-site-classification-masw`:**
   - Para 1: `Seismic hazard mitigation along high-speed transit corridors requires precise determination of average shear-wave velocity in the upper 30 meters (Vs30). Traditional crosshole and downhole methods require multiple cased boreholes, making continuous alignment profiling costly and slow.`
   - Para 2: `Multichannel Analysis of Surface Waves (MASW) records high-frequency Rayleigh wave dispersion using geophone arrays. Inversion of the dispersion curve produces 2D depth profiles of shear modulus (Gmax) and stiffness variations.`
   - Para 3: `By integrating MASW with targeted confirmatory boreholes, engineering teams achieve high-resolution seismic site categorization (Classes A through E per IS 1893 and Eurocode 8) while cutting mobilization turnaround times significantly.`
   - Takeaways: `Continuous non-invasive profiling minimizes ground disturbance in urban right-of-ways.`; `Accurate shear wave velocity (Vs) directly calibrates dynamic soil-structure interaction.`; `Complies with seismic design guidelines for high-speed rail viaducts and bridges.`
2. **`pile-load-testing-kentledge-vs-dynamic`:**
   - Para 1: `Validating deep pile capacity is critical before structural load transfer. Static load testing via kentledge or reaction anchors provides the classical benchmark load-settlement curve according to IS 2911 (Part 4).`
   - Para 2: `However, for high-capacity piles exceeding 1,500 tonnes, assembling kentledge frames presents substantial safety and logistical constraints on congested sites. High Strain Dynamic Pile Testing (PDA) offers an established alternative.`
   - Para 3: `Dynamic testing uses a drop weight and accelerometer/strain transducer pairs mounted near the pile head. By recording strain and acceleration during impact, wave equation analysis and CAPWAP signal matching determine mobilized end bearing, shaft friction distribution, and structural integrity in a fraction of the time.`
   - Takeaways: `Static testing provides definitive benchmark settlement behavior for initial test piles.`; `Dynamic testing (PDA) enables high-throughput verification on 5-10% of working piles.`; `CAPWAP analysis clearly delineates skin friction distribution versus end-bearing resistance.`
3. **`nabl-iso-17025-testing-integrity`:**
   - Para 1: `Quality assurance in modern infrastructure depends entirely on the veracity of test data. A test certificate is only as credible as the equipment calibration, environmental controls, and procedural rigor of the testing facility.`
   - Para 2: `Accreditation under ISO/IEC 17025:2017 by NABL requires laboratories to validate test methods, participate in inter-laboratory proficiency testing, maintain measurement uncertainty budgets, and ensure full calibration traceability to national standards (NPL).`
   - Para 3: `At SIMCON, our facilities in Gandhidham (TC-5077), Ahmedabad (TC-9050), and Lucknow (NABL-13273) operate under strict digitalized sample tracking, eliminating manual transcription errors and ensuring indisputable legal credibility.`
   - Takeaways: `Traceability to national standards ensures test results withstand third-party audits.`; `Standardized measurement uncertainty budgets quantify reliability in concrete and steel tests.`; `Essential for empanelment with NHAI, RVNL, MES, and major transit authorities.`

### 10E. `src/pages/Legal.tsx` — Key Verbatim Legal Text
- **Privacy Policy (7 sections):**
  - *1. Information We Collect:* `We collect information voluntarily submitted through our website forms, direct corporate email correspondence, WhatsApp business messaging, and formal procurement channels. This includes:` — **Contact & Identity Data:** `Name, professional title, corporate affiliation, official email address, phone number, and physical office location.` | **Project & Tender Inquiries:** `Structural specifications, anticipated exploration borehole counts, testing parameter matrices, geotechnical bid references, and site location coordinates.` | **Career Submissions:** `Curriculum vitae (CV), educational credentials, work experience records, engineering certifications, and portfolio materials submitted for employment evaluation.` | **Technical Server Telemetry:** `Anonymized technical server logs, including browser user agent, IP address for security firewall routing, timestamp, and accessed resource paths.`
  - *2. Engineering Test Data Confidentiality & Non-Disclosure:* `Core Professional Commitment: Borehole logs, stratum stratification data, rock core recovery photos, laboratory compressive strength curves, chemical test results, and structural integrity findings generated under contract remain the strictly confidential intellectual property of the respective commissioning client.` / `SIMCON Technology Pvt. Ltd. does not sell, license, rent, barter, or distribute client technical records, geotechnical maps, or site exploration data to third parties, competitors, or external data brokers under any circumstances.`
  - *3. Purpose & Legal Basis for Processing:* `Evaluating technical feasibility and preparing formal commercial quotations for geotechnical exploration and laboratory testing.`; `Executing project contracts, dispatching mobilization teams, and coordinating field drilling schedules.`; `Issuing verified NABL-accredited laboratory test reports and engineering advisory certificates.`; `Fulfilling statutory pre-qualification compliance for institutional EPC tenders (NHAI, RVNL, MES, CPWD, State Metros).`; `Recruiting qualified civil engineers, geologists, laboratory technicians, and non-destructive testing specialists.`
  - *4. Data Security & Storage Safeguards:* `We maintain enterprise-grade physical, technical, and administrative controls to protect information against unauthorized access, alteration, disclosure, or destruction. Digital communications across simcon.co.in are encrypted using modern Transport Layer Security (TLS 1.3/HTTPS). Stored laboratory data and client documents are hosted on access-controlled servers with role-based authentication and routine audit logging.`
  - *5. Data Retention Protocols:* **General Commercial Enquiries:** `Retained for a maximum of 36 months to support follow-up engineering consultations, after which records are archived or anonymized.` | **Accredited Test Reports & Calibration Logs:** `Retained in accordance with ISO/IEC 17025 standards and NABL regulatory mandatory retention periods (typically minimum 5 years) for technical traceability and audit verification.` | **Career Applications:** `Unselected candidate profiles are securely purged after 12 months unless explicit consent is granted for future talent pool consideration.`
  - *6. Your Legal Rights:* **Right to Access:** `Request confirmation and copies of personal data held about you.` | **Right to Rectification:** `Request correction of inaccurate or incomplete corporate records.` | **Right to Erasure:** `Request deletion of your personal data where retention is no longer legally mandated.` | **Withdrawal of Consent:** `Withdraw authorization for non-statutory communication channels at any time.`
  - *7. Grievance Officer & Contact Information:* `Attn: Grievance Redressal Officer — Legal & Compliance` | `Entity: SIMCON Technology Pvt. Ltd.` | `Email: info@simcon.co.in` | `Phone: +91 90999 81808` | `Corporate Headquarters: Plot 52, Ward 6 (Industrial), Gandhidham, Kachchh, Gujarat 370201`
- **Terms & Conditions (7 sections):**
  - *Disclaimer:* `Technical papers, parameter tables, test descriptions, and case summaries on this website are published for general informational and commercial pre-qualification purposes. Site-specific foundation design, bearing capacity calculation, pile depth sizing, and ground stabilization require formal geotechnical investigation, laboratory validation, and certified engineering reports signed by registered professionals under written contract.`
  - *1. Acceptance & Scope of Terms:* `By accessing, browsing, or utilizing the web portal of SIMCON Technology Pvt. Ltd. (simcon.co.in), you acknowledge that you have read, understood, and agreed to be legally bound by these Terms and Conditions and our Privacy Policy. If you do not accept these terms, you should immediately discontinue the use of this portal.`
  - *2. Proprietary Technical Content & Intellectual Property:* `All digital assets hosted on this domain—including but not limited to photographic project documentation, high-resolution test apparatus photography, NABL accreditation certificate previews, structural health graphs, geological inversion sections, company trademarks, logos, and technical copywriting—are the exclusive intellectual property of SIMCON Technology Pvt. Ltd.` / `No portion of this website may be copied, reproduced, deep-linked, framed, re-hosted, scraped via automated bots, or distributed for commercial competition without express prior written authorization from our board of directors.`
  - *3. NABL Accredited Scope & Test Standard Representation:* `Testing parameter descriptions reference established Indian (IS), International (ASTM), British (BS), and IRC standards (e.g., IS 2720, IS 1892, IS 2131, ASTM D4945). Specific tests and parameter limits are governed by the formal scope granted to our respective accredited testing facilities (TC-5077 Gandhidham, TC-9050 Ahmedabad, TC-13273 Lucknow). Clients are encouraged to verify current valid scopes through the official NABL portal before tendering.`
  - *4. Permitted Use & Conduct:* `You may view, print, and download technical service brochures and accreditation summaries solely for legitimate procurement, bidding, and contractor evaluation.`; `You agree not to disrupt, compromise, or conduct penetration vulnerability scans on this web infrastructure without prior written authorization.`; `You agree not to transmit false inquiries, impersonate authority representatives, or upload malicious payloads via contact forms.`
  - *5. Tender Pre-Qualification & Third-Party Materials:* `Empanelment mentions and project client logos (such as NHAI, RVNL, MES, Adani, L&T, Indian Railways) demonstrate verified contractor project histories. All third-party trademarks and corporate emblems remain the property of their respective statutory bodies or corporations.`
  - *6. Limitation of Liability:* `To the maximum extent permitted by applicable Indian law, SIMCON Technology Pvt. Ltd., its directors, engineers, and employees shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from the use of, or inability to use, this website, or any reliance placed upon unverified informational snippets on the portal.`
  - *7. Governing Law & Jurisdiction:* `These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any legal disputes or claims arising out of the use of this website shall be subject to the exclusive jurisdiction of the competent courts in Gandhidham (Kachchh) or Ahmedabad, Gujarat, India.`
- **Cookie Policy (4 sections):**
  - *Guarantee:* `SIMCON Technology Pvt. Ltd. respects visitor privacy. We do not deploy third-party advertising cookies, cross-site tracking pixels, or commercial data exchange trackers on this corporate engineering portal.`
  - *1. What Are Cookies & Web Storage?:* `Cookies are small alphanumeric text files stored on your computer or mobile device by websites you visit. They are widely used to facilitate website operation, improve responsiveness, and remember preferences across sessions. Modern web browsers also provide local storage and session storage mechanisms for client-side state management.`
  - *2. Cookies We Utilize:* **Essential Technical & Functional Cookies (Strictly Necessary):** `These lightweight tokens are necessary for core site performance. They remember active filter preferences in our Project Explorer, maintain mobile menu toggle states, handle smooth navigation transitions, and cache font loading to prevent layout shifts. They do not store personally identifiable records.` | **Performance & Diagnostic Telemetry:** `We may monitor aggregate, anonymous technical performance metrics (e.g., page load speeds, resource download times) to ensure high responsiveness across mobile and desktop connections throughout India.`
  - *3. Third-Party Embedded Content & Assets:* **Interactive Office Maps:** `Our nationwide lab map utilizes OpenStreetMap tiles rendered via the Leaflet library. OpenStreetMap may log anonymous IP requests for tile bandwidth serving.` | **Typography:** `Google Fonts CDN delivers modern typography assets (Plus Jakarta Sans) with minimal request logging for font caching.`
  - *4. How You Can Control or Disable Cookies:* `Chrome: Settings → Privacy & Security → Third-party cookies` | `Firefox: Options → Privacy & Security → Enhanced Tracking Protection` | `Safari: Preferences → Privacy → Block all cookies` | `Edge: Settings → Cookies & site permissions → Manage cookies`

---

## 11. Items Not Read / Excluded
- **`.env` values:** Intentionally not read or included (only variable name `VITE_GOOGLE_SCRIPT_URL` recorded).
- **`Website_Prototype.docx` (194,550 bytes):** Not read or converted (only `Small_Profile_Simcon.pdf` was requested for conversion).
- **`src/data/searchIndex.ts` (1,737 lines, 186 search-index records):** Routes and structure audited; full keyword arrays omitted as non-displayed search metadata.
- **`.git/` binary objects (`.git\objects\6b\1297d012...` at 511.87 MB, `.git\objects\24\e01ae262...` at 116.78 MB):** Sizes reported only; binary object contents not inspected.
- **`Small_Profile_Simcon.pdf` blurred/overlapping elements:** Documented with `[unclear]` tags inside `_handover/PROFILE_CONTENT.md`.
