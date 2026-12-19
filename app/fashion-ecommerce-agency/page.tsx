import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

/*
 * Fashion & Apparel — /fashion-ecommerce-agency/
 * Live source: https://dazzlecommerce.com/fashion-ecommerce-agency/ (page id 1307,
 * fetched 2026-12-02). Full word-for-word extraction:
 * clone-plan/fashion-extraction.md. Copy verified against the fresh served HTML
 * (control) + LiteSpeed CSS (post-1307) + direct viewing of all 8 live images.
 * Structure + CSS proven against the live LiteSpeed CSS.
 *
 * Variant: 63rd WHOLESALE — walkthrough strings 148 IN / 52 OUT of 200 raw
 * (verdict.py); the variant rewrote intros and body copy across §§2–17. Clone
 * carries control copy throughout. FAQ answers are from the live JSON-LD.
 *
 * Live quirks reproduced here:
 * - §4 Journey: the step list reads Discover/Browse/Consider/Purchase/Experience/
 *   Return/Repeat, but the detail cards read Discover/Browse/Consider/Purchase/
 *   Experience/Retain — "Retain" is the sixth detail card, "Return" and "Repeat"
 *   have no detail card. Built exactly as control shows.
 * - §11 "By business model" is div rows, 0 <table> on live.
 * - §14 Results case titles are plain H3 (NOT linked); labels are CHALLENGE /
 *   STRATEGY / SERVICES in that order; stats are H3 value + label.
 * - §14 extra line: "Lumen Atelier" → /lumen-atelier-fashion-ppc-shopify-usa/
 *   (NOT /portfolio/lumen-atelier/); "See all six" → /case-studies/
 *   (NOT /portfolio/).
 * - §3 card 08 body link "Product photography" → /ecommerce-product-photography/
 *   (NOT /product-photography/); §10 closing + FAQ Q4 link
 *   "Marketplace management & marketing" → /marketplace-management-marketing/
 *   (NOT /marketplace-management/).
 * - §15 insight titles ALL link to /blog/ (generic index), not article URLs.
 * - §2 Problem cards carry NO icons on live (text-led); §3/§4/§7/§8/§9/§10/§13
 *   cards DO carry icons — all framed widgets, solid blue #0B5BF4 with pale
 *   #EFF4FD icons (page-specific LiteSpeed rules, verified per widget).
 * - Live image alts kept verbatim. Generated images match the VIEWED live scenes;
 *   brand text omitted (merchandising shoe insole, insight-seo hoodie print,
 *   insight-conversion shoe tag + t-shirt label).
 * - §7 header is a split: text left / image right. §8 header is a split:
 *   image left / text right. Both 52% / 43%, gap 48px (live CSS).
 * - Section backgrounds (live CSS): soft #F7F9FC on §1 hero, §3, §4, §6, §8,
 *   §10, §12, §14; white on §2, §5, §7, §9, §11, §13, §15, §16.
 */

