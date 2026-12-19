import type { Metadata } from "next";
import CategoryArchive, { type CategoryPost } from "../CategoryArchive";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "AI Search | Dazzle Commerce",
  description: undefined,
  alternates: { canonical: "https://dazzlecommerce.com/category/ai-search/" },
  robots: { index: false, follow: true },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/category/ai-search/",
    siteName: "Dazzle Commerce",
    title: "AI Search | Dazzle Commerce",
  },
  twitter: { card: "summary_large_image", title: "AI Search | Dazzle Commerce" },
  other: { "twitter:label1": "Posts", "twitter:data1": "1" },
};

const POSTS: CategoryPost[] = [
  {
    title: "Getting Your Products Cited by ChatGPT, Gemini and Amazon Rufus",
    excerpt: "How AI assistants decide which products to cite, and the structured data, content and review signals that make an eCommerce catalogue quotable rather than merely indexed.",
    href: "https://dazzlecommerce.com/blog/get-products-cited-by-ai-assistants/",
    img: "/images/blog-ai.webp",
    alt: "Hand holding a smartphone showing an AI assistant used to research product recommendations",
    width: 800,
    height: 500,
  },
];

export default function Page() {
  return <CategoryArchive posts={POSTS} />;
}
