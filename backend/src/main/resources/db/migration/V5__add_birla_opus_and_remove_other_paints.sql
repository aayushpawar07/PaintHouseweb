-- Remove Kansai Nerolac, Dulux, Indigo Paints, and JSW Paints (keep Asian Paints, Berger Paints, putty, waterproofing & tools)
DELETE FROM product_variants
WHERE product_id IN (
    SELECT id FROM products
    WHERE brand_id IN (
        SELECT id FROM brands WHERE slug IN ('kansai-nerolac', 'dulux', 'indigo-paints', 'jsw-paints')
    )
);

DELETE FROM product_images
WHERE product_id IN (
    SELECT id FROM products
    WHERE brand_id IN (
        SELECT id FROM brands WHERE slug IN ('kansai-nerolac', 'dulux', 'indigo-paints', 'jsw-paints')
    )
);

DELETE FROM products
WHERE brand_id IN (
    SELECT id FROM brands WHERE slug IN ('kansai-nerolac', 'dulux', 'indigo-paints', 'jsw-paints')
);

DELETE FROM brands
WHERE slug IN ('kansai-nerolac', 'dulux', 'indigo-paints', 'jsw-paints');

-- Add Birla Opus Paints (Grasim Industries / Aditya Birla Group)
INSERT INTO brands (id, name, slug, tagline, description, official_url, featured, authorized_dealer, active) VALUES
(11, 'Birla Opus Paints', 'birla-opus-paints', 'One, Calista, Style & Alldry Series', 'Aditya Birla Group decorative paints including One Pure Elegance, Calista Ever Wash, Style Color Smart, One True Life & Calista Neo Star exterior coatings, Calista Sparkle enamels, Alldry waterproofing, and Allwood finishes.', 'https://www.birlaopus.com/', TRUE, FALSE, TRUE);