export const metadata: Metadata = {
  title: "Fashion eCommerce Agency | Apparel Brand Growth",
  description:
    "Fashion and apparel eCommerce agency for collection merchandising, SEO, paid media, fit-led conversion and retention across your store and marketplaces.",
  alternates: { canonical: "https://dazzlecommerce.com/fashion-ecommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fashion-ecommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Fashion eCommerce Agency | Apparel Brand Growth",
    description:
      "Fashion and apparel eCommerce agency for collection merchandising, SEO, paid media, fit-led conversion and retention across your store and marketplaces.",
    modifiedTime: "2026-09-04T05:39:12-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fashion eCommerce Agency | Apparel Brand Growth",
    description:
      "Fashion and apparel eCommerce agency for collection merchandising, SEO, paid media, fit-led conversion and retention across your store and marketplaces.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "What does a fashion eCommerce agency actually do differently?",
    a: "The disciplines are the same as any eCommerce engagement — management, marketing, SEO, paid, conversion, retention, development and creative. What changes is what they are pointed at. In apparel, merchandising has to follow a drop calendar, product pages have to replace a fitting room, and every conversion decision is judged against return rate as well as revenue. An agency that does not build those three things in will optimise a number that does not survive contact with your P&L.",
  },
  {
    q: "How do you reduce our return rate?",
    a: "By treating returns as a product-page problem first and a logistics problem second. We read your return reasons by product, size and cohort, then fix what caused them: size guidance written per fit block, model measurements, fabric and stretch detail, better on-model imagery, and fit feedback pulled out of reviews. Exchange-first return flows come after that, because they keep revenue in the business but do not stop the wrong order being placed.",
  },
  {
    q: "Do you work with both DTC brands and multi-brand retailers?",
    a: "Yes, and the work is genuinely different. A DTC label needs acquisition economics and a retention programme. A multi-brand retailer needs catalog governance, attribute consistency and category SEO at a scale where manual work stops being viable. We scope the two differently rather than running one playbook over both.",
  },
  {
    q: "Can you manage our marketplace channels as well as our own store?",
    a: (
      <>
        Yes. Fashion sells well on Amazon, eBay, Etsy, Walmart, TikTok Shop and the regional
        marketplaces, and each one has its own catalog rules and ad system. We run them
        alongside the DTC store and report a single blended contribution number, so channel
        decisions are made on margin rather than on whichever dashboard looks best that week.{" "}
        <Link href="/marketplace-management-marketing/">
          Marketplace management &amp; marketing
        </Link>{" "}
        covers that side in full.
      </>
    ),
  },
  {
    q: "How do you handle seasonality and drops?",
    a: "The calendar comes first. Merchandising, creative production, paid media and email are planned against the same drop and markdown schedule, so a launch is not held up waiting for assets and an end-of-season markdown is not still being advertised at full price. Between drops, we run an always-on content and acquisition rhythm so revenue does not collapse to zero in the quiet weeks.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. If you are choosing or migrating, we will tell you where your catalog complexity and margin actually point rather than defaulting to whichever platform is easiest for us.",
  },
  {
    q: "How long before we see results?",
    a: "Conversion and merchandising work usually shows inside the first six to eight weeks because it acts on traffic you already have. Paid media stabilises over a similar period once creative and feed work land. SEO on collection pages typically takes three to six months to compound. Retention shows up as second-order rate, which by definition needs a purchase cycle to read.",
  },
  {
    q: "Do you need to replace our existing agency or team?",
    a: "Not necessarily. We work as the full team for some brands and as one part of the stack for others — for example running merchandising and retention while an in-house team keeps paid social. What we ask for is a single set of numbers everybody reports against, so nobody is optimising in a direction that costs somebody else money.",
  },
];

const heroStats = [
  { value: "+58%", label: "Fashion revenue growth", icon: "fa-solid fa-chart-line" },
  { value: "-34%", label: "Return rate reduction", icon: "fa-solid fa-arrow-trend-down" },
  { value: "+47%", label: "Repeat purchase rate", icon: "fa-solid fa-arrows-rotate" },
  { value: "3.4x", label: "Blended ROAS", icon: "fa-solid fa-coins" },
];

const heroChecks = [
  "Merchandising, marketing and creative planned against the same drop calendar",
  "Fit, sizing and returns treated as conversion work, not a customer-service problem",
  "DTC store and marketplaces reported as one contribution number",
];

const problems = [
  {
    title: "Size and fit uncertainty",
    body: "Shoppers cannot try before they buy, so hesitation shows up first as abandoned carts and later as returns.",
  },
  {
    title: "Returns eat the margin",
    body: "Apparel return rates run far above other categories, and every return removes the profit from a sale you already paid to acquire.",
  },
  {
    title: "Season moves faster than the roadmap",
    body: "Drops, restocks and end-of-season markdowns arrive whether or not the store, the ads and the email programme are ready for them.",
  },
  {
    title: "Variant sprawl",
    body: "Colour and size combinations multiply SKUs, break product feeds and bury bestsellers behind poor merchandising.",
  },
  {
    title: "Collection pages that do not rank",
    body: "Category and collection URLs are the highest-intent pages you own, and most of them carry thin content, no internal links and duplicated metadata.",
  },
  {
    title: "Creative fatigue on paid social",
    body: "Fashion creative burns out in weeks. Without a production rhythm, acquisition cost climbs every month regardless of targeting.",
  },
  {
    title: "One-time buyers",
    body: "Acquisition is treated as the whole strategy, so the second purchase is never actually designed and lifetime value stalls.",
  },
  {
    title: "Channel sprawl",
    body: "Store, Amazon, marketplaces and social commerce are each managed separately, and nobody owns the blended contribution number.",
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, collections, promotions and ongoing store management.",
    icon: "fa-solid fa-gears",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across every channel you sell on.",
    icon: "fa-solid fa-chart-line",
  },
  {
    num: "03",
    title: "Fashion SEO",
    href: "/ecommerce-seo/",
    body: "Categories, collections, products and editorial content.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    num: "04",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping, search, social and performance creative.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    num: "05",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Product discovery, PDPs, sizing, cart and checkout.",
    icon: "fa-solid fa-bullseye",
  },
  {
    num: "06",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle, replenishment, loyalty and repeat purchases.",
    icon: "fa-solid fa-envelope",
  },
  {
    num: "07",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Storefront performance, integrations and functionality.",
    icon: "fa-solid fa-code",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: null as string | null,
    icon: "fa-solid fa-camera",
  },
];

