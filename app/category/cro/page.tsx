import type { Metadata } from "next";
import CategoryArchive, { type CategoryPost } from "../CategoryArchive";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Conversion Optimization | Dazzle Commerce",
  description: undefined,
  alternates: { canonical: "https://dazzlecommerce.com/category/cro/" },
  robots: { index: false, follow: true },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/category/cro/",
    siteName: "Dazzle Commerce",
    title: "Conversion Optimization | Dazzle Commerce",
  },
  twitter: { card: "summary_large_image", title: "Conversion Optimization | Dazzle Commerce" },
  other: { "twitter:label1": "Posts", "twitter:data1": "1" },
};

const POSTS: CategoryPost[] = [
  {
    title: "Nine Product Page Elements That Move Conversion (and Four That Do Not)",
    excerpt: "The nine product page elements that reliably move eCommerce conversion, the four that rarely do, and a simple test for telling which group a proposed change belongs in.",
    href: "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    width: 800,
    height: 500,
  },
];

export default function Page() {
  return <CategoryArchive posts={POSTS} />;
}
