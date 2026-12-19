"use client";

import { usePathname } from "next/navigation";
import {
  organizationJsonLd,
  platformBreadcrumbJsonLd,
  platformForPathname,
  platformServiceJsonLd,
  serializeJsonLd,
} from "./structuredData";

/**
 * Sitewide JSON-LD, rendered once from the root layout.
 *
 * Every page gets the Organization. The 484 platform pages (matched by
 * slug against nav.ts, the same usePathname pattern as OfficialLinks,
 * so the script is prerendered into the static HTML) additionally get
 * their Service and a Home > Platforms > <Platform> BreadcrumbList.
 * FAQPage is emitted separately by FaqAccordion, which holds the real
 * questions and answers. Non-platform pages get no Service/Breadcrumb:
 * their hierarchies differ and a guessed breadcrumb is worse than none.
 */
export default function StructuredData() {
  const pathname = usePathname();
  const platform = platformForPathname(pathname);

  const graph: unknown[] = [organizationJsonLd];
  if (platform) {
    graph.push(
      platformServiceJsonLd(platform),
      platformBreadcrumbJsonLd(platform),
    );
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      }}
    />
  );
}
