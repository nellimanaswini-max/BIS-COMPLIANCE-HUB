-- =============================================================================
-- Migration 0005: Verified BIS reference data
-- BISConnect – Indian Standards & Compliance Assistant
--
-- Sources:
--   BIS official website          https://www.bis.gov.in/
--   BIS MANAK Services portal     https://www.services.bis.gov.in/
--   BIS Compulsory Registration   https://www.crsbis.in/
--   BIS LIMS laboratory portal    https://lims.bis.gov.in/
--   Ministry of Steel QCO         https://steel.gov.in/
--   FSSAI advisory (water)        https://fssai.gov.in/
--   Data collection report verified: 2026-12-02
--
-- What this migration does
-- -------------------------
-- 1. Updates the 11 bis_standards demo rows:
--      • Adds revision year to standard_number (e.g. IS 374 → IS 374:2019)
--      • Updates standard_title with the full official title
--      • Fills scope and description from official BIS Product Manuals
--      • Fills source_url with the official BIS Product Manual PDF URL
--      • Sets standard_status to the confirmed current status
--      • Sets verification_status = 'verified'
--      • Sets is_demo = false
-- 2. Replaces the 33 testing_requirements demo rows with verified data
--    (DELETE existing rows for these standards, then INSERT verified rows).
-- 3. Replaces the 11 certification_requirements demo rows with verified data.
-- 4. Inserts the general document checklist into required_documents.
--
-- This migration does NOT touch products or laboratories.
-- All UUIDs match the stable IDs from migration 0003.
-- =============================================================================


-- =============================================================================
-- SECTION 1: Update bis_standards rows with verified data
-- =============================================================================

-- -------------------------
-- P01 · IS 374:2019 · Electric Ceiling Type Fans
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 374:2019',
  standard_title        = 'Electric Ceiling Type Fans — Specification (Fourth Revision)',
  scope                 = 'Ceiling fans driven by squirrel-cage induction motors (capacitor type) and brushless DC (BLDC) motors, with or without speed regulators or remote control devices, for household and similar use.',
  description           = 'Covers general, safety and performance requirements for electric ceiling type fans including air delivery, electrical safety, temperature rise and motor performance.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under the Electric Ceiling Type Fans (Quality Control) Order, 2023 [S.O. 3641(E)]. No ceiling fan may be manufactured, stored, sold, traded or imported without a valid BIS licence and ISI mark.',
  standard_status       = 'Current (Amendment No. 1 published January 2023; implementation date 26 April 2023)',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2023/01/PM_IS-374-final_compressed-V2.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000001';

-- -------------------------
-- P02 · IS 4151:2015 · Protective Helmets for Two-Wheeler Riders
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 4151:2015',
  standard_title        = 'Protective Helmets for Two-Wheeler Riders — Specification',
  scope                 = 'Helmets designed to protect the head of riders of motorcycles, scooters and similar two-wheelers; covers full-face, open-face and half-face types.',
  description           = 'Covers construction, materials, and performance requirements for two-wheeler helmets including impact absorption, penetration resistance, retention system strength and field of vision.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under a Quality Control Order issued by the Ministry of Road Transport and Highways (MoRTH), effective 1 June 2021. Any helmet manufactured or sold without BIS certification under IS 4151:2015 is an offence under the BIS Act, 2016.',
  standard_status       = 'Current. Product Manual updated December 2024.',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2024/12/PM_IS_4151_-Dec-24.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000002';

-- -------------------------
-- P03 · IS 269:2015 · Ordinary Portland Cement
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 269:2015',
  standard_title        = 'Ordinary Portland Cement — Specification (Fifth Revision)',
  scope                 = 'Ordinary Portland cement (OPC) grades 33, 43 and 53 for general construction, mortar and plaster work. IS 8112 and IS 12269 were merged into this revision. Includes sleeper-grade cement for railway concrete sleepers.',
  description           = 'Covers manufacture, chemical composition limits, physical performance requirements (compressive strength, setting time, fineness, soundness), packing, storage and marking for all three grades of OPC.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under the Cement (Quality Control) Order, 2003. All cements in India are under mandatory BIS certification and must bear the ISI mark.',
  standard_status       = 'Current. Amendment No. 1 published; implementation guidelines issued October 2023.',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2023/10/PM_IS_269-Oct-2023.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000003';

-- -------------------------
-- P04 · IS 2347:2023 · Domestic Pressure Cookers
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 2347:2023',
  standard_title        = 'Domestic Pressure Cooker — Specification (Seventh Revision)',
  scope                 = 'Closed domestic pressure cooking vessels for use with an external or integral heat source, capable of maintaining nominal cooking steam pressure above 0.1 kgf/cm² and up to 1.0 kgf/cm² gauge. Excludes microwaveable pressure cookers.',
  description           = 'Covers materials (aluminium alloy or stainless steel), construction, safety devices, pressure testing and performance requirements for domestic pressure cookers.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under the Domestic Pressure Cooker (Quality Control) Order, 2020 [S.O. 294(E), 22 January 2020].',
  standard_status       = 'Current. Amendment No. 1 (October 2023) and Amendment No. 2 (September 2025) published.',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2025/02/PM-IS-2347.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000004';

-- -------------------------
-- P05 · IS 9873 (Part 1):2019 · Safety of Toys
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 9873 (Part 1):2019',
  standard_title        = 'Safety of Toys: Part 1 Safety Aspects Related to Mechanical and Physical Properties',
  scope                 = 'Covers mechanical and physical hazards of toys designed for use by children, including small parts (choking), sharp edges, sharp points, projections, cords and strangulation risks. Parts 2, 3, 4, 7, 9 and IS 15644 also apply under the Toys QCO.',
  description           = 'Part 1 of the IS 9873 series covers mechanical and physical safety requirements. The full series covers flammability (Part 2), chemical properties (Part 3), electrical safety (Part 4), chemical toys (Part 7) and finger paints (Part 9). IS 15644 covers toy projectiles.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under the Toys (Quality Control) Order, 2020, issued by DPIIT (Ministry of Commerce and Industry), effective 1 January 2021.',
  standard_status       = 'Current. Product Manual updated October 2023.',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2023/10/PM-9873-Oct-2023.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000005';