INSERT INTO products (id, name, slug, brand_id, category_id, paint_type, usage_area, finish, short_description, detailed_description, surface_suitability, coverage, application_instructions, official_reference_url, featured, active, availability_status) VALUES
(75, 'Birla Opus One Pure Elegance', 'birla-opus-one-pure-elegance', 11, 1, 'Luxury Interior Emulsion', 'INTERIOR', 'Silky Sheen', 'Roller-friendly, anti-bacterial luxury interior emulsion offering a silky smooth finish.', 'Birla Opus One Pure Elegance is a luxury interior wall paint engineered for smooth washability, scuff resistance, and anti-bacterial protection.', 'Interior plastered walls, putty-finished masonry, and ceilings.', '130–150 sq.ft / litre for 2 coats', 'Prime surface, level with wall putty, dilute 40–50% with clean water, and apply 2 uniform coats.', 'https://www.birlaopus.com/paint-products/interior-wall-paint/one-pure-elegance', TRUE, TRUE, 'ENQUIRE_AVAILABILITY'),
(76, 'Birla Opus Calista Ever Wash', 'birla-opus-calista-ever-wash', 11, 1, 'Washable Interior Emulsion', 'INTERIOR', 'Bright Matt Washable', 'Washable interior matt emulsion delivering a bright finish and easy everyday stain cleaning.', 'Birla Opus Calista Ever Wash resists household wall stains and preserves rich brightness across bedrooms and living rooms.', 'Interior plaster, putty-coated walls, and ceilings.', '120–140 sq.ft / litre for 2 coats', 'Apply 1 coat interior primer, 2 coats putty, and 2 coats of Calista Ever Wash.', 'https://www.birlaopus.com/paint-products/interior-wall-paint/calista-ever-wash', TRUE, TRUE, 'ENQUIRE_AVAILABILITY'),
(77, 'Birla Opus Calista Ever Clear', 'birla-opus-calista-ever-clear', 11, 1, 'Premium Interior Emulsion', 'INTERIOR', 'Rich Sheen', 'High-clarity washable interior emulsion with low odour and anti-fungal wall protection.', 'Birla Opus Calista Ever Clear gives living spaces crisp shade clarity and wipeable durability.', 'Interior plastered masonry, concrete, and drywall.', '120–140 sq.ft / litre for 2 coats', 'Apply over primed and puttied interior surface in 2 smooth coats.', 'https://www.birlaopus.com/paint-products/interior-wall-paint/calista-ever-clear', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(78, 'Birla Opus Style Color Smart', 'birla-opus-style-color-smart', 11, 1, 'Washable Value Emulsion', 'INTERIOR', 'Smooth Matt', 'Mildew-proof washable interior emulsion offering smooth finish and smart everyday coverage.', 'Birla Opus Style Color Smart protects interior walls against mildew and damp spots while remaining easy to maintain.', 'Interior cement plaster, brick masonry, and ceilings.', '120–140 sq.ft / litre for 2 coats', 'Prime walls, dilute with 50% clean water, and apply 2 coats.', 'https://www.birlaopus.com/paint-products/interior-wall-paint/style-color-smart', TRUE, TRUE, 'ENQUIRE_AVAILABILITY'),
(79, 'Birla Opus Style Color Fresh', 'birla-opus-style-color-fresh', 11, 1, 'Economy Interior Emulsion', 'INTERIOR', 'Smooth Matt', 'Budget-friendly acrylic interior emulsion giving walls a fresh, vibrant matte look.', 'Birla Opus Style Color Fresh offers reliable hiding and smooth finish for full-home painting budgets.', 'Interior plaster, ceilings, and cement surfaces.', '110–130 sq.ft / litre for 2 coats', 'Apply 1 coat interior wall primer followed by 2–3 diluted coats.', 'https://www.birlaopus.com/paint-products/interior-wall-paint/style-color-fresh', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(80, 'Birla Opus Style Super Bright', 'birla-opus-style-super-bright', 11, 1, 'Acrylic Distemper', 'INTERIOR', 'Bright Matt', 'High-whiteness interior acrylic distemper providing a clean, smooth matte finish at low cost.', 'Birla Opus Style Super Bright is an economical water-based distemper suited for village homes, rooms, and ceilings.', 'Interior cement plaster, lime-rendered walls, and ceilings.', '80–100 sq.ft / kg for 2 coats', 'Mix smoothly with clean water and apply 2 uniform coats by brush or roller.', 'https://www.birlaopus.com/paint-products/interior-wall-paint/style-super-bright', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(81, 'Birla Opus One True Life', 'birla-opus-one-true-life', 11, 2, 'PU-Infused Luxury Exterior Emulsion', 'EXTERIOR', 'Rich Sheen', 'PU-infused all-weather luxury exterior paint built to withstand harsh rain, heat, and UV fade.', 'Birla Opus One True Life provides ultra-durable exterior weather defence with crack bridging and anti-algal resistance.', 'Exterior plaster, RCC facades, parapets, and boundary walls.', '55–65 sq.ft / litre for 2 coats', 'Apply 1 coat exterior primer followed by 2 coats of One True Life.', 'https://www.birlaopus.com/paint-products/exterior-wall-paint/one-true-life', TRUE, TRUE, 'ENQUIRE_AVAILABILITY'),
(82, 'Birla Opus Calista Neo Star', 'birla-opus-calista-neo-star', 11, 2, 'Anti-Carbonation Exterior Emulsion', 'EXTERIOR', 'Smooth Matt', 'Low-porosity anti-carbonation exterior emulsion guarding walls from water seepage and moss.', 'Birla Opus Calista Neo Star builds a tough, low-porosity protective barrier against heavy monsoon rain and sun.', 'Exterior plastered masonry, concrete, and compound walls.', '100–120 sq.ft / litre for 2 coats', 'Clean algae/dust, prime exterior plaster, and apply 2 coats.', 'https://www.birlaopus.com/paint-products/exterior-wall-paint/calista-neo-star', TRUE, TRUE, 'ENQUIRE_AVAILABILITY'),
(83, 'Birla Opus Calista Neo Star Shine', 'birla-opus-calista-neo-star-shine', 11, 2, 'Exterior Sheen Emulsion', 'EXTERIOR', 'High Sheen', 'Weather-shielding exterior sheen paint keeping outside walls bright and dust-free longer.', 'Calista Neo Star Shine combines anti-algal outdoor protection with an attractive subtle sheen.', 'Exterior plastered walls and house front elevations.', '100–120 sq.ft / litre for 2 coats', 'Apply exterior primer coat, then finish with 2 coats diluted as directed.', 'https://www.birlaopus.com/paint-products/exterior-wall-paint/calista-neo-star-shine', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(84, 'Birla Opus Style Power Bright', 'birla-opus-style-power-bright', 11, 2, 'Economy Exterior Emulsion', 'EXTERIOR', 'Smooth Matt', 'Peel-proof economical exterior emulsion delivering bright colour and rain resistance.', 'Birla Opus Style Power Bright is an affordable exterior wall emulsion ideal for village homes and compound walls.', 'Exterior plaster, brickwork, and cement walls.', '100–120 sq.ft / litre for 2 coats', 'Apply 1 coat exterior primer and 2 uniform topcoats.', 'https://www.birlaopus.com/paint-products/exterior-wall-paint/style-power-bright', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(85, 'Birla Opus Calista Sparkle Gloss Enamel', 'birla-opus-calista-sparkle-gloss', 11, 3, 'Synthetic Gloss Enamel', 'WOOD_METAL', 'High Gloss', 'Rich high-gloss solvent enamel protecting wooden doors, iron gates, and window grilles.', 'Birla Opus Calista Sparkle Gloss delivers mirror gloss, smooth brushability, and weather protection on wood and metal.', 'Primed mild steel grilles, gates, and wooden doors.', '110–130 sq.ft / litre for 2 coats', 'Apply metal/wood primer first, thin with turpentine oil, and apply 2 coats.', 'https://www.birlaopus.com/paint-products/enamels-paints/calista-sparkle-gloss', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(86, 'Birla Opus Style Cover Max Gloss', 'birla-opus-style-cover-max-gloss', 11, 3, 'Economy Gloss Enamel', 'WOOD_METAL', 'High Gloss', 'Durable, high-coverage gloss enamel for gates, shutters, railings, and wooden frames.', 'Birla Opus Style Cover Max Gloss provides economical glossy protection for everyday metal and wood painting.', 'Steel shutters, railings, doors, and furniture.', '100–120 sq.ft / litre for 2 coats', 'Prime surface, thin slightly with turpentine, and apply 2 coats.', 'https://www.birlaopus.com/paint-products/enamels-paints/style-cover-max-gloss', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(87, 'Birla Opus One Pro Smooth Primer', 'birla-opus-one-pro-smooth-primer', 11, 6, 'Water-Based Wall Primer', 'INTERIOR', 'Smooth Matt Undercoat', 'High-opacity water-thinnable wall primer creating a smooth base for luxury emulsions.', 'One Pro Smooth Primer improves topcoat coverage, whiteness, and bonding on newly plastered and puttied walls.', 'Interior cement plaster, putty-finished masonry, and ceilings.', '130–160 sq.ft / litre per coat', 'Dilute 1:1 with clean water and apply 1 uniform coat before topcoat.', 'https://www.birlaopus.com/paint-products/interior-wall-paint/one-pro-smooth-primer', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(88, 'Birla Opus Alldry Wall Fix', 'birla-opus-alldry-wall-fix', 11, 4, 'Damp-Proof Wall Waterproofing', 'INTERIOR_EXTERIOR', 'Protective Barrier', 'Waterproofing barrier for damp brick walls and exterior plaster against seepage and efflorescence.', 'Birla Opus Alldry Wall Fix penetrates porous masonry to block rising dampness and salt efflorescence.', 'Damp interior walls, exterior masonry, and parapets.', '35–45 sq.ft / litre for 2 coats', 'Remove flaking paint down to plaster and apply 2 undiluted coats before putty.', 'https://www.birlaopus.com/paint-products/waterproofing/alldry-wall-fix-4', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(89, 'Birla Opus Alldry Total 2K', 'birla-opus-alldry-total-2k', 11, 4, '2-Component Cementitious Waterproofing', 'INTERIOR_EXTERIOR', 'Cementitious Slurry', 'Flexible 2-pack waterproofing coating for bathrooms, kitchens, balconies, and water tanks.', 'Birla Opus Alldry Total 2K forms a seamless waterproof slurry under tiles and in wet areas.', 'Bathrooms, sunken slabs, terraces, and water tanks.', '10–14 sq.ft / kg for 2 coats', 'Mix Part A liquid and Part B powder smoothly and brush-apply 2 coats.', 'https://www.birlaopus.com/paint-products/waterproofing/alldry-total-2k', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(90, 'Birla Opus Allwood Melamine', 'birla-opus-allwood-melamine', 11, 7, '2-Pack Melamine Wood Polish', 'WOOD_METAL', 'Gloss / Matt', 'Hard-wearing melamine wood finish offering rich grain clarity and stain protection.', 'Birla Opus Allwood Melamine shields wooden furniture, doors, and cabinetry against spills and wear.', 'Interior wooden furniture, doors, plywood, and veneer.', '80–100 sq.ft / litre per coat', 'Seal sanded wood with NC sanding sealer, then spray 2 coats mixed with hardener.', 'https://www.birlaopus.com/paint-products/wood-paint/allwood-melamine', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(91, 'Birla Opus Allwood Italian PU', 'birla-opus-allwood-italian-pu', 11, 7, '2-Pack Polyurethane Wood Finish', 'WOOD_METAL', 'Luxury Gloss / Matt', 'Italian-grade 2K polyurethane clear coat delivering superior durability and clarity on wood.', 'Birla Opus Allwood Italian PU protects main teak doors and fine furniture with non-yellowing gloss or matt finish.', 'Teak main doors, windows, and indoor/outdoor wood furniture.', '80–100 sq.ft / litre per coat', 'Apply PU sealer, sand fine, and spray 2 coats of Italian PU topcoat.', 'https://www.birlaopus.com/paint-products/wood-paint/allwood-italian-pu', FALSE, TRUE, 'ENQUIRE_AVAILABILITY');

-- Variants for new Birla Opus products (all price NULL, stock 0, ENQUIRE_AVAILABILITY)
INSERT INTO product_variants (product_id, size_label, unit, price, stock_quantity, availability_status)
SELECT p.id, v.size_label, v.unit, NULL, 0, 'ENQUIRE_AVAILABILITY'
FROM products p
CROSS JOIN (
    SELECT '1 L' AS size_label, 'Litre' AS unit
    UNION ALL SELECT '4 L', 'Litre'
    UNION ALL SELECT '10 L', 'Litre'
    UNION ALL SELECT '20 L', 'Litre'
) v
WHERE p.id IN (75, 76, 77, 78, 79, 81, 82, 83, 84, 87, 88);

INSERT INTO product_variants (product_id, size_label, unit, price, stock_quantity, availability_status)
SELECT p.id, v.size_label, v.unit, NULL, 0, 'ENQUIRE_AVAILABILITY'
FROM products p
CROSS JOIN (
    SELECT '1 kg' AS size_label, 'kg' AS unit
    UNION ALL SELECT '5 kg', 'kg'
    UNION ALL SELECT '10 kg', 'kg'
    UNION ALL SELECT '20 kg', 'kg'
) v
WHERE p.id = 80;

INSERT INTO product_variants (product_id, size_label, unit, price, stock_quantity, availability_status)
SELECT p.id, v.size_label, v.unit, NULL, 0, 'ENQUIRE_AVAILABILITY'
FROM products p
CROSS JOIN (
    SELECT '500 ml' AS size_label, 'ml' AS unit
    UNION ALL SELECT '1 L', 'Litre'
    UNION ALL SELECT '4 L', 'Litre'
    UNION ALL SELECT '20 L', 'Litre'
) v
WHERE p.id IN (85, 86);

INSERT INTO product_variants (product_id, size_label, unit, price, stock_quantity, availability_status) VALUES
(89, '3 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(89, '15 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(90, '1 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(90, '4 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(91, '1 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(91, '4 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY');
