import { platformsGroups } from "./nav";

/**
 * Shared JSON-LD building blocks.
 *
 * Platform identity comes from `platformsGroups` in nav.ts — the same
 * single source the megamenu and /platforms/ hub use — so a platform
 * added there gains structured data automatically and names/URLs can
 * never drift from the navigation. As of 2026-12-18 the groups hold
 * exactly the 484 platform pages, each in exactly one group (verified
 * against platformsLinks and the app/ routes).
 */

export const SITE_URL = "https://dazzlecommerce.com";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * The agency itself. Deliberately minimal and factual: no telephone
 * (the number to publish is still undecided), no postal address, no
 * ratings, and no sameAs — the footer's social handles have not been
 * verified as real, owned accounts, so they are not claimed here.
 */
export const organizationJsonLd = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Dazzle Commerce",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/logo.webp`,
    width: 635,
    height: 198,
  },
  slogan: "Scale. Optimize. Succeed.",
  description:
    "Dazzle Commerce is a full-service eCommerce agency for consumer brands selling direct and on marketplaces. SEO, paid media, CRO, retention and development.",
  email: "hello@dazzlecommerce.com",
};

export type PlatformInfo = {
  /** Bare app/ slug, e.g. "amazon-agency". */
  slug: string;
  /** Nav label, e.g. "Amazon", "Shopify & Plus". */
  name: string;
  /** Canonical URL with trailing slash. */
  url: string;
  /** platformsGroups title, e.g. "Storefronts", "B2B & Wholesale". */
  category: string;
};

const platformsBySlug = new Map<string, PlatformInfo>();
for (const group of platformsGroups) {
  for (const link of group.links) {
    const slug = link.href.replace(/^\/+|\/+$/g, "");
    platformsBySlug.set(slug, {
      slug,
      name: link.label,
      url: `${SITE_URL}${link.href}`,
      category: group.title ?? "",
    });
  }
}

/** Bare slug for a pathname ("" for the homepage), percent-decoded. */
export function slugFromPathname(pathname: string | null): string {
  if (!pathname) return "";
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

/** The platform for a route, or undefined on every non-platform page. */
export function platformForPathname(
  pathname: string | null,
): PlatformInfo | undefined {
  return platformsBySlug.get(slugFromPathname(pathname));
}

/**
 * How the service is named, by nav category: storefronts get agency
 * services, B2B/social keep their discipline, and every marketplace,
 * classifieds and niche platform is seller management — matching how
 * the pages themselves are titled.
 */
function serviceWording(platform: PlatformInfo): {
  name: string;
  serviceType: string;
} {
  switch (platform.category) {
    case "Storefronts":
      return {
        name: `${platform.name} agency services`,
        serviceType:
          "eCommerce storefront design, development and management",
      };
    case "B2B & Wholesale":
      return {
        name: `${platform.name} B2B marketplace management`,
        serviceType: "B2B marketplace management",
      };
    case "Social Commerce":
      return {
        name: `${platform.name} social commerce management`,
        serviceType: "Social commerce management",
      };
    default:
      return {
        name: `${platform.name} seller management`,
        serviceType: "eCommerce marketplace seller management",
      };
  }
}

export function platformServiceJsonLd(platform: PlatformInfo) {
  const { name, serviceType } = serviceWording(platform);
  return {
    "@type": "Service",
    "@id": `${platform.url}#service`,
    name,
    serviceType,
    url: platform.url,
    description: `Independent ${name} by Dazzle Commerce, a full-service eCommerce management and marketing agency. Dazzle Commerce is not affiliated with, sponsored by or endorsed by ${platform.name}.`,
    provider: { "@id": ORGANIZATION_ID },
    // No areaServed: the nav groups are marketing buckets, not service
    // areas — a regional marketplace's market and the agency's client
    // locations are different things, so any single value would mislead
    // on some of the 484 pages.
  };
}

export function platformBreadcrumbJsonLd(platform: PlatformInfo) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${platform.url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Platforms",
        item: `${SITE_URL}/platforms/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: platform.name,
        item: platform.url,
      },
    ],
  };
}

/**
 * Serialize JSON-LD for a <script> tag. JSON.stringify alone does not
 * stop a string containing "</script>" from closing the tag, so <, >
 * and & are unicode-escaped (still plain JSON; parsers decode them),
 * along with the two line separators that are valid in JSON strings
 * but awkward in inline scripts.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
