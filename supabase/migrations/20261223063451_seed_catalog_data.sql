/*
# Seed catalog data for RUDRA EXIM website

1. Tables populated
- `blog_categories`: export-guidelines, industry-insights, company-updates
- `products`: 10 products across vegetables (dehydrated onion), spices, and chemicals
- `blog_posts`: 3 published posts
- `certificates`: FSSAI, APEDA, ISO 9001:2015, IEC Export Licence, UDYAM
2. Notes
- Rows are referenced by stable slugs so re-runs stay idempotent (ON CONFLICT updates).
- Images are stock photography URLs used as placeholders.
*/

INSERT INTO blog_categories (name, slug) VALUES
  ('Export Guidelines', 'export-guidelines'),
  ('Industry Insights', 'industry-insights'),
  ('Company Updates', 'company-updates')
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO products (
  slug, name, category, short_description, long_description, hero_image_url,
  key_characteristics, quality_assurance_tags, packaging_tags, export_details_tags, logistics_tags,
  certifications, packaging_options, display_order, is_featured
) VALUES
(
  'dehydrated-white-onion-kibbled', 'Dehydrated White Onion – Kibbled', 'vegetables',
  'Premium kibbled white onion with a bold, sweet-sharp flavour. Packed at peak freshness and dried to lock in aroma for food processors worldwide.',
  'Our Dehydrated White Onion Kibbled is produced from mature, carefully selected white onion bulbs grown in the prime agricultural belts of Gujarat, India. The bulbs are washed, peeled, sliced and dried under controlled hot-air conditions to preserve the onion''s natural pungency and sweet-sharp profile. Kibbled cut size (2–4 mm) makes it the workhorse cut for soups, sauces, spice blends, snack seasonings and ready meals. Every batch is metal-detected, sieved and lab-tested before it leaves our facility.',
  'https://images.pexels.com/photos/7333168/pexels-photo-7333168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Cut size: 2–4 mm kibbled','Moisture: max 6–7%','Hot air dried, no additives','Typical rehydration ratio 1:6'],
  ARRAY['Lab tested per batch','Metal detected','Sieved & graded','Microbiologically screened'],
  ARRAY['10 kg / 20 kg food-grade poly bags','5-ply export cartons','Custom private-label packing'],
  ARRAY['HSN Code: 07122010','Origin: India','Country of Origin marking per destination'],
  ARRAY['Ambient temperature storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015',
  '10 kg / 20 kg food-grade LDPE poly bags in 5-ply export cartons; custom retail packs on request',
  1, true
),
(
  'dehydrated-onion-powder', 'Dehydrated Onion Powder', 'vegetables',
  'Fine-milled 100% onion powder with intense, consistent flavour. Ideal for seasonings, marinades, soups and savoury snack applications.',
  'Our Dehydrated Onion Powder is milled from premium dehydrated onion slices and passed through fine sieves to deliver a smooth, free-flowing powder. It delivers a strong, uniform onion flavour that stays stable through heat processing, making it a favourite for seasoning houses, instant soup manufacturers and snack food brands. Available in standard 80–100 mesh or custom particle sizes with optional colour and moisture specifications matched to your application.',
  'https://images.pexels.com/photos/5876002/pexels-photo-5876002.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Mesh size: 80–100 standard','Moisture: max 6%','Free-flowing fine powder','Uniform strong flavour'],
  ARRAY['Lab tested per batch','Metal detected','Sieved & graded','Low microbial load'],
  ARRAY['10 kg / 20 kg food-grade poly bags','5-ply export cartons','Custom private-label packing'],
  ARRAY['HSN Code: 07122010','Origin: India','Phytosanitary certificate on request'],
  ARRAY['Ambient temperature storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015',
  '10 kg / 20 kg food-grade LDPE poly bags in 5-ply export cartons; custom retail packs on request',
  2, true
),
(
  'dehydrated-onion-flakes', 'Dehydrated Onion Flakes', 'vegetables',
  'Whole-ring dehydrated onion flakes with the sweetest profile in our range. Perfect for retail packs, mixes and further processing.',
  'Our Dehydrated Onion Flakes are cut from premium white onion bulbs into wide, even rings before drying, retaining the sweetest and mildest profile in our onion range. Flakes are the most versatile cut: they can be supplied as-is for retail and food service, or further processed by the buyer into powder, granules or minced cuts. Consistent ring thickness guarantees even drying and uniform rehydration in the finished dish.',
  'https://images.pexels.com/photos/7333168/pexels-photo-7333168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Ring flakes, 8–12 mm','Moisture: max 6–7%','Mild, sweet profile','Even rehydration'],
  ARRAY['Lab tested per batch','Metal detected','Hand-sorted quality','Microbiologically screened'],
  ARRAY['10 kg / 20 kg food-grade poly bags','5-ply export cartons','Custom private-label packing'],
  ARRAY['HSN Code: 07122010','Origin: India','Certificate of Analysis supplied'],
  ARRAY['Ambient temperature storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015',
  '10 kg / 20 kg food-grade LDPE poly bags in 5-ply export cartons; custom retail packs on request',
  3, false
),
(
  'dehydrated-onion-granules', 'Dehydrated Onion Granules', 'vegetables',
  'Coarse-cut onion granules (0.5–1 mm) engineered for dry blends, spice mixes and pet food applications.',
  'Our Dehydrated Onion Granules sit between flakes and powder: a coarse 0.5–1 mm cut with visible texture and a robust flavour release. Granules are the preferred cut for dry soup mixes, gravy premixes, meat rubs and pet food formulations where both texture and flavour matter. Each lot is sieved to tight cut tolerances and checked for colour uniformity before dispatch.',
  'https://images.pexels.com/photos/5876002/pexels-photo-5876002.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Cut size: 0.5–1 mm','Moisture: max 6%','Robust flavour release','Tight cut tolerance'],
  ARRAY['Lab tested per batch','Metal detected','Sieved & graded','Microbiologically screened'],
  ARRAY['10 kg / 20 kg food-grade poly bags','5-ply export cartons','Custom private-label packing'],
  ARRAY['HSN Code: 07122010','Origin: India','Certificate of Analysis supplied'],
  ARRAY['Ambient temperature storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015',
  '10 kg / 20 kg food-grade LDPE poly bags in 5-ply export cartons; custom retail packs on request',
  4, false
),
(
  'turmeric-powder', 'Turmeric Powder', 'spices',
  'High-curcumin, sun-yellow turmeric ground from select fingers. A staple of Indian origin trade, QC-tested for colour and purity.',
  'Our Turmeric Powder is milled from select turmeric fingers sourced from reputed growing regions of India. We offer grades with curcumin content from 3% up to 5%+, and every lot is checked for volatile oil, lead and moisture before approval. The powder delivers the bright golden-yellow colour and warm earthy aroma that global food brands expect from Indian origin turmeric.',
  'https://images.pexels.com/photos/5504609/pexels-photo-5504609.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Curcumin: 3–5%+ grades','Bright golden colour','100% pure, no fillers','Fine consistent grind'],
  ARRAY['Lab tested per batch','Heavy metal screening','Adulteration checks','ASTA colour value tested'],
  ARRAY['25 kg / 50 kg PP bags','Food-grade liner inside','Custom private-label packing'],
  ARRAY['HSN Code: 09103030','Origin: India','Phytosanitary certificate on request'],
  ARRAY['Cool, dry storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015, Spices Board',
  '25 kg / 50 kg new PP bags with food-grade liners; carton packing for retail packs on request',
  5, true
),
(
  'cumin-seeds', 'Cumin Seeds', 'spices',
  'Bold, aromatic whole cumin seeds with high volatile oil content. Machine-cleaned and sorted to 99% purity.',
  'Our whole Cumin Seeds are sourced from prime Indian growing regions and machine-cleaned, destoned and gravity-sorted to 99% purity. High volatile oil content (2.5%+) gives the seeds their unmistakable warm, aromatic punch whether used whole in pickles and spice blends or ground for seasonings. Available in 99%, 99.5% and 99.9% purity grades with counts per gram to match your spec.',
  'https://images.pexels.com/photos/36870366/pexels-photo-36870366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Purity: 99–99.9%','Volatile oil: 2.5%+','Uniform bold seed size','Machine cleaned & sorted'],
  ARRAY['Lab tested per batch','Aflatoxin screening','Purity graded per lot','Microbiologically screened'],
  ARRAY['25 kg / 50 kg PP bags','Food-grade liner inside','Custom private-label packing'],
  ARRAY['HSN Code: 09093010','Origin: India','Phytosanitary certificate on request'],
  ARRAY['Cool, dry storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015, Spices Board',
  '25 kg / 50 kg new PP bags with food-grade liners; carton packing for retail packs on request',
  6, true
),
(
  'red-chilli-powder', 'Red Chilli Powder', 'spices',
  'Vivid red chilli powder in mild to extra-hot heat levels. Colour and pungency tested for consistent, repeatable heat.',
  'Our Red Chilli Powder is milled from sun-dried chillies of Indian origin and available across the full heat spectrum from mild paprika-style to fiery extra-hot grades. Every lot is tested for ASTA colour value and capsaicin pungency so buyers get the same colour and heat shipment after shipment. Steam-sterilised and cold-milled options are available for markets with strict microbial limits.',
  'https://images.pexels.com/photos/6808976/pexels-photo-6808976.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Heat: mild to extra-hot','ASTA colour tested','No artificial colour','Cold-milled for aroma'],
  ARRAY['Lab tested per batch','Aflatoxin & pesticide screening','ASTA & capsaicin tested','Microbiologically screened'],
  ARRAY['25 kg / 50 kg PP bags','Food-grade liner inside','Custom private-label packing'],
  ARRAY['HSN Code: 09104210','Origin: India','Phytosanitary certificate on request'],
  ARRAY['Cool, dry storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015, Spices Board',
  '25 kg / 50 kg new PP bags with food-grade liners; carton packing for retail packs on request',
  7, true
),
(
  'coriander-seeds', 'Coriander Seeds', 'spices',
  'Citrus-bright whole coriander seeds, machine-cleaned to export grade. The backbone of countless global spice blends.',
  'Our whole Coriander Seeds offer the bright, citrusy aroma that defines blends from curry powder to BBQ rubs. Sourced from reputed Indian growing regions, the seeds are machine-cleaned, sieved and sorted to export grade with split and foreign matter levels kept to a minimum. Whole seeds preserve volatile oils far longer than ground spice, giving your blends a longer shelf life.',
  'https://images.pexels.com/photos/34375933/pexels-photo-34375933.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Grades: eagle & split-free','Bright greenish-tan colour','High volatile oil','Machine cleaned & sieved'],
  ARRAY['Lab tested per batch','Purity graded per lot','Foreign matter controlled','Microbiologically screened'],
  ARRAY['25 kg / 50 kg PP bags','Food-grade liner inside','Custom private-label packing'],
  ARRAY['HSN Code: 09093190','Origin: India','Phytosanitary certificate on request'],
  ARRAY['Cool, dry storage','24-month shelf life','FCL & LCL shipment ready'],
  'FSSAI, APEDA, ISO 9001:2015, Spices Board',
  '25 kg / 50 kg new PP bags with food-grade liners; carton packing for retail packs on request',
  8, false
),
(
  'boric-acid', 'Boric Acid', 'chemicals',
  'Industrial-grade boric acid with high assay purity for glass, ceramics, metallurgy and agrochemical manufacturing.',
  'Our Boric Acid (H3BO3) is supplied in industrial-grade crystalline form with assay purity from 99.5% up to 99.9%. It serves as a critical input in glass and fibreglass manufacturing, ceramics glazing, electroplating, metallurgy fluxes and agrochemical production. Material is packed in moisture-proof lined bags with tight lot-to-lot assay consistency, backed by a Certificate of Analysis with every shipment.',
  'https://images.pexels.com/photos/9243563/pexels-photo-9243563.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Assay purity: 99.5–99.9%','Free-flowing crystals','Low insoluble residue','CoA with every lot'],
  ARRAY['Lab tested per batch','Assay verified','Heavy metal screening','Batch traceability'],
  ARRAY['25 kg / 50 kg HDPE lined bags','Moisture-proof packing','1 MT jumbo bags on request'],
  ARRAY['HSN Code: 28100010','Origin: India','MSDS supplied with shipment'],
  ARRAY['Dry, covered storage','Indefinite shelf life if kept dry','FCL & LCL shipment ready'],
  'ISO 9001:2015, Export Licence (IEC)',
  '25 kg / 50 kg HDPE-lined bags; 1 MT jumbo bags available for bulk consignments',
  9, false
),
(
  'sodium-sulphate-anhydrous', 'Sodium Sulphate – Anhydrous', 'chemicals',
  'High-purity anhydrous sodium sulphate for detergents, textiles, glass and paper industries. Free-flowing, low-moisture grade.',
  'Our Anhydrous Sodium Sulphate (Na2SO4) is a high-purity, free-flowing white powder with moisture kept below 0.2%. It is a staple filler and processing aid for detergent manufacturing, a key chemical for textile dyeing and kraft pulping, and a fining agent in glass production. Consistent whiteness and particle size make it drop-in compatible with automated dosing lines.',
  'https://images.pexels.com/photos/10514729/pexels-photo-10514729.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['Purity: 99%+','Moisture: below 0.2%','Free-flowing white powder','Consistent whiteness'],
  ARRAY['Lab tested per batch','Assay verified','Particle size controlled','Batch traceability'],
  ARRAY['25 kg / 50 kg HDPE lined bags','Moisture-proof packing','1 MT jumbo bags on request'],
  ARRAY['HSN Code: 28331100','Origin: India','MSDS supplied with shipment'],
  ARRAY['Dry, covered storage','Indefinite shelf life if kept dry','FCL & LCL shipment ready'],
  'ISO 9001:2015, Export Licence (IEC)',
  '25 kg / 50 kg HDPE-lined bags; 1 MT jumbo bags available for bulk consignments',
  10, false
)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name, category = EXCLUDED.category,
  short_description = EXCLUDED.short_description, long_description = EXCLUDED.long_description,
  hero_image_url = EXCLUDED.hero_image_url, key_characteristics = EXCLUDED.key_characteristics,
  quality_assurance_tags = EXCLUDED.quality_assurance_tags, packaging_tags = EXCLUDED.packaging_tags,
  export_details_tags = EXCLUDED.export_details_tags, logistics_tags = EXCLUDED.logistics_tags,
  certifications = EXCLUDED.certifications, packaging_options = EXCLUDED.packaging_options,
  display_order = EXCLUDED.display_order, is_featured = EXCLUDED.is_featured;

