import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

/*
 * Electronics & Technology — /electronics-ecommerce-agency/
 * Live source: https://dazzlecommerce.com/electronics-ecommerce-agency/ (page id 1360,
 * fetched 2026-12-02). Full word-for-word extraction:
 * clone-plan/electronics-extraction.md. Copy verified against the fresh served HTML
 * (control) + LiteSpeed CSS (post-1360) + direct viewing of all 8 live images.
 * Structure + CSS proven against the live LiteSpeed CSS.
 *
 * Variant: 67th WHOLESALE — walkthrough strings 258 IN / 35 OUT of 299 raw
 * (verdict3.py, per-line extraction; 6 OUTs are report-label/meta-claim artifacts).
 * Clone carries control copy throughout. FAQ answers are from the live JSON-LD.
 *
 * Live quirks reproduced here:
 * - Hero is the STANDARD family hero: pill chip (fa-code), image right (40%),
 *   2x2 stat grid overlapping the image bottom (margin-top -42px). The
 *   walkthrough's "no pill" and "row under the hero copy" are both wrong.
 * - Hero audit button → /ecommerce-audit/ (walkthrough's /contact/ is false);
 *   CTA audit button → /ecommerce-audit/ as well.
 * - H2 alignment (live CSS, per-widget text-align rules): CENTER everywhere
 *   except §6 Acquisition and §7 Conversion (text-align:start, split heads).
 *   The walkthrough's "most H2s left" is wrong.
 * - §2 Problem cards carry small ORANGE square icon tiles (icon-box widgets,
 *   solid #F97316 with pale #FFF1E7 icons, 56px). §4 journey, §9 retention and
 *   §10 platform cards DO carry 46px solid-blue icon tiles on this page (unlike
 *   Furniture, where those cards are icon-less) — verified per-widget in CSS.
 * - §3 service links are the settled bare slugs — the walkthrough's
 *   /paid-advertising/ and /creative-and-content/ are 0x in control; control is
 *   /ecommerce-ppc/ and /ecommerce-creative-content/. Card 03 is "Technology SEO".
 * - §4 Journey: step strip has 7 stages (Need/Research/Shortlist/Compare/Verify/
 *   Purchase/Expand) but the detail cards are only 6 — Shortlist has NO detail
 *   card. Built exactly as control shows.
 * - §5 is a centered header + split body (text 52% left, image 43% right).
 * - §6 is a split-head: text left / image right (52%/43%, gap 48px). The
 *   headphones image belongs to §7, not §6 (walkthrough placed it in §6).
 * - §7 is a split-head: image left / text right (43%/52%, gap 48px).
 * - §8 Lifecycle is NEW vs Fashion/Beauty/Health/Furniture: centered header +
 *   split body (image LEFT 43% / text RIGHT 52%), caption line under the image,
 *   8-check list, link → /email-retention-marketing/.
 * - §9 Retention has NO closing line; timeline labels are H4.
 * - §10 Marketplaces group is Amazon, Walmart, eBay, TikTok Shop, AliExpress
 *   (NO Etsy — verified in control); AliExpress → /aliexpress-seller-management/.
 * - §11 "By business model" is 8 div rows, 0 <table> on live.
 * - §13 Why Us cards DO carry icon tiles (46px blue).
 * - §14 Results case titles are plain H3 (NOT linked); labels are CHALLENGE /
 *   STRATEGY / SERVICES in that order; metric values are 26px green #0D9668.
 * - §14 extra line: "Vac & Vacuums" → /vac-vacuums-amazon-marketplace-europe/;
 *   "See all six" → /case-studies/; buttons → /case-studies/ + /portfolio/.
 * - §15 insight titles all → /blog/ (generic index). The Margin insight image
 *   is electronics-insight-retain-1024x731.jpg (orange USB cables), NOT the
 *   accessories file the walkthrough's inspection returned.
 * - §17 CTA H2 is "Tell us about your catalog" (NOT "your range").
 * - All 8 live image files are /2026/09/ (walkthrough's §15 URLs all wrong:
 *   electronics-seo-1024x683.jpg, electronics-specifications-1024x683.jpg and
 *   electronics-accessories-1024x683.jpg do not exist; §6's
 *   electronics-store-1024x683.jpg does not exist either). Alt texts kept
 *   verbatim, even where they do not match the viewed scene (insight-cro:
 *   "White and black electronic devices side by side" is a retail shelf of
 *   boxed smart plugs and bulbs; generations match the viewed scenes).
 * - Live's acquisition photo and insight-cro photo carry legible brand text
 *   (Canon, geeni, PHILIPS hue, sale tags); generations omit legible text.
 */

