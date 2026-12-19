/**
 * Default social-share image (1200x630 branded card in
 * public/images/og-default.png), for every page without its own.
 *
 * This has to be referenced from each page's own `openGraph`, not just
 * the root layout: in Next 15.5 a route that defines `openGraph`
 * replaces the parent's wholesale (resolve-metadata.js assigns
 * resolveOpenGraph(source.openGraph) with no field-level merge), and
 * an app/opengraph-image.png file is only applied at its own segment,
 * before the page metadata overwrites it. Either "set it once" route
 * would silently leave the ~600 pages that define openGraph without
 * images bare. Twitter needs no separate entry: Next's
 * postProcessMetadata autofills twitter:image from openGraph.images
 * when a page's twitter block has none (already visible in the built
 * HTML of /about-us/, which sets only the Open Graph image).
 */
export const ogDefaultImages = [
  {
    url: "/images/og-default.png",
    width: 1200,
    height: 630,
    alt: "Dazzle Commerce — eCommerce Management & Growth Agency. Scale. Optimize. Succeed.",
  },
];
