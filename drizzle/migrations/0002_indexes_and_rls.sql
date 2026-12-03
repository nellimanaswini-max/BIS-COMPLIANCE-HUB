-- =============================================================================
-- Migration 0002: Indexes and Row Level Security
-- BISConnect – Indian Standards & Compliance Assistant
--
-- Run AFTER migration 0001.
-- Safe to re-run: CREATE INDEX IF NOT EXISTS; policies use DROP IF EXISTS first.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- INDEXES
-- ---------------------------------------------------------------------------

-- products
CREATE INDEX IF NOT EXISTS idx_products_category_id    ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_product_slug   ON public.products(product_slug);

-- bis_standards
CREATE INDEX IF NOT EXISTS idx_bis_standards_product_id        ON public.bis_standards(product_id);
CREATE INDEX IF NOT EXISTS idx_bis_standards_standard_number   ON public.bis_standards(standard_number);
CREATE INDEX IF NOT EXISTS idx_bis_standards_verification      ON public.bis_standards(verification_status);

-- testing_requirements
CREATE INDEX IF NOT EXISTS idx_testing_req_standard_id  ON public.testing_requirements(standard_id);

-- certification_requirements
CREATE INDEX IF NOT EXISTS idx_cert_req_standard_id  ON public.certification_requirements(standard_id);

-- required_documents
CREATE INDEX IF NOT EXISTS idx_req_docs_certification_id  ON public.required_documents(certification_id);

-- laboratories
CREATE INDEX IF NOT EXISTS idx_laboratories_state  ON public.laboratories(state);
CREATE INDEX IF NOT EXISTS idx_laboratories_city   ON public.laboratories(city);

-- laboratory_categories
CREATE INDEX IF NOT EXISTS idx_lab_categories_category  ON public.laboratory_categories(category_id);

-- bookmarks
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id      ON public.bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_standard_id  ON public.bookmarks(standard_id);

-- search_history
CREATE INDEX IF NOT EXISTS idx_search_history_user_id  ON public.search_history(user_id);
CREATE INDEX IF NOT EXISTS idx_search_history_created  ON public.search_history(created_at DESC);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
-- Policy naming convention: "<table>_<who>_<action>"
-- ---------------------------------------------------------------------------

-- Enable RLS on every table
ALTER TABLE public.products                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bis_standards              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testing_requirements       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certification_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.required_documents         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.laboratories               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.laboratory_categories      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_history             ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------------------
-- Public reference data: anyone (anon or authenticated) can SELECT.
-- Only service_role (admin) can INSERT / UPDATE / DELETE.
-- ---------------------------------------------------------------------------

-- products
DROP POLICY IF EXISTS "products_public_read"  ON public.products;
CREATE POLICY "products_public_read"
  ON public.products FOR SELECT
  TO anon, authenticated
  USING (true);

-- bis_standards
DROP POLICY IF EXISTS "bis_standards_public_read"  ON public.bis_standards;
CREATE POLICY "bis_standards_public_read"
  ON public.bis_standards FOR SELECT
  TO anon, authenticated
  USING (true);

-- testing_requirements
DROP POLICY IF EXISTS "testing_req_public_read"  ON public.testing_requirements;
CREATE POLICY "testing_req_public_read"
  ON public.testing_requirements FOR SELECT
  TO anon, authenticated
  USING (true);

-- certification_requirements
DROP POLICY IF EXISTS "cert_req_public_read"  ON public.certification_requirements;
CREATE POLICY "cert_req_public_read"
  ON public.certification_requirements FOR SELECT
  TO anon, authenticated
  USING (true);

-- required_documents
DROP POLICY IF EXISTS "req_docs_public_read"  ON public.required_documents;
CREATE POLICY "req_docs_public_read"
  ON public.required_documents FOR SELECT
  TO anon, authenticated
  USING (true);

-- laboratories
DROP POLICY IF EXISTS "laboratories_public_read"  ON public.laboratories;
CREATE POLICY "laboratories_public_read"
  ON public.laboratories FOR SELECT
  TO anon, authenticated
  USING (true);

-- laboratory_categories
DROP POLICY IF EXISTS "lab_categories_public_read"  ON public.laboratory_categories;
CREATE POLICY "lab_categories_public_read"
  ON public.laboratory_categories FOR SELECT
  TO anon, authenticated
  USING (true);

-- ---------------------------------------------------------------------------
-- bookmarks: users own their own rows
-- ---------------------------------------------------------------------------

-- SELECT: own rows only
DROP POLICY IF EXISTS "bookmarks_own_read"  ON public.bookmarks;
CREATE POLICY "bookmarks_own_read"
  ON public.bookmarks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- INSERT: authenticated user inserts for themselves
DROP POLICY IF EXISTS "bookmarks_own_insert"  ON public.bookmarks;
CREATE POLICY "bookmarks_own_insert"
  ON public.bookmarks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- DELETE: own rows only
DROP POLICY IF EXISTS "bookmarks_own_delete"  ON public.bookmarks;
CREATE POLICY "bookmarks_own_delete"
  ON public.bookmarks FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- search_history: users own their own rows
-- ---------------------------------------------------------------------------

DROP POLICY IF EXISTS "search_history_own_read"  ON public.search_history;
CREATE POLICY "search_history_own_read"
  ON public.search_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "search_history_own_insert"  ON public.search_history;
CREATE POLICY "search_history_own_insert"
  ON public.search_history FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "search_history_own_delete"  ON public.search_history;
CREATE POLICY "search_history_own_delete"
  ON public.search_history FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- GRANTS
-- anon and authenticated can read public reference tables.
-- service_role retains full access by default (no grant needed).
-- ---------------------------------------------------------------------------

GRANT SELECT ON public.products                   TO anon, authenticated;
GRANT SELECT ON public.bis_standards              TO anon, authenticated;
GRANT SELECT ON public.testing_requirements       TO anon, authenticated;
GRANT SELECT ON public.certification_requirements TO anon, authenticated;
GRANT SELECT ON public.required_documents         TO anon, authenticated;
GRANT SELECT ON public.laboratories               TO anon, authenticated;
GRANT SELECT ON public.laboratory_categories      TO anon, authenticated;

GRANT SELECT, INSERT, DELETE ON public.bookmarks        TO authenticated;
GRANT SELECT, INSERT, DELETE ON public.search_history   TO authenticated;
