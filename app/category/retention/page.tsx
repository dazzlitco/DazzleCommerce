import type { Metadata } from "next";
import CategoryArchive, { type CategoryPost } from "../CategoryArchive";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Retention | Dazzle Commerce",
  description: undefined,
  alternates: { canonical: "https://dazzlecommerce.com/category/retention/" },
  robots: { index: false, follow: true },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/category/retention/",
    siteName: "Dazzle Commerce",
    title: "Retention | Dazzle Commerce",
  },
  twitter: { card: "summary_large_image", title: "Retention | Dazzle Commerce" },
  other: { "twitter:label1": "Posts", "twitter:data1": "1" },
};

const POSTS: CategoryPost[] = [
  {
    title: "The Abandoned Cart Flow Structure That Recovers 12 to 18% of Lost Revenue",
    excerpt: "The abandoned cart sequence structure that recovers meaningful revenue, including timing, message order, the discount question, and how to measure recovery without double counting.",
    href: "https://dazzlecommerce.com/blog/abandoned-cart-flow-structure/",
    img: "/images/tvd-checkout.webp",
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
    width: 800,
    height: 500,
  },
];

export default function Page() {
  return <CategoryArchive posts={POSTS} />;
}