export const metadata: Metadata = {
  title: "Electronics eCommerce Agency | Tech Brand Growth",
  description:
    "Electronics & technology eCommerce agency for tech brands and retailers: specification data, comparison experience, acquisition, conversion and accessory lifecycle built for buyers who compare before they commit.",
  alternates: { canonical: "https://dazzlecommerce.com/electronics-ecommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/electronics-ecommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Electronics eCommerce Agency | Tech Brand Growth",
    description:
      "Electronics & technology eCommerce agency for tech brands and retailers: specification data, comparison experience, acquisition, conversion and accessory lifecycle built for buyers who compare before they commit.",
    modifiedTime: "2026-09-04T05:56:09-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Electronics eCommerce Agency | Tech Brand Growth",
    description:
      "Electronics & technology eCommerce agency for tech brands and retailers: specification data, comparison experience, acquisition, conversion and accessory lifecycle built for buyers who compare before they commit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "9 minutes",
  },
};

const heroStats = [
  { value: "+53%", label: "Technology revenue growth", icon: "fa-solid fa-chart-line" },
  { value: "+34%", label: "Accessory attach rate", icon: "fa-solid fa-chart-column" },
  { value: "-31%", label: "Compatibility returns", icon: "fa-solid fa-rotate-left" },
  { value: "3.5x", label: "Blended ROAS", icon: "fa-solid fa-magnifying-glass" },
];

const heroChecks = [
  "Specifications structured as data, so filters and comparisons actually work",
  "Compatibility answered on the page rather than in a support ticket",
  "Attach rate and lifecycle revenue reported alongside first-purchase revenue",
];

const problems = [
  {
    title: "Specifications stored as prose",
    body: "When specs live in a paragraph instead of structured fields, filters break, comparisons are impossible and the feed is useless.",
    icon: "fa-solid fa-table-list",
  },
  {
    title: "Compatibility questions unanswered",
    body: "Will it work with my device, my socket, my software. If the page does not say, the shopper leaves to find out elsewhere.",
    icon: "fa-solid fa-plug",
  },
  {
    title: "No comparison experience",
    body: "Buyers compare four models. Sites that make them open four tabs lose control of the decision entirely.",
    icon: "fa-solid fa-scale-balanced",
  },
  {
    title: "Price transparency",
    body: "Identical SKUs sit on marketplaces and competitor sites, so anything other than price has to be argued explicitly.",
    icon: "fa-solid fa-tags",
  },
  {
    title: "Variant and generation sprawl",
    body: "Storage sizes, colours, regions and model years multiply SKUs and hide the current generation behind last year\u2019s.",
    icon: "fa-solid fa-boxes-stacked",
  },
  {
    title: "Accessories left unsold",
    body: "The case, the dock and the cable are pure margin, and most stores do nothing to attach them at the right moment.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Returns from wrong expectations",
    body: "Most technology returns are not faults. They are mismatches between what the page implied and what the box did.",
    icon: "fa-solid fa-rotate-left",
  },
  {
    title: "Losing the comparison search",
    body: "Best, versus and buying-guide queries drive the category, and retailers usually cede them to review sites.",
    icon: "fa-solid fa-magnifying-glass",
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, specification data, generations, promotions and store management.",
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
    title: "Technology SEO",
    href: "/ecommerce-seo/",
    body: "Category, comparison, buying-guide and product content.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    num: "04",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping, search, social and specification-led performance creative.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    num: "05",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Comparison tools, spec presentation, compatibility, cart and checkout.",
    icon: "fa-solid fa-bullseye",
  },
  {
    num: "06",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Onboarding, accessory attach, upgrade cycles and support-led retention.",
    icon: "fa-solid fa-envelope",
  },
  {
    num: "07",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Comparison tooling, filters, PIM integrations and performance.",
    icon: "fa-solid fa-code",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Product imagery, demonstration video and performance creative.",
    icon: "fa-solid fa-camera",
  },
];

const journeySteps = [
  "Need",
  "Research",
  "Shortlist",
  "Compare",
  "Verify",
  "Purchase",
  "Expand",
];

