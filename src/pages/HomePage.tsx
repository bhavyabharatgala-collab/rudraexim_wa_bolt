import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck,
  Globe2,
  Handshake,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CATEGORY_LABELS, STATS } from '@/lib/company';
import { useAsyncData, fetchProducts, fetchBlogPosts } from '@/lib/data';
import { CtaSection, ErrorState, SectionHeading, Spinner, formatDate } from '@/components/ui';
import ProductCard from '@/components/ProductCard';

const HERO_IMAGES = [
  'https://images.pexels.com/photos/7333168/pexels-photo-7333168.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/36870366/pexels-photo-36870366.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/14020705/pexels-photo-14020705.jpeg?auto=compress&cs=tinysrgb&w=1920',
];

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-extrabold text-brand-500 sm:text-4xl">
        {display.toLocaleString()}
        {suffix}
      </p>
      <p className="mt-1 text-sm font-medium text-pine-600">{label}</p>
    </div>
  );
}

function HeroCarousel() {
  const slides = [
    {
      image: HERO_IMAGES[0],
      eyebrow: 'Dehydrated Vegetables',
      title: 'Dehydrated Onion, Dried to Perfection',
      text: 'Kibbled, flakes, granules and powder — lab-tested in every batch, packed for the world.',
      to: '/products/dehydrated-white-onion-kibbled',
    },
    {
      image: HERO_IMAGES[1],
      eyebrow: 'Indian Origin Spices',
      title: 'Spices with Guaranteed Colour & Pungency',
      text: 'Turmeric, cumin, chilli and more. ASTA-tested, machine-cleaned, export-ready.',
      to: '/products/turmeric-powder',
    },
    {
      image: HERO_IMAGES[2],
      eyebrow: 'Global Logistics',
      title: 'From Our Facility to Your Port, On Time',
      text: 'Complete export documentation, FCL & LCL ready, 98% on-time delivery across 25+ countries.',
      to: '/about',
    },
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [slides.length]);

  const slide = slides[index];

  return (
    <section className="relative h-[560px] overflow-hidden bg-pine-950 sm:h-[600px]">
      {slides.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            i === index ? 'opacity-40 animate-kenburns' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-pine-950 via-pine-950/80 to-pine-950/30" />
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div key={index} className="max-w-2xl animate-fade-up">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-400">
            {slide.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            {slide.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-pine-200 sm:text-lg">{slide.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={slide.to}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-card transition-all hover:bg-brand-700 hover:shadow-lift"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-400 hover:text-brand-400"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-8 bg-brand-500' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
      <button
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white backdrop-blur transition-colors hover:bg-brand-600 sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => setIndex((index + 1) % slides.length)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white backdrop-blur transition-colors hover:bg-brand-600 sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  );
}

const whyChoose = [
  {
    icon: ShieldCheck,
    title: 'Lab-Tested Quality',
    text: 'Every batch is moisture, microbial and purity tested before it leaves our facility.',
  },
  {
    icon: FileCheck,
    title: 'Complete Documentation',
    text: 'Invoice to phytosanitary certificate — export paperwork done right, the first time.',
  },
  {
    icon: Globe2,
    title: '25+ Countries Served',
    text: 'Experience shipping to the Middle East, Europe, Americas, Africa and Asia.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    text: '98% of our consignments ship on schedule, backed by reliable logistics partners.',
  },
  {
    icon: PackageCheck,
    title: 'Custom Packaging',
    text: 'Bulk export packs or private-label retail — packed to your market’s requirements.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Partnership',
    text: 'We grow with our buyers: transparent pricing, steady specs, honest communication.',
  },
];

const timeline = [
  { year: '2015', title: 'Founded in Gujarat', text: 'RUDRA EXIM begins trading agri-commodities from India’s most productive growing regions.' },
  { year: '2018', title: 'First Dehydrated Onion Shipment', text: 'Our own processing partnerships come online; the first full-container onion export ships to the Middle East.' },
  { year: '2021', title: 'Spices Division Launched', text: 'Lab-tested turmeric, cumin and chilli lines open doors with seasoning houses across Europe.' },
  { year: '2023', title: 'Industrial Chemicals Added', text: 'High-assay boric acid and sodium sulphate complete the portfolio for industrial buyers.' },
  { year: '2026', title: '25+ Countries & Counting', text: '1,200+ containers shipped, with buyers on five continents and a 98% on-time record.' },
];

export default function HomePage() {
  const products = useAsyncData(fetchProducts, []);
  const posts = useAsyncData(fetchBlogPosts, []);

  const featured = (products.data ?? []).filter((p) => p.is_featured).slice(0, 3);
  const latestPosts = (posts.data ?? []).slice(0, 3);
  const categories = ['vegetables', 'spices', 'chemicals'];

  return (
    <>
      <HeroCarousel />

      {/* Stats bar */}
      <section className="border-b border-pine-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <Counter key={s.label} {...s} />
          ))}
        </div>
      </section>

      {/* About snippet */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/6585817/pexels-photo-6585817.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Cargo containers at a shipping yard"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift"
            />
            <div className="absolute -bottom-6 -right-2 rounded-xl bg-brand-600 p-5 text-white shadow-lift sm:right-6">
              <p className="font-display text-3xl font-extrabold">10+</p>
              <p className="text-xs font-medium uppercase tracking-wider text-brand-100">
                Years of Export Experience
              </p>
            </div>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="An Export House Built on Verified Quality"
              description="RUDRA EXIM is a Gujarat-based export company supplying dehydrated vegetables, Indian origin spices and industrial chemicals to food processors, seasoning houses and manufacturers worldwide. We combine deep sourcing relationships with in-house quality control, so every consignment arrives exactly as specified."
            />
            <ul className="mt-6 space-y-3">
              {[
                'Sourcing directly from established growing regions',
                'Every batch lab-tested with Certificate of Analysis',
                'Full export documentation handled in-house',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-pine-800">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border-2 border-pine-900 px-6 py-3 text-sm font-semibold text-pine-900 transition-colors hover:bg-pine-950 hover:text-white"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section className="bg-pine-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Three Categories, One Quality Standard"
            description="From the farm gate to the factory floor, every category is held to the same testing and documentation discipline."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <Link
                key={cat}
                to={`/products?category=${cat}`}
                className="group relative overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img
                  src={
                    cat === 'vegetables'
                      ? 'https://images.pexels.com/photos/7333168/pexels-photo-7333168.jpeg?auto=compress&cs=tinysrgb&w=900'
                      : cat === 'spices'
                        ? 'https://images.pexels.com/photos/5504609/pexels-photo-5504609.jpeg?auto=compress&cs=tinysrgb&w=900'
                        : 'https://images.pexels.com/photos/9243563/pexels-photo-9243563.jpeg?auto=compress&cs=tinysrgb&w=900'
                  }
                  alt={CATEGORY_LABELS[cat].label}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-950 via-pine-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    {CATEGORY_LABELS[cat].label}
                  </h3>
                  <p className="mt-1 text-sm text-pine-200">{CATEGORY_LABELS[cat].blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400">
                    Browse Category
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Products"
            title="What Our Buyers Order Most"
            description="Our most requested lines — all available for sampling before you commit to a full container."
          />
          {products.loading ? (
            <Spinner label="Loading products…" />
          ) : products.error ? (
            <div className="mt-10 flex justify-center">
              <ErrorState message={products.error} onRetry={products.reload} />
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p, i) => (
                <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-pine-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-pine-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Six Reasons Buyers Stay With Us
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="rounded-xl border border-pine-800 bg-pine-900/60 p-6 transition-colors hover:border-brand-500/60"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="inline-flex rounded-lg bg-brand-600/15 p-3 text-brand-400">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications snippet */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Certifications"
                title="Certified, Registered, Audit-Ready"
                description="Our certifications are not wall decorations — they are the operating system behind every consignment we ship."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                {['FSSAI', 'APEDA', 'ISO 9001:2015', 'Export Licence (IEC)', 'UDYAM'].map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-2 rounded-full border border-pine-200 bg-white px-4 py-2 text-sm font-semibold text-pine-800 shadow-card"
                  >
                    <Award className="h-4 w-4 text-brand-600" />
                    {c}
                  </span>
                ))}
              </div>
              <Link
                to="/certificates"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                View All Certificates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: ShieldCheck, label: 'Food safety licensed' },
                { icon: FileCheck, label: 'Government registered exporter' },
                { icon: Award, label: 'Independently audited QMS' },
                { icon: Truck, label: 'Export documentation in-house' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-pine-100 bg-pine-50 p-5 text-center"
                >
                  <Icon className="mx-auto h-6 w-6 text-pine-700" />
                  <p className="mt-2 text-sm font-semibold text-pine-900">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest blog */}
      <section className="bg-pine-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="From the Blog"
            title="Export Knowledge, Shared Freely"
            description="Guides and insights for importers of Indian agri and chemical products."
          />
          {posts.loading ? (
            <Spinner label="Loading articles…" />
          ) : posts.error ? (
            <div className="mt-10 flex justify-center">
              <ErrorState message={posts.error} onRetry={posts.reload} />
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {latestPosts.map((post, i) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-pine-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={post.hero_image_url}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs text-pine-500">
                      {post.category && (
                        <span className="rounded-full bg-brand-50 px-2.5 py-1 font-semibold text-brand-700">
                          {post.category.name}
                        </span>
                      )}
                      <span>{formatDate(post.published_at)}</span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold leading-snug text-pine-950 group-hover:text-brand-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-pine-600 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 text-xs font-medium text-pine-500">
                      {post.read_time_minutes} min read
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Journey"
            title="A Decade of Steady Growth"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {timeline.map((t) => (
              <div
                key={t.year}
                className="relative rounded-xl border border-pine-100 bg-white p-5 shadow-card"
              >
                <span className="font-display text-2xl font-extrabold text-brand-600">{t.year}</span>
                <h3 className="mt-2 font-display text-sm font-bold text-pine-950">{t.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-pine-600">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Ready to Source from India?"
        description="Tell us what you need — cuts, specs, volumes and destination. We'll reply with pricing and samples within one business day."
      />
    </>
  );
}
