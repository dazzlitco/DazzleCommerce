import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogDefaultImages } from "@/components/ogImage";

// Route-level metadata wrapper: page.tsx is a client component, so it cannot
// export `metadata` itself. Title/description/canonical/OG/Twitter are the
// live page's, from clone-plan/testimonials-extraction.md. Child routes (if any) export
// their own metadata, which overrides this for their own pages.
export const metadata: Metadata = {
  title: "eCommerce Agency Testimonials & Reviews | Dazzle",
  description:
    "What it is like to work with our eCommerce management and marketing agency. Client testimonials by service, results snapshot and full case studies.",
  alternates: { canonical: "https://dazzlecommerce.com/testimonials/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/testimonials/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency Testimonials & Reviews | Dazzle",
    description:
      "What it is like to work with our eCommerce management and marketing agency. Client testimonials by service, results snapshot and full case studies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency Testimonials & Reviews | Dazzle",
    description:
      "What it is like to work with our eCommerce management and marketing agency. Client testimonials by service, results snapshot and full case studies.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

export default function TestimonialsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