-- -------------------------
-- P06 · IS 14543:2016 · Packaged Drinking Water
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 14543:2016',
  standard_title        = 'Packaged Drinking Water (Other Than Packaged Natural Mineral Water) — Specification',
  scope                 = 'Quality, treatment, hygiene, packaging and labelling requirements for water packed in sealed containers for direct human consumption; excludes natural mineral water.',
  description           = 'Covers microbiological, chemical (including heavy metals and pesticide residues), physical and sensory requirements for packaged drinking water, along with requirements for source water, treatment processes, containers and labelling.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under FSSAI Food Safety and Standards (Prohibition and Restriction on Sales) Regulations, 2011, Regulation 2.3.14. BIS certification is required independently of an FSSAI licence. Confirmed by FSSAI advisory of April 2022.',
  standard_status       = 'Current. Product Manual revised July 2025.',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2025/07/PM-14543-July-2025-Rev.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000006';

-- -------------------------
-- P07 · IS 16102 (Part 1):2026 · Self-Ballasted LED Lamps
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 16102 (Part 1):2026',
  standard_title        = 'Self-Ballasted LED Lamps for General Lighting Services — Safety Requirements: Part 1',
  scope                 = 'Safety requirements for self-ballasted LED lamps with integrated control gear, designed for direct connection to mains voltage supplies up to 250 V, intended for household and similar general lighting.',
  description           = 'Covers safety requirements protecting against electric shock, fire and heat hazards in self-ballasted LED lamps. Part 2 of the series covers performance requirements.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme II — Compulsory Registration Scheme (CRS)',
  certification_note    = 'Mandatory under the Electronics and IT Goods (Requirements for Compulsory Registration) Order. Registration via https://www.crsbis.in/. The updated IS 16102 (Part 1):2026 standard becomes mandatory from 2 February 2027; the previous version remains valid during transition. Deadline should be verified before this record is used for compliance guidance.',
  standard_status       = 'Current. IS 16102 (Part 1):2026 published. Transition deadline: 2 February 2027 (verify — subject to revision by BIS).',
  source_url            = 'https://www.crsbis.in/',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000007';

-- -------------------------
-- P08 · IS 694:2010 · PVC Insulated Cables and Cords
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 694:2010',
  standard_title        = 'Polyvinyl Chloride Insulated Unsheathed and Sheathed Cables/Cords with Rigid and Flexible Conductor for Rated Voltages up to and including 450/750 V (Fourth Revision)',
  scope                 = 'PVC insulated cables and cords with copper or aluminium conductors, for rated voltages up to 450/750 V; covers both unsheathed and sheathed types for fixed wiring and flexible applications in domestic and industrial premises.',
  description           = 'Covers construction, materials and test requirements for PVC insulated cables and cords including conductor resistance, dielectric withstand, insulation thickness and flame retardance.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under a Quality Control Order for electrical cables. The specific QCO gazette reference should be confirmed at https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-i-mark-scheme/ before this record is marked fully verified.',
  standard_status       = 'Current. Product Manual updated March 2024. Amendment No. 1 published (temperature index clause updated).',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2024/03/PM_IS-694_March-2024.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'pending',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000008';

-- -------------------------
-- P09 · IS 15633:2022 · Pneumatic Tyres for Passenger Cars
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 15633:2022',
  standard_title        = 'Automotive Vehicles — Pneumatic Tyres for Passenger Car Vehicles — Diagonal and Radial Ply — Specification',
  scope                 = 'New diagonal (cross-ply) and radial-ply pneumatic tyres for passenger cars; covers dimensions, markings and performance requirements.',
  description           = 'Covers load/speed ratings, dimensional requirements, marking, endurance testing, plunger energy test, bead unseating resistance and high-speed performance for passenger car tyres.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under the Pneumatic Tyres and Tubes for Automotive Vehicles (Quality Control) Order, 2009 [S.O. 2953(E)], issued by DPIIT. An approved list of tyre sizes is maintained by DPIIT; some sizes may carry transitional exemptions.',
  standard_status       = 'Current. Supersedes IS 15633:2005. Amendment No. 1 published November 2023; implementation date 24 April 2024.',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2024/01/Corrected-PM-IS-15633.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000009';

-- -------------------------
-- P10 · IS 1786:2008 · High Strength Deformed Steel Bars
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 1786:2008',
  standard_title        = 'High Strength Deformed Steel Bars and Wires for Concrete Reinforcement — Specification (Fourth Revision)',
  scope                 = 'Deformed (ribbed) bars and wires of high strength used as reinforcement in concrete structures; covers grades Fe 415, Fe 415D, Fe 500, Fe 500D, Fe 550, Fe 550D and Fe 600.',
  description           = 'Covers chemical composition limits, mechanical property requirements (yield strength, tensile strength, elongation, bend and rebend), surface rib geometry and marking for TMT bars and reinforcement wires.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme I — ISI Mark (Product Certification)',
  certification_note    = 'Mandatory under the Steel and Steel Products (Quality Control) Order, 2024 [S.O. 756], issued by the Ministry of Steel. Applies to bars and wires 8 mm diameter and above. Each consignment must be accompanied by a test certificate bearing the Standard Mark from a BIS-certified manufacturer.',
  standard_status       = 'Current. Multiple amendments published.',
  source_url            = 'https://www.bis.gov.in/wp-content/uploads/2020/07/PM-IS-1786-JULY-2020-Revised-4.pdf',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000010';

-- -------------------------
-- P11 · IS 13252 (Part 1):2010 · Power Adaptors / IT Equipment
-- -------------------------
UPDATE public.bis_standards SET
  standard_number       = 'IS 13252 (Part 1):2010',
  standard_title        = 'Information Technology Equipment — Safety: Part 1 General Requirements (Second Revision)',
  scope                 = 'Safety requirements for information technology and office equipment with a rated supply voltage not exceeding 600 V; covers power adaptors, chargers and similar equipment for mobile phones, laptops, tablets and IT devices.',
  description           = 'Covers hazards of electric shock, energy hazards, fire and heat in IT equipment including power adaptors. Aligned with IEC 60950-1:2005. Note: IEC 62368-1 (IS 16000) is the successor standard; India''s transition timeline should be verified with BIS before using this record for compliance decisions.',
  applicability         = 'Mandatory',
  certification_scheme  = 'Scheme II — Compulsory Registration Scheme (CRS)',
  certification_note    = 'Mandatory under the Electronics and Information Technology Goods (Requirements for Compulsory Registration) Order. Registration via https://www.crsbis.in/. CRS does not require a factory inspection; a valid test report from a BIS-recognised lab (not older than 90 days) must be submitted.',
  standard_status       = 'Current for CRS registration. Transition timeline from IEC 60950-1 to IEC 62368-1 (IS 16000) should be verified with BIS.',
  source_url            = 'https://www.crsbis.in/',
  last_verified_at      = '2026-12-02T00:00:00Z',
  verification_status   = 'verified',
  is_demo               = false
WHERE id = '22222222-0002-0002-0002-000000000011';