const journeyCards = [
  {
    title: "Need",
    body: "Search, creators and paid media meet somebody who knows the problem but not yet the product.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Research",
    body: "Buying guides and comparison content earn the shortlist place before a review site takes it.",
    icon: "fa-solid fa-book-open",
  },
  {
    title: "Compare",
    body: "On-site comparison, structured specifications and honest trade-offs narrow four options to one.",
    icon: "fa-solid fa-scale-balanced",
  },
  {
    title: "Verify",
    body: "Compatibility, in-the-box contents and warranty answer the last objection before checkout.",
    icon: "fa-solid fa-plug",
  },
  {
    title: "Purchase",
    body: "Price justification, stock clarity and a fast checkout convert the decision.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Expand",
    body: "Accessories, consumables and the next upgrade turn one device into a lifecycle.",
    icon: "fa-solid fa-boxes-stacked",
  },
];

const merchChecks = [
  "Specifications stored as structured attributes rather than as prose",
  "Comparison tables built into category and product pages",
  "Compatibility data modelled and surfaced where it is needed",
  "Product variants organised by generation, capacity, region and colour",
  "Feature communication written for buyers, not copied from a datasheet",
  "Buying guides that rank for best and versus queries",
  "Filters that reflect the attributes people actually shop on",
  "Feed quality maintained from the same attribute source",
];

const acquisitionCards = [
  {
    title: "Organic",
    body: "Best, versus and compatibility queries are the highest-value terms in the category, and most retailers concede them to review sites.",
    icon: "fa-solid fa-seedling",
    bullets: [
      "Category and sub-category SEO by use case",
      "Buying guides and comparison content",
      "Product SEO across generations and variants",
      "Compatibility and how-to content that earns links",
      "Visibility tracked by use case, not just model name",
    ],
  },
  {
    title: "Paid",
    body: "Shopping is a price-comparison surface. Feed quality and margin-aware bidding decide whether you win the click worth having.",
    icon: "fa-solid fa-bullhorn",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on model, category and competitor terms",
      "Meta prospecting with demonstration creative",
      "Retargeting segmented by comparison behaviour",
      "Bidding structured around margin, not revenue",
    ],
  },
  {
    title: "Marketplace demand",
    body: "A large share of technology research and purchase happens on marketplaces, whether or not you sell there deliberately.",
    icon: "fa-solid fa-globe",
    bullets: [
      "Marketplace listing quality and A+ content",
      "Marketplace advertising run on the same margin logic",
      "Price and buy-box strategy across channels",
      "Review velocity managed within platform rules",
      "Blended reporting across store and marketplaces",
    ],
  },
];

const conversionCards = [
  {
    title: "Comparison & discovery",
    body: "Keeping the shortlist inside your site instead of across four browser tabs.",
    icon: "fa-solid fa-scale-balanced",
    bullets: [
      "On-site comparison across models and generations",
      "Filtering on the attributes buyers actually use",
      "Use-case navigation alongside product categories",
      "On-site search that understands model numbers",
      "Mobile-first browsing throughout",
    ],
  },
  {
    title: "Specification & compatibility",
    body: "The page where the last technical objection is either answered or fatal.",
    icon: "fa-solid fa-plug",
    bullets: [
      "Specifications presented in scannable structure",
      "Compatibility checkers and clear requirement statements",
      "What is in the box, stated explicitly",
      "Demonstration video and detail imagery",
      "Reviews filtered by use case and setup",
    ],
  },
  {
    title: "Cart & checkout",
    body: "Justifying the price and attaching the margin.",
    icon: "fa-solid fa-cart-shopping",
    bullets: [
      "Warranty, support and returns stated up front",
      "Accessory and bundle attach at the right moment",
      "Stock and delivery clarity on the product page",
      "Finance and payment options for higher-value items",
      "Checkout tested on mobile before desktop",
    ],
  },
];

const lifecycleChecks = [
  "Product relationships modelled: device \u2192 case, dock, mouse, cable, warranty",
  "Compatibility-driven accessory recommendations rather than generic cross-sell",
  "Bundles priced to raise contribution, not just order value",
  "Attach prompts on the product page, in the cart and post-delivery",
  "Consumables and replacement parts on a replenishment cycle",
  "Extended warranty and support plans presented honestly",
  "Upgrade and trade-in prompts timed to the product lifecycle",
  "Attach rate reported as a first-class metric, not a footnote",
];

const loopSteps = [
  "Purchase",
  "Setup",
  "Accessories",
  "Consumables",
  "Support",
  "Upgrade",
];

