import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Link as LinkIcon } from 'lucide-react';
import { fetchBlogPostBySlug, fetchBlogPosts, useAsyncData } from '@/lib/data';
import { CtaSection, ErrorState, PageHero, Spinner, formatDate } from '@/components/ui';
import NotFoundPage from './NotFoundPage';

function renderBody(body: string) {
  return body.split('\n\n').map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={i} className="mt-8 font-display text-xl font-extrabold text-pine-950 first:mt-0">
          {trimmed.slice(3)}
        </h2>
      );
    }
    return (
      <p key={i} className="mt-4 leading-relaxed text-pine-700 first:mt-0">
        {trimmed}
      </p>
    );
  });
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = useAsyncData(() => fetchBlogPostBySlug(slug ?? ''), [slug]);
  const allPosts = useAsyncData(fetchBlogPosts, []);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (post.data) document.title = `${post.data.title} | RUDRA EXIM Blog`;
    return () => {
      document.title = 'RUDRA EXIM | Indian Exporter of Dehydrated Vegetables, Spices & Chemicals';
    };
  }, [post.data]);

  if (post.loading) return <Spinner label="Loading article…" />;
  if (post.error)
    return (
      <div className="py-24">
        <ErrorState message={post.error} onRetry={post.reload} />
      </div>
    );
  if (!post.data) return <NotFoundPage />;

  const article = post.data;
  const related = (allPosts.data ?? [])
    .filter((p) => p.slug !== article.slug)
    .slice(0, 3);

  const shareUrl = window.location.href;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable; ignore
    }
  };

  return (
    <>
      <PageHero
        title={article.title}
        image={article.hero_image_url}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
          { label: article.category?.name ?? 'Article' },
        ]}
      />

      <article className="py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-pine-500">
            {article.category && (
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-700">
                {article.category.name}
              </span>
            )}
            <span>{formatDate(article.published_at)}</span>
            <span aria-hidden>•</span>
            <span>{article.read_time_minutes} min read</span>
          </div>

          <img
            src={article.hero_image_url}
            alt={article.title}
            className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover shadow-lift"
          />

          {/* Author box */}
          <div className="mt-8 flex items-center gap-4 rounded-xl border border-pine-100 bg-pine-50 p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine-950 font-display text-lg font-extrabold text-white">
              {article.author_name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-pine-950">{article.author_name}</p>
              <p className="text-xs text-pine-600">{article.author_bio}</p>
            </div>
          </div>

          <div className="mt-8">{renderBody(article.body)}</div>

          {/* Category tags + share */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-pine-100 pt-6">
            <div className="flex flex-wrap gap-2">
              {article.category && (
                <Link
                  to={`/blog?category=${article.category.slug}`}
                  className="rounded-full bg-pine-50 px-3.5 py-1.5 text-xs font-semibold text-pine-700 hover:bg-pine-100 transition-colors"
                >
                  #{article.category.name.replace(/\s+/g, '')}
                </Link>
              )}
              <span className="rounded-full bg-pine-50 px-3.5 py-1.5 text-xs font-semibold text-pine-700">
                #ExportFromIndia
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-pine-200 px-4 py-2 text-xs font-semibold text-pine-700 transition-colors hover:border-brand-500 hover:text-brand-600"
            >
              <LinkIcon className="h-3.5 w-3.5" />
              {copied ? 'Link Copied!' : 'Copy Link'}
            </button>
          </div>

          {/* Mid-article CTA */}
          <div className="mt-12 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-center text-white shadow-lift">
            <h2 className="font-display text-xl font-extrabold sm:text-2xl">
              Sourcing the Products We Write About?
            </h2>
            <p className="mt-2 text-sm text-brand-100">
              Get samples, specs and pricing direct from the export team.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
            >
              Get a Quote
            </Link>
          </div>

          {/* Related posts */}
          <div className="mt-14">
            <h2 className="font-display text-xl font-extrabold text-pine-950">Related Articles</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="group overflow-hidden rounded-xl border border-pine-100 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={rel.hero_image_url}
                      alt={rel.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-pine-500">{formatDate(rel.published_at)}</p>
                    <h3 className="mt-1.5 font-display text-sm font-bold leading-snug text-pine-950 group-hover:text-brand-600 transition-colors">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaSection
        title="Questions About Exporting from India?"
        description="Our team answers specification, documentation and logistics questions every day. Ask yours."
        primaryLabel="Contact Us"
      />
    </>
  );
}
