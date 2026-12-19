import type { Metadata } from "next";
import CategoryArchive, { type CategoryPost } from "../CategoryArchive";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Operations | Dazzle Commerce",
  description: undefined,
  alternates: { canonical: "https://dazzlecommerce.com/category/operations/" },
  robots: { index: false, follow: true },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/category/operations/",
    siteName: "Dazzle Commerce",
    title: "Operations | Dazzle Commerce",
  },
  twitter: { card: "summary_large_image", title: "Operations | Dazzle Commerce" },
  other: { "twitter:label1": "Posts", "twitter:data1": "3" },
};

const POSTS: CategoryPost[] = [
  {
    title: "Why Most eCommerce Audits Find the Wrong Problem",
    excerpt: "A twelve-point audit sequence for eCommerce accounts, covering measurement, margin, demand, conversion, channels and retention, and the three constraints it surfaces most often.",
    href: "https://dazzlecommerce.com/blog/why-ecommerce-audits-find-the-wrong-problem/",
    img: "/images/ecommerce-audit-hero.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    width: 800,
    height: 500,
  },
  {
    title: "When to Outsource eCommerce Management (and When Not To)",
    excerpt: "An honest read on when an in-house eCommerce team is the right answer, when an agency is, and the three situations where neither will fix the underlying problem.",
    href: "https://dazzlecommerce.com/blog/when-to-outsource-ecommerce-management/",
    img: "/images/careers-life-team-collaboration.webp",
    alt: "eCommerce team discussing strategy and reporting around a meeting table",
    width: 800,
    height: 450,
  },
  {
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    excerpt: "ROAS ignores returns, carriage, fees and cost of goods. How to rebuild eCommerce reporting around contribution margin without losing the channel view, and what to ask your agency.",
    href: "https://dazzlecommerce.com/blog/why-roas-reports-hide-margin-problems/",
    img: "/images/tli-margin.webp",
    alt: "Hands working through margin calculations with charts and a calculator",
    width: 800,
    height: 500,
  },
];

export default function Page() {
  return <CategoryArchive posts={POSTS} />;
}
