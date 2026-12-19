import type { Metadata } from "next";
import CategoryArchive, { type CategoryPost } from "../CategoryArchive";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Marketplaces | Dazzle Commerce",
  description: undefined,
  alternates: { canonical: "https://dazzlecommerce.com/category/marketplaces/" },
  robots: { index: false, follow: true },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/category/marketplaces/",
    siteName: "Dazzle Commerce",
    title: "Marketplaces | Dazzle Commerce",
  },
  twitter: { card: "summary_large_image", title: "Marketplaces | Dazzle Commerce" },
  other: { "twitter:label1": "Posts", "twitter:data1": "3" },
};

const POSTS: CategoryPost[] = [
  {
    title: "Is Amazon FBA Worth It? The Fees, the Maths and an Honest Verdict",
    excerpt: "The full FBA fee structure, a worked $39.99 example, the products Prime fulfilment suits and the ones it punishes, and an 8-point check to run before your first shipment.",
    href: "https://dazzlecommerce.com/blog/is-amazon-fba-worth-it/",
    img: "/images/blog-fba-warehouse.webp",
    alt: "A large fulfilment warehouse aisle with palletised cartons on tall racking",
    width: 800,
    height: 500,
  },
  {
    title: "How to Cut Amazon ACoS Without Losing Volume: A Campaign Architecture Guide",
    excerpt: "A five-tier Amazon campaign architecture that lets you cut wasted ad spend without cutting the volume that pays for it, with the segmentation, bidding and sequencing rules behind it.",
    href: "https://dazzlecommerce.com/blog/cut-amazon-acos-campaign-architecture/",
    img: "/images/tli-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    width: 800,
    height: 500,
  },
  {
    title: "A Realistic Checklist for Launching on Walmart, eBay or Etsy",
    excerpt: "What actually has to be true before launching on a second marketplace, from catalogue readiness and fulfilment promises to cross-channel pricing policy and a realistic first ninety days.",
    href: "https://dazzlecommerce.com/blog/marketplace-expansion-checklist/",
    img: "/images/artmkt-hero.webp",
    alt: "Warehouse team preparing marketplace orders for dispatch",
    width: 800,
    height: 500,
  },
];

export default function Page() {
  return <CategoryArchive posts={POSTS} />;
}
