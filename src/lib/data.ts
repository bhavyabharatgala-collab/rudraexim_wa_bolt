import { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { BlogCategory, BlogPost, Certificate, Product } from './types';

function handleError(context: string, error: unknown): never {
  console.error(`[${context}]`, error);
  throw new Error('Failed to load data. Please check your connection and try again.');
}

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('display_order', { ascending: true });
  if (error) return handleError('fetchProducts', error);
  return data ?? [];
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) return handleError('fetchProductBySlug', error);
  return data;
}

export async function fetchFeaturedProducts(limit = 3): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .order('display_order', { ascending: true })
    .limit(limit);
  if (error) return handleError('fetchFeaturedProducts', error);
  return data ?? [];
}

export async function fetchBlogCategories(): Promise<BlogCategory[]> {
  const { data, error } = await supabase
    .from('blog_categories')
    .select('*')
    .order('name', { ascending: true });
  if (error) return handleError('fetchBlogCategories', error);
  return data ?? [];
}

export async function fetchBlogPosts(): Promise<(BlogPost & { category: BlogCategory | null })[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*, category:blog_categories(id, name, slug)')
    .eq('is_published', true)
    .order('published_at', { ascending: false });
  if (error) return handleError('fetchBlogPosts', error);
  return (data ?? []) as (BlogPost & { category: BlogCategory | null })[];
}

export async function fetchBlogPostBySlug(
  slug: string
): Promise<(BlogPost & { category: BlogCategory | null }) | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*, category:blog_categories(id, name, slug)')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();
  if (error) return handleError('fetchBlogPostBySlug', error);
  return (data as BlogPost & { category: BlogCategory | null }) ?? null;
}

export async function fetchCertificates(): Promise<Certificate[]> {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .order('display_order', { ascending: true });
  if (error) return handleError('fetchCertificates', error);
  return data ?? [];
}

export async function submitEnquiry(input: {
  full_name: string;
  email: string;
  phone: string;
  message: string;
  source_page: string;
}): Promise<void> {
  const { error } = await supabase.from('enquiries').insert(input);
  if (error) return handleError('submitEnquiry', error);
}

export function useAsyncData<T>(fetcher: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    let alive = true;
    setLoading(true);
    setError(null);
    fetcher()
      .then((result) => {
        if (alive) setData(result);
      })
      .catch((err: Error) => {
        if (alive) setError(err.message);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => load(), [load]);

  return { data, loading, error, reload: load };
}
