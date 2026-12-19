import type { Metadata } from "next";
import CategoryArchive, { type CategoryPost } from "../CategoryArchive";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PPC & Paid Media | Dazzle Commerce",
  description: undefined,
  alternates: { canonical: "https://dazzlecommerce.com/category/ppc-paid-media/" },
  robots: { index: false, follow: true },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/category/ppc-paid-media/",
    siteName: "Dazzle Commerce",
    title: "PPC & Paid Media | Dazzle Commerce",
  },
  twitter: { card: "summary_large_image", title: "PPC & Paid Media | Dazzle Commerce" },
  other: { "twitter:label1": "Posts", "twitter:data1": "1" },
};

const POSTS: CategoryPost[] = [
  {
    title: "Feed Optimisation Is the Highest-Leverage Work in Google Shopping",
    excerpt: "Why product feed quality decides more Google Shopping performance than bidding does, the order to fix fields in, and how to measure feed work without crediting it to the campaign.",
    href: "https://dazzlecommerce.com/blog/feed-optimisation-google-shopping/",
    img: "/images/tvv-flatlay.webp",
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    width: 800,
    height: 500,
  },
];

export default function Page() {
  return <CategoryArchive posts={POSTS} />;
}
