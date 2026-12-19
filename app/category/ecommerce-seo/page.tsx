import type { Metadata } from "next";
import CategoryArchive, { type CategoryPost } from "../CategoryArchive";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce SEO | Dazzle Commerce",
  description: undefined,
  alternates: { canonical: "https://dazzlecommerce.com/category/ecommerce-seo/" },
  robots: { index: false, follow: true },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/category/ecommerce-seo/",
    siteName: "Dazzle Commerce",
    title: "eCommerce SEO | Dazzle Commerce",
  },
  twitter: { card: "summary_large_image", title: "eCommerce SEO | Dazzle Commerce" },
  other: { "twitter:label1": "Posts", "twitter:data1": "1" },
};

const POSTS: CategoryPost[] = [
  {
    title: "Category Pages Are the Most Undervalued Asset in eCommerce SEO",
    excerpt: "Why category and collection pages carry more commercial search demand than product pages, what is missing from most of them, and how to decide which faceted combinations deserve their own page.",
    href: "https://dazzlecommerce.com/blog/category-pages-are-undervalued-in-ecommerce-seo/",
    img: "/images/artcat-hero.webp",
    alt: "Laptop showing a search engine results page used to research category page demand",
    width: 800,
    height: 500,
  },
];

export default function Page() {
  return <CategoryArchive posts={POSTS} />;
}
