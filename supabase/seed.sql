-- Insert luxury watch brands
INSERT INTO brands (name, description, country, founded_year, slug, logo_url) VALUES
('Rolex', 'Swiss luxury watch manufacturer known for precision and prestige', 'Switzerland', 1905, 'rolex', '/images/brands/rolex-logo.png'),
('Patek Philippe', 'One of the oldest watch manufacturers with a reputation for creating the most complicated mechanical watches', 'Switzerland', 1839, 'patek-philippe', '/images/brands/patek-philippe-logo.png'),
('Audemars Piguet', 'Swiss haute horlogerie manufacturer famous for the Royal Oak collection', 'Switzerland', 1875, 'audemars-piguet', '/images/brands/audemars-piguet-logo.png'),
('Omega', 'Swiss watchmaker known for precision timekeeping and space exploration', 'Switzerland', 1848, 'omega', '/images/brands/omega-logo.png'),
('Cartier', 'French luxury goods conglomerate known for jewelry and watches', 'France', 1847, 'cartier', '/images/brands/cartier-logo.png'),
('Jaeger-LeCoultre', 'Swiss luxury watch manufacturer known for the Reverso', 'Switzerland', 1833, 'jaeger-lecoultre', '/images/brands/jaeger-lecoultre-logo.png'),
('Vacheron Constantin', 'One of the oldest watch manufacturers in the world with uninterrupted production', 'Switzerland', 1755, 'vacheron-constantin', '/images/brands/vacheron-constantin-logo.png'),
('IWC Schaffhausen', 'Swiss luxury watch manufacturer known for aviation and nautical timepieces', 'Switzerland', 1868, 'iwc', '/images/brands/iwc-logo.png'),
('Panerai', 'Italian luxury watch manufacturer with military heritage', 'Italy', 1860, 'panerai', '/images/brands/panerai-logo.png'),
('Tudor', 'Swiss watch manufacturer and sister company to Rolex', 'Switzerland', 1946, 'tudor', '/images/brands/tudor-logo.png');

-- Insert categories
INSERT INTO categories (name, description, slug, sort_order, image_url) VALUES
('Luxury Watches', 'Premium timepieces from the world''s finest manufacturers', 'luxury-watches', 1, '/images/categories/luxury-watches.jpg'),
('Sport Watches', 'Professional sports and diving timepieces', 'sport-watches', 2, '/images/categories/sport-watches.jpg'),
('Dress Watches', 'Elegant timepieces for formal occasions', 'dress-watches', 3, '/images/categories/dress-watches.jpg'),
('Complications', 'Watches with advanced mechanical functions', 'complications', 4, '/images/categories/complications.jpg'),
('Vintage', 'Collectible timepieces from past eras', 'vintage', 5, '/images/categories/vintage.jpg');

-- Get category IDs for reference
WITH category_ids AS (
  SELECT id, slug FROM categories
),
brand_ids AS (
  SELECT id, slug FROM brands
)

-- Insert luxury watch products
INSERT INTO products (
  name, description, price, sku, brand_id, category_id, slug, 
  images, specifications, stock_quantity, is_featured, weight
)
SELECT 
  'Submariner Date',
  'The Rolex Submariner Date is a legendary diving watch, waterproof to 300 metres and equipped with a unidirectional rotatable bezel.',
  12550.00,
  'ROL-SUB-DATE-001',
  b.id,
  c.id,
  'rolex-submariner-date',
  '[
    {"url": "/images/products/rolex-submariner-1.jpg", "alt": "Rolex Submariner Date front view", "sort_order": 1},
    {"url": "/images/products/rolex-submariner-2.jpg", "alt": "Rolex Submariner Date side view", "sort_order": 2},
    {"url": "/images/products/rolex-submariner-3.jpg", "alt": "Rolex Submariner Date back view", "sort_order": 3}
  ]'::jsonb,
  '{
    "movement": "Rolex Caliber 3235, Self-winding",
    "case_material": "Oystersteel",
    "case_diameter": "41mm",
    "case_thickness": "12.5mm",
    "dial_color": "Black",
    "strap_material": "Oystersteel bracelet",
    "water_resistance": "300m (1,000ft)",
    "features": ["Date display", "Unidirectional rotatable bezel", "Luminescent markers"],
    "warranty": "5 years international warranty"
  }'::jsonb,
  5,
  true,
  150.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'rolex' AND c.slug = 'sport-watches'

UNION ALL

SELECT 
  'Calatrava',
  'The Patek Philippe Calatrava represents the essence of the round watch and embodies the pure classicism of Patek Philippe.',
  32400.00,
  'PP-CAL-5196P',
  b.id,
  c.id,
  'patek-philippe-calatrava',
  '[
    {"url": "/images/products/patek-calatrava-1.jpg", "alt": "Patek Philippe Calatrava front view", "sort_order": 1},
    {"url": "/images/products/patek-calatrava-2.jpg", "alt": "Patek Philippe Calatrava side view", "sort_order": 2}
  ]'::jsonb,
  '{
    "movement": "Patek Philippe Caliber 215 PS, Manual winding",
    "case_material": "Platinum",
    "case_diameter": "37mm",
    "case_thickness": "8.1mm",
    "dial_color": "Cream",
    "strap_material": "Leather strap",
    "water_resistance": "30m",
    "features": ["Small seconds", "Manual winding"],
    "warranty": "Patek Philippe Seal"
  }'::jsonb,
  2,
  true,
  85.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'patek-philippe' AND c.slug = 'dress-watches'