const journeySteps = [
  "Discover",
  "Browse",
  "Consider",
  "Purchase",
  "Experience",
  "Return",
  "Repeat",
];

const journeyCards = [
  {
    title: "Discover",
    body: "Social, creators, organic search and paid media bring the right shopper to the right collection rather than to a generic homepage.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    title: "Browse",
    body: "Collection architecture, navigation and merchandising decide whether a visitor finds something they want in the first thirty seconds.",
    icon: "fa-solid fa-boxes-stacked",
  },
  {
    title: "Consider",
    body: "Product pages, imagery, size guidance and reviews carry the weight of a decision that would normally happen in a fitting room.",
    icon: "fa-solid fa-ruler-combined",
  },
  {
    title: "Purchase",
    body: "Cart and checkout work removes the friction that turns an intent to buy into an abandoned basket.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Experience",
    body: "Post-purchase communication sets delivery expectations and makes the unboxing feel like part of the brand.",
    icon: "fa-solid fa-truck-fast",
  },
  {
    title: "Retain",
    body: "Email, SMS, personalisation and loyalty turn a first order into a second, and a second into a habit.",
    icon: "fa-solid fa-repeat",
  },
];

const merchChecks = [
  "Category and collection architecture built around real shopping intent",
  "Product categorisation, attributes and tagging kept consistent across the catalog",
  "Size and colour variants structured so they help discovery instead of fragmenting it",
  "Seasonal collections, new arrivals and best sellers merchandised on a calendar",
  "Product discovery, search and filtering tuned to apparel attributes",
  "Cross-selling and bundling that reflects how outfits are actually assembled",
  "Promotions and markdowns planned against margin, not just sell-through",
  "Inventory-aware merchandising so you never advertise what you cannot ship",
];

const fitChecks = [
  "Size guides written per fit block and per product type, not one chart for the whole store",
  "Model measurements and \u201Csize worn\u201D detail on every product page",
  "Fit feedback from reviews surfaced where the decision is made",
  "Return-reason data read back into product copy, imagery and sizing",
  "Fabric, stretch and care detail treated as conversion content",
  "Exchange-first return flows that keep the revenue in the business",
  "Repeat-return patterns identified by product, size and cohort",
];

const acquisitionCards = [
  {
    title: "Organic",
    body: "Collections are the money pages. We build them into rankable, linkable assets and support them with editorial that earns the top-of-funnel terms.",
    icon: "fa-solid fa-seedling",
    bullets: [
      "Category and collection SEO",
      "Product-level SEO at catalog scale",
      "Editorial and lookbook content",
      "Internal linking between collections, guides and products",
      "Search visibility tracked by collection, not just by keyword",
    ],
  },
  {
    title: "Paid",
    body: "Feed quality decides Shopping performance long before bidding does. We fix the feed, then structure spend around margin and season.",
    icon: "fa-solid fa-bullhorn",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on brand, category and competitor terms",
      "Meta prospecting and catalog ads",
      "Retargeting segmented by browse depth",
      "Creative testing on a production rhythm",
    ],
  },
  {
    title: "Social commerce",
    body: "Discovery increasingly happens inside the feed. We run the channels where fashion is found and, where you sell there, the shop behind them.",
    icon: "fa-solid fa-video",
    bullets: [
      "Instagram shopping and creator-led discovery",
      "TikTok content and TikTok Shop where you sell there",
      "Creator briefs built from what is already converting",
      "Whitelisted and spark creative from top performers",
      "Attribution read blended, not per-platform",
    ],
  },
];

const conversionCards = [
  {
    title: "Discovery & navigation",
    body: "Getting a shopper from a landing page to a product they want, quickly.",
    icon: "fa-solid fa-boxes-stacked",
    bullets: [
      "Collection navigation and menu structure",
      "On-site search tuned to apparel language",
      "Filtering by size, colour, fit, price and occasion",
      "Product recommendations across the collection",
      "Mobile-first browsing, because that is where the traffic is",
    ],
  },
  {
    title: "Product page & fit confidence",
    body: "The page where a fitting room has to be replaced by imagery and information.",
    icon: "fa-solid fa-ruler-combined",
    bullets: [
      "Product imagery: on-model, detail, scale and movement",
      "Video and 360 views where they change the decision",
      "Size and fit information written per fit block",
      "Reviews and customer photography surfaced in context",
      "Cross-sells that complete an outfit rather than pad the cart",
    ],
  },
  {
    title: "Cart & checkout",
    body: "Removing the last, most expensive points of friction.",
    icon: "fa-solid fa-cart-shopping",
    bullets: [
      "Cart with clear delivery, returns and exchange terms",
      "Checkout tested on mobile before desktop",
      "Payment and wallet options matched to your markets",
      "Progressive disclosure instead of a wall of fields",
      "Post-add-to-cart cross-sells that raise order value",
    ],
  },
];

