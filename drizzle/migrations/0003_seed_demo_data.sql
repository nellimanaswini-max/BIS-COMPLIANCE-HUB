-- =============================================================================
-- Migration 0003: Demonstration seed data
-- BISConnect – Indian Standards & Compliance Assistant
--
-- Run AFTER migrations 0001 and 0002.
--
-- IMPORTANT NOTICES
-- -----------------
-- • Every row inserted here is a DEMONSTRATION record (is_demo = true).
-- • Standard numbers, titles and descriptions are taken from the existing
--   frontend sample file (src/data/bis.ts). They have NOT been independently
--   verified against official BIS publications.
-- • verification_status = 'unverified' on all rows.
-- • Do NOT rely on these records for actual compliance decisions.
-- • Use stable UUIDs so the seed is idempotent (re-running will not duplicate).
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Use a DO block so we can reference variables and avoid duplicate inserts.
-- Each section is wrapped in ON CONFLICT DO NOTHING.
-- ---------------------------------------------------------------------------

-- ============================================================
-- PRODUCTS  (11 demo products from src/data/bis.ts)
-- ============================================================
INSERT INTO public.products
  (id, product_slug, product_name, category_id, aliases, summary, is_demo)
VALUES
  (
    '11111111-0001-0001-0001-000000000001',
    'electric-fans',
    'Electric Fans',
    'electrical',
    ARRAY['ceiling fan','fan','electric ceiling fan'],
    'Ceiling-type electric fans used in homes, offices and shops.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000002',
    'helmets',
    'Helmets',
    'ppe',
    ARRAY['two wheeler helmet','motorcycle helmet','protective helmet','bike helmet'],
    'Protective helmets worn by two-wheeler riders.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000003',
    'cement',
    'Cement',
    'construction',
    ARRAY['opc','ordinary portland cement','portland cement'],
    'Ordinary Portland cement used in general construction.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000004',
    'pressure-cookers',
    'Pressure Cookers',
    'household',
    ARRAY['domestic pressure cooker','cooker'],
    'Domestic pressure cookers used for home cooking.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000005',
    'toys',
    'Toys',
    'toys',
    ARRAY['toy','children toys','kids toys','soft toys'],
    'Toys and play items intended for children.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000006',
    'packaged-drinking-water',
    'Packaged Drinking Water',
    'food',
    ARRAY['bottled water','drinking water','water bottle','mineral water'],
    'Drinking water sold in sealed bottles, jars or pouches.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000007',
    'led-lamps',
    'LED Lamps',
    'electronics',
    ARRAY['led bulb','led light','bulb','self ballasted led lamp'],
    'Self-ballasted LED lamps (LED bulbs) for general lighting.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000008',
    'electrical-cables',
    'Electrical Cables',
    'electrical',
    ARRAY['pvc cable','wire','house wire','pvc insulated cable','cable'],
    'PVC insulated cables and wires used for house and building wiring.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000009',
    'automotive-tyres',
    'Automotive Tyres',
    'automotive',
    ARRAY['tyre','tire','car tyre','pneumatic tyre'],
    'Pneumatic tyres for passenger cars.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000010',
    'steel-bars',
    'Steel Reinforcement Bars',
    'construction',
    ARRAY['tmt bar','rebar','steel bar','tmt','reinforcement'],
    'Deformed steel bars used to reinforce concrete.',
    true
  ),
  (
    '11111111-0001-0001-0001-000000000011',
    'power-adaptors',
    'Power Adaptors',
    'electronics',
    ARRAY['charger','mobile charger','adapter','power adapter','laptop adaptor'],
    'Power adaptors and chargers for phones, laptops and IT equipment.',
    true
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- BIS_STANDARDS  (one per product, all demo)
-- ============================================================
INSERT INTO public.bis_standards
  (id, product_id, standard_number, standard_title, scope, description,
   applicability, certification_scheme, certification_note,
   standard_status, source_url, verification_status, is_demo)
VALUES
  -- Electric Fans – IS 374
  (
    '22222222-0002-0002-0002-000000000001',
    '11111111-0001-0001-0001-000000000001',
    'IS 374',
    'Electric ceiling type fans: Specification',
    'Ceiling fans for household and similar use.',
    'Covers general, safety and performance requirements for ceiling-type electric fans, such as air delivery and electrical safety.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Helmets – IS 4151
  (
    '22222222-0002-0002-0002-000000000002',
    '11111111-0001-0001-0001-000000000002',
    'IS 4151',
    'Protective helmets for two wheeler riders: Specification',
    'Helmets for riders of motorcycles, scooters and similar two wheelers.',
    'Covers construction, materials and performance requirements for helmets that protect a rider''s head in a crash.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Cement – IS 269
  (
    '22222222-0002-0002-0002-000000000003',
    '11111111-0001-0001-0001-000000000003',
    'IS 269',
    'Ordinary Portland cement: Specification',
    'Ordinary Portland cement for concrete, mortar and plaster work.',
    'Covers manufacture, chemical and physical requirements for ordinary Portland cement.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Pressure Cookers – IS 2347
  (
    '22222222-0002-0002-0002-000000000004',
    '11111111-0001-0001-0001-000000000004',
    'IS 2347',
    'Domestic pressure cookers: Specification',
    'Pressure cookers for domestic cooking.',
    'Covers materials, construction and safety requirements for pressure cookers used in homes.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Toys – IS 9873 (Part 1)
  (
    '22222222-0002-0002-0002-000000000005',
    '11111111-0001-0001-0001-000000000005',
    'IS 9873 (Part 1)',
    'Safety of toys: Safety aspects related to mechanical and physical properties',
    'Toys for children; other parts of IS 9873 may also apply.',
    'Covers physical and mechanical safety of toys, such as small parts, sharp edges and points. Other parts of the series cover flammability and chemical safety.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Packaged Drinking Water – IS 14543
  (
    '22222222-0002-0002-0002-000000000006',
    '11111111-0001-0001-0001-000000000006',
    'IS 14543',
    'Packaged drinking water (other than packaged natural mineral water): Specification',
    'Packaged drinking water other than natural mineral water.',
    'Covers quality, hygiene, packing and labelling requirements for packaged drinking water.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- LED Lamps – IS 16102 (Part 1)
  (
    '22222222-0002-0002-0002-000000000007',
    '11111111-0001-0001-0001-000000000007',
    'IS 16102 (Part 1)',
    'Self-ballasted LED lamps for general lighting services: Safety requirements',
    'LED bulbs for household and similar general lighting.',
    'Covers safety requirements for LED lamps with built-in control gear. Part 2 of the series covers performance.',
    'Mandatory',
    'Compulsory registration scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Electrical Cables – IS 694
  (
    '22222222-0002-0002-0002-000000000008',
    '11111111-0001-0001-0001-000000000008',
    'IS 694',
    'Polyvinyl chloride insulated unsheathed and sheathed cables/cords with rigid and flexible conductor for rated voltages up to and including 450/750 V',
    'PVC insulated wires and cables for domestic and industrial wiring.',
    'Covers construction, materials and tests for PVC insulated cables and cords used in low-voltage wiring.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Automotive Tyres – IS 15633
  (
    '22222222-0002-0002-0002-000000000009',
    '11111111-0001-0001-0001-000000000009',
    'IS 15633',
    'Automotive vehicles: Pneumatic tyres for passenger car vehicles: Diagonal and radial ply: Specification',
    'New pneumatic tyres for passenger cars.',
    'Covers dimensions, markings and performance requirements for passenger car tyres.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Steel Reinforcement Bars – IS 1786
  (
    '22222222-0002-0002-0002-000000000010',
    '11111111-0001-0001-0001-000000000010',
    'IS 1786',
    'High strength deformed steel bars and wires for concrete reinforcement: Specification',
    'Deformed steel bars and wires for reinforced concrete.',
    'Covers chemical composition, strength and surface pattern requirements for reinforcement bars.',
    'Mandatory',
    'Product certification (ISI mark) scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  ),
  -- Power Adaptors – IS 13252 (Part 1)
  (
    '22222222-0002-0002-0002-000000000011',
    '11111111-0001-0001-0001-000000000011',
    'IS 13252 (Part 1)',
    'Information technology equipment: Safety: General requirements',
    'Adaptors and chargers used with IT and communication equipment.',
    'Covers safety requirements for information technology equipment, including power adaptors, against shock, fire and heat hazards.',
    'Mandatory',
    'Compulsory registration scheme: indicative',
    'Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.',
    'Not verified (demo record)',
    'https://www.bis.gov.in/',
    'unverified',
    true
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- TESTING_REQUIREMENTS  (3 tests per product = 33 rows)
-- ============================================================
INSERT INTO public.testing_requirements
  (id, standard_id, test_name, test_description, test_parameters, testing_method, standard_ref, is_demo)
VALUES
  -- Electric Fans
  ('33333333-0001-0001-0001-000000000001','22222222-0002-0002-0002-000000000001','Electrical safety test','Checks that the fan cannot give an electric shock in normal use.',ARRAY['Insulation resistance','High-voltage withstand','Earthing continuity'],'The fan is connected to test equipment that applies a high voltage and measures any current leaking to the body.','IS 374',true),
  ('33333333-0001-0001-0001-000000000002','22222222-0002-0002-0002-000000000001','Air delivery and performance test','Confirms the fan moves enough air for its size and power.',ARRAY['Air delivery','Power input','Rotational speed'],'The fan runs in a test chamber at rated voltage while air flow, speed and power use are measured.','IS 374',true),
  ('33333333-0001-0001-0001-000000000003','22222222-0002-0002-0002-000000000001','Temperature rise test','Makes sure the motor does not overheat during long use.',ARRAY['Winding temperature','Bearing temperature'],'The fan is run continuously until temperatures settle, then the rise above room temperature is recorded.','IS 374',true),
  -- Helmets
  ('33333333-0001-0001-0001-000000000004','22222222-0002-0002-0002-000000000002','Impact absorption test','Checks how well the helmet cushions the head during a hit.',ARRAY['Peak force or acceleration passed to the headform'],'A helmet fitted on a model head is dropped onto a hard anvil and the shock reaching the head is measured.','IS 4151',true),
  ('33333333-0001-0001-0001-000000000005','22222222-0002-0002-0002-000000000002','Retention system (strap) test','Makes sure the helmet stays on the head in an accident.',ARRAY['Strap strength','Strap stretch','Buckle hold'],'A load is applied to the chin strap and its stretch and holding ability are checked.','IS 4151',true),
  ('33333333-0001-0001-0001-000000000006','22222222-0002-0002-0002-000000000002','Penetration resistance test','Confirms sharp objects cannot pierce the shell and reach the head.',ARRAY['Shell penetration by a pointed striker'],'A pointed weight is dropped on the shell to see whether it touches the model head inside.','IS 4151',true),
  -- Cement
  ('33333333-0001-0001-0001-000000000007','22222222-0002-0002-0002-000000000003','Compressive strength test','Shows how much load hardened cement can carry.',ARRAY['Strength of mortar cubes at set curing ages'],'Cement mortar cubes are cast, cured in water and crushed in a machine after fixed numbers of days.','IS 269',true),
  ('33333333-0001-0001-0001-000000000008','22222222-0002-0002-0002-000000000003','Setting time test','Checks the cement stays workable long enough and then hardens in time.',ARRAY['Initial setting time','Final setting time'],'A needle is lowered into cement paste at intervals to see when it stops sinking in.','IS 269',true),
  ('33333333-0001-0001-0001-000000000009','22222222-0002-0002-0002-000000000003','Fineness and soundness test','Confirms the cement is ground finely and will not expand and crack later.',ARRAY['Specific surface (fineness)','Expansion (soundness)'],'Fineness is measured with an air-flow apparatus; expansion is measured after heating a sample.','IS 269',true),
  -- Pressure Cookers
  ('33333333-0001-0001-0001-000000000010','22222222-0002-0002-0002-000000000004','Pressure (proof) test','Makes sure the cooker body can safely hold more than its working pressure.',ARRAY['Proof pressure','Leakage','Permanent deformation'],'The cooker is filled and pressurised above normal working pressure and checked for leaks or bulging.','IS 2347',true),
  ('33333333-0001-0001-0001-000000000011','22222222-0002-0002-0002-000000000004','Safety device operation test','Confirms the safety valve releases steam before pressure becomes dangerous.',ARRAY['Pressure regulator operation','Safety relief operation'],'The main vent is blocked on purpose and the pressure at which the safety device opens is recorded.','IS 2347',true),
  ('33333333-0001-0001-0001-000000000012','22222222-0002-0002-0002-000000000004','Material and construction check','Checks the metal and parts are suitable for contact with food and heat.',ARRAY['Material grade','Wall thickness','Handle fixing'],'Samples are measured and inspected, and material composition is checked against the standard.','IS 2347',true),
  -- Toys
  ('33333333-0001-0001-0001-000000000013','22222222-0002-0002-0002-000000000005','Small parts and sharp edge test','Protects children from choking and cuts.',ARRAY['Small parts','Sharp edges','Sharp points'],'Parts are checked in a small-parts cylinder and edges and points are tested with special gauges.','IS 9873 (Part 1)',true),
  ('33333333-0001-0001-0001-000000000014','22222222-0002-0002-0002-000000000005','Mechanical strength test','Checks the toy does not break into dangerous pieces during play.',ARRAY['Drop','Pull (tension)','Twist (torque)'],'The toy is dropped, pulled and twisted with set forces, then checked again for hazards.','IS 9873 (Part 1)',true),
  ('33333333-0001-0001-0001-000000000015','22222222-0002-0002-0002-000000000005','Flammability and chemical safety','Checks the toy does not catch fire easily or release harmful substances.',ARRAY['Burning behaviour','Migration of certain elements'],'Materials are exposed to a small flame, and samples are tested in a laboratory for harmful elements.','IS 9873 (Part 2) and (Part 3)',true),
  -- Packaged Drinking Water
  ('33333333-0001-0001-0001-000000000016','22222222-0002-0002-0002-000000000006','Microbiological test','Makes sure the water is free from harmful germs.',ARRAY['Coliform bacteria','E. coli','Other indicator organisms'],'Water samples are filtered and incubated on growth media to see whether any organisms grow.','IS 14543',true),
  ('33333333-0001-0001-0001-000000000017','22222222-0002-0002-0002-000000000006','Chemical parameters test','Checks dissolved substances are within safe limits.',ARRAY['pH','Total dissolved solids','Heavy metals','Pesticide residues'],'Samples are analysed with laboratory instruments and results are compared with the limits.','IS 14543',true),
  ('33333333-0001-0001-0001-000000000018','22222222-0002-0002-0002-000000000006','Physical and sensory test','Confirms the water looks, smells and tastes acceptable.',ARRAY['Colour','Odour','Taste','Turbidity'],'The sample is examined by trained testers and measured with a turbidity meter.','IS 14543',true),
  -- LED Lamps
  ('33333333-0001-0001-0001-000000000019','22222222-0002-0002-0002-000000000007','Electrical safety test','Checks a person cannot touch live parts or get a shock.',ARRAY['Insulation resistance','Electric strength','Protection against accidental contact'],'A test finger and high-voltage equipment are used to check live parts are safely enclosed.','IS 16102 (Part 1)',true),
  ('33333333-0001-0001-0001-000000000020','22222222-0002-0002-0002-000000000007','Cap and mechanical strength test','Makes sure the lamp cap does not come loose in the holder.',ARRAY['Torque resistance of cap','Cap dimensions'],'A twisting force is applied between cap and bulb, and the cap is checked with gauges.','IS 16102 (Part 1)',true),
  ('33333333-0001-0001-0001-000000000021','22222222-0002-0002-0002-000000000007','Heat and fault condition test','Confirms the lamp stays safe when hot or when a part fails.',ARRAY['Resistance to heat','Behaviour under fault conditions'],'The lamp is heated and operated with simulated faults to see that it does not catch fire or expose live parts.','IS 16102 (Part 1)',true),
  -- Electrical Cables
  ('33333333-0001-0001-0001-000000000022','22222222-0002-0002-0002-000000000008','Conductor resistance test','Checks the copper or aluminium conductor carries current without excess loss.',ARRAY['Resistance per kilometre at a reference temperature'],'A measured length of cable is connected to a resistance bridge and the reading is corrected for temperature.','IS 694',true),
  ('33333333-0001-0001-0001-000000000023','22222222-0002-0002-0002-000000000008','High-voltage test','Makes sure the insulation does not break down under voltage.',ARRAY['Withstand voltage','Insulation resistance'],'The cable is dipped in water and a high voltage is applied between conductor and water for a set time.','IS 694',true),
  ('33333333-0001-0001-0001-000000000024','22222222-0002-0002-0002-000000000008','Insulation and flame test','Confirms insulation is thick enough and does not spread fire.',ARRAY['Insulation thickness','Flame retardance'],'Insulation is measured under magnification and a sample is exposed to a flame to see whether it self-extinguishes.','IS 694',true),
  -- Automotive Tyres
  ('33333333-0001-0001-0001-000000000025','22222222-0002-0002-0002-000000000009','Load and speed endurance test','Checks the tyre survives long running at its rated load and speed.',ARRAY['Endurance under load','High-speed performance'],'The inflated tyre is run against a rotating drum for hours under load and then inspected for damage.','IS 15633',true),
  ('33333333-0001-0001-0001-000000000026','22222222-0002-0002-0002-000000000009','Dimension check','Makes sure the tyre fits the rim and vehicle correctly.',ARRAY['Section width','Overall diameter'],'The tyre is mounted, inflated and measured after a resting period.','IS 15633',true),
  ('33333333-0001-0001-0001-000000000027','22222222-0002-0002-0002-000000000009','Strength test','Confirms the tyre resists punctures and stays seated on the rim.',ARRAY['Plunger (breaking) energy','Bead unseating resistance'],'A rounded plunger is pressed into the tread, and side force is applied to see whether the bead leaves the rim.','IS 15633',true),
  -- Steel Bars
  ('33333333-0001-0001-0001-000000000028','22222222-0002-0002-0002-000000000010','Tensile test','Shows how much pulling force the bar can take before it stretches and breaks.',ARRAY['Yield strength','Tensile strength','Elongation'],'A bar sample is pulled in a testing machine until it breaks, and the forces are recorded.','IS 1786',true),
  ('33333333-0001-0001-0001-000000000029','22222222-0002-0002-0002-000000000010','Bend and rebend test','Checks the bar can be bent on site without cracking.',ARRAY['Surface cracks after bending'],'The bar is bent around a pin, heated, bent back, and inspected for cracks.','IS 1786',true),
  ('33333333-0001-0001-0001-000000000030','22222222-0002-0002-0002-000000000010','Chemical composition test','Confirms the steel has the right mix of elements.',ARRAY['Carbon','Sulphur','Phosphorus'],'A sample is analysed with a spectrometer and compared with the permitted limits.','IS 1786',true),
  -- Power Adaptors
  ('33333333-0001-0001-0001-000000000031','22222222-0002-0002-0002-000000000011','Electric strength test','Checks the insulation between mains and output can withstand high voltage.',ARRAY['Withstand voltage between input and output'],'A high test voltage is applied across the insulation for a set time to confirm it does not break down.','IS 13252 (Part 1)',true),
  ('33333333-0001-0001-0001-000000000032','22222222-0002-0002-0002-000000000011','Touch current test','Makes sure only a tiny, safe current can reach the user.',ARRAY['Touch (leakage) current'],'The adaptor is powered and the current flowing through a measuring network to touchable parts is read.','IS 13252 (Part 1)',true),
  ('33333333-0001-0001-0001-000000000033','22222222-0002-0002-0002-000000000011','Heating and abnormal operation test','Confirms the adaptor does not overheat or catch fire, even with a fault.',ARRAY['Temperature rise','Overload and short-circuit behaviour'],'The adaptor runs at full load and under simulated faults while its temperatures are monitored.','IS 13252 (Part 1)',true)
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- CERTIFICATION_REQUIREMENTS  (one per standard, all demo)
-- ============================================================
INSERT INTO public.certification_requirements
  (id, standard_id, certification_scheme, mandatory_status, is_demo)
VALUES
  ('44444444-0004-0004-0004-000000000001','22222222-0002-0002-0002-000000000001','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000002','22222222-0002-0002-0002-000000000002','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000003','22222222-0002-0002-0002-000000000003','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000004','22222222-0002-0002-0002-000000000004','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000005','22222222-0002-0002-0002-000000000005','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000006','22222222-0002-0002-0002-000000000006','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000007','22222222-0002-0002-0002-000000000007','Compulsory registration scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000008','22222222-0002-0002-0002-000000000008','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000009','22222222-0002-0002-0002-000000000009','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000010','22222222-0002-0002-0002-000000000010','Product certification (ISI mark) scheme: indicative','Mandatory',true),
  ('44444444-0004-0004-0004-000000000011','22222222-0002-0002-0002-000000000011','Compulsory registration scheme: indicative','Mandatory',true)
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- LABORATORIES  (8 demo labs from src/data/bis.ts)
-- ============================================================
INSERT INTO public.laboratories
  (id, laboratory_name, city, state, address, testing_capabilities,
   recognition_status, verification_status, is_demo)
VALUES
  (
    '55555555-0005-0005-0005-000000000001',
    'Demo Lab 01: Electrical Safety Testing',
    'New Delhi','Delhi',
    'Sample address, Industrial Area, New Delhi, Delhi (placeholder)',
    ARRAY['Electrical safety','Insulation and high-voltage tests','Fan performance'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  ),
  (
    '55555555-0005-0005-0005-000000000002',
    'Demo Lab 02: Electronics and Lighting Testing',
    'Bengaluru','Karnataka',
    'Sample address, Industrial Area, Bengaluru, Karnataka (placeholder)',
    ARRAY['LED lamp safety','IT equipment safety','Touch current'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  ),
  (
    '55555555-0005-0005-0005-000000000003',
    'Demo Lab 03: Food and Water Analysis',
    'Mumbai','Maharashtra',
    'Sample address, Industrial Area, Mumbai, Maharashtra (placeholder)',
    ARRAY['Microbiological analysis','Chemical analysis of water','Heavy metals'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  ),
  (
    '55555555-0005-0005-0005-000000000004',
    'Demo Lab 04: Building Materials Testing',
    'Hyderabad','Telangana',
    'Sample address, Industrial Area, Hyderabad, Telangana (placeholder)',
    ARRAY['Cement physical tests','Steel tensile and bend tests','Chemical composition'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  ),
  (
    '55555555-0005-0005-0005-000000000005',
    'Demo Lab 05: Toy and Consumer Product Safety',
    'Chennai','Tamil Nadu',
    'Sample address, Industrial Area, Chennai, Tamil Nadu (placeholder)',
    ARRAY['Toy mechanical safety','Flammability','Migration of elements'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  ),
  (
    '55555555-0005-0005-0005-000000000006',
    'Demo Lab 06: Automotive Component Testing',
    'Pune','Maharashtra',
    'Sample address, Industrial Area, Pune, Maharashtra (placeholder)',
    ARRAY['Tyre endurance','Helmet impact absorption','Dimensional checks'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  ),
  (
    '55555555-0005-0005-0005-000000000007',
    'Demo Lab 07: Household Goods and Cookware Testing',
    'Ahmedabad','Gujarat',
    'Sample address, Industrial Area, Ahmedabad, Gujarat (placeholder)',
    ARRAY['Pressure cooker proof test','Material grade checks','Safety device operation'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  ),
  (
    '55555555-0005-0005-0005-000000000008',
    'Demo Lab 08: Protective Equipment Testing',
    'Kolkata','West Bengal',
    'Sample address, Industrial Area, Kolkata, West Bengal (placeholder)',
    ARRAY['Helmet penetration resistance','Retention system strength','Material tests'],
    'Not verified. Demo record, not a BIS-recognised laboratory listing.',
    'unverified',true
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- LABORATORY_CATEGORIES  (matches src/data/bis.ts LABS[].categoryIds)
-- ============================================================
INSERT INTO public.laboratory_categories (laboratory_id, category_id)
VALUES
  ('55555555-0005-0005-0005-000000000001','electrical'),
  ('55555555-0005-0005-0005-000000000001','electronics'),
  ('55555555-0005-0005-0005-000000000002','electronics'),
  ('55555555-0005-0005-0005-000000000002','electrical'),
  ('55555555-0005-0005-0005-000000000003','food'),
  ('55555555-0005-0005-0005-000000000004','construction'),
  ('55555555-0005-0005-0005-000000000005','toys'),
  ('55555555-0005-0005-0005-000000000005','household'),
  ('55555555-0005-0005-0005-000000000006','automotive'),
  ('55555555-0005-0005-0005-000000000006','ppe'),
  ('55555555-0005-0005-0005-000000000007','household'),
  ('55555555-0005-0005-0005-000000000007','food'),
  ('55555555-0005-0005-0005-000000000008','ppe'),
  ('55555555-0005-0005-0005-000000000008','construction')
ON CONFLICT (laboratory_id, category_id) DO NOTHING;


-- ============================================================
-- Verification query – run after seeding to confirm counts
-- ============================================================
-- SELECT 'products'              AS tbl, COUNT(*) FROM public.products
-- UNION ALL
-- SELECT 'bis_standards'         AS tbl, COUNT(*) FROM public.bis_standards
-- UNION ALL
-- SELECT 'testing_requirements'  AS tbl, COUNT(*) FROM public.testing_requirements
-- UNION ALL
-- SELECT 'cert_requirements'     AS tbl, COUNT(*) FROM public.certification_requirements
-- UNION ALL
-- SELECT 'laboratories'          AS tbl, COUNT(*) FROM public.laboratories
-- UNION ALL
-- SELECT 'lab_categories'        AS tbl, COUNT(*) FROM public.laboratory_categories;
-- Expected: 11 | 11 | 33 | 11 | 8 | 14
