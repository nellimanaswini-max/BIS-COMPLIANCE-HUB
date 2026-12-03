-- =============================================================================
-- Migration 0001: Core reference tables
-- BISConnect – Indian Standards & Compliance Assistant
--
-- Run this in the Supabase SQL Editor (project → SQL Editor → New query).
-- Safe to re-run: every CREATE uses IF NOT EXISTS.
-- Do NOT run on a database that already has these tables unless you drop them first.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. products
--    One row per distinct product type tracked in BISConnect.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
  id                uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  product_slug      text        NOT NULL UNIQUE,          -- stable URL key, e.g. "electric-fans"
  product_name      text        NOT NULL,
  category_id       text        NOT NULL,                 -- matches CATEGORIES[].id on the frontend
  aliases           text[]      NOT NULL DEFAULT '{}',    -- alternate search terms
  description       text,
  summary           text,
  material_type     text,
  is_demo           boolean     NOT NULL DEFAULT true,    -- true = sample/demo row
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);

COMMENT ON COLUMN public.products.product_slug  IS 'Stable slug used as the route parameter (/products/:slug). Must match src/data/bis.ts product id values during migration.';
COMMENT ON COLUMN public.products.aliases       IS 'Array of alternate search terms shown in the frontend search index.';
COMMENT ON COLUMN public.products.is_demo       IS 'TRUE = demonstration/sample record. FALSE = verified, production-quality record.';

-- ---------------------------------------------------------------------------
-- 2. bis_standards
--    One row per Indian Standard associated with a product.
--    A product may have more than one standard (e.g. IS 9873 Part 1 + Part 2).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.bis_standards (
  id                    uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id            uuid        NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  standard_number       text        NOT NULL,              -- e.g. "IS 374"
  standard_title        text        NOT NULL,
  scope                 text,                              -- "applies_to" on the frontend
  description           text,
  applicability         text        CHECK (applicability IN ('Mandatory','Voluntary','Not specified')),
  certification_scheme  text,                              -- e.g. "ISI mark scheme"
  certification_note    text,
  standard_status       text        NOT NULL DEFAULT 'Not verified (demo record)',
  source_url            text        NOT NULL DEFAULT 'https://www.bis.gov.in/',
  last_verified_at      timestamptz,
  verification_status   text        NOT NULL DEFAULT 'unverified'
                                      CHECK (verification_status IN ('unverified','pending','verified')),
  is_demo               boolean     NOT NULL DEFAULT true,
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now()
);

COMMENT ON COLUMN public.bis_standards.standard_number      IS 'Official IS number, e.g. IS 374.';
COMMENT ON COLUMN public.bis_standards.scope                IS 'Describes what the standard applies to (maps to Standard.appliesTo in the frontend).';
COMMENT ON COLUMN public.bis_standards.applicability        IS 'Mandatory | Voluntary | Not specified — indicative only.';
COMMENT ON COLUMN public.bis_standards.verification_status  IS 'unverified = demo data; pending = under review; verified = confirmed against official BIS source.';

-- ---------------------------------------------------------------------------
-- 3. testing_requirements
--    One row per named test type within a standard.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testing_requirements (
  id               uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  standard_id      uuid        NOT NULL REFERENCES public.bis_standards(id) ON DELETE CASCADE,
  test_name        text        NOT NULL,
  test_description text,                   -- "purpose" on the frontend
  test_parameters  text[]      NOT NULL DEFAULT '{}',
  testing_method   text,                   -- "procedure" on the frontend
  standard_ref     text,                   -- e.g. "IS 374" — the standard this test cites
  source_url       text,
  is_demo          boolean     NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

COMMENT ON COLUMN public.testing_requirements.test_parameters IS 'Array of parameter names, e.g. {"Insulation resistance","High-voltage withstand"}.';
COMMENT ON COLUMN public.testing_requirements.testing_method  IS 'Plain-language procedure description shown to the user.';

-- ---------------------------------------------------------------------------
-- 4. certification_requirements
--    One row per certification pathway associated with a standard.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.certification_requirements (
  id                   uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  standard_id          uuid        NOT NULL REFERENCES public.bis_standards(id) ON DELETE CASCADE,
  certification_scheme text        NOT NULL,
  mandatory_status     text        NOT NULL DEFAULT 'Not specified'
                                     CHECK (mandatory_status IN ('Mandatory','Voluntary','Not specified')),
  application_process  text,
  source_url           text,
  is_demo              boolean     NOT NULL DEFAULT true,
  created_at           timestamptz NOT NULL DEFAULT now(),
  updated_at           timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- 5. required_documents
--    Documents a business must collect for a certification application.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.required_documents (
  id                   uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  certification_id     uuid        NOT NULL REFERENCES public.certification_requirements(id) ON DELETE CASCADE,
  document_category    text        NOT NULL,   -- "Product specifications", "Manufacturing details", etc.
  document_name        text        NOT NULL,
  document_description text,
  is_mandatory         boolean     NOT NULL DEFAULT true,
  sort_order           smallint    NOT NULL DEFAULT 0,
  is_demo              boolean     NOT NULL DEFAULT true,
  created_at           timestamptz NOT NULL DEFAULT now(),
  updated_at           timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- 6. laboratories
--    Sample laboratory records (all demo in Phase 2).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.laboratories (
  id                    uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  laboratory_name       text        NOT NULL,
  city                  text,
  state                 text,
  address               text,
  contact_information   text,
  testing_capabilities  text[]      NOT NULL DEFAULT '{}',
  source_url            text        NOT NULL DEFAULT 'https://www.bis.gov.in/',
  recognition_status    text        NOT NULL DEFAULT 'Not verified. Demo record, not a BIS-recognised laboratory listing.',
  verification_status   text        NOT NULL DEFAULT 'unverified'
                                      CHECK (verification_status IN ('unverified','pending','verified')),
  is_demo               boolean     NOT NULL DEFAULT true,
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- 7. laboratory_categories
--    Join table: which product categories a laboratory covers.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.laboratory_categories (
  laboratory_id  uuid  NOT NULL REFERENCES public.laboratories(id) ON DELETE CASCADE,
  category_id    text  NOT NULL,
  PRIMARY KEY (laboratory_id, category_id)
);

COMMENT ON TABLE public.laboratory_categories IS 'Maps laboratories to the product category IDs defined in the frontend CATEGORIES array.';

-- ---------------------------------------------------------------------------
-- 8. bookmarks
--    Per-user saved standards (requires Supabase Auth).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.bookmarks (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  standard_id uuid        NOT NULL REFERENCES public.bis_standards(id) ON DELETE CASCADE,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, standard_id)
);

-- ---------------------------------------------------------------------------
-- 9. search_history
--    Per-user search log (requires Supabase Auth).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.search_history (
  id           uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  search_query text        NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now()
);