UNION ALL

SELECT 
  'Royal Oak',
  'The Audemars Piguet Royal Oak revolutionized luxury sports watches with its octagonal bezel and "Tapisserie" dial.',
  25300.00,
  'AP-RO-15400ST',
  b.id,
  c.id,
  'audemars-piguet-royal-oak',
  '[
    {"url": "/images/products/ap-royal-oak-1.jpg", "alt": "Audemars Piguet Royal Oak front view", "sort_order": 1},
    {"url": "/images/products/ap-royal-oak-2.jpg", "alt": "Audemars Piguet Royal Oak bracelet detail", "sort_order": 2}
  ]'::jsonb,
  '{
    "movement": "Audemars Piguet Caliber 3120, Self-winding",
    "case_material": "Stainless Steel",
    "case_diameter": "41mm",
    "case_thickness": "9.8mm",
    "dial_color": "Blue Grande Tapisserie",
    "strap_material": "Stainless steel bracelet",
    "water_resistance": "50m",
    "features": ["Date display", "Central seconds", "Octagonal bezel"],
    "warranty": "2 years international warranty"
  }'::jsonb,
  3,
  true,
  185.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'audemars-piguet' AND c.slug = 'luxury-watches'

UNION ALL

SELECT 
  'Speedmaster Moonwatch',
  'The Omega Speedmaster Moonwatch is the legendary chronograph worn on the moon during all six lunar landings.',
  6350.00,
  'OMG-SPD-311.30.42.30',
  b.id,
  c.id,
  'omega-speedmaster-moonwatch',
  '[
    {"url": "/images/products/omega-speedmaster-1.jpg", "alt": "Omega Speedmaster Moonwatch front view", "sort_order": 1},
    {"url": "/images/products/omega-speedmaster-2.jpg", "alt": "Omega Speedmaster Moonwatch chronograph detail", "sort_order": 2}
  ]'::jsonb,
  '{
    "movement": "Omega Caliber 1863, Manual winding",
    "case_material": "Stainless Steel",
    "case_diameter": "42mm",
    "case_thickness": "14mm",
    "dial_color": "Black",
    "strap_material": "Stainless steel bracelet",
    "water_resistance": "50m",
    "features": ["Chronograph", "Tachymeter scale", "Hesalite crystal"],
    "warranty": "2 years international warranty"
  }'::jsonb,
  8,
  true,
  155.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'omega' AND c.slug = 'sport-watches'

UNION ALL

SELECT 
  'Santos de Cartier',
  'The Cartier Santos, created in 1904, was one of the first wristwatches designed specifically for men.',
  7100.00,
  'CAR-SANTOS-WSSA0029',
  b.id,
  c.id,
  'cartier-santos-de-cartier',
  '[
    {"url": "/images/products/cartier-santos-1.jpg", "alt": "Cartier Santos de Cartier front view", "sort_order": 1}
  ]'::jsonb,
  '{
    "movement": "Cartier Caliber 1847 MC, Self-winding",
    "case_material": "Stainless Steel",
    "case_diameter": "39.8mm x 47.5mm",
    "case_thickness": "9.08mm",
    "dial_color": "Silver",
    "strap_material": "Stainless steel bracelet",
    "water_resistance": "100m",
    "features": ["Date display", "Square case", "Roman numerals"],
    "warranty": "2 years international warranty"
  }'::jsonb,
  4,
  false,
  140.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'cartier' AND c.slug = 'luxury-watches'

UNION ALL

SELECT 
  'Reverso Classic',
  'The Jaeger-LeCoultre Reverso, created in 1931, features a revolutionary reversible case originally designed for polo players.',
  5400.00,
  'JLC-REV-2518410',
  b.id,
  c.id,
  'jaeger-lecoultre-reverso-classic',
  '[
    {"url": "/images/products/jlc-reverso-1.jpg", "alt": "Jaeger-LeCoultre Reverso Classic front view", "sort_order": 1},
    {"url": "/images/products/jlc-reverso-2.jpg", "alt": "Jaeger-LeCoultre Reverso Classic reversed", "sort_order": 2}
  ]'::jsonb,
  '{
    "movement": "Jaeger-LeCoultre Caliber 822/2, Manual winding",
    "case_material": "Stainless Steel",
    "case_diameter": "24.4mm x 38.7mm",
    "case_thickness": "8.1mm",
    "dial_color": "Silver",
    "strap_material": "Leather strap",
    "water_resistance": "30m",
    "features": ["Reversible case", "Art Deco design", "Manual winding"],
    "warranty": "2 years international warranty"
  }'::jsonb,
  3,
  true,
  95.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'jaeger-lecoultre' AND c.slug = 'dress-watches'

