-- =============================================================================
-- Migration 0004: Phase 3 schema improvements
-- BISConnect – Indian Standards & Compliance Assistant
--
-- Non-destructive. Run in the Supabase SQL Editor AFTER migrations 0001–0003.
-- Every statement uses IF NOT EXISTS / IF EXISTS so the file is safe to re-run.
--
-- Changes
-- -------
-- A. Add verification_status to testing_requirements
-- B. Add verification_status to required_documents
-- C. Add standard_laboratories join table (standard ↔ lab precise link)
-- =============================================================================

-- ---------------------------------------------------------------------------
-- A. verification_status on testing_requirements
-- ---------------------------------------------------------------------------
ALTER TABLE public.testing_requirements
  ADD COLUMN IF NOT EXISTS verification_status text
    NOT NULL DEFAULT 'unverified'
    CHECK (verification_status IN ('unverified','pending','verified'));

COMMENT ON COLUMN public.testing_requirements.verification_status
  IS 'unverified = demo/unconfirmed data; pending = under review; verified = confirmed against official BIS source.';

-- Back-fill existing demo rows (they already carry is_demo = true)
UPDATE public.testing_requirements
  SET verification_status = 'unverified'
  WHERE verification_status IS DISTINCT FROM 'unverified';

-- ---------------------------------------------------------------------------
-- B. verification_status on required_documents
-- ---------------------------------------------------------------------------
ALTER TABLE public.required_documents
  ADD COLUMN IF NOT EXISTS verification_status text
    NOT NULL DEFAULT 'unverified'
    CHECK (verification_status IN ('unverified','pending','verified'));

COMMENT ON COLUMN public.required_documents.verification_status
  IS 'unverified = demo/unconfirmed data; pending = under review; verified = confirmed against official BIS source.';

UPDATE public.required_documents
  SET verification_status = 'unverified'
  WHERE verification_status IS DISTINCT FROM 'unverified';

-- ---------------------------------------------------------------------------
-- C. standard_laboratories join table
--    Links specific BIS standards to specific laboratories.
--    Coarser laboratory_categories join remains for category-level filtering.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.standard_laboratories (
  standard_id    uuid  NOT NULL REFERENCES public.bis_standards(id)  ON DELETE CASCADE,
  laboratory_id  uuid  NOT NULL REFERENCES public.laboratories(id)   ON DELETE CASCADE,
  PRIMARY KEY (standard_id, laboratory_id)
);

COMMENT ON TABLE public.standard_laboratories
  IS 'Links specific BIS standards to laboratories that are accredited or equipped to test them. More precise than laboratory_categories.';

CREATE INDEX IF NOT EXISTS idx_std_labs_standard    ON public.standard_laboratories(standard_id);
CREATE INDEX IF NOT EXISTS idx_std_labs_laboratory  ON public.standard_laboratories(laboratory_id);

-- RLS
ALTER TABLE public.standard_laboratories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "std_labs_public_read" ON public.standard_laboratories;
CREATE POLICY "std_labs_public_read"
  ON public.standard_laboratories FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON public.standard_laboratories TO anon, authenticated;

-- ---------------------------------------------------------------------------
-- Verification query (uncomment and run after migration to confirm)
-- ---------------------------------------------------------------------------
-- SELECT column_name, data_type
--   FROM information_schema.columns
--  WHERE table_schema = 'public'
--    AND table_name   = 'testing_requirements'
--    AND column_name  = 'verification_status';
--
-- SELECT column_name, data_type
--   FROM information_schema.columns
--  WHERE table_schema = 'public'
--    AND table_name   = 'required_documents'
--    AND column_name  = 'verification_status';
--
-- SELECT table_name
--   FROM information_schema.tables
--  WHERE table_schema = 'public'
--    AND table_name   = 'standard_laboratories';