const loopSteps = ["First purchase", "Post-purchase", "Second purchase", "Loyalty", "VIP"];

const retentionCards = [
  {
    title: "Lifecycle messaging",
    icon: "fa-solid fa-envelope",
    bullets: [
      "Email and SMS flows mapped to the loop above",
      "Welcome, browse and cart recovery sequences",
      "Post-purchase and delivery communication",
      "Win-back built on category and season timing",
    ],
  },
  {
    title: "Personalisation",
    icon: "fa-solid fa-wand-magic-sparkles",
    bullets: [
      "Recommendations based on size, fit and category history",
      "Back-in-stock and low-stock alerts by variant",
      "New collection campaigns targeted by past purchases",
      "Cross-sell built around the wardrobe, not the SKU",
    ],
  },
  {
    title: "Loyalty & VIP",
    icon: "fa-solid fa-star",
    bullets: [
      "Loyalty mechanics that suit apparel purchase cycles",
      "VIP and early-access tiers for your best cohorts",
      "Customer segmentation by value and behaviour",
      "Referral built into the post-purchase moment",
    ],
  },
  {
    title: "Measurement",
    icon: "fa-solid fa-chart-line",
    bullets: [
      "Repeat purchase rate tracked by cohort",
      "Lifetime value against acquisition cost by channel",
      "Time-to-second-order as a primary metric",
      "Contribution margin after returns and discounts",
    ],
  },
];

const platformGroups = [
  {
    title: "DTC commerce",
    body: "Your own storefront, where brand, margin and customer data are all yours to keep.",
    icon: "fa-solid fa-store",
    links: [
      { label: "Shopify", href: "/shopify-agency/" },
      { label: "WooCommerce", href: "/woocommerce-agency/" },
      { label: "BigCommerce", href: "/bigcommerce-agency/" },
      { label: "Adobe Commerce", href: "/adobe-commerce-agency/" },
      { label: "Wix", href: "/wix-agency/" },
      { label: "Squarespace", href: "/squarespace-agency/" },
    ],
  },
  {
    title: "Marketplaces",
    body: "Where the demand already is. Different rules, different ad systems, same catalog discipline.",
    icon: "fa-solid fa-globe",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
    ],
  },
  {
    title: "Regional marketplaces",
    body: "Where apparel demand is growing fastest, handled with local catalog, pricing and campaign calendars.",
    icon: "fa-solid fa-earth-americas",
    links: [
      { label: "Daraz", href: "/daraz-seller-management/" },
      { label: "Shopee", href: "/shopee-seller-management/" },
      { label: "Lazada", href: "/lazada-seller-management/" },
      { label: "noon", href: "/noon-seller-management/" },
      { label: "Jumia", href: "/jumia-seller-management/" },
      { label: "AliExpress", href: "/aliexpress-seller-management/" },
    ],
  },
];

const modelRows = [
  {
    model: "DTC fashion brands",
    focus:
      "Customer acquisition, conversion and retention run as one system, with contribution margin after returns as the number we report on.",
  },
  {
    model: "Multi-brand retailers",
    focus:
      "Catalog and attribute governance, collection merchandising, category SEO at scale, and the operations to keep thousands of variants accurate.",
  },
  {
    model: "Emerging fashion brands",
    focus:
      "Launch mechanics, audience building, creator-led awareness and an acquisition model that stays affordable as you scale it.",
  },
  {
    model: "Established brands",
    focus:
      "Optimisation over expansion: conversion work, omnichannel growth, retention depth and margin recovery from returns and discounting.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Listing quality, catalog structure, marketplace advertising and account health across every channel you sell on.",
  },
  {
    model: "Luxury & premium",
    focus:
      "Presentation-led merchandising, restrained discounting, editorial content and a customer experience that matches the price point.",
  },
  {
    model: "Fast fashion & volume",
    focus:
      "Drop cadence, feed automation, creative volume and markdown planning that protects sell-through without destroying margin.",
  },
  {
    model: "Footwear & accessories",
    focus:
      "Size and width complexity, comparison-heavy product pages, and cross-sell built around the outfit rather than the single item.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, customer, margin structure, drop calendar and business model — before anybody touches an ad account.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, catalog, marketing, technology and performance, including return reasons and contribution by collection.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise the growth opportunities by expected contribution rather than by how interesting they are to work on.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan and one calendar.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that actually move revenue after returns.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning channels, collections and markets, and stop funding the ones that only look good on a platform dashboard.",
  },
];

