import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FileText, ListChecks, Sparkles } from 'lucide-react';
import { fetchProducts, useAsyncData } from '@/lib/data';
import type { Product } from '@/lib/types';
import {
  CtaSection,
  ErrorState,
  PageHero,
  Spinner,
  TitledList,
} from '@/components/ui';
import ProductCard from '@/components/ProductCard';
import NotFoundPage from './NotFoundPage';

function SpecGroup({
  title,
  icon,
  tags,
  color,
}: {
  title: string;
  icon: string;
  tags: string[];
  color: string;
}) {
  return (
    <div className="rounded-xl border border-pine-100 bg-white p-5 shadow-card">
      <div className="flex items-center gap-2.5">
        <span className={`inline-flex rounded-lg p-2 text-xl ${color}`}>{icon}</span>
        <h3 className="font-display text-sm font-bold text-pine-950">{title}</h3>
      </div>
      <ul className="mt-3 space-y-2">
        {tags.map((tag) => (
          <li key={tag} className="flex items-start gap-2 text-sm text-pine-700">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const products = useAsyncData(fetchProducts, []);
  const product = (products.data ?? []).find((p) => p.slug === slug);

  useEffect(() => {
    if (slug) {
      document.title = `${product?.name ?? 'Product'} | RUDRA EXIM`;
    }
    return () => {
      document.title = 'RUDRA EXIM | Indian Exporter of Dehydrated Vegetables, Spices & Chemicals';
    };
  }, [slug, product?.name]);

  if (products.loading) return <Spinner label="Loading product…" />;
  if (products.error)
    return (
      <div className="py-24">
        <ErrorState message={products.error} onRetry={products.reload} />
      </div>
    );
  if (!product) return <NotFoundPage />;

  return (
    <>
      <PageHero
        title={product.name}
        subtitle={product.short_description}
        image={product.hero_image_url}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: product.name },
        ]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Image + spec groups */}
            <div className="space-y-6 lg:col-span-3">
              <img
                src={product.hero_image_url}
                alt={product.name}
                className="aspect-[16/9] w-full rounded-2xl object-cover shadow-lift"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <SpecGroup
                  title="Quality Assurance"
                  icon="🛡️"
                  tags={product.quality_assurance_tags}
                  color="bg-pine-50"
                />
                <SpecGroup
                  title="Packaging"
                  icon="📦"
                  tags={product.packaging_tags}
                  color="bg-brand-50"
                />
                <SpecGroup
                  title="Export Details"
                  icon="📋"
                  tags={product.export_details_tags}
                  color="bg-brand-50"
                />
                <SpecGroup
                  title="Logistics"
                  icon="🚢"
                  tags={product.logistics_tags}
                  color="bg-pine-50"
                />
              </div>
            </div>

            {/* Quote box */}
            <div className="lg:col-span-2">
              <div className="sticky top-32 space-y-5 rounded-2xl border border-pine-100 bg-pine-50 p-6 sm:p-8">
                <h2 className="font-display text-xl font-extrabold text-pine-950">
                  Request a Quote
                </h2>
                <p className="text-sm text-pine-600">
                  Share your target volume, destination port and packaging preference — we'll reply
                  with pricing and a sample offer.
                </p>
                <dl className="space-y-3 border-t border-pine-200 pt-5 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-pine-500">
                      Certifications
                    </dt>
                    <dd className="mt-0.5 font-medium text-pine-900">{product.certifications}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-pine-500">
                      Packaging Options
                    </dt>
                    <dd className="mt-0.5 font-medium text-pine-900">{product.packaging_options}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-pine-500">
                      Category
                    </dt>
                    <dd className="mt-0.5 font-medium capitalize text-pine-900">
                      {product.category}
                    </dd>
                  </div>
                </dl>
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="block rounded-lg bg-brand-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-card transition-all hover:bg-brand-700 hover:shadow-lift"
                >
                  Get Quote for {product.name.split('–')[0].trim()}
                </Link>
                <a
                  href="https://wa.me/917016356381"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="block rounded-lg border border-pine-300 px-5 py-3 text-center text-sm font-semibold text-pine-800 transition-colors hover:border-brand-500 hover:text-brand-600"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs panel */}
      <section className="bg-pine-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductTabs product={product} />
        </div>
      </section>

      {/* Related products */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-pine-950">Related Products</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(products.data ?? [])
              .filter((p) => p.slug !== product.slug)
              .slice(0, 4)
              .map((p, i) => (
                <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <ProductCard product={p} />
                </div>
              ))}
          </div>
        </div>
      </section>

      <CtaSection
        title={`Source ${product.name.split('–')[0].trim()} from India`}
        description="Sampling available before full-container commitments. Tell us your spec and we'll take it from there."
      />
    </>
  );
}


function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState(0);
  const tabs = [
    { label: 'Overview', icon: Sparkles },
    { label: 'Export Quality', icon: ListChecks },
    { label: 'Packaging', icon: FileText },
  ];

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            onClick={() => setTab(i)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              tab === i ? 'bg-pine-950 text-white' : 'bg-white text-pine-700 hover:bg-pine-100'
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-white p-6 shadow-card sm:p-10">
        {tab === 0 && (
          <div className="animate-fade-up">
            <h3 className="font-display text-lg font-bold text-pine-950">Overview</h3>
            <p className="mt-3 leading-relaxed text-pine-700">{product.long_description}</p>
            <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-pine-950">
              Key Characteristics
            </h4>
            <div className="mt-3">
              <TitledList items={product.key_characteristics} />
            </div>
          </div>
        )}
        {tab === 1 && (
          <div className="animate-fade-up">
            <h3 className="font-display text-lg font-bold text-pine-950">Export Quality</h3>
            <p className="mt-3 text-sm leading-relaxed text-pine-700">
              Every consignment is tested against the agreed specification and accompanied by a
              Certificate of Analysis from the actual production lot.
            </p>
            <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-pine-950">
              Quality Controls Applied
            </h4>
            <div className="mt-3">
              <TitledList items={product.quality_assurance_tags} />
            </div>
            <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-pine-950">
              Export Documentation
            </h4>
            <div className="mt-3">
              <TitledList items={product.export_details_tags} />
            </div>
          </div>
        )}
        {tab === 2 && (
          <div className="animate-fade-up">
            <h3 className="font-display text-lg font-bold text-pine-950">Packaging &amp; Logistics</h3>
            <p className="mt-3 text-sm leading-relaxed text-pine-700">
              {product.packaging_options}
            </p>
            <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-pine-950">
              Packaging Details
            </h4>
            <div className="mt-3">
              <TitledList items={product.packaging_tags} />
            </div>
            <h4 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-pine-950">
              Shipping &amp; Storage
            </h4>
            <div className="mt-3">
              <TitledList items={product.logistics_tags} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
