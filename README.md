# BISConnect – Indian Standards & Compliance Assistant

A web application that helps industries, MSMEs, startups, importers and consumers identify the correct Indian Standards (BIS) applicable to their products, understand testing requirements, navigate certification procedures and locate testing laboratories.

---

## Table of Contents

- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running Migrations](#running-migrations)
- [Pages and Modules](#pages-and-modules)
- [Data and Verification Policy](#data-and-verification-policy)
- [Development Scripts](#development-scripts)
- [Disclaimer](#disclaimer)

---

## Overview

BISConnect solves the problem of scattered BIS compliance information by bringing it together in one place. Users can search for a product, find the applicable Indian Standard (IS), understand testing requirements in plain language, follow step-by-step certification guidance and locate relevant testing laboratories.

The application was originally prototyped using [Lovable](https://lovable.dev) and subsequently extended through four development phases:

| Phase | Scope |
|---|---|
| Phase 1 | Frontend inspection and local dev environment setup |
| Phase 2 | Supabase PostgreSQL database design and schema |
| Phase 3 | Verified BIS reference data collection and insertion |
| Phase 4 | Full frontend–Supabase integration across all pages |

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 19 + TypeScript |
| Routing & SSR | TanStack Start (TanStack Router v1) |
| Styling | Tailwind CSS v4 |
| UI components | shadcn/ui + Radix UI primitives |
| Icons | Lucide React |
| Data fetching | TanStack Query v5 |
| Backend / database | Supabase (PostgreSQL) |
| PDF export | jsPDF |
| Build tool | Vite 8 |
| Package manager | npm (bun.lock present but Bun optional) |

---

## Features

- **Product Search** — full-text search across product names, aliases, IS numbers and standard titles; category filter; autocomplete suggestions
- **BIS Standards** — browse and filter all standards; IS number with revision year; verified/unverified badge; official BIS Product Manual links
- **Testing Requirements** — per-product test cards with test name, purpose, parameters and procedure; sourced from `testing_requirements` table
- **Certification Guidance** — 6-step assistant; mandatory/voluntary status from `certification_requirements`; application process text; QCO source links
- **Document Checklist** — interactive checklist from `required_documents` table; mandatory/optional labels; progress bar; localStorage tick state
- **Laboratory Finder** — filter by category, city/state or name; demo badge while real LIMS data is pending; links to official BIS LIMS portal
- **Product Comparison** — side-by-side comparison of standard, certification, tests and status for any two products
- **Bookmarks** — save/remove standards; localStorage for unauthenticated users; `bookmarks` DB table wired and RLS-protected for authenticated users
- **Dashboard** — live database counts (products, verified standards, tests, labs) via parallel Supabase count queries
- **PDF Export** — downloadable compliance summary including standard, certification, tests and document checklist
- **Feedback** — form writes directly to Supabase `feedback` table via a TanStack Start server function

---

## Project Structure

```
bisconnect-compliance-hub/
├── drizzle/
│   ├── migrations/
│   │   ├── 0000_create_feedback.sql       # Feedback table (Phase 1)
│   │   ├── 0001_create_core_tables.sql    # 9 reference tables (Phase 2)
│   │   ├── 0002_indexes_and_rls.sql       # Indexes + RLS policies (Phase 2)
│   │   ├── 0003_seed_demo_data.sql        # Demo seed rows (Phase 2)
│   │   ├── 0004_phase3_improvements.sql   # verification_status columns + standard_laboratories (Phase 3)
│   │   └── 0005_verified_bis_data.sql     # Verified BIS data: 44 tests, 11 cert records, 17 docs (Phase 3)
│   └── schema.ts
├── scripts/                               # Node.js DB verification scripts
│   ├── check-db.mjs
│   ├── verify-db.mjs
│   ├── test-search-standards.mjs
│   ├── test-testing-cert-docs.mjs
│   └── test-labs-compare-dashboard.mjs
├── src/
│   ├── components/
│   │   ├── badges.tsx                     # RecordBadge, VerifiedBadge, VerifyBadge, VerifiedStatBadge
│   │   ├── bookmark-button.tsx
│   │   ├── doc-checklist.tsx              # DB-backed checklist with static fallback
│   │   ├── download-summary-button.tsx
│   │   ├── product-card.tsx
│   │   ├── product-picker.tsx
│   │   ├── product-search.tsx
│   │   ├── site-header.tsx
│   │   ├── site-footer.tsx
│   │   └── ui/                            # shadcn/ui components
│   ├── data/
│   │   └── bis.ts                         # Static fallback data + type definitions
│   ├── integrations/
│   │   └── supabase/
│   │       ├── client.ts                  # Browser Supabase client
│   │       ├── client.server.ts           # Server-side admin client
│   │       ├── types.ts                   # Generated table types (all 9 tables)
│   │       └── auth-*.ts                  # Auth middleware and attacher
│   ├── lib/
│   │   ├── api-adapters.ts                # Supabase row → Product/Lab/Standard converters
│   │   ├── api.ts                         # Legacy Express API client (kept for VITE_API_URL fallback)
│   │   ├── app-store.ts                   # localStorage state (history, bookmarks, checklist)
│   │   ├── bis-queries.ts                 # All React Query hooks: useBisData, useCertificationReqs,
│   │   │                                  #   useDocumentItems, useDbStats, useDbBookmarks
│   │   ├── compliance-pdf.ts              # PDF generation
│   │   ├── feedback.functions.ts          # TanStack Start server function for feedback
│   │   └── search.ts                      # In-memory search over products array
│   └── routes/
│       ├── __root.tsx
│       ├── index.tsx                      # Home / landing page
│       ├── dashboard.tsx
│       ├── search.tsx
│       ├── standards.tsx
│       ├── testing.tsx
│       ├── certification.tsx
│       ├── checklist.tsx
│       ├── labs.tsx
│       ├── compare.tsx
│       ├── feedback.tsx
│       └── products.$productId.tsx
├── .env.example                           # Required environment variable names
├── .env                                   # Local secrets — never committed
└── vite.config.ts
```

---

## Database Schema

Ten tables in Supabase PostgreSQL public schema:

| Table | Purpose | Rows (current) |
|---|---|---|
| `products` | One row per product tracked | 11 |
| `bis_standards` | Indian Standards linked to products | 11 |
| `testing_requirements` | Individual tests per standard | 44 |
| `certification_requirements` | Certification pathway per standard | 11 |
| `required_documents` | Documents needed per certification | 17 |
| `laboratories` | Testing laboratory records | 8 (demo) |
| `laboratory_categories` | Lab ↔ product category join | 14 |
| `standard_laboratories` | Standard ↔ lab join (Phase 4+) | 0 (ready) |
| `bookmarks` | Per-user saved standards (requires auth) | — |
| `search_history` | Per-user search log (requires auth) | — |
| `feedback` | User feedback form submissions | — |

**Row Level Security** is enabled on all tables:
- Reference tables (`products`, `bis_standards`, etc.): public SELECT; INSERT/UPDATE/DELETE restricted to `service_role`
- `bookmarks` and `search_history`: authenticated users see only their own rows
- `feedback`: insert-only for `anon` and `authenticated` roles

---

## Getting Started

**Prerequisites:** Node.js ≥ 18, npm ≥ 9.

```sh
# Clone
git clone https://github.com/nellimanaswini-max/BIS-COMPLIANCE-HUB.git
cd BIS-COMPLIANCE-HUB

# Install dependencies
npm install --legacy-peer-deps

# Copy the environment variable template and fill in your Supabase credentials
cp .env.example .env

# Start the development server
npm run dev
```

The app runs at **http://localhost:8080**.

If Supabase credentials are absent or the database is unreachable, every page falls back gracefully to the sample data in `src/data/bis.ts`. No page will be blank.

---

## Environment Variables

Copy `.env.example` to `.env` and fill in the values from **Supabase Dashboard → Project Settings → API**.

```env
# Project URL — e.g. https://xyzxyzxyz.supabase.co
VITE_SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_URL=https://your-project-id.supabase.co

# Anon / publishable key — safe to expose in browser code
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
SUPABASE_PUBLISHABLE_KEY=your-anon-key

# Service role key — server-side only, never in VITE_ prefixed variables
# SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**Never commit `.env` to version control.** The `.gitignore` excludes it.

---

## Running Migrations

Migrations are plain SQL files. Run them in the **Supabase SQL Editor** (project → SQL Editor → New query) in numeric order:

```
0000_create_feedback.sql
0001_create_core_tables.sql
0002_indexes_and_rls.sql
0003_seed_demo_data.sql
0004_phase3_improvements.sql
0005_verified_bis_data.sql
```

Each file is idempotent (`IF NOT EXISTS`, `ON CONFLICT DO NOTHING`) — safe to re-run.

After running all migrations, verify row counts using the verification query at the bottom of `0003_seed_demo_data.sql`.

---

## Pages and Modules

| Route | Page | Supabase tables used |
|---|---|---|
| `/` | Home / Landing | — (static) |
| `/dashboard` | Dashboard | `products`, `bis_standards`, `testing_requirements`, `laboratories` (counts) |
| `/search` | Product Search | `products`, `bis_standards`, `testing_requirements` |
| `/standards` | Explore BIS Standards | `products`, `bis_standards` |
| `/products/:id` | Product Detail | `products`, `bis_standards`, `testing_requirements` |
| `/testing` | Testing Requirements | `products`, `bis_standards`, `testing_requirements` |
| `/certification` | Certification Assistant | `products`, `bis_standards`, `certification_requirements`, `required_documents` |
| `/checklist` | Document Checklist | `required_documents` |
| `/labs` | Laboratory Finder | `laboratories`, `laboratory_categories` |
| `/compare` | Product Comparison | `products`, `bis_standards` |
| `/feedback` | Feedback | `feedback` (write-only) |

---

## Data and Verification Policy

- All 11 products and 11 BIS standards in the database are sourced from official BIS Product Manuals (PDF) published at [bis.gov.in](https://www.bis.gov.in/).
- 10 of 11 standards carry `verification_status = 'verified'`; IS 694:2010 is `'pending'` pending gazette reference confirmation.
- 44 testing requirement rows and 17 document checklist rows are marked `verification_status = 'verified'`.
- 8 laboratory records are `is_demo = true` with placeholder addresses. Real lab data must be sourced from the [BIS LIMS portal](https://lims.bis.gov.in/).
- Records sourced from `src/data/bis.ts` (static fallback) are always shown with an orange "Demo data" badge.
- Records from the verified database are shown with a green "BIS reference" or "Verified BIS source" badge.
- No compliance information is invented. Missing fields are shown as "Not available", never inferred.

---

## Development Scripts

Verification scripts in `scripts/` require only Node.js and read credentials from `.env`:

```sh
# Check live row counts for all tables
node scripts/check-db.mjs

# Full post-insertion database verification (foreign keys, RLS, join chains)
node scripts/verify-db.mjs

# Phase 4 — Product Search & BIS Standards integration tests
node scripts/test-search-standards.mjs

# Phase 4 — Testing, Certification & Document Checklist tests
node scripts/test-testing-cert-docs.mjs

# Phase 4 — Labs, Bookmarks, Compare & Dashboard tests
node scripts/test-labs-compare-dashboard.mjs
```

---

## Available npm Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server at http://localhost:8080 |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Run Prettier |
| `npm test` | Run Vitest (single pass) |

---

## Disclaimer

> This platform is an informational assistance tool and is not an official BIS portal. Users must verify the latest standards, compulsory certification requirements, testing procedures and recognised laboratory details through official BIS sources before making any compliance decisions.
>
> Official BIS website: [bis.gov.in](https://www.bis.gov.in/)  
> Official BIS certification portal: [manakonline.in](https://www.manakonline.in/)  
> BIS laboratory directory: [lims.bis.gov.in](https://lims.bis.gov.in/)
