export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  long_description: string;
  hero_image_url: string;
  key_characteristics: string[];
  quality_assurance_tags: string[];
  packaging_tags: string[];
  export_details_tags: string[];
  logistics_tags: string[];
  certifications: string;
  packaging_options: string;
  display_order: number;
  is_featured: boolean;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category_id: string | null;
  excerpt: string;
  body: string;
  hero_image_url: string;
  author_name: string;
  author_bio: string;
  read_time_minutes: number;
  published_at: string;
  is_published: boolean;
  category?: BlogCategory | null;
}

export interface Certificate {
  id: string;
  name: string;
  short_description: string;
  status_tags: string[];
  detailed_description: string;
  checklist_items: string[];
  certificate_image_url: string;
  pdf_url: string;
  display_order: number;
}

export interface EnquiryInput {
  full_name: string;
  email: string;
  phone: string;
  message: string;
  source_page: string;
}