const retentionCards = [
  {
    title: "Lifecycle messaging",
    icon: "fa-solid fa-envelope",
    bullets: [
      "Setup and getting-started onboarding",
      "Accessory prompts timed to real usage",
      "Consumable and replacement replenishment",
      "Upgrade prompts timed to the product cycle",
    ],
  },
  {
    title: "Support-led retention",
    icon: "fa-solid fa-headset",
    bullets: [
      "Self-serve help content that reduces tickets",
      "Warranty registration built into onboarding",
      "Firmware, driver and software update comms",
      "Support experience treated as a retention channel",
    ],
  },
  {
    title: "Attach & expansion",
    icon: "fa-solid fa-boxes-stacked",
    bullets: [
      "Compatibility-driven accessory recommendations",
      "Bundle offers based on what they already own",
      "Trade-in and upgrade programmes",
      "Ecosystem expansion into adjacent categories",
    ],
  },
  {
    title: "Measurement",
    icon: "fa-solid fa-chart-line",
    bullets: [
      "Attach rate by device and by channel",
      "Repeat and upgrade rate by cohort",
      "Lifetime value against acquisition cost",
      "Contribution margin after returns and support cost",
    ],
  },
];

const platformGroups = [
  {
    title: "DTC commerce",
    body: "Where you control the comparison, the bundle and the support relationship.",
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
    body: "Where a large share of technology research and purchase already happens.",
    icon: "fa-solid fa-globe",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "AliExpress", href: "/aliexpress-seller-management/" },
    ],
  },
  {
    title: "Sourcing & B2B",
    body: "For brands and distributors working the supply side of the same catalog.",
    icon: "fa-solid fa-industry",
    links: [
      { label: "Alibaba.com", href: "/alibaba-b2b-agency/" },
      { label: "1688", href: "/1688-b2b-agency/" },
      { label: "Made-in-China", href: "/made-in-china-b2b-agency/" },
      { label: "DHgate", href: "/dhgate-b2b-agency/" },
    ],
  },
];

const modelRows = [
  {
    model: "Consumer electronics brands",
    focus:
      "Demand creation, demonstration content, comparison positioning and an accessory ecosystem that carries the margin.",
  },
  {
    model: "Electronics retailers",
    focus:
      "Catalog and specification governance at scale, comparison experience, buying guides and margin-aware Shopping.",
  },
  {
    model: "Accessories & peripherals",
    focus:
      "Compatibility data as the core asset, attach-rate merchandising and marketplace presence where the device is bought.",
  },
  {
    model: "Computing & components",
    focus:
      "Deep specification structure, build compatibility, generation management and technically credible content.",
  },
  {
    model: "Audio & wearables",
    focus:
      "Demonstration-led creative, use-case merchandising and review velocity, because this category is bought on reputation.",
  },
  {
    model: "Smart home & IoT",
    focus:
      "Ecosystem compatibility, setup content and support-led retention, because installation is the churn point.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Listing quality, buy-box and pricing strategy, marketplace advertising and account health.",
  },
  {
    model: "Refurbished & trade-in",
    focus:
      "Condition grading presented honestly, warranty communication and trust-building content.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, buyer, product lifecycle, competitive pricing position and margin structure.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, specification data, feeds, marketing, technology and performance including attach rate.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise growth opportunities by expected contribution, not by revenue at the top line.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that move margin.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning categories, channels and markets, and stop funding what only looks good on a dashboard.",
  },
];

