import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogDefaultImages } from "@/components/ogImage";

// Route-level metadata wrapper: page.tsx is a client component, so it cannot
// export `metadata` itself. Title/description/canonical/OG/Twitter are the
// live page's, from clone-plan/careers-extraction.md. Child routes (if any) export
// their own metadata, which overrides this for their own pages.
export const metadata: Metadata = {
  title: "eCommerce Agency Careers & Remote Jobs | Dazzle Commerce",
  description:
    "Remote-first careers at an eCommerce management and marketing agency. Open SEO, PPC and account management roles, our values, hiring process and talent pool.",
  alternates: { canonical: "https://dazzlecommerce.com/careers/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/careers/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency Careers & Remote Jobs | Dazzle Commerce",
    description:
      "Remote-first careers at an eCommerce management and marketing agency. Open SEO, PPC and account management roles, our values, hiring process and talent pool.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency Careers & Remote Jobs | Dazzle Commerce",
    description:
      "Remote-first careers at an eCommerce management and marketing agency. Open SEO, PPC and account management roles, our values, hiring process and talent pool.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

export default function CareersLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