UNION ALL

SELECT 
  'Patrimony',
  'The Vacheron Constantin Patrimony collection embodies timeless elegance with its clean, refined aesthetic.',
  19900.00,
  'VC-PAT-81180',
  b.id,
  c.id,
  'vacheron-constantin-patrimony',
  '[
    {"url": "/images/products/vc-patrimony-1.jpg", "alt": "Vacheron Constantin Patrimony front view", "sort_order": 1}
  ]'::jsonb,
  '{
    "movement": "Vacheron Constantin Caliber 2455, Manual winding",
    "case_material": "18K Pink Gold",
    "case_diameter": "40mm",
    "case_thickness": "7.77mm",
    "dial_color": "Silver",
    "strap_material": "Leather strap",
    "water_resistance": "30m",
    "features": ["Ultra-thin case", "Manual winding", "Pink gold"],
    "warranty": "3 years international warranty"
  }'::jsonb,
  2,
  true,
  75.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'vacheron-constantin' AND c.slug = 'dress-watches'

UNION ALL

SELECT 
  'Portugieser Chronograph',
  'The IWC Portugieser Chronograph combines classic design with precise chronograph functionality.',
  7250.00,
  'IWC-PORT-IW371617',
  b.id,
  c.id,
  'iwc-portugieser-chronograph',
  '[
    {"url": "/images/products/iwc-portugieser-1.jpg", "alt": "IWC Portugieser Chronograph front view", "sort_order": 1}
  ]'::jsonb,
  '{
    "movement": "IWC Caliber 89361, Self-winding",
    "case_material": "Stainless Steel",
    "case_diameter": "41mm",
    "case_thickness": "12.9mm",
    "dial_color": "Blue",
    "strap_material": "Leather strap",
    "water_resistance": "30m",
    "features": ["Chronograph", "Date display", "68-hour power reserve"],
    "warranty": "2 years international warranty"
  }'::jsonb,
  4,
  false,
  165.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'iwc' AND c.slug = 'complications'

UNION ALL

SELECT 
  'Luminor Marina',
  'The Panerai Luminor Marina features the iconic crown-protecting bridge and cushion-shaped case.',
  5200.00,
  'PAN-LUM-PAM01312',
  b.id,
  c.id,
  'panerai-luminor-marina',
  '[
    {"url": "/images/products/panerai-luminor-1.jpg", "alt": "Panerai Luminor Marina front view", "sort_order": 1}
  ]'::jsonb,
  '{
    "movement": "Panerai Caliber P.9010, Self-winding",
    "case_material": "Stainless Steel",
    "case_diameter": "44mm",
    "case_thickness": "15.6mm",
    "dial_color": "Black",
    "strap_material": "Leather strap",
    "water_resistance": "300m",
    "features": ["Crown protection bridge", "Luminous markers", "3-day power reserve"],
    "warranty": "2 years international warranty"
  }'::jsonb,
  6,
  false,
  220.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'panerai' AND c.slug = 'sport-watches'

UNION ALL

SELECT 
  'Black Bay 58',
  'The Tudor Black Bay 58 pays tribute to the brand''s diving heritage with its 39mm case and vintage-inspired design.',
  3575.00,
  'TUD-BB58-M79030N',
  b.id,
  c.id,
  'tudor-black-bay-58',
  '[
    {"url": "/images/products/tudor-bb58-1.jpg", "alt": "Tudor Black Bay 58 front view", "sort_order": 1}
  ]'::jsonb,
  '{
    "movement": "Tudor Caliber MT5402, Self-winding",
    "case_material": "Stainless Steel",
    "case_diameter": "39mm",
    "case_thickness": "11.9mm",
    "dial_color": "Black",
    "strap_material": "Stainless steel bracelet",
    "water_resistance": "200m",
    "features": ["Diving bezel", "Vintage-inspired design", "70-hour power reserve"],
    "warranty": "2 years international warranty"
  }'::jsonb,
  10,
  true,
  135.0
FROM brand_ids b, category_ids c
WHERE b.slug = 'tudor' AND c.slug = 'sport-watches';

-- Insert sample reviews
INSERT INTO product_reviews (product_id, rating, title, content, verified_purchase, is_approved) 
SELECT 
  p.id,
  5,
  'Exceptional timepiece',
  'This watch exceeds all expectations. The craftsmanship is impeccable and the attention to detail is remarkable.',
  true,
  true
FROM products p 
WHERE p.slug = 'rolex-submariner-date'

UNION ALL

SELECT 
  p.id,
  5,
  'A true work of art',
  'The Patek Philippe Calatrava is simply stunning. The manual winding movement is smooth and the design is timeless.',
  true,
  true
FROM products p 
WHERE p.slug = 'patek-philippe-calatrava'

UNION ALL

SELECT 
  p.id,
  4,
  'Iconic design',
  'The Royal Oak is instantly recognizable and feels substantial on the wrist. Great investment piece.',
  true,
  true
FROM products p 
WHERE p.slug = 'audemars-piguet-royal-oak';