import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 font-display text-2xl font-extrabold text-pine-950">Page Not Found</h1>
      <p className="mt-3 max-w-md text-pine-600">
        The page you're looking for doesn't exist or may have moved. Try the products or blog
        sections, or head back home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-pine-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center rounded-lg border-2 border-pine-900 px-6 py-3 text-sm font-semibold text-pine-900 transition-colors hover:bg-pine-950 hover:text-white"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