const whyUs = [
  {
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number in a price-transparent category.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Specification data done properly",
    body: "Structured attributes that make filters, comparison, feeds and content work from one source.",
    icon: "fa-solid fa-table-list",
  },
  {
    title: "Multi-channel growth",
    body: "Store and marketplaces run by one team and reported as one blended contribution number.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
    icon: "fa-solid fa-gears",
  },
  {
    title: "Compatibility as content",
    body: "The question that decides the sale, answered on the page instead of in a support queue.",
    icon: "fa-solid fa-plug",
  },
  {
    title: "Margin-aware media",
    body: "Bidding and bundling built around contribution, because revenue targets destroy margin in this category.",
    icon: "fa-solid fa-percent",
  },
  {
    title: "Conversion-focused thinking",
    body: "Every brief ends with the number it is supposed to change.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Scalable systems",
    body: "PIM-friendly structures, feeds and reporting built to grow without doubling headcount.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const cases = [
  {
    title: "Computer peripherals brand",
    sub: "Strong products, unstructured specifications, and filters that returned nonsense on half the catalog.",
    challenge:
      "Specs lived in description text, so filtering, comparison and the Shopping feed were all unreliable.",
    strategy:
      "Rebuilt the attribute model, added on-site comparison, fixed the feed from the same source, and wrote compatibility content.",
    services: "Store management, development, eCommerce SEO, paid advertising.",
    metrics: [
      { value: "+47%", label: "Conversion rate" },
      { value: "3.5x", label: "Shopping ROAS" },
      { value: "-31%", label: "Returns" },
    ],
  },
  {
    title: "Audio equipment retailer",
    sub: "Ranked only on model numbers, invisible for the best and versus searches that drive the category.",
    challenge:
      "Review sites owned every research query, so the retailer paid for traffic that had already made up its mind.",
    strategy:
      "Built a buying-guide and comparison content programme on top of structured specs, with internal linking into collections.",
    services: "eCommerce SEO, creative & content, store management.",
    metrics: [
      { value: "+142%", label: "Non-brand sessions" },
      { value: "+53%", label: "Organic revenue" },
      { value: "+18%", label: "Assisted conversions" },
    ],
  },
  {
    title: "Smart home hardware brand",
    sub: "Healthy device sales, almost no accessory attach, and high support volume around setup.",
    challenge:
      "Every sale was a single line item, and the margin on the device alone did not cover acquisition.",
    strategy:
      "Modelled product relationships, added compatibility-driven attach on PDP and cart, and built a setup onboarding programme.",
    services: "CRO, email & retention, store management, development.",
    metrics: [
      { value: "+34%", label: "Attach rate" },
      { value: "+22%", label: "Order value" },
      { value: "-29%", label: "Support tickets" },
    ],
  },
];

const insights = [
  {
    category: "SEO",
    title: "Winning best and versus searches back from review sites",
    excerpt:
      "The highest-intent research queries in technology are usually conceded to third parties. They do not have to be.",
    img: "/images/elc-insight-seo.webp",
    alt: "A flat screen monitor on a wooden desk",
  },
  {
    category: "Conversion",
    title: "Why unstructured specifications quietly cost you sales",
    excerpt:
      "Filters, comparison tables and Shopping feeds all depend on the same attribute model. Fix it once, fix all three.",
    img: "/images/elc-insight-conversion.webp",
    alt: "White and black electronic devices side by side",
  },
  {
    category: "Margin",
    title: "Accessory attach rate is the cheapest margin in electronics",
    excerpt:
      "Where and when to attach accessories so it raises contribution rather than annoying the customer.",
    img: "/images/elc-insight-retention.webp",
    alt: "Orange USB charging cables",
  },
];

const faqs: Faq[] = [
  {
    q: "What makes electronics eCommerce different?",
    a: "Three things. The specification is the product, so unstructured data breaks filtering, comparison and feeds simultaneously. The buyer compares across sites and marketplaces, so price transparency forces you to argue value explicitly. And the margin usually sits in accessories and consumables rather than the device, which means attach rate matters as much as conversion rate. A generic retail playbook addresses none of these.",
  },
  {
    q: "Can you fix our product data and filters?",
    a: "Yes, and it is normally the first thing we do. We rebuild the attribute model so specifications are structured fields rather than description text, then make filters, comparison tables, buying guides and the Shopping feed all read from that same source. It is unglamorous work that unlocks four other things at once.",
  },
  {
    q: "How do you handle compatibility questions?",
    a: "By modelling compatibility as data and surfacing it where the decision happens. Depending on the catalog, that means requirement statements on the product page, a compatibility checker, cross-references between devices and accessories, or all three. Every compatibility question answered on-page is a support ticket and a return that never happens.",
  },
  {
    q: "We compete with marketplaces on price. What can we actually do?",
    a: "Compete on the things price comparison cannot show: comparison depth, compatibility certainty, bundles built around real use, warranty and support clarity, and content that helps somebody choose. We also run your marketplace presence deliberately rather than pretending the channel is not there, and bid on margin instead of revenue so you stop buying unprofitable volume.",
  },
  {
    q: "Can you raise our accessory attach rate?",
    a: "Usually, yes, and it is one of the highest-return projects available. It starts with modelling product relationships properly, then merchandising the accessory at the three points it converts: on the product page while intent is high, in the cart, and after delivery once the device is in use. We report attach rate as a primary metric rather than as a footnote.",
  },
  {
    q: "Do you work with refurbished and trade-in models?",
    a: "Yes. The work centres on presenting condition grading honestly, communicating warranty clearly, and building enough trust content that a shopper is comfortable buying a used device online. Trade-in also creates a genuine retention loop, which most technology brands underuse.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. Catalog complexity and attribute depth matter more than usual here, so platform advice takes your specification model into account rather than defaulting to whichever is easiest for us.",
  },
  {
    q: "How long before we see results?",
    a: "Data and filter work shows quickly, often inside four to six weeks, because it removes friction from existing traffic. Paid improves as soon as the feed is clean. Comparison and buying-guide SEO compounds over three to six months. Attach-rate work typically shows within a single quarter.",
  },
];

export default function ElectronicsPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="section hero elc-page" id="electronics-hero">
        <div className="container hero-grid">
          <div>
            <Pill icon="fa-solid fa-code">Electronics &amp; Technology</Pill>
            <h1>
              An Electronics &amp; Technology eCommerce Agency for Buyers Who Compare
              Before They Commit
            </h1>
            <p className="lead">
              Catalog, specification, acquisition, conversion and lifecycle for
              electronics and technology brands — run by one team that treats
              compatibility, comparison and the accessory attach rate as the actual
              growth levers.
            </p>
            <ul className="check-list">
              {heroChecks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="btn-row">
              <Link className="btn" href="/ecommerce-audit/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                technology growth audit
              </Link>
              <Link className="btn btn-white" href="/pricing/">
                See pricing{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="elc-hero-imgcol">
            <div className="hero-img">
              <Image
                src="/images/elc-hero.webp"
                alt="A retail display of headphones, audio devices and a speaker"
                width={1920}
                height={1280}
                priority
              />
            </div>
            <div className="elc-hero-stats">
              {heroStats.map((s) => (
                <div className="elc-hero-stat" key={s.value}>
                  <span className="elc-hero-stat-icon" aria-hidden="true">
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
      </section>

      {/* 2. The Problem */}
      <section className="section elc-page" id="electronics-problem">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The problem
            </Pill>
            <h2>Electronics &amp; technology challenges we solve</h2>
            <p className="lead">
              Technology buyers arrive informed, compare relentlessly and punish
              ambiguity. In this category the specification table is the sales pitch,
              and most catalogs treat it as an afterthought.
            </p>
          </div>
          <div className="elc-grid-problem">
            {problems.map((p) => (
              <article className="elc-card elc-problem-card" key={p.title}>
                <span className="elc-icon-tile elc-tile-orange" aria-hidden="true">
                  <i className={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft elc-page" id="electronics-services">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for technology brands</h2>
            <p className="lead">
              The same eight disciplines we run for every client, applied to a
              specification-driven, comparison-heavy category. Each card links to the
              service page.
            </p>
          </div>
          <div className="elc-grid-services">
            {services.map((s) => (
              <article className="elc-card elc-service-card" key={s.num}>
                <span className="elc-step-num">{s.num}</span>
                <div className="elc-svc-title-row">
                  <span className="elc-icon-tile-sm elc-tile-blue" aria-hidden="true">
                    <i className={s.icon} />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="elc-close">
            This page covers how those services change for technology. The service
            pages hold the full methodology, deliverables and pricing.
          </p>
        </div>
      </section>

      {/* 4. The Customer Journey */}
      <section className="section section-soft elc-page" id="electronics-journey">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-user-group" center>
              The journey
            </Pill>
            <h2>The technology customer journey</h2>
            <p className="lead">
              Technology buying is a research project. The shopper defines a need,
              reads reviews, builds a shortlist, checks compatibility, compares
              prices, and only then buys — usually from whoever removed the last piece
              of doubt.
            </p>
          </div>
          <div className="elc-journey-steps">
            {journeySteps.map((s, i) => (
              <span className="elc-journey-step-wrap" key={s}>
                <span className="elc-journey-step">{s}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right elc-journey-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="elc-grid-journey">
            {journeyCards.map((c) => (
              <article className="elc-card elc-journey-card" key={c.title}>
                <span className="elc-icon-tile-sm elc-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Merchandising */}
      <section className="section elc-page" id="electronics-merchandising">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Merchandising
            </Pill>
            <h2>Product comparison &amp; specification experience</h2>
            <p className="lead">
              In technology, the specification is not supporting information. It is
              the product. Structuring it properly is what makes filtering,
              comparison, feeds and buying guides possible at all.
            </p>
          </div>
          <div className="elc-split">
            <div className="elc-split-text">
              <p className="elc-split-body">
                We turn specifications into structured, governed data and then build
                the shopping experience on top of it. That single piece of groundwork
                fixes filters, comparison tables, product feeds and the buying guides
                that earn the top-of-funnel search — all at once.
              </p>
              <ul className="check-list">
                {merchChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row elc-split-btn">
                <Link className="btn btn-white" href="/ecommerce-management/">
                  See how we run store management{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="elc-split-img">
              <Image
                src="/images/elc-specification.webp"
                alt="A laptop, mouse and phone laid out on a desk for comparison"
                width={1920}
                height={1280}
              />
              <figcaption>
                Structured specifications fix filtering, comparison, feeds and content
                in one piece of work.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Acquisition */}
      <section className="section elc-page" id="electronics-acquisition">
        <div className="container">
          <div className="elc-split-head">
            <div className="elc-split-head-text">
              <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
              <h2>SEO, paid media &amp; marketplace demand</h2>
              <p className="lead">
                Technology demand is captured in the research phase and converted in
                the comparison phase. Losing the first means paying full price for the
                second.
              </p>
            </div>
            <div className="elc-split-head-img">
              <Image
                src="/images/elc-acquisition.webp"
                alt="A shopper browsing electronics in a brightly lit store"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="elc-grid-acq">
            {acquisitionCards.map((c) => (
              <article className="elc-card elc-acq-card" key={c.title}>
                <span className="elc-icon-tile-sm elc-tile-blue" aria-hidden="true">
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
          <p className="elc-close">
            The underlying method lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
            <Link href="/ecommerce-ppc/">paid advertising</Link>.
          </p>
        </div>
      </section>

      {/* 7. Conversion */}
      <section className="section section-soft elc-page" id="electronics-conversion">
        <div className="container">
          <div className="elc-split-head">
            <div className="elc-split-head-img">
              <Image
                src="/images/elc-acquisition-2.webp"
                alt="Wireless headphones beside a closed laptop"
                width={1920}
                height={1280}
              />
            </div>
            <div className="elc-split-head-text">
              <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
              <h2>Conversion &amp; the technology shopping experience</h2>
              <p className="lead">
                A technology conversion is a doubt-removal exercise. Is this the right
                model, will it work with what I own, and is this the right place to
                buy it.
              </p>
            </div>
          </div>
          <div className="elc-grid-acq">
            {conversionCards.map((c) => (
              <article className="elc-card elc-acq-card" key={c.title}>
                <span className="elc-icon-tile-sm elc-tile-blue" aria-hidden="true">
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
          <p className="elc-close">
            Every change is measured on conversion rate, attach rate and return rate
            together.
          </p>
        </div>
      </section>

      {/* 8. Lifecycle */}
      <section className="section elc-page" id="electronics-lifecycle">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Lifecycle
            </Pill>
            <h2>Accessories, bundles &amp; product lifecycle</h2>
            <p className="lead">
              A laptop is not one sale. It is a case, a dock, a mouse, a spare
              charger, an extended warranty and, in three years, a replacement — if
              somebody designs for it.
            </p>
          </div>
          <div className="elc-split">
            <figure className="elc-split-img">
              <Image
                src="/images/elc-lifecycle.webp"
                alt="A case filled with cables and electronic accessories"
                width={1920}
                height={1280}
              />
              <figcaption>
                Laptop &#8594; case &#8594; dock &#8594; mouse &#8594; accessories: the
                margin is in the second line of the order.
              </figcaption>
            </figure>
            <div className="elc-split-text">
              <p className="elc-split-body">
                Accessories carry far better margin than the primary device and are
                almost always under-sold. We build the relationships between products
                into the catalog, then merchandise them at the three moments they
                actually convert: on the product page, in the cart, and after
                delivery.
              </p>
              <ul className="check-list">
                {lifecycleChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row elc-split-btn">
                <Link className="btn btn-white" href="/email-retention-marketing/">
                  See our retention work{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Retention */}
      <section className="section elc-page" id="electronics-retention">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-headset" center>
              Retention
            </Pill>
            <h2>Retention, support &amp; customer lifetime value</h2>
            <p className="lead">
              Technology retention is earned in the weeks after delivery. Somebody who
              got the product working, bought the right accessory and had one good
              support experience comes back for the upgrade.
            </p>
          </div>
          <div className="elc-loop">
            {loopSteps.map((s, i) => (
              <span className="elc-loop-step-wrap" key={s}>
                <span className="elc-loop-step">{s}</span>
                {i < loopSteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right elc-loop-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="elc-grid-retention">
            {retentionCards.map((c) => (
              <article className="elc-card elc-retention-card" key={c.title}>
                <span className="elc-icon-tile-sm elc-tile-blue" aria-hidden="true">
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
        </div>
      </section>

      {/* 10. Platforms & Marketplaces */}
      <section className="section elc-page" id="electronics-platforms">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Platforms
            </Pill>
            <h2>Platforms &amp; marketplaces for technology brands</h2>
            <p className="lead">
              Technology is the most marketplace-heavy consumer category there is.
              Ignoring that layer does not remove the competition, it just removes
              you from it.
            </p>
          </div>
          <div className="elc-grid-platforms">
            {platformGroups.map((g) => (
              <article className="elc-card elc-platform-card" key={g.title}>
                <span className="elc-icon-tile-sm elc-tile-blue" aria-hidden="true">
                  <i className={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="elc-platform-links">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="elc-close">
            Selling on several at once?{" "}
            <Link href="/marketplace-management-marketing/">
              Marketplace management &amp; marketing
            </Link>{" "}
            covers the multi-channel side, and{" "}
            <Link href="/platforms/">platforms</Link> lists everything we support.
          </p>
        </div>
      </section>

      {/* 11. By business model */}
      <section className="section elc-page" id="electronics-business-model">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-compass" center>
              By business model
            </Pill>
            <h2>Growth solutions by technology business model</h2>
            <p className="lead">
              A single-product hardware brand and a broadline electronics retailer
              face opposite problems: one needs demand, the other needs
              differentiation.
            </p>
          </div>
          <div className="elc-model-rows">
            <div className="elc-model-row elc-model-row-head">
              <h4>Your business model</h4>
              <p>Where we focus</p>
            </div>
            {modelRows.map((r) => (
              <div className="elc-model-row" key={r.model}>
                <h4>{r.model}</h4>
                <p>{r.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Framework */}
      <section className="section section-soft elc-page" id="electronics-framework">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our technology eCommerce growth framework</h2>
            <p className="lead">
              The same six-stage method we run for every client, with specification
              data and marketplace competition built into each stage.
            </p>
          </div>
          <div className="elc-grid-framework">
            {frameworkSteps.map((s) => (
              <article className="elc-card elc-step-card" key={s.num}>
                <span className="elc-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section elc-page" id="electronics-why-us">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-award" center>
              Why us
            </Pill>
            <h2>Why electronics &amp; technology brands choose us</h2>
            <p className="lead">
              Because we start with the data layer that everything else in this
              category depends on, rather than decorating a catalog that cannot be
              filtered.
            </p>
          </div>
          <div className="elc-grid-whyus">
            {whyUs.map((w) => (
              <article className="elc-card elc-whyus-card" key={w.title}>
                <span className="elc-icon-tile-sm elc-tile-blue" aria-hidden="true">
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
      <section className="section section-soft elc-page" id="electronics-results">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>Electronics &amp; technology results</h2>
            <p className="lead">
              Three technology engagements, written the way we report internally.
              Figures are rounded and named brands are withheld under NDA.
            </p>
          </div>
          <div className="elc-case-grid">
            {cases.map((c) => (
              <article className="elc-case-card" key={c.title}>
                <h3>{c.title}</h3>
                <p className="elc-case-sub">{c.sub}</p>
                <p className="elc-case-label">Challenge</p>
                <p>{c.challenge}</p>
                <p className="elc-case-label">Strategy</p>
                <p>{c.strategy}</p>
                <p className="elc-case-label">Services</p>
                <p>{c.services}</p>
                <div className="elc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="elc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row elc-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <p className="elc-close">
            Closest matching case study —{" "}
            <Link href="/vac-vacuums-amazon-marketplace-europe/">Vac &amp; Vacuums</Link>
            , filed as <strong>Marketplace + Amazon + Electronics + Europe</strong>.{" "}
            <Link href="/case-studies/">See all six</Link>.
          </p>
        </div>
      </section>

      {/* 15. Insights */}
      <section className="section elc-page" id="electronics-insights">
        <div className="container">
          <div className="elc-head">
            <Pill icon="fa-solid fa-book-open" center>
              Insights
            </Pill>
            <h2>Electronics &amp; technology insights</h2>
            <p className="lead">
              Three pieces from The Margin Memo that come up in almost every
              technology conversation we have.
            </p>
          </div>
          <div className="elc-grid-insights">
            {insights.map((a) => (
              <article className="elc-card elc-insight-card" key={a.title}>
                <Image src={a.img} alt={a.alt} width={1920} height={1280} />
                <h4>{a.category}</h4>
                <h3>
                  <Link href="/blog/">{a.title}</Link>
                </h3>
                <p>{a.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="btn-row elc-insights-btn">
            <Link className="btn btn-white" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQ */}
      <section className="section elc-page" id="electronics-faqs">
        <div className="container center">
          <div className="elc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Electronics eCommerce FAQs</h2>
            <p className="lead">
              The questions technology brands and retailers ask us most often,
              answered properly.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section final-cta final-cta-blue elc-page elc-cta">
        <div className="container">
          <h2>Tell us about your catalog</h2>
          <p className="lead">
            Send us your store, your product data and the number you want to move. We
            will come back with what is breaking in the comparison journey and what
            we would fix first.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              technology growth audit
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