INSERT INTO blog_posts (slug, title, category_id, excerpt, body, hero_image_url, author_name, author_bio, read_time_minutes, published_at, is_published)
VALUES
(
  'step-by-step-guide-importing-dehydrated-onion',
  'A Step-by-Step Guide to Importing Dehydrated Onion',
  (SELECT id FROM blog_categories WHERE slug = 'export-guidelines'),
  'From HSN codes to phytosanitary certificates: everything a first-time buyer needs to know before placing their first dehydrated onion order from India.',
  E'Importing dehydrated vegetables for the first time can feel overwhelming. Between product specifications, certificates and shipping terms, there is a lot to keep straight. This guide walks through the process end to end, the same way we walk our own first-time buyers through it.\n\n## Step 1: Define your specification\nStart with the cut (kibbled, flakes, granules or powder), mesh size, moisture ceiling and microbiological limits. A clear spec sheet removes almost every downstream dispute. If you are unsure, ask your supplier for a standard specification and a sample.\n\n## Step 2: Get samples and a Certificate of Analysis\nNever place a bulk order without evaluating a sample under your own conditions — cook it, rehydrate it, run it through your line. Pair the sample with a Certificate of Analysis so the lab numbers behind the sample are on record.\n\n## Step 3: Understand the documents\nA typical Indian export consignment includes a commercial invoice, packing list, bill of lading, Certificate of Origin, phytosanitary certificate and, where applicable, a health certificate. Your customs broker will thank you for confirming this list before the goods ship.\n\n## Step 4: Agree on Incoterms and payment terms\nFOB, CFR and CIF change who arranges and pays for freight and insurance. New importers often start with CFR or CIF so the exporter handles the shipping leg. For payment, an LC offers security on both sides once volumes justify the bank charges; advance-plus-balance is common for trial orders.\n\n## Step 5: Plan the shipment and customs clearance\nDehydrated onion is shelf-stable for 24 months, but plan your clearance so product does not sit at port. Share your importer details with the exporter early so pre-clearance documents are issued correctly the first time.\n\n## Step 6: Inspect on arrival and build the relationship\nCheck carton condition, weights and product quality against the approved sample. Feed results back to your supplier — a good export partner treats your feedback as production data for the next lot.\n\nWork with an exporter who already runs this checklist on every consignment, and importing dehydrated onion becomes a routine, repeatable supply line rather than a leap of faith.',
  'https://images.pexels.com/photos/14020705/pexels-photo-14020705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Bhavya Bharatgala', 'Founder & Export Manager, RUDRA EXIM', 6, '2026-11-18', true
),
(
  'why-indian-spices-dominate-global-markets',
  'Why Indian Spices Dominate Global Markets',
  (SELECT id FROM blog_categories WHERE slug = 'industry-insights'),
  'India grows, processes and exports more spice variety than any other country. Here is what makes Indian origin spices the default choice for food brands worldwide.',
  E'India is the world''s largest producer, consumer and exporter of spices. But variety alone does not explain why food brands from Rotterdam to Chicago keep specifying Indian origin. Three structural advantages do.\n\n## Unmatched agro-climatic range\nFrom the cardamom hills of Kerala to the cumin belts of Gujarat and Rajasthan, India spans tropical, arid and temperate growing zones in one country. That range means nearly every commercial spice can be grown domestically, giving buyers a single-origin sourcing strategy for entire spice portfolios.\n\n## Depth of processing infrastructure\nIndia is not just growing spices; it has spent decades building cleaning, steam sterilisation, grinding and QC capacity around them. Exporters can deliver ASTA-tested chilli, steam-treated cumin and lab-certified turmeric with curcumin values guaranteed per lot — the consistency global food manufacturing demands.\n\n## Institutional quality control\nThe Spices Board of India, APEDA and FSSAI together form a layered quality regime covering farm practice, processing hygiene and export documentation. Buyers get traceability and standardised testing that informal supply chains cannot match.\n\n## What buyers should look for\nThe Indian advantage only materialises when you buy from exporters who test every batch. Ask for volatile oil content on whole spices, ASTA colour value on chilli and turmeric, and aflatoxin screening across the board. A supplier who volunteers these numbers before you ask is one worth keeping.',
  'https://images.pexels.com/photos/36870366/pexels-photo-36870366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Bhavya Bharatgala', 'Founder & Export Manager, RUDRA EXIM', 5, '2026-12-02', true
),
(
  'quality-from-farm-to-port',
  'How We Guarantee Quality From Farm to Port',
  (SELECT id FROM blog_categories WHERE slug = 'company-updates'),
  'A look inside the RUDRA EXIM quality system: the checks, tests and controls every consignment passes before it leaves India.',
  E'Quality claims are easy to make and hard to prove. That is why we describe our quality system not as a promise but as a checklist — one that every single consignment passes before it leaves our facility.\n\n## It starts at sourcing\nOur team works directly with farmer groups and aggregators in established growing regions. Raw material is inspected at intake for maturity, damage and foreign matter, and rejected lots never enter processing. Traceability starts here: every intake lot gets a code that follows it through the plant.\n\n## Controlled processing\nWhether we are drying onion, milling turmeric or screening chemical consignments, process parameters — temperature, dwell time, mesh size — are fixed and recorded. Consistent process is what makes consistent product.\n\n## Laboratory verification\nEvery production batch is tested for moisture, microbial load and physical purity. Spices additionally get colour and pungency testing; chemicals get assay verification. Batches that miss spec are held — they are never blended away.\n\n## Metal detection and sieving\nAll food products pass metal detection and final sieving before packing. Packing happens in food-grade, moisture-barrier liners inside 5-ply export cartons or lined PP bags, with lot codes on every carton.\n\n## Documents that match reality\nThe Certificate of Analysis we issue is generated from the actual lab results of your lot — not a template. When our documents and our product agree, customs clears faster and your production line never sees a surprise.\n\nThat is the whole system. No shortcuts, no exceptions — and it is why our buyers reorder.',
  'https://images.pexels.com/photos/1624694/pexels-photo-1624694.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Bhavya Bharatgala', 'Founder & Export Manager, RUDRA EXIM', 4, '2026-12-15', true
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title, category_id = EXCLUDED.category_id, excerpt = EXCLUDED.excerpt,
  body = EXCLUDED.body, hero_image_url = EXCLUDED.hero_image_url, author_name = EXCLUDED.author_name,
  author_bio = EXCLUDED.author_bio, read_time_minutes = EXCLUDED.read_time_minutes,
  published_at = EXCLUDED.published_at, is_published = EXCLUDED.is_published;

INSERT INTO certificates (name, short_description, status_tags, detailed_description, checklist_items, display_order)
VALUES
(
  'FSSAI', 'Food Safety and Standards Authority of India licence for food manufacturing and export.',
  ARRAY['Active','Food Safety'],
  'RUDRA EXIM holds a valid FSSAI licence, the mandatory food safety registration under India''s Food Safety and Standards Act. It authorises us to manufacture, process, store and export food products including dehydrated vegetables and spices. FSSAI compliance means our facility operates under documented hygiene, pest-control and traceability protocols, and that every food consignment is produced under conditions auditable by Indian food authorities.',
  ARRAY['Central licence for export of food products','Documented hygiene and sanitation programme','Traceability from intake lot to packed carton','Periodic authority audits and renewals'],1
),
(
  'APEDA', 'Registration with the Agricultural and Processed Food Products Export Development Authority.',
  ARRAY['Active','Government of India'],
  'APEDA registration under the Ministry of Commerce, Government of India authorises RUDRA EXIM to export agricultural and processed food products, including dehydrated onions and spices. APEDA registration ties us into India''s official agri-export framework, giving our buyers access to consignment-level traceability and government-supervised export documentation.',
  ARRAY['Authorised agri & processed food exporter','Registered exporter identification (RCEF)','Government-supervised export documentation','Access to APEDA traceability systems'],2
),
(
  'ISO 9001:2015', 'Certified quality management system covering sourcing, processing and export operations.',
  ARRAY['Active','Quality Assured'],
  'Our ISO 9001:2015 certification covers the quality management system behind every RUDRA EXIM consignment: supplier qualification, incoming inspection, process control, laboratory testing, packing and document control. For buyers, ISO 9001 means quality at our facility is not personality-dependent — it is system-dependent, independently audited, and consistently applied from one order to the next.',
  ARRAY['Independently audited QMS','Documented process control and SOPs','Corrective action and continuous improvement','Annual surveillance audits'],3
),
(
  'Export Licence (IEC)', 'Importer Exporter Code issued by DGFT, Government of India.',
  ARRAY['Active','DGFT Issued'],
  'The Importer Exporter Code (IEC) is the ten-digit code issued by India''s Directorate General of Foreign Trade that every legal exporter must hold. Our IEC authorises RUDRA EXIM to clear consignments through Indian customs and receive export incentives where applicable. Shipping with an IEC-holding exporter means your documents, customs clearance and remittances follow fully legal, bank-recognised channels.',
  ARRAY['Ten-digit DGFT-issued exporter code','Legal customs clearance of all consignments','Bank-recognised export remittance channels','Annual compliance up to date'],4
),
(
  'UDYAM', 'Registered MSME under the Government of India UDYAM scheme.',
  ARRAY['Active','MSME India'],
  'RUDRA EXIM is a registered MSME under the UDYAM registration system of the Ministry of MSME, Government of India. Registration formalises our standing as a verified Indian enterprise and connects us to official trade-promotion and export-support programmes — one more layer of assurance that you are dealing with a legitimate, government-recognised business.',
  ARRAY['Government-recognised MSME','Verified business registration','Access to official export support programmes','Annual compliance up to date'],5
)
ON CONFLICT DO NOTHING;
