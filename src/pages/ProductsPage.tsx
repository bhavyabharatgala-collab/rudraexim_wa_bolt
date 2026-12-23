import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, useAsyncData } from '@/lib/data';
import { CtaSection, ErrorState, PageHero, SectionHeading, Spinner } from '@/components/ui';
import ProductCard from '@/components/ProductCard';

const CATEGORY_TABS = [
  { key: 'all', label: 'All Products' },
  { key: 'vegetables', label: 'Dehydrated Vegetables' },
  { key: 'spices', label: 'Spices' },
  { key: 'chemicals', label: 'Industrial Chemicals' },
];

export default function ProductsPage() {
  const products = useAsyncData(fetchProducts, []);
  const [params, setParams] = useSearchParams();
  const active = params.get('category') ?? 'all';

  const grouped = useMemo(() => {
    const list = products.data ?? [];
    const categories = ['vegetables', 'spices', 'chemicals'];
    return categories
      .map((cat) => ({
        cat,
        items: list.filter((p) => p.category === cat),
      }))
      .filter((g) => g.items.length > 0);
  }, [products.data]);

  const filtered = active === 'all' ? grouped : grouped.filter((g) => g.cat === active);

  return (
    <>
      <PageHero
        title="Our Products"
        subtitle="Dehydrated vegetables, Indian origin spices and industrial chemicals — lab-tested, export-ready and packed to your specification."
        image="https://images.pexels.com/photos/36870366/pexels-photo-36870366.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Product Range"
            title="Everything We Ship, In One Place"
            description="Every product page carries full specifications, packaging options and export details. Request a sample before you commit."
          />

          {/* Category filter tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setParams(tab.key === 'all' ? {} : { category: tab.key })}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  active === tab.key
                    ? 'bg-pine-950 text-white'
                    : 'bg-pine-50 text-pine-700 hover:bg-pine-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {products.loading ? (
            <Spinner label="Loading products…" />
          ) : products.error ? (
            <div className="mt-10 flex justify-center">
              <ErrorState message={products.error} onRetry={products.reload} />
            </div>
          ) : (
            <div className="mt-12 space-y-14">
              {filtered.map((group) => (
                <div key={group.cat}>
                  <div className="mb-6 flex items-center gap-4">
                    <h2 className="font-display text-xl font-extrabold text-pine-950">
                      {CATEGORY_TABS.find((t) => t.key === group.cat)?.label}
                    </h2>
                    <span className="h-px flex-1 bg-pine-100" />
                    <span className="text-sm text-pine-500">{group.items.length} products</span>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {group.items.map((p, i) => (
                      <div
                        key={p.id}
                        className="animate-fade-up"
                        style={{ animationDelay: `${i * 60}ms` }}
                      >
                        <ProductCard product={p} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection
        title="Need a Product You Don't See?"
        description="Our sourcing network covers far more than this list. Send us your specification — chances are we can supply it."
        primaryLabel="Ask About a Product"
      />
    </>
  );
}
