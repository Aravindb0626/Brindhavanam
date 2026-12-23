# Brindhavanam Hostel Website (Chennai)

Production-ready, frontend-only Next.js (App Router) website for **Brindhavanam Hostel** across its three Chennai branches:
- **Brindhavanam Hostel – Vadapalani Branch 1** (Room-type hostel)
- **Brindhavanam Hostel – Vadapalani Branch 2** (Room-type hostel)
- **Brindhavanam Hostel – Ramapuram** (Flat-type hostel)

## Technology Stack

- **Next.js 16** (App Router, static generation + optional static export)
- **React 19** & **TypeScript** (`strict: true`)
- **Tailwind CSS v4** (centralized brand tokens in `src/app/globals.css` & `src/data/site.ts`)
- **Lucide React** icons
- **Framer Motion** (reduced-motion aware)
- **React Hook Form** + **Zod** validation
- **Next.js Metadata API** + JSON-LD (`Organization`, `WebSite`, `Hostel`/`LodgingBusiness`, `BreadcrumbList`, `Article`)

## Local Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Quality Checks & Production Build

```bash
# ESLint check
npm run lint

# TypeScript strict check
npx tsc --noEmit

# Standard Next.js production build (Vercel / Node)
npm run build
```

### Optional Static Export (`out/` directory)

To build a fully static HTML/CSS/JS export for static hosting (Cloudflare Pages, S3, Nginx, GitHub Pages, etc.):

- **PowerShell:**
  ```powershell
  $env:NEXT_STATIC_EXPORT="true"; npm run build
  ```
- **Bash / macOS / Linux:**
  ```bash
  NEXT_STATIC_EXPORT=true npm run build
  ```

This generates static HTML files for every route inside `out/`.

## Deployment to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel (framework preset: **Next.js**).
3. Add environment variables from `.env.example` in Vercel Project Settings (keep `NEXT_PUBLIC_ENABLE_INDEXING=false` until all business details are verified).
4. Deploy. Once the custom domain, contact numbers, and branch addresses are confirmed, set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ENABLE_INDEXING=true`, then redeploy.

## Customizing Business Data (Owner Checklist)

All business information is stored in typed static files under `src/data/` so UI components remain clean and reusable:

1. **General Contact, Domain, Analytics & Social Links (`src/data/site.ts`)**:
   - `domain`: Official website URL (or set `NEXT_PUBLIC_SITE_URL`).
   - `isProductionIndexingEnabled`: Flip to `true` only when domain, contact details, and branch data are verified.
   - `contact.phone`, `contact.phoneDisplay`, `contact.whatsappNumber`, `contact.whatsappDisplay`, `contact.email`, `contact.openingHours`.
   - `socialLinks`: Official Instagram, Facebook, and YouTube URLs.
   - `missionVisionDraft`: Review and finalize the draft Mission & Vision statements shown on `/about`.
   - `analytics`: Add `gaMeasurementId` and `googleSiteVerification` if using GA4 / Google Search Console.

2. **Branch Details (`src/data/branches.ts`)**:
   - For each branch (`vadapalani-1`, `vadapalani-2`, `ramapuram`):
     - Populate `address` (`line1`, `landmark`, `pincode`, and set `isConfigured: true`).
     - Add `phone` and `whatsappNumber` if branch-specific numbers differ from the main number.
     - Add `mapsUrl`, `mapsEmbedUrl`, and `coordinates` (`lat`, `lng`).
     - Confirm branch-specific `roomTypes` (`["single-sharing", "2-sharing", ...]` for Vadapalani Branch 1 / Branch 2) rather than leaving them unconfirmed.
     - Add verified `nearbyLocations` (metro stations, colleges, landmarks with distances).
     - Replace placeholder images (`isPlaceholder: true`) with genuine branch photos under `public/images/`.

3. **Room Configurations (`src/data/rooms.ts`)**:
   - Update `confirmedBranches` for each Vadapalani room tier once branch-level availability is verified.

4. **Confirmed Facilities (`src/data/facilities.ts`)**:
   - Set `confirmed: true` and list `branchIds` for every amenity offered by each branch (`wifi`, `furnished-rooms`, `drinking-water`, `laundry`, `housekeeping`, `security`, `cctv`, `parking`, `food`, `power-backup`).

5. **Photo Gallery (`src/data/gallery.ts` & `public/images/`)**:
   - Replace placeholder `.webp` images with real photographs (`hostel/`, `vadapalani-1/`, `vadapalani-2/`, `ramapuram/`).

6. **Blog Articles (`src/data/blogs.ts`)**:
   - Review the 6 draft articles, update `publishedDate`, and change `status: "draft"` to `status: "published"` once approved.

## SEO Launch Checklist

- [ ] Official production domain configured (`siteConfig.domain` / `NEXT_PUBLIC_SITE_URL`).
- [ ] Real phone, WhatsApp number, and email configured and tested.
- [ ] Exact branch street addresses, pincodes, coordinates, and Google Maps links verified for all 3 branches.
- [ ] Branch-specific room configurations and confirmed facilities updated.
- [ ] Genuine hostel photographs added and placeholder flags removed.
- [ ] Draft Mission/Vision and Blog articles reviewed and approved.
- [ ] `isProductionIndexingEnabled` set to `true` (`NEXT_PUBLIC_ENABLE_INDEXING=true`).
- [ ] Verify `/sitemap.xml` and `/robots.txt` return live domain and allow crawling.
- [ ] Submit `sitemap.xml` in Google Search Console and verify structured data with Rich Results Test.
