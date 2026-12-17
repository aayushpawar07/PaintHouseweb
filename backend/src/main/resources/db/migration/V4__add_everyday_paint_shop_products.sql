-- Everyday paint-shop products: crack fillers, wood primer, aluminium paint, cement paint, stainer, drop sheet

INSERT INTO products (id, name, slug, brand_id, category_id, paint_type, usage_area, finish, short_description, detailed_description, surface_suitability, coverage, application_instructions, official_reference_url, featured, active, availability_status) VALUES
(67, 'SmartCare Crack Seal', 'asian-paints-crack-seal', 1, 4, 'Fibre-Reinforced Crack Filler', 'INTERIOR_EXTERIOR', 'Smooth Paste', 'Ready-to-use fibre-reinforced crack filler paste for plaster cracks up to 5 mm.', 'Asian Paints SmartCare Crack Seal fills non-structural hairline and shrinkage cracks in interior and exterior masonry walls.', 'Plastered walls, parapets, chajjas, and window frames.', '20–25 running metres / kg', 'Open crack in V-shape, clean dust, and press Crack Seal firmly with putty knife.', 'https://www.asianpaints.com/waterproofing-products/smartcare-crack-seal-advanced.html', TRUE, TRUE, 'ENQUIRE_AVAILABILITY'),
(68, 'Dr. Fixit Crack-X Shrinkfree', 'dr-fixit-crack-x', 9, 4, 'Acrylic Crack Filler Paste', 'INTERIOR_EXTERIOR', 'Paintable White Paste', 'Non-shrinking acrylic paste for sealing wall plaster cracks before repainting.', 'Dr. Fixit Crack-X Shrinkfree provides flexible crack sealing in interior and exterior plastered surfaces.', 'Plastered masonry, brick joints, and AAC blocks.', '25–30 running metres / kg', 'Clean loose mortar, press paste cleanly with putty blade, and cure 4–6 hours.', 'https://www.drfixit.co.in/products/dr-fixit-crack-x-shrinkfree/detail', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(69, 'TruCare Wood Primer', 'asian-paints-trucare-wood-primer', 1, 6, 'Solvent Wood Primer', 'WOOD_METAL', 'Matt Undercoat', 'Deep-penetrating pink/white wood primer for doors, windows, and wooden beams before enamel.', 'Asian Paints TruCare Wood Primer seals wood pores and provides uniform adhesion for synthetic enamel topcoats.', 'Seasoned teak, sal, pine, and plywood doors & frames.', '100–120 sq.ft / litre per coat', 'Sand wood, thin with turpentine oil, and apply 1 uniform coat.', 'https://www.asianpaints.com/products/undercoats/wood-primer.html', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(70, 'Apcolite Aluminium Paint', 'asian-paints-apcolite-aluminium-paint', 1, 3, 'Metallic Silver Paint', 'WOOD_METAL', 'Bright Silver Metallic', 'Heat-reflective silver metallic paint for tin sheds, metal pipes, water tanks, and gates.', 'Apcolite Aluminium Paint combines high-leafing aluminium paste with durable varnish to protect metal sheets.', 'GI tin roofs, mild steel gates, poles, and pipelines.', '160–180 sq.ft / litre per coat', 'Mix aluminium paste and medium well, then apply 2 thin coats over primed metal.', 'https://www.asianpaints.com/enamel-paints/apcolite-aluminium-paint.html', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(71, 'Berger Durocem Extra Cement Paint', 'berger-durocem-cement-paint', 2, 2, 'Waterproof Cement Paint', 'EXTERIOR', 'Matt Cement Finish', 'Economical white-cement based exterior powder paint widely used on village homes & boundary walls.', 'Berger Durocem Extra mixes easily with water to create a hard, breathable, weather-resistant exterior coating.', 'Uncoated exterior plaster, brickwork, and compound walls.', '25–35 sq.ft / kg for 2 coats', 'Pre-wet wall, mix powder with water into smooth slurry, and apply 2 coats.', 'https://www.bergerpaints.com/products/putty-and-cement-paint/durocem-extra', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(72, 'Berger BP Cement Primer (Water Thinnable)', 'berger-bp-cement-primer', 2, 6, 'Water-Based Wall Primer', 'INTERIOR', 'Matt Undercoat', 'Alkali-resistant water-thinnable cement primer for interior walls before emulsion or distemper.', 'Berger BP Cement Primer WT seals plaster porosity and improves paint whiteness and coverage.', 'Interior plaster, putty-finished masonry, and ceilings.', '120–140 sq.ft / litre per coat', 'Dilute 1:1 with clean water and apply 1 uniform coat.', 'https://www.bergerpaints.com/products/primers/bp-cement-primer-wt', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(73, 'Berger WoodKeeper Wood Stainer', 'berger-woodkeeper-stainer', 2, 7, 'Wood Stain', 'WOOD_METAL', 'Natural Wood Tone', 'Rich teak, walnut, and mahogany wood stains for enhancing natural wood grain before polish.', 'Berger WoodKeeper Wood Stainer adds uniform rich colour to wooden doors and furniture.', 'Wooden doors, windows, plywood, and veneer.', '100–120 sq.ft / litre', 'Apply by rag or brush on sanded wood, wipe excess along grain, then seal.', 'https://www.bergerpaints.com/products/wood-finishes/woodkeeper-wood-stainer', FALSE, TRUE, 'ENQUIRE_AVAILABILITY'),
(74, 'TruCare Floor Drop Sheet (Paint Cover)', 'trucare-floor-drop-sheet', 1, 10, 'Protective Cover Sheet', 'TOOLS', 'Tear-Resistant Film', 'Protective plastic drop sheet to cover beds, sofas, tiles, and floors from paint splashes.', 'Lightweight protective sheet that keeps household furniture and flooring clean during room painting.', 'Furniture, floor tiles, almirahs, and appliances.', 'Single protective sheet', 'Unfold over furniture or floor and secure edges with masking tape.', 'https://www.asianpaints.com/products/tools/listing/trucare-floor-sheet-1057ha38122.html', FALSE, TRUE, 'ENQUIRE_AVAILABILITY');

INSERT INTO product_variants (product_id, size_label, unit, price, stock_quantity, availability_status) VALUES
(67, '500 g', 'g', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(67, '1 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(67, '5 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(68, '500 g', 'g', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(68, '1 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(68, '5 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(69, '500 ml', 'ml', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(69, '1 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(69, '4 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(69, '20 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(70, '500 ml', 'ml', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(70, '1 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(70, '4 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(70, '20 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(71, '5 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(71, '25 kg', 'kg', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(72, '1 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(72, '4 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(72, '10 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(72, '20 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(73, '100 ml', 'ml', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(73, '500 ml', 'ml', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(73, '1 L', 'Litre', NULL, 0, 'ENQUIRE_AVAILABILITY'),
(74, 'Standard Sheet', 'Piece', NULL, 0, 'ENQUIRE_AVAILABILITY');
