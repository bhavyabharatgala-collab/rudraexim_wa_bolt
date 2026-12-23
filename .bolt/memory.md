# Project memory

## Product intent & audience

- RUDRA EXIM: corporate/exporter website for an Indian trading company selling three product categories: dehydrated onion cuts, Indian spices, and industrial chemicals.
- Primary audience: international B2B buyers; key conversion action is a "Get Quote" / enquiry submission.
- Content is database-driven (Supabase) so products, blog posts, and certificates can be updated without code changes.

## Brand personality & voice

- Professional export/trade tone: trustworthy, established, compliance-focused (FSSAI, APEDA, ISO 9001:2015, Export Licence IEC, UDYAM certifications).
- Trust signals are central: stats, certifications, testimonials-style "why choose us", contact details prominently displayed (top bar, footer, WhatsApp button).

## Visual design & UX direction

- Palette: terracotta-orange primary with deep pine-green accents.
- Typography: Plus Jakarta Sans for headings, Inter for body text.
- Logo: anchor mark + wordmark; custom favicon.
- Global layout: top utility bar (email, phone, socials), sticky header with full nav + "Get Quote" CTA, rich footer (blurb, quick-enquiry form, quick links, product links, contact info).
- Interactions: auto-rotating hero carousel, animated stat counters, category filter tabs, hover states typical of a polished marketing site.
- Product detail page pattern: spec groups, sticky quote box, tabbed content (Overview / Export Quality / Packaging), related products.
- Blog pattern: listing with filters + pagination, detail page with author box and mid-article CTA.
- Placeholder stock imagery used for products; to be swapped for real photography later via the database.
- 404 page and legal pages (Privacy Policy, Terms & Conditions) included.

## Decisions, constraints & rationale

- Framework: Vite + React (JSX, Tailwind, lucide-react icons) per `.bolt/prompt` instructions; no extra UI/icon packages installed.
- Route structure uses `@/` path alias for modules (per `.bolt/prompt`).
- 10 routes total: Home, About, Products (with category filters), Product detail, Certificates, Blog listing, Blog detail, Contact, Privacy Policy, Terms & Conditions (+ 404).
- Database schema (5 tables): products, blog posts, blog categories, certificates, enquiries.
- Access policy: public read on catalog/content tables; enquiries are write-only from the public side (submissions can be inserted but never read back through the site) — intentional for a public contact form; flagged security advisory accepted as correct-by-design.
- Seeded data: 10 products across the three categories, 3 blog articles, 5 certifications.
- Contact form writes directly to the enquiries table; WhatsApp quick-contact button on Contact page; embedded map.
- Build verified clean; project considered feature-complete for launch.

## Open questions & assumptions

- Real product photography still needs to replace stock images (swappable via database).
- Whether blog/enquiry content management should happen purely in the Supabase dashboard or eventually need an admin UI.
- Enquiry read access is admin-only via Supabase directly; no in-app admin view exists — may be requested later.
- Assumed provided email/phone contact details are final; may need updating if company info changes.