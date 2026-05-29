-- Baabyy.com — Seed Data
-- Insert initial categories, brands, and store settings

-- Categories
INSERT INTO categories (id, name, slug, icon, tint, description, sort_order) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'Sleep', 'sleep', 'ph-moon-stars', 'linear-gradient(135deg, #E8DEF5, #D2BFEA)', 'swaddles, sleep sacks, white noise', 1),
  ('a0000000-0000-0000-0000-000000000002', 'Bath & care', 'bath', 'ph-drop', 'linear-gradient(135deg, #DEECF5, #BBD7E8)', 'towels, washes, brushes', 2),
  ('a0000000-0000-0000-0000-000000000003', 'Feeding', 'feeding', 'ph-baby-bottle', 'linear-gradient(135deg, #FBF4E9, #F4E8D5)', 'bottles, pacifiers, bibs', 3),
  ('a0000000-0000-0000-0000-000000000004', 'Play', 'play', 'ph-puzzle-piece', 'linear-gradient(135deg, #DCF1E4, #A8DDC1)', 'soft toys, sensory, books', 4),
  ('a0000000-0000-0000-0000-000000000005', 'Out & about', 'travel', 'ph-stroller', 'linear-gradient(135deg, #FFF1CC, #FFD17A)', 'strollers, carriers, bags', 5),
  ('a0000000-0000-0000-0000-000000000006', 'Mama', 'mama', 'ph-flower-tulip', 'linear-gradient(135deg, #F8E1E8, #F1C1CD)', 'postpartum, nursing, you', 6),
  ('a0000000-0000-0000-0000-000000000007', 'Tiny apparel', 'apparel', 'ph-t-shirt', 'linear-gradient(135deg, #FFE4D8, #FFAA8E)', 'bodies, rompers, hats', 7),
  ('a0000000-0000-0000-0000-000000000008', 'Nursery', 'nursery', 'ph-house-line', 'linear-gradient(160deg, #F1F7FB, #DEECF5)', 'cribs, monitors, nightlights', 8)
ON CONFLICT (slug) DO NOTHING;

-- Brands
INSERT INTO brands (name, slug) VALUES
  ('Mori', 'mori'),
  ('Aden + Anais', 'aden-anais'),
  ('Hevea', 'hevea'),
  ('Frida Baby', 'frida-baby'),
  ('Bibs', 'bibs'),
  ('Cybex', 'cybex'),
  ('Pigeon', 'pigeon'),
  ('Stokke', 'stokke'),
  ('Ergobaby', 'ergobaby'),
  ('Tommee Tippee', 'tommee-tippee'),
  ('Sophie la Girafe', 'sophie-la-girafe'),
  ('Burt''s Bees Baby', 'burts-bees-baby')
ON CONFLICT (slug) DO NOTHING;

-- Store settings
INSERT INTO store_settings (key, value, is_public) VALUES
  ('store_name', '"Baabyy.com"', true),
  ('store_tagline', '"the tiniest VIPs deserve the real thing"', true),
  ('currency', '"LKR"', true),
  ('free_shipping_threshold_cents', '800000', true),
  ('standard_shipping_cents', '35000', true),
  ('express_shipping_cents', '65000', true),
  ('primary_color', '"#6098BC"', true),
  ('primary_hover_color', '"#3E7A9E"', true),
  ('secondary_color', '"#D27286"', true),
  ('accent_color', '"#9778C5"', true),
  ('contact_email', '"hello@baabyy.com"', true),
  ('contact_phone', '"+94 77 123 4567"', true),
  ('contact_address', '"Colombo 03, Sri Lanka"', true)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, is_public = EXCLUDED.is_public;

-- Shipping methods
INSERT INTO shipping_methods (name, description, price_cents, estimated_days, sort_order) VALUES
  ('Standard delivery', '3-5 business days island-wide', 35000, '3-5 days', 1),
  ('Express delivery', 'Same-day Colombo, next-day island', 65000, '1-2 days', 2),
  ('Store pickup', 'Collect from our Colombo store', 0, 'Same day', 3)
ON CONFLICT DO NOTHING;
