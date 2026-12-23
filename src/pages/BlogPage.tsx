import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchBlogCategories, fetchBlogPosts, useAsyncData } from '@/lib/data';
import { CtaSection, ErrorState, PageHero, Spinner, formatDate } from '@/components/ui';

const PAGE_SIZE = 6;

export default function BlogPage() {
  const posts = useAsyncData(fetchBlogPosts, []);
  const categories = useAsyncData(fetchBlogCategories, []);
  const [activeCat, setActiveCat] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const list = posts.data ?? [];
    if (activeCat === 'all') return list;
    return list.filter((p) => p.category?.slug === activeCat);
  }, [posts.data, activeCat]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const selectCategory = (slug: string) => {
    setActiveCat(slug);
    setPage(1);
  };

  return (
    <>
      <PageHero
        title="Export Insights & Blog"
        subtitle="Practical guides, market commentary and company news for importers sourcing from India."
        image="https://images.pexels.com/photos/29002683/pexels-photo-29002683.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filter tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => selectCategory('all')}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                activeCat === 'all'
                  ? 'bg-pine-950 text-white'
                  : 'bg-pine-50 text-pine-700 hover:bg-pine-100'
              }`}
            >
              All Posts
            </button>
            {(categories.data ?? []).map((cat) => (
              <button
                key={cat.id}
                onClick={() => selectCategory(cat.slug)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  activeCat === cat.slug
                    ? 'bg-pine-950 text-white'
                    : 'bg-pine-50 text-pine-700 hover:bg-pine-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {posts.loading ? (
            <Spinner label="Loading articles…" />
          ) : posts.error ? (
            <div className="mt-10 flex justify-center">
              <ErrorState message={posts.error} onRetry={posts.reload} />
            </div>
          ) : visible.length === 0 ? (
            <p className="py-16 text-center text-pine-600">
              No articles in this category yet — check back soon.
            </p>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((post, i) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group flex animate-fade-up flex-col overflow-hidden rounded-xl border border-pine-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  style={{ animationDelay: `${i * 60}ms` }}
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
                    <h2 className="mt-3 font-display text-base font-bold leading-snug text-pine-950 group-hover:text-brand-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-pine-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-pine-500">
                      <span>{post.read_time_minutes} min read</span>
                      <span>By {post.author_name}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(Math.max(1, current - 1))}
                disabled={current === 1}
                aria-label="Previous page"
                className="rounded-lg border border-pine-200 p-2.5 text-pine-700 transition-colors hover:border-brand-500 hover:text-brand-600 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`h-10 w-10 rounded-lg text-sm font-semibold transition-colors ${
                    n === current
                      ? 'bg-pine-950 text-white'
                      : 'border border-pine-200 text-pine-700 hover:border-brand-500 hover:text-brand-600'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage(Math.min(totalPages, current + 1))}
                disabled={current === totalPages}
                aria-label="Next page"
                className="rounded-lg border border-pine-200 p-2.5 text-pine-700 transition-colors hover:border-brand-500 hover:text-brand-600 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaSection
        title="From Reading to Sourcing"
        description="The fastest way to learn about Indian export quality is to sample it. Request yours today."
      />
    </>
  );
}