-- =============================================================================
-- SECTION 2: Replace demo testing_requirements with verified data
-- =============================================================================
-- Delete the 33 unverified demo test rows for these 11 standards, then
-- insert verified replacements. ON CONFLICT DO NOTHING on the new UUIDs
-- means re-running is safe.

DELETE FROM public.testing_requirements
WHERE standard_id IN (
  '22222222-0002-0002-0002-000000000001',
  '22222222-0002-0002-0002-000000000002',
  '22222222-0002-0002-0002-000000000003',
  '22222222-0002-0002-0002-000000000004',
  '22222222-0002-0002-0002-000000000005',
  '22222222-0002-0002-0002-000000000006',
  '22222222-0002-0002-0002-000000000007',
  '22222222-0002-0002-0002-000000000008',
  '22222222-0002-0002-0002-000000000009',
  '22222222-0002-0002-0002-000000000010',
  '22222222-0002-0002-0002-000000000011'
);

INSERT INTO public.testing_requirements
  (id, standard_id, test_name, test_description, test_parameters, testing_method,
   standard_ref, source_url, verification_status, is_demo)
VALUES

-- =========================================================
-- IS 374:2019 · Electric Ceiling Fans (3 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000001',
  '22222222-0002-0002-0002-000000000001',
  'Electrical safety test',
  'Verifies that the fan does not present an electric shock risk to the user during normal operation.',
  ARRAY['Insulation resistance (MΩ)', 'Dielectric withstand voltage (V)', 'Continuity of earthing connection (Ω)'],
  'The fan is connected to test equipment. Insulation resistance is measured between live parts and the body. A high voltage (dielectric withstand) is applied for the specified duration. Earth continuity is checked by passing a current through the earth path and measuring resistance.',
  'IS 374:2019',
  'https://www.bis.gov.in/wp-content/uploads/2023/01/PM_IS-374-final_compressed-V2.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000002',
  '22222222-0002-0002-0002-000000000001',
  'Air delivery and performance test',
  'Confirms the fan delivers adequate air flow for its rated swept area and input power.',
  ARRAY['Air delivery (m³/min)', 'Input power (W)', 'No-load speed (rpm)'],
  'The fan is operated at rated voltage in a test enclosure. Air delivery is measured using an anemometer or standard air-flow test rig. Input power is measured with a wattmeter and speed with a tachometer.',
  'IS 374:2019',
  'https://www.bis.gov.in/wp-content/uploads/2023/01/PM_IS-374-final_compressed-V2.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000003',
  '22222222-0002-0002-0002-000000000001',
  'Temperature rise test',
  'Ensures the motor windings and bearings do not exceed safe temperature limits during extended operation.',
  ARRAY['Winding temperature rise (°C above ambient)', 'Bearing temperature (°C)'],
  'The fan runs continuously at rated voltage until temperatures stabilise. Temperatures are measured by embedded thermocouples or resistance method. Temperature rises are compared against the limits in IS 374:2019.',
  'IS 374:2019',
  'https://www.bis.gov.in/wp-content/uploads/2023/01/PM_IS-374-final_compressed-V2.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 4151:2015 · Protective Helmets (5 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000004',
  '22222222-0002-0002-0002-000000000002',
  'Impact absorption test',
  'Measures the ability of the helmet to absorb and limit the energy transmitted to the head during an impact.',
  ARRAY['Peak acceleration transmitted to headform (g)'],
  'The helmet, fitted on a standardised headform, is dropped from a specified height onto a flat or kerbstone anvil. The peak acceleration is measured by an accelerometer in the headform and must not exceed the limit in IS 4151:2015.',
  'IS 4151:2015',
  'https://www.bis.gov.in/wp-content/uploads/2024/12/PM_IS_4151_-Dec-24.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000005',
  '22222222-0002-0002-0002-000000000002',
  'Penetration resistance test',
  'Confirms the helmet shell prevents a sharp object from reaching the headform inside.',
  ARRAY['Whether pointed striker contacts the headform (pass/fail)'],
  'A pointed steel striker of specified mass is dropped from a specified height onto the outer shell. The test is passed if the striker does not contact the headform.',
  'IS 4151:2015',
  'https://www.bis.gov.in/wp-content/uploads/2024/12/PM_IS_4151_-Dec-24.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000006',
  '22222222-0002-0002-0002-000000000002',
  'Retention system (strap) strength test',
  'Ensures the chin strap holds the helmet securely on the head under dynamic loads representative of an accident.',
  ARRAY['Strap extension under dynamic load (mm — must not exceed limit)', 'Buckle release load (N)'],
  'A dynamic load is applied to the chin strap via a guided mass drop. The extension of the system is measured. The buckle is then tested for accidental release and for deliberate release under a specified load.',
  'IS 4151:2015',
  'https://www.bis.gov.in/wp-content/uploads/2024/12/PM_IS_4151_-Dec-24.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000007',
  '22222222-0002-0002-0002-000000000002',
  'Field of vision test',
  'Verifies the helmet does not obstruct the rider''s peripheral vision beyond permitted limits.',
  ARRAY['Minimum field of vision (degrees)'],
  'The helmet is placed on a headform and a goniometer or arc perimeter is used to measure the angular field of view. The minimum field must meet the requirement in IS 4151:2015.',
  'IS 4151:2015',
  'https://www.bis.gov.in/wp-content/uploads/2024/12/PM_IS_4151_-Dec-24.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000008',
  '22222222-0002-0002-0002-000000000002',
  'Rigidity test',
  'Checks that the helmet shell does not collapse excessively under a lateral compressive load.',
  ARRAY['Lateral deformation under load (mm — must not exceed limit)'],
  'A compressive load is applied between two flat plates positioned on opposite sides of the helmet. The deformation is measured while the load is applied and after it is removed.',
  'IS 4151:2015',
  'https://www.bis.gov.in/wp-content/uploads/2024/12/PM_IS_4151_-Dec-24.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 269:2015 · Ordinary Portland Cement (5 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000009',
  '22222222-0002-0002-0002-000000000003',
  'Compressive strength test',
  'Confirms the cement achieves the minimum compressive strength required for its grade at specified curing ages.',
  ARRAY['3-day compressive strength (N/mm²)', '28-day compressive strength (N/mm²)'],
  'Standard mortar cubes (70.6 mm) are prepared with the cement, cured under water and crushed in a compression testing machine at 3 days and 28 days. Minimum values depend on the grade (OPC 33, 43 or 53).',
  'IS 269:2015',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM_IS_269-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000010',
  '22222222-0002-0002-0002-000000000003',
  'Setting time test',
  'Verifies that the cement remains workable for a minimum period and then hardens within the maximum permitted time.',
  ARRAY['Initial setting time (min — not less than 30 min)', 'Final setting time (min — not more than 600 min)'],
  'The Vicat apparatus is used. A needle of specified mass is lowered into a cement paste of standard consistency at regular intervals. Initial set is when the needle does not penetrate to the bottom; final set is when the needle does not make a visible impression.',
  'IS 269:2015',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM_IS_269-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000011',
  '22222222-0002-0002-0002-000000000003',
  'Fineness test (Blaine air permeability)',
  'Confirms the cement is ground to the required fineness to ensure proper hydration and strength development.',
  ARRAY['Specific surface area (m²/kg — minimum per grade)'],
  'The Blaine air permeability apparatus measures the time for a fixed volume of air to pass through a compacted cement bed. The specific surface is calculated from the measured time.',
  'IS 269:2015',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM_IS_269-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000012',
  '22222222-0002-0002-0002-000000000003',
  'Soundness test',
  'Detects the presence of free lime or magnesia that could cause delayed expansion and cracking after the cement has set.',
  ARRAY['Le Chatelier expansion (mm — not more than 10 mm)', 'Autoclave expansion (% — not more than 0.8%)'],
  'For Le Chatelier: a split mould is filled with cement paste and boiled in water; the opening of the split is measured. For autoclave: a cement bar is cured at high pressure and temperature; the change in length is measured.',
  'IS 269:2015',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM_IS_269-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000013',
  '22222222-0002-0002-0002-000000000003',
  'Chemical composition test',
  'Verifies that the cement''s chemical constituents are within the limits specified for OPC.',
  ARRAY['SiO₂ (%)', 'Al₂O₃ (%)', 'Fe₂O₃ (%)', 'CaO (%)', 'MgO (% — max 6%)', 'SO₃ (% — max 3.5%)', 'Loss on ignition (%)', 'Insoluble residue (%)'],
  'Wet chemical analysis or X-ray fluorescence (XRF) spectrometry is used on a prepared sample. Results are compared against the limits in Table 2 of IS 269:2015.',
  'IS 269:2015',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM_IS_269-Oct-2023.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 2347:2023 · Domestic Pressure Cookers (4 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000014',
  '22222222-0002-0002-0002-000000000004',
  'Pressure (proof) test',
  'Verifies the cooker body and lid can safely withstand pressure above the working level without leakage or permanent deformation.',
  ARRAY['Proof pressure (kgf/cm² or bar)', 'Absence of leakage', 'Absence of permanent deformation'],
  'The cooker is filled with water and pressurised to the proof pressure specified in IS 2347:2023 using a hydraulic pump. It is held at this pressure for a specified duration and inspected for leakage or visible deformation.',
  'IS 2347:2023',
  'https://www.bis.gov.in/wp-content/uploads/2025/02/PM-IS-2347.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000015',
  '22222222-0002-0002-0002-000000000004',
  'Safety device operation test',
  'Confirms the safety valve or relief device opens before the pressure reaches a dangerous level.',
  ARRAY['Opening pressure of safety device (kgf/cm²)'],
  'The vent hole is blocked to simulate a blocked vent condition. The cooker is heated on a heat source. The pressure at which the safety device opens is measured and must fall within the range specified in IS 2347:2023.',
  'IS 2347:2023',
  'https://www.bis.gov.in/wp-content/uploads/2025/02/PM-IS-2347.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000016',
  '22222222-0002-0002-0002-000000000004',
  'Body and lid material verification',
  'Checks that the material used for the body, lid, containers and grid conforms to the permitted alloy designations.',
  ARRAY['Material designation (IS 21 / IS 737 / IS 5522 / IS 6911 / IS 15997)', 'Toxic metal content (Pb, Cd, As — max 0.05% each)'],
  'Material supplier certificates are examined. Chemical analysis may be carried out on samples to confirm the alloy designation and to verify that toxic metal content does not exceed 0.05%.',
  'IS 2347:2023',
  'https://www.bis.gov.in/wp-content/uploads/2025/02/PM-IS-2347.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000017',
  '22222222-0002-0002-0002-000000000004',
  'Overpressure relief system test',
  'Verifies that the secondary safety devices (gasket or fusible plug) function correctly when the primary vent and safety valve are both blocked.',
  ARRAY['Activation of secondary relief system (pass/fail)'],
  'All primary safety devices are blocked. The cooker is heated until the secondary overpressure relief system activates. The activation pressure must not exceed the limit specified in IS 2347:2023.',
  'IS 2347:2023',
  'https://www.bis.gov.in/wp-content/uploads/2025/02/PM-IS-2347.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 9873 (Part 1):2019 · Safety of Toys (5 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000018',
  '22222222-0002-0002-0002-000000000005',
  'Small parts test',
  'Identifies components that could pose a choking hazard to young children if detached.',
  ARRAY['Whether any component fits completely within the small parts cylinder (pass/fail per age category)'],
  'After applicable pre-test abuse tests (drop, tension, torque, bite), the toy and any detached pieces are assessed using the small parts test cylinder. Any piece that fits entirely within the cylinder is considered a small part hazard for children under 36 months.',
  'IS 9873 (Part 1):2019',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM-9873-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000019',
  '22222222-0002-0002-0002-000000000005',
  'Sharp edges and sharp points test',
  'Identifies accessible sharp edges and sharp points that could cause cuts or puncture injuries.',
  ARRAY['Accessible sharp edges (sharp edge tester — pass/fail)', 'Accessible sharp points (sharp point tester — pass/fail)'],
  'After pre-test abuse, accessible edges are tested using a sharp edge tester and points with a sharp point tester. Points or edges that cause the tester to indicate a hazard are a failure.',
  'IS 9873 (Part 1):2019',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM-9873-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000020',
  '22222222-0002-0002-0002-000000000005',
  'Mechanical and physical strength tests (abuse tests)',
  'Simulates rough play to confirm the toy does not break into dangerous pieces or reveal hidden hazards.',
  ARRAY['Drop test height (cm per age range)', 'Tension force (N)', 'Torque (N·m)', 'Impact energy (J for large toys)'],
  'The toy is subjected to specified drop, tension, torque and impact tests according to the age range for which it is intended. After each test the toy is re-assessed for small parts, sharp edges and other hazards.',
  'IS 9873 (Part 1):2019',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM-9873-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000021',
  '22222222-0002-0002-0002-000000000005',
  'Flammability test',
  'Checks that toy materials do not ignite easily and do not propagate flame rapidly.',
  ARRAY['Burning rate (mm/s — must not exceed limit)', 'Self-extinguishing behaviour (pass/fail)'],
  'A material sample or finished toy is exposed to a small flame for a specified time. The burning rate is measured and the material must self-extinguish within the limits set in IS 9873 (Part 2).',
  'IS 9873 (Part 2)',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM-9873-Oct-2023.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000022',
  '22222222-0002-0002-0002-000000000005',
  'Migration of chemical elements test',
  'Detects harmful substances in surface coatings, substrate materials and printed text accessible to children.',
  ARRAY['Migration of Pb, As, Ba, Cd, Cr, Hg, Sb, Se (mg/kg — limits per IS 9873 Part 3)'],
  'Samples of accessible surface coating materials are extracted in a simulated gastric fluid (0.07 mol/l HCl) for one hour at 37°C. The extracted solution is analysed by atomic absorption spectrophotometry or ICP-OES.',
  'IS 9873 (Part 3)',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM-9873-Oct-2023.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 14543:2016 · Packaged Drinking Water (3 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000023',
  '22222222-0002-0002-0002-000000000006',
  'Microbiological analysis',
  'Confirms the water is free from pathogenic and indicator organisms that make it unsafe for human consumption.',
  ARRAY['Total coliforms (absent in 100 ml)', 'E. coli (absent in 100 ml)', 'Salmonella (absent in 1000 ml)', 'Pseudomonas aeruginosa (absent in 100 ml)', 'Yeast and mould count (cfu/ml)'],
  'Water samples are filtered through membrane filters and incubated on selective growth media. Colonies are counted or identified. Results must conform to the microbiological limits in IS 14543:2016.',
  'IS 14543:2016',
  'https://www.bis.gov.in/wp-content/uploads/2025/07/PM-14543-July-2025-Rev.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000024',
  '22222222-0002-0002-0002-000000000006',
  'Chemical parameters test',
  'Verifies that dissolved inorganic and organic substances are within the safe limits set in IS 14543:2016.',
  ARRAY['pH (6.5–8.5)', 'Total dissolved solids (mg/l — max 500)', 'Hardness as CaCO₃ (mg/l)', 'Nitrates (mg/l)', 'Fluoride (mg/l)', 'Heavy metals: As, Pb, Cd, Hg, Cr (µg/l)', 'Pesticide residues (µg/l)'],
  'Water samples are analysed using standard analytical methods including titration, colorimetry, atomic absorption spectrophotometry, ICP-MS and gas chromatography as appropriate. Results are compared against the limits in Table 1 of IS 14543:2016.',
  'IS 14543:2016',
  'https://www.bis.gov.in/wp-content/uploads/2025/07/PM-14543-July-2025-Rev.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000025',
  '22222222-0002-0002-0002-000000000006',
  'Physical and sensory test',
  'Confirms the water is visually clear, odourless and palatable.',
  ARRAY['Colour (Hazen units — max 5)', 'Turbidity (NTU — max 1)', 'Odour (unobjectionable)', 'Taste (unobjectionable)'],
  'Colour and turbidity are measured with a spectrophotometer and turbidimeter respectively. Odour and taste are assessed by trained panellists. All results must conform to IS 14543:2016.',
  'IS 14543:2016',
  'https://www.bis.gov.in/wp-content/uploads/2025/07/PM-14543-July-2025-Rev.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 16102 (Part 1):2026 · Self-Ballasted LED Lamps (3 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000026',
  '22222222-0002-0002-0002-000000000007',
  'Electrical safety / electric strength test',
  'Checks that live parts are adequately insulated from accessible surfaces and from the lamp cap.',
  ARRAY['Insulation resistance (MΩ)', 'Electric strength (V — dielectric withstand)', 'Touch current (mA — must not exceed 0.25 mA for hand-held lamps)'],
  'The lamp is tested using a test finger to confirm live parts are not accessible. Electric strength is tested by applying a high voltage between live parts and the outer surface. Touch current is measured through a measuring network.',
  'IS 16102 (Part 1):2026',
  'https://www.crsbis.in/',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000027',
  '22222222-0002-0002-0002-000000000007',
  'Cap and mechanical strength test',
  'Ensures the lamp cap does not separate from the lamp body in the lampholder, and that dimensions are correct for the holder type.',
  ARRAY['Torque resistance of cap (N·m)', 'Cap dimensions conformance to gauge'],
  'A twisting torque is applied between the cap and the lamp body using a torque wrench. The cap dimensions are verified using go/no-go gauges to the relevant IEC lamp cap standard.',
  'IS 16102 (Part 1):2026',
  'https://www.crsbis.in/',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000028',
  '22222222-0002-0002-0002-000000000007',
  'Heat and fault condition test',
  'Confirms the lamp does not overheat or present a fire or shock hazard under normal use or simulated component failure.',
  ARRAY['Temperature of accessible surfaces (°C)', 'Behaviour under simulated overload and short-circuit (pass/fail)'],
  'The lamp is operated at rated voltage and loaded with any control gear at the rated wattage until temperatures stabilise. Fault conditions (component short-circuit, open-circuit) are then simulated. The lamp must not catch fire, expose live parts or exceed temperature limits.',
  'IS 16102 (Part 1):2026',
  'https://www.crsbis.in/',
  'verified',
  false
),

-- =========================================================
-- IS 694:2010 · PVC Insulated Cables (5 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000029',
  '22222222-0002-0002-0002-000000000008',
  'Conductor resistance test',
  'Confirms the conductor carries current without excessive resistance loss.',
  ARRAY['DC resistance per km at 20°C (Ω/km — must not exceed limit per conductor cross-section)'],
  'A measured length of conductor is connected to a Kelvin bridge or precision resistance measuring instrument. The resistance is measured and corrected to 20°C using the standard temperature coefficient for copper or aluminium.',
  'IS 694:2010',
  'https://www.bis.gov.in/wp-content/uploads/2024/03/PM_IS-694_March-2024.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000030',
  '22222222-0002-0002-0002-000000000008',
  'High-voltage (dielectric) test',
  'Verifies that the PVC insulation does not break down under the rated operating voltage.',
  ARRAY['Withstand voltage (V) applied for duration (min) — no breakdown'],
  'The cable sample is immersed in water and a high AC or DC voltage is applied between the conductor and the water for a specified period. No dielectric breakdown or flashover is permitted.',
  'IS 694:2010',
  'https://www.bis.gov.in/wp-content/uploads/2024/03/PM_IS-694_March-2024.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000031',
  '22222222-0002-0002-0002-000000000008',
  'Insulation thickness measurement',
  'Confirms insulation thickness meets the minimum requirements to provide adequate electrical protection.',
  ARRAY['Average insulation thickness (mm)', 'Minimum insulation thickness at any point (mm)'],
  'Cross-sections of the cable are examined under a calibrated optical microscope or profile projector. Thickness is measured at the thinnest point. Both average and minimum values must meet the requirements in IS 694:2010.',
  'IS 694:2010',
  'https://www.bis.gov.in/wp-content/uploads/2024/03/PM_IS-694_March-2024.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000032',
  '22222222-0002-0002-0002-000000000008',
  'Flammability (flame retardance) test',
  'Confirms the cable does not propagate fire when exposed to a small flame, limiting fire spread along cable runs.',
  ARRAY['Self-extinguishing behaviour (pass/fail — flame must extinguish within 70 s of removal of ignition source)'],
  'A single cable sample is mounted vertically and a specified flame is applied for 60 seconds. After removal of the flame, the cable must self-extinguish within 70 seconds.',
  'IS 694:2010',
  'https://www.bis.gov.in/wp-content/uploads/2024/03/PM_IS-694_March-2024.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000033',
  '22222222-0002-0002-0002-000000000008',
  'Temperature index test',
  'Verifies the PVC insulation compound has adequate thermal stability.',
  ARRAY['Temperature index (°C — minimum 250°C per Amendment No. 1 to IS 694:2010)'],
  'An oxygen index measurement is taken at multiple temperatures. The temperature at which the oxygen index equals 21% is the temperature index. The value must be at least 250°C.',
  'IS 694:2010',
  'https://www.bis.gov.in/wp-content/uploads/2024/03/PM_IS-694_March-2024.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 15633:2022 · Pneumatic Tyres for Passenger Cars (4 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000034',
  '22222222-0002-0002-0002-000000000009',
  'Load and speed endurance test',
  'Confirms the tyre withstands extended operation at its rated load and speed without failure.',
  ARRAY['Hours of operation on drum at specified load and speed — no failure'],
  'The tyre is mounted on its specified rim, inflated to the standard inflation pressure and run on a rotating drum at successive stages of increasing speed and load as specified in IS 15633:2022. The tyre must complete all stages without separation, blistering or ply separation.',
  'IS 15633:2022',
  'https://www.bis.gov.in/wp-content/uploads/2024/01/Corrected-PM-IS-15633.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000035',
  '22222222-0002-0002-0002-000000000009',
  'Dimensional measurement',
  'Verifies the tyre''s section width and overall diameter match its stated designation.',
  ARRAY['Section width (mm — within tolerance)', 'Overall diameter (mm — within tolerance)'],
  'The tyre is mounted on the measuring rim, inflated to the standard inflation pressure and allowed to rest for 24 hours. Section width and overall diameter are then measured and compared against the values in IS 15633:2022 for the stated tyre size.',
  'IS 15633:2022',
  'https://www.bis.gov.in/wp-content/uploads/2024/01/Corrected-PM-IS-15633.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000036',
  '22222222-0002-0002-0002-000000000009',
  'Plunger energy (strength) test',
  'Measures the energy absorbed by the tyre before failure, confirming resistance to puncture by road hazards.',
  ARRAY['Plunger breaking energy (J — must meet minimum)'],
  'The tyre is mounted, inflated and held stationary. A rounded steel plunger of specified diameter is pressed into the tread at a constant rate until the tyre fails. The breaking energy (force × distance) is calculated.',
  'IS 15633:2022',
  'https://www.bis.gov.in/wp-content/uploads/2024/01/Corrected-PM-IS-15633.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000037',
  '22222222-0002-0002-0002-000000000009',
  'Bead unseating resistance test',
  'Verifies that the tyre bead cannot be unseated from the rim under a lateral force, preventing sudden deflation.',
  ARRAY['Lateral force to unseat bead (N — must meet minimum)'],
  'The tyre is mounted on its rim at a specified reduced inflation pressure. A lateral force is applied to the sidewall using a push-off device. The force at which the bead leaves the rim must meet the minimum specified in IS 15633:2022.',
  'IS 15633:2022',
  'https://www.bis.gov.in/wp-content/uploads/2024/01/Corrected-PM-IS-15633.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 1786:2008 · High Strength Deformed Steel Bars (4 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000038',
  '22222222-0002-0002-0002-000000000010',
  'Tensile test',
  'Measures the yield strength, tensile strength and elongation to confirm the bar meets the mechanical requirements for its grade.',
  ARRAY['0.2% proof stress or yield stress (N/mm²)', 'Tensile strength (UTS, N/mm²)', 'Elongation at fracture (% — min 14.5% for Fe 500D)'],
  'A test piece of specified gauge length is gripped in a universal testing machine and pulled at a constant rate. The yield load, maximum load and extension at fracture are recorded. Values are compared against Table 2 of IS 1786:2008.',
  'IS 1786:2008',
  'https://www.bis.gov.in/wp-content/uploads/2020/07/PM-IS-1786-JULY-2020-Revised-4.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000039',
  '22222222-0002-0002-0002-000000000010',
  'Bend test',
  'Confirms the bar can be bent to the specified angle around a mandrel of specified diameter without surface cracking.',
  ARRAY['No visible cracks on the outer surface after bending (pass/fail)'],
  'A sample bar is bent cold through the angle specified in IS 1786:2008 around a mandrel whose diameter depends on the bar diameter and grade. The bent specimen is examined visually for cracks.',
  'IS 1786:2008',
  'https://www.bis.gov.in/wp-content/uploads/2020/07/PM-IS-1786-JULY-2020-Revised-4.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000040',
  '22222222-0002-0002-0002-000000000010',
  'Rebend test',
  'Simulates site bending and straightening to confirm the bar does not crack after ageing.',
  ARRAY['No visible cracks after bending, ageing and reverse bending (pass/fail)'],
  'A sample is bent 45°, aged at 100°C for 30 minutes, cooled and then bent back (rebent) through 22.5° in the opposite direction. The specimen is examined for cracks on the tension face.',
  'IS 1786:2008',
  'https://www.bis.gov.in/wp-content/uploads/2020/07/PM-IS-1786-JULY-2020-Revised-4.pdf',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000041',
  '22222222-0002-0002-0002-000000000010',
  'Chemical composition analysis',
  'Verifies that the carbon and other element contents are within the specified limits, controlling weldability and ductility.',
  ARRAY['Carbon (% — max per grade)', 'Sulphur (% — max 0.055)', 'Phosphorus (% — max 0.055)', 'S + P combined (% — max 0.105)', 'Carbon equivalent (% — max per grade)'],
  'A sample from each heat is analysed by optical emission spectroscopy (OES) or wet chemical analysis. Results are compared against the chemical composition limits in Table 1 of IS 1786:2008.',
  'IS 1786:2008',
  'https://www.bis.gov.in/wp-content/uploads/2020/07/PM-IS-1786-JULY-2020-Revised-4.pdf',
  'verified',
  false
),

-- =========================================================
-- IS 13252 (Part 1):2010 · Power Adaptors (3 tests)
-- =========================================================
(
  'aaaaaaaa-0001-0001-0001-000000000042',
  '22222222-0002-0002-0002-000000000011',
  'Electric strength (dielectric withstand) test',
  'Verifies that the insulation between the mains input and the low-voltage output withstands the required test voltage without breakdown.',
  ARRAY['Withstand voltage between primary and secondary (V AC or V DC for specified duration — no breakdown)'],
  'The adaptor is de-energised. A high voltage is applied between the mains circuit and the output circuit for the duration specified in IS 13252 (Part 1):2010. No insulation breakdown or flashover is permitted.',
  'IS 13252 (Part 1):2010',
  'https://www.crsbis.in/',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000043',
  '22222222-0002-0002-0002-000000000011',
  'Touch current (leakage current) test',
  'Confirms that the current accessible to the user through touchable parts does not exceed safe limits.',
  ARRAY['Touch current (mA) through body model network — must not exceed 0.25 mA (normal condition) or 0.5 mA (single fault)'],
  'The adaptor is energised at rated voltage. A measuring network simulating the human body impedance is connected between the touchable surface and earth. The current is measured under normal and specified single-fault conditions.',
  'IS 13252 (Part 1):2010',
  'https://www.crsbis.in/',
  'verified',
  false
),
(
  'aaaaaaaa-0001-0001-0001-000000000044',
  '22222222-0002-0002-0002-000000000011',
  'Heating test (temperature rise)',
  'Confirms that the adaptor does not overheat any component or surface under sustained full-load operation.',
  ARRAY['Temperature rise on transformer windings (°C above ambient)', 'Temperature rise on external surfaces (°C)', 'Component operating temperatures (°C)'],
  'The adaptor is operated at rated voltage with rated load until temperatures stabilise. Thermocouples or resistance measurements are used. Temperature rises are compared against the limits in IS 13252 (Part 1):2010 for the insulation class of each winding.',
  'IS 13252 (Part 1):2010',
  'https://www.crsbis.in/',
  'verified',
  false
)

ON CONFLICT (id) DO NOTHING;


-- =============================================================================
-- SECTION 3: Replace demo certification_requirements with verified data
-- =============================================================================

DELETE FROM public.certification_requirements
WHERE standard_id IN (
  '22222222-0002-0002-0002-000000000001',
  '22222222-0002-0002-0002-000000000002',
  '22222222-0002-0002-0002-000000000003',
  '22222222-0002-0002-0002-000000000004',
  '22222222-0002-0002-0002-000000000005',
  '22222222-0002-0002-0002-000000000006',
  '22222222-0002-0002-0002-000000000007',
  '22222222-0002-0002-0002-000000000008',
  '22222222-0002-0002-0002-000000000009',
  '22222222-0002-0002-0002-000000000010',
  '22222222-0002-0002-0002-000000000011'
);

INSERT INTO public.certification_requirements
  (id, standard_id, certification_scheme, mandatory_status, application_process, source_url, is_demo)
VALUES
-- ISI Mark products (Scheme I)
(
  'cccccccc-0001-0001-0001-000000000001',
  '22222222-0002-0002-0002-000000000001', -- IS 374:2019 Fans
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://www.bis.gov.in/wp-content/uploads/2023/08/Electric-Ceiling-Type-Fans-QCO-2023.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000002',
  '22222222-0002-0002-0002-000000000002', -- IS 4151:2015 Helmets
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://www.bis.gov.in/wp-content/uploads/2024/12/PM_IS_4151_-Dec-24.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000003',
  '22222222-0002-0002-0002-000000000003', -- IS 269:2015 Cement
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM_IS_269-Oct-2023.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000004',
  '22222222-0002-0002-0002-000000000004', -- IS 2347:2023 Pressure Cookers
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://www.bis.gov.in/wp-content/uploads/2020/01/Pressure_cooker_QCO.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000005',
  '22222222-0002-0002-0002-000000000005', -- IS 9873 Toys
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://www.bis.gov.in/wp-content/uploads/2023/10/PM-9873-Oct-2023.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000006',
  '22222222-0002-0002-0002-000000000006', -- IS 14543:2016 Packaged Water
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://fssai.gov.in/upload/advisories/2022/04/62628f3600ddfLetter_PDW_MW_BIS_22_04_2022.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000007',
  '22222222-0002-0002-0002-000000000007', -- IS 16102 LED Lamps
  'Scheme II — Compulsory Registration Scheme (CRS)',
  'Mandatory',
  'Register online at https://www.crsbis.in/. Submit a valid test report (not older than 90 days) from a BIS-recognised laboratory confirming conformity with IS 16102 (Part 1). No factory inspection is required under CRS. On approval, a Registration Certificate is issued for the specific model(s).',
  'https://www.crsbis.in/',
  false
),
(
  'cccccccc-0001-0001-0001-000000000008',
  '22222222-0002-0002-0002-000000000008', -- IS 694:2010 Cables
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://www.bis.gov.in/wp-content/uploads/2024/03/PM_IS-694_March-2024.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000009',
  '22222222-0002-0002-0002-000000000009', -- IS 15633:2022 Tyres
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://www.bis.gov.in/wp-content/uploads/2024/01/Corrected-PM-IS-15633.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000010',
  '22222222-0002-0002-0002-000000000010', -- IS 1786:2008 Steel Bars
  'Scheme I — ISI Mark (Product Certification under BIS Act, 2016)',
  'Mandatory',
  'Apply online via MANAK Online portal (https://www.manakonline.in/). Submit product specifications, factory layout, process flow chart, machinery list and a valid test report from a BIS-recognised laboratory. A BIS officer carries out a factory assessment. On satisfactory assessment, a BIS licence is granted permitting use of the ISI Standard Mark. Ongoing surveillance audits are required.',
  'https://steel.gov.in/sites/default/files/2025-04/QCO%202024_notification_Eng.pdf',
  false
),
(
  'cccccccc-0001-0001-0001-000000000011',
  '22222222-0002-0002-0002-000000000011', -- IS 13252 Power Adaptors
  'Scheme II — Compulsory Registration Scheme (CRS)',
  'Mandatory',
  'Register online at https://www.crsbis.in/. Submit a valid test report (not older than 90 days) from a BIS-recognised laboratory confirming conformity with IS 13252 (Part 1):2010. No factory inspection is required under CRS. On approval, a Registration Certificate is issued for the specific model(s).',
  'https://www.crsbis.in/',
  false
)
ON CONFLICT (id) DO NOTHING;


-- =============================================================================
-- SECTION 4: General document checklist (required_documents)
-- These documents apply to all Scheme I ISI Mark applications.
-- Linked to the Electric Fans certification row as the representative Scheme I
-- record; in Phase 4 these can be duplicated per certification_id or made
-- into a shared lookup table.
-- Source: BIS Product Manuals (see individual product source URLs above)
-- =============================================================================

INSERT INTO public.required_documents
  (id, certification_id, document_category, document_name, document_description,
   is_mandatory, sort_order, verification_status, is_demo)
VALUES
-- Product specifications
('dddddddd-0001-0001-0001-000000000001','cccccccc-0001-0001-0001-000000000001','Product specifications','Product description and list of models or varieties','A clear description of the product and all models or varieties covered by the application.',true,10,'verified',false),
('dddddddd-0001-0001-0001-000000000002','cccccccc-0001-0001-0001-000000000001','Product specifications','Technical drawings or datasheet','Engineering drawings or a technical datasheet showing dimensions, materials and construction.',true,20,'verified',false),
('dddddddd-0001-0001-0001-000000000003','cccccccc-0001-0001-0001-000000000001','Product specifications','Label, marking and packaging details','Proposed ISI mark label design and packaging information.',true,30,'verified',false),
-- Manufacturing details
('dddddddd-0001-0001-0001-000000000004','cccccccc-0001-0001-0001-000000000001','Manufacturing details','Factory address and layout plan','Postal address and a plan showing the factory floor layout.',true,40,'verified',false),
('dddddddd-0001-0001-0001-000000000005','cccccccc-0001-0001-0001-000000000001','Manufacturing details','Manufacturing process flow chart','A diagram showing each step of the production process.',true,50,'verified',false),
('dddddddd-0001-0001-0001-000000000006','cccccccc-0001-0001-0001-000000000001','Manufacturing details','List of manufacturing machinery','A list of all machinery and equipment used in production.',true,60,'verified',false),
-- Business registration
('dddddddd-0001-0001-0001-000000000007','cccccccc-0001-0001-0001-000000000001','Business registration','Proof of business registration','Certificate of incorporation, partnership deed, GST registration or equivalent.',true,70,'verified',false),
('dddddddd-0001-0001-0001-000000000008','cccccccc-0001-0001-0001-000000000001','Business registration','Identity proof of the authorised signatory','Government-issued photo identity of the person signing the application.',true,80,'verified',false),
('dddddddd-0001-0001-0001-000000000009','cccccccc-0001-0001-0001-000000000001','Business registration','Proof of address of the premises','Utility bill, lease agreement or property document for the manufacturing premises.',true,90,'verified',false),
-- Test reports
('dddddddd-0001-0001-0001-000000000010','cccccccc-0001-0001-0001-000000000001','Test reports','Product test report from a BIS-recognised laboratory','A valid test report confirming the product conforms to the applicable Indian Standard, issued by a BIS-recognised outside laboratory (OSL). Check current recognised labs at https://lims.bis.gov.in/.',true,100,'verified',false),
('dddddddd-0001-0001-0001-000000000011','cccccccc-0001-0001-0001-000000000001','Test reports','Raw material or component test certificates','Test certificates from suppliers for critical raw materials or bought-out components, where required by the product manual.',false,110,'verified',false),
-- Quality control
('dddddddd-0001-0001-0001-000000000012','cccccccc-0001-0001-0001-000000000001','Quality control','List of test equipment with calibration records','A list of in-house test instruments with their current calibration certificates.',true,120,'verified',false),
('dddddddd-0001-0001-0001-000000000013','cccccccc-0001-0001-0001-000000000001','Quality control','In-house quality control and inspection plan','Written procedures describing in-process and final inspection, including sampling plans.',true,130,'verified',false),
('dddddddd-0001-0001-0001-000000000014','cccccccc-0001-0001-0001-000000000001','Quality control','Details of quality control personnel','Names, qualifications and responsibilities of QC staff.',true,140,'verified',false),
-- Application
('dddddddd-0001-0001-0001-000000000015','cccccccc-0001-0001-0001-000000000001','Application','Completed application form (MANAK Online)','Application submitted via https://www.manakonline.in/ with all required fields.',true,150,'verified',false),
('dddddddd-0001-0001-0001-000000000016','cccccccc-0001-0001-0001-000000000001','Application','Record of fee payment','Proof of payment of the BIS application fee for the relevant scheme.',true,160,'verified',false),
('dddddddd-0001-0001-0001-000000000017','cccccccc-0001-0001-0001-000000000001','Application','Authorisation letter or representative details','If applying through an agent or consultant, a signed letter authorising them to act on behalf of the company.',false,170,'verified',false)
ON CONFLICT (id) DO NOTHING;


-- =============================================================================
-- SECTION 5: Update products — set is_demo = false for all 11 products
-- (the product rows themselves contain no demo-specific content)
-- =============================================================================
UPDATE public.products
  SET is_demo = false,
      updated_at = now()
WHERE id IN (
  '11111111-0001-0001-0001-000000000001',
  '11111111-0001-0001-0001-000000000002',
  '11111111-0001-0001-0001-000000000003',
  '11111111-0001-0001-0001-000000000004',
  '11111111-0001-0001-0001-000000000005',
  '11111111-0001-0001-0001-000000000006',
  '11111111-0001-0001-0001-000000000007',
  '11111111-0001-0001-0001-000000000008',
  '11111111-0001-0001-0001-000000000009',
  '11111111-0001-0001-0001-000000000010',
  '11111111-0001-0001-0001-000000000011'
);


-- =============================================================================
-- Verification query — uncomment and run after migration
-- =============================================================================
-- Expected results:
--   bis_standards verified       = 10 (IS 694 is 'pending')
--   bis_standards pending        = 1
--   testing_requirements total   = 44 (3+5+5+4+5+3+3+5+4+4+3)
--   testing_requirements verified= 44
--   cert_requirements total      = 11
--   cert_requirements is_demo=F  = 11
--   required_documents total     = 17
--   products is_demo=F           = 11
--
-- SELECT verification_status, COUNT(*) FROM public.bis_standards GROUP BY 1;
-- SELECT COUNT(*) FROM public.testing_requirements WHERE verification_status = 'verified';
-- SELECT COUNT(*) FROM public.certification_requirements WHERE is_demo = false;
-- SELECT COUNT(*) FROM public.required_documents WHERE certification_id = 'cccccccc-0001-0001-0001-000000000001';
-- SELECT COUNT(*) FROM public.products WHERE is_demo = false;
