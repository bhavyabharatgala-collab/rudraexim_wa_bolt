import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Compass,
  Eye,
  FileCheck,
  Globe2,
  Handshake,
  Leaf,
  Scale,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { STATS } from '@/lib/company';
import { CtaSection, PageHero, SectionHeading } from '@/components/ui';

const features = [
  {
    icon: Leaf,
    title: 'Direct Sourcing',
    text: 'We buy at origin from farmer groups and vetted aggregators in India’s best growing regions.',
  },
  {
    icon: ShieldCheck,
    title: 'In-House QC',
    text: 'Moisture, microbial and purity testing on every batch — nothing ships on assumption.',
  },
  {
    icon: FileCheck,
    title: 'Documentation Desk',
    text: 'Invoices, certificates of origin and phytosanitary papers prepared by our own team.',
  },
  {
    icon: Globe2,
    title: 'Global Reach',
    text: 'Regular sailings to the Middle East, Europe, Americas, Africa and Southeast Asia.',
  },
];

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'Our documents match our product. Always.' },
  { icon: Scale, title: 'Fair Dealing', text: 'Honest pricing for growers and buyers alike.' },
  { icon: Target, title: 'Precision', text: 'Specs are commitments, not approximations.' },
  { icon: Handshake, title: 'Partnership', text: 'We win when our buyers’ lines keep running.' },
  { icon: Award, title: 'Excellence', text: 'Every container is an advertisement for the next.' },
  { icon: Compass, title: 'Responsibility', text: 'Sourced sustainably, shipped responsibly.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About RUDRA EXIM"
        subtitle="A Gujarat-based export house connecting Indian farms and factories to buyers in more than 25 countries."
        image="https://images.pexels.com/photos/14020705/pexels-photo-14020705.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Who we are */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Are"
            title="Small Enough to Care, Large Enough to Deliver"
            description="RUDRA EXIM was founded on a simple observation: global buyers wanted Indian quality, but too often received inconsistent supply and unclear paperwork. We built the company to fix both — with origin-level sourcing and a documentation desk that treats paperwork as part of the product."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="animate-fade-up rounded-xl border border-pine-100 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="inline-flex rounded-lg bg-brand-50 p-3 text-brand-600">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-pine-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-pine-950 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-brand-500 sm:text-4xl">
                {s.value.toLocaleString()}
                {s.suffix}
              </p>
              <p className="mt-1 text-sm font-medium text-pine-300">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & vision */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white shadow-lift sm:p-10">
            <Target className="h-10 w-10 text-brand-200" />
            <h2 className="mt-5 font-display text-2xl font-extrabold">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-brand-100">
              To make sourcing from India as reliable as buying locally — through lab-verified
              quality, transparent documentation and delivery dates our buyers can plan a factory
              around.
            </p>
          </div>
          <div className="rounded-2xl bg-pine-950 p-8 text-white shadow-lift sm:p-10">
            <Eye className="h-10 w-10 text-pine-400" />
            <h2 className="mt-5 font-display text-2xl font-extrabold">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-pine-200">
              To become the first name importers think of for dehydrated vegetables, spices and
              industrial chemicals from India — known not for what we promise, but for what we
              consistently ship.
            </p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-pine-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Values"
            title="The Principles Behind Every Consignment"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="animate-fade-up rounded-xl border border-pine-100 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="inline-flex rounded-lg bg-pine-50 p-3 text-pine-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-pine-950">{title}</h3>
                <p className="mt-1.5 text-sm text-pine-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Story" title="From First Container to Five Continents" />
          <div className="relative mt-12 border-l-2 border-pine-200 pl-8">
            {[
              { year: '2015', title: 'Founded in Gujarat', text: 'RUDRA EXIM begins trading agri-commodities from India’s most productive growing regions.' },
              { year: '2018', title: 'First Dehydrated Onion Shipment', text: 'Our own processing partnerships come online; the first full-container onion export ships to the Middle East.' },
              { year: '2021', title: 'Spices Division Launched', text: 'Lab-tested turmeric, cumin and chilli lines open doors with seasoning houses across Europe.' },
              { year: '2023', title: 'Industrial Chemicals Added', text: 'High-assay boric acid and sodium sulphate complete the portfolio for industrial buyers.' },
              { year: '2026', title: '25+ Countries & Counting', text: '1,200+ containers shipped, with buyers on five continents and a 98% on-time record.' },
            ].map((t) => (
              <div key={t.year} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-brand-600 bg-white" />
                <span className="font-display text-sm font-extrabold uppercase tracking-wider text-brand-600">
                  {t.year}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-pine-950">{t.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-pine-600">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Let's Build a Supply Line Together"
        description="Whether you need one trial pallet or a standing monthly program, we'd like to earn your business."
      />
    </>
  );
}