const whyUs = [
  {
    title: "eCommerce-first expertise",
    body: "We are not a general digital agency that also does eCommerce. Every discipline here exists to move a commerce number.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Fashion journey understanding",
    body: "Size, fit, season, returns and drop cadence are built into the plan from the first week, not discovered in month four.",
    icon: "fa-solid fa-ruler-combined",
  },
  {
    title: "Multi-channel growth",
    body: "Store, marketplaces and social commerce run by one team, reported as one blended contribution number.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup, so merchandising and spend never drift apart.",
    icon: "fa-solid fa-gears",
  },
  {
    title: "Performance creative",
    body: "Creative produced against what is converting, on a rhythm that keeps ahead of fatigue instead of reacting to it.",
    icon: "fa-solid fa-camera",
  },
  {
    title: "Data-driven merchandising",
    body: "Collection and promotion decisions made on sell-through, margin and return rate rather than on what looks good on the homepage.",
    icon: "fa-solid fa-chart-simple",
  },
  {
    title: "Conversion-focused thinking",
    body: "Every brief ends with what it is supposed to change: conversion rate, order value, return rate or repeat rate.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Scalable systems",
    body: "Catalog structure, feeds, flows and reporting built so that doubling the SKU count does not double the headcount.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const cases = [
  {
    name: "Contemporary womenswear, DTC",
    intro:
      "A Shopify brand growing on paid social alone, with returns above 40% and a second-order rate under 15%.",
    challenge:
      "Every incremental sale was bought, and a third of the revenue came back through returns within six weeks.",
    strategy:
      "Rebuilt size guidance per fit block, restructured collections around occasion, and designed a post-purchase and win-back programme.",
    services: "CRO, creative, email & retention, store management.",
    metrics: [
      { value: "+41%", label: "Conversion rate" },
      { value: "-34%", label: "Return rate" },
      { value: "+47%", label: "Repeat rate" },
    ],
  },
  {
    name: "Multi-brand footwear retailer",
    intro:
      "Twelve thousand variants on Adobe Commerce, strong brand search and almost no non-brand organic visibility.",
    challenge:
      "Collection pages were auto-generated, duplicated and effectively invisible outside brand terms.",
    strategy:
      "Rebuilt category architecture, wrote collection content against real demand, fixed the product feed and reworked internal linking.",
    services: "eCommerce SEO, store management, development, paid advertising.",
    metrics: [
      { value: "+118%", label: "Non-brand sessions" },
      { value: "+62%", label: "Organic revenue" },
      { value: "3.9x", label: "Shopping ROAS" },
    ],
  },
  {
    name: "Emerging streetwear label",
    intro:
      "Drop-based release model, strong community, no repeatable acquisition outside launch weeks.",
    challenge:
      "Revenue spiked on drop day and collapsed for the rest of the month, so cash flow and media buying were both unpredictable.",
    strategy:
      "Built an always-on creative and content rhythm between drops, opened TikTok Shop, and used waitlists to move demand forward.",
    services: "Creative & content, paid advertising, marketplace management, retention.",
    metrics: [
      { value: "+2.8x", label: "Between-drop revenue" },
      { value: "3.4x", label: "Blended ROAS" },
      { value: "+58%", label: "Total revenue" },
    ],
  },
];

const insights = [
  {
    category: "SEO",
    title: "Why fashion collection pages are the ones worth optimising",
    excerpt:
      "Collection URLs carry the highest commercial intent on an apparel site, and they are usually the thinnest pages in the whole catalog.",
    img: "/images/fsh-insight-seo.webp",
    alt: "Sneakers beside a folded hoodie on a plain background",
  },
  {
    category: "Conversion",
    title: "Reducing apparel cart and checkout friction",
    excerpt:
      "What actually causes abandonment on a fashion checkout, and which of the usual fixes are worth the development time.",
    img: "/images/fsh-insight-conversion.webp",
    alt: "Folded shirt styled with a phone, watch and sneakers",
  },
  {
    category: "Retention",
    title: "Designing the second purchase for a fashion brand",
    excerpt:
      "The window between the first and second order is short and category-specific. Here is how to build a programme around it.",
    img: "/images/fsh-insight-retention.webp",
    alt: "Shopper browsing a store on a smartphone",
  },
];

export default function FashionEcommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fsh-page" id="fashion-hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-screwdriver-wrench">Fashion &amp; Apparel</Pill>
              <h1>A Fashion &amp; Apparel eCommerce Agency Built Around Size, Fit and Season</h1>
              <p className="lead">
                Collection management, acquisition, conversion and retention for fashion and
                apparel brands — run by one team that owns the blended number instead of
                handing it between a store agency, a media buyer and a studio.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a fashion
                  growth audit
                </Link>
                <Link className="btn btn-white" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fsh-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fsh-hero-stats">
                {heroStats.map((s) => (
                  <div className="fsh-hero-stat" key={s.value}>
                    <span className="fsh-hero-stat-icon" aria-hidden="true">
                      <i className={s.icon} />
                    </span>
                    <div>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section fsh-page" id="fashion-problem">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The problem
            </Pill>
            <h2>Fashion &amp; apparel challenges we solve</h2>
            <p className="lead">
              Apparel does not behave like the rest of eCommerce. Margin, returns, seasonality
              and variant depth all pull in different directions, and a generic growth
              playbook quietly loses money in every one of them.
            </p>
          </div>
          <div className="fsh-grid-problem">
            {problems.map((p) => (
              <article className="fsh-card fsh-problem-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft fsh-page" id="fashion-services">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for fashion brands</h2>
            <p className="lead">
              The same eight disciplines we run for every client, applied to the way apparel
              actually sells. Each card links to the service page where scope, process and
              pricing live.
            </p>
          </div>
          <div className="fsh-grid-services">
            {services.map((s) => (
              <article className="fsh-card fsh-service-card" key={s.num}>
                <span className="fsh-step-num">{s.num}</span>
                <div className="fsh-svc-title-row">
                  <span className="fsh-icon-tile-sm fsh-tile-blue" aria-hidden="true">
                    <i className={s.icon} />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p>
                  {s.body ? (
                    s.body
                  ) : (
                    <>
                      <Link href="/ecommerce-product-photography/">Product photography</Link>,
                      campaign assets and performance creative.
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>
          <p className="fsh-close">
            This page covers how those services change for apparel. The service pages
            themselves hold the full methodology, deliverables and pricing.
          </p>
        </div>
      </section>

      {/* 4. The Customer Journey */}
      <section className="section section-soft fsh-page" id="fashion-journey">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-user-group" center>
              The journey
            </Pill>
            <h2>The fashion customer journey</h2>
            <p className="lead">
              Apparel buying is a loop, not a funnel. Somebody discovers a brand on social,
              browses a collection, hesitates over fit, buys, receives, sometimes returns —
              and then either disappears or buys again. We work every stage of that loop.
            </p>
          </div>
          <div className="fsh-journey-steps" aria-label="Customer journey steps">
            {journeySteps.map((step, i) => (
              <span className="fsh-journey-step-wrap" key={step}>
                <span className="fsh-journey-step">{step}</span>
                {i < journeySteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fsh-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fsh-grid-journey">
            {journeyCards.map((j) => (
              <article className="fsh-card fsh-journey-card" key={j.title}>
                <span className="fsh-icon-tile-sm fsh-tile-blue" aria-hidden="true">
                  <i className={j.icon} />
                </span>
                <h3>{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Merchandising */}
      <section className="section fsh-page" id="fashion-merchandising">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-box-open" center>
              Merchandising
            </Pill>
            <h2>Fashion merchandising &amp; catalog growth</h2>
            <p className="lead">
              Most apparel stores are not short of products. They are short of a structure
              that puts the right product in front of the right shopper at the right point in
              the season.
            </p>
          </div>
          <div className="fsh-split">
            <div className="fsh-split-text">
              <p className="fsh-split-body">
                We treat the catalog as a merchandising system rather than a database. Category
                and collection architecture is designed around how people actually shop — by
                occasion, by season, by fit, by price band — and then kept current as stock
                moves.
              </p>
              <ul className="check-list">
                {merchChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fsh-split-btn">
                <Link className="btn btn-white" href="/ecommerce-management/">
                  See how we run store management{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="fsh-split-img">
              <Image
                src="/images/fsh-merchandising.webp"
                alt="Flat lay of apparel and accessories styled for a product shoot"
                width={1920}
                height={1280}
              />
              <figcaption>
                Collections, attributes and variants are the merchandising surface shoppers
                actually browse.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Fit & Returns */}
      <section className="section section-soft fsh-page" id="fashion-fit-returns">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-compass" center>
              Fit &amp; returns
            </Pill>
            <h2>Size, fit &amp; returns experience</h2>
            <p className="lead">
              A return is a sale you paid for twice and kept none of. Most apparel returns are
              decided long before checkout, on a product page that never answered the question
              the shopper was really asking.
            </p>
          </div>
          <div className="fsh-split">
            <figure className="fsh-split-img">
              <Image
                src="/images/fsh-returns.webp"
                alt="Folded clothing packed into a box ready for delivery or return"
                width={1280}
                height={853}
              />
              <figcaption>
                Fewer wrong-size orders is the cheapest margin improvement available to an
                apparel brand.
              </figcaption>
            </figure>
            <div className="fsh-split-text">
              <p className="fsh-split-body">
                We work returns as a conversion and margin problem together. Better fit
                guidance raises conversion because hesitant shoppers commit, and it lowers
                returns because fewer of them guessed wrong.
              </p>
              <ul className="check-list">
                {fitChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fsh-split-btn">
                <Link className="btn btn-white" href="/conversion-rate-optimization/">
                  See our conversion work{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Acquisition */}
      <section className="section fsh-page" id="fashion-acquisition">
        <div className="container">
          <div className="fsh-split-head">
            <div className="fsh-split-head-text">
              <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
              <h2>SEO, paid media &amp; social commerce</h2>
              <p className="lead">
                Fashion demand starts in three different places, and they need three different
                disciplines running against one blended target rather than three separate
                reports.
              </p>
            </div>
            <div className="fsh-split-head-img">
              <Image
                src="/images/fsh-acquisition.webp"
                alt="Creator filming a fashion video on a camera"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="fsh-grid-acq">
            {acquisitionCards.map((c) => (
              <article className="fsh-card fsh-acq-card" key={c.title}>
                <span className="fsh-icon-tile-sm fsh-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="check-list check-list-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fsh-close">
            Paid, organic and social are planned together against one contribution target — the
            full method lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
            <Link href="/ecommerce-ppc/">paid advertising</Link>.
          </p>
        </div>
      </section>

      {/* 8. Conversion */}
      <section className="section section-soft fsh-page" id="fashion-conversion">
        <div className="container">
          <div className="fsh-split-head">
            <div className="fsh-split-head-img">
              <Image
                src="/images/fsh-conversion.webp"
                alt="Two shoppers comparing a fashion product on a phone with a payment card in hand"
                width={1920}
                height={1280}
              />
            </div>
            <div className="fsh-split-head-text">
              <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
              <h2>Conversion &amp; the fashion shopping experience</h2>
              <p className="lead">
                Apparel conversion is decided in three places: whether they can find it,
                whether they believe it will fit, and whether checkout gets out of the way.
              </p>
            </div>
          </div>
          <div className="fsh-grid-acq">
            {conversionCards.map((c) => (
              <article className="fsh-card fsh-acq-card" key={c.title}>
                <span className="fsh-icon-tile-sm fsh-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="check-list check-list-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fsh-close">
            Every change is measured against conversion rate, average order value and return
            rate together — never one in isolation.
          </p>
        </div>
      </section>

      {/* 9. Retention */}
      <section className="section fsh-page" id="fashion-retention">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Retention
            </Pill>
            <h2>Retention, loyalty &amp; customer lifetime value</h2>
            <p className="lead">
              The second order is where fashion economics turn positive. It rarely happens by
              accident, so we design the path from first purchase to VIP deliberately.
            </p>
          </div>
          <div className="fsh-loop" aria-label="Retention loop">
            {loopSteps.map((step, i) => (
              <span className="fsh-loop-step-wrap" key={step}>
                <span className="fsh-loop-step">{step}</span>
                {i < loopSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right fsh-loop-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fsh-grid-retention">
            {retentionCards.map((c) => (
              <article className="fsh-card fsh-retention-card" key={c.title}>
                <span className="fsh-icon-tile-sm fsh-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <ul className="check-list check-list-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fsh-close">
            The full lifecycle methodology lives on{" "}
            <Link href="/email-retention-marketing/">email &amp; retention marketing</Link>.
          </p>
        </div>
      </section>

      {/* 10. Platforms & Marketplaces */}
      <section className="section section-soft fsh-page" id="fashion-platforms">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-store" center>
              Platforms
            </Pill>
            <h2>Platforms &amp; marketplaces for fashion brands</h2>
            <p className="lead">
              Fashion demand sits across three layers of the stack. We connect them so the
              same catalog, the same creative and the same margin logic run everywhere you
              sell.
            </p>
          </div>
          <div className="fsh-grid-platforms">
            {platformGroups.map((g) => (
              <article className="fsh-card fsh-platform-card" key={g.title}>
                <span className="fsh-icon-tile-sm fsh-tile-blue" aria-hidden="true">
                  <i className={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="fsh-platform-links">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fsh-close">
            Selling on several at once?{" "}
            <Link href="/marketplace-management-marketing/">
              Marketplace management &amp; marketing
            </Link>{" "}
            covers the multi-channel side, and <Link href="/platforms/">platforms</Link> lists
            everything we support.
          </p>
        </div>
      </section>

      {/* 11. By Business Model */}
      <section className="section fsh-page" id="fashion-business-model">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              By business model
            </Pill>
            <h2>Growth solutions by fashion business model</h2>
            <p className="lead">
              A five-person label launching its first drop and a multi-brand retailer with
              forty thousand SKUs both sell apparel. Almost nothing else about the work is the
              same.
            </p>
          </div>
          <div className="fsh-model-rows">
            <div className="fsh-model-row fsh-model-row-head">
              <h4>Your business model</h4>
              <h4>Where we focus</h4>
            </div>
            {modelRows.map((r) => (
              <div className="fsh-model-row" key={r.model}>
                <h4>{r.model}</h4>
                <p>{r.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Framework */}
      <section className="section section-soft fsh-page" id="fashion-framework">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our fashion eCommerce growth framework</h2>
            <p className="lead">
              The same six-stage method we run for every client, with the apparel specifics
              built into each stage rather than bolted on afterwards.
            </p>
          </div>
          <div className="fsh-grid-framework">
            {frameworkSteps.map((s) => (
              <article className="fsh-card fsh-step-card" key={s.num}>
                <span className="fsh-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section fsh-page" id="fashion-why-us">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-award" center>
              Why us
            </Pill>
            <h2>Why fashion &amp; apparel brands choose us</h2>
            <p className="lead">
              Not because we are the cheapest, and not because we promise a number in the
              first call. Because the work holds together.
            </p>
          </div>
          <div className="fsh-grid-whyus">
            {whyUs.map((w) => (
              <article className="fsh-card fsh-whyus-card" key={w.title}>
                <span className="fsh-icon-tile fsh-tile-blue" aria-hidden="true">
                  <i className={w.icon} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Results */}
      <section className="section section-soft fsh-page" id="fashion-results">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>Fashion &amp; apparel results</h2>
            <p className="lead">
              Three apparel engagements, written the way we report internally: what was
              wrong, what we changed, and what moved. Figures are rounded and named brands
              are withheld under NDA.
            </p>
          </div>
          <div className="fsh-case-grid">
            {cases.map((c) => (
              <article className="fsh-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="fsh-case-sub">{c.intro}</p>
                <h4 className="fsh-case-label">CHALLENGE</h4>
                <p>{c.challenge}</p>
                <h4 className="fsh-case-label">STRATEGY</h4>
                <p>{c.strategy}</p>
                <h4 className="fsh-case-label">SERVICES</h4>
                <p>{c.services}</p>
                <div className="fsh-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fsh-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fsh-case-btns">
            <Link className="btn btn-white" href="/case-studies/">
              Read the full case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <p className="fsh-close">
            Closest matching case study —{" "}
            <Link href="/lumen-atelier-fashion-ppc-shopify-usa/">Lumen Atelier</Link>, filed
            as PPC + Shopify + Fashion + USA.{" "}
            <Link href="/case-studies/">See all six</Link>.
          </p>
        </div>
      </section>

      {/* 15. Insights */}
      <section className="section fsh-page" id="fashion-insights">
        <div className="container">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-book-open" center>
              Insights
            </Pill>
            <h2>Fashion &amp; apparel insights</h2>
            <p className="lead">
              Three pieces from The Margin Memo that come up in almost every apparel
              conversation we have.
            </p>
          </div>
          <div className="fsh-grid-insights">
            {insights.map((a) => (
              <article className="fsh-card fsh-insight-card" key={a.title}>
                <Image src={a.img} alt={a.alt} width={1920} height={1280} />
                <h4>{a.category}</h4>
                <h3>
                  <Link href="/blog/">{a.title}</Link>
                </h3>
                <p>{a.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="btn-row fsh-insights-btn">
            <Link className="btn btn-white" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQ */}
      <section className="section fsh-page" id="fashion-faqs">
        <div className="container center">
          <div className="fsh-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fashion eCommerce FAQs</h2>
            <p className="lead">The questions apparel brands ask us most often, answered properly.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section final-cta final-cta-blue fsh-page fsh-cta">
        <div className="container">
          <h2>Tell us about your collection</h2>
          <p className="lead">
            Send us your store, your catalog and the number you want to move. We will come
            back with where the margin is actually leaking and what we would do about it
            first.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a fashion
              growth audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
