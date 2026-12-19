import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

/*
 * Beauty & Cosmetics — /beauty-ecommerce-agency/
 * Live source: https://dazzlecommerce.com/beauty-ecommerce-agency/ (page id 1327,
 * fetched 2026-12-02). Full word-for-word extraction:
 * clone-plan/beauty-extraction.md. Copy verified against the fresh served HTML
 * (control) + LiteSpeed CSS (post-1327) + direct viewing of all 8 live images.
 * Structure + CSS proven against the live LiteSpeed CSS.
 *
 * Variant: 64th WHOLESALE — walkthrough strings 186 IN / 48 OUT of 252 raw
 * (verdict.py, 21 link-split/dash-separator/report-prose artifacts removed,
 * 3 separately-proven wrong claims added: hero + CTA audit buttons are
 * /ecommerce-audit/ not direct Calendly, footer intro is the LONG form).
 * Clone carries control copy throughout. FAQ answers are from the live JSON-LD.
 *
 * Live quirks reproduced here:
 * - Hero is the STANDARD family hero: image right (40%), 2x2 stat grid
 *   overlapping the image bottom (margin-top -42px). The walkthrough's
 *   "4 blocks below the copy, on white, NOT overlapping" is wrong.
 * - Hero + CTA audit buttons go to /ecommerce-audit/ (NOT direct Calendly;
 *   calendly.com/dazzlecommerce/30min appears 1x in control = header CTA).
 * - §2 Problem cards carry small ORANGE square icon tiles (framed widgets,
 *   solid #F97316 with pale #FFF1E7 icons, 56px) — unlike Fashion's text-led
 *   problem cards. All other card icon tiles are solid blue #0B5BF4.
 * - §4 Journey: step row has 7 stages (Discover/Learn/Match/Purchase/Use/
 *   Reorder/Advocate) but the detail cards are only 6 — Advocate has NO
 *   detail card. Built exactly as control shows.
 * - H2 alignment (live CSS): CENTER everywhere except §6 Acquisition and
 *   §7 Conversion (text-align:start). The walkthrough's "split LEFT header"
 *   for §5, §8, §9 is wrong — those headers are centered.
 * - §5 is a centered header + split body (text 52% left, image 43% right).
 * - §6 is a split-head: text left / image right (52%/43%, gap 48px).
 * - §7 is a split-head: image left / text right (43%/52%, gap 48px).
 *   The "three skincare products" image belongs to §7, not §6.
 * - §8 is a centered header + split body: image LEFT (43%) / text RIGHT
 *   (52%). The walkthrough's "image right" is wrong.
 * - §11 "By business model" is div rows, 0 <table> on live.
 * - §13 Why Us cards DO carry icon tiles (46px blue) — the walkthrough's
 *   "no icons visible" is wrong.
 * - §14 Results case titles are plain H3 (NOT linked); labels are CHALLENGE /
 *   STRATEGY / SERVICES in that order; metric values are 26px green #0D9668.
 * - §14 extra line: "Sabaa Beauty" → /sabaa-beauty-noon-seo-gcc/
 *   (NOT /case-studies/sabaa-beauty/); "See all six" → /case-studies/
 *   (NOT /case-studies/?industry=beauty-cosmetics).
 * - §3 card 08 body link "Product photography" → /ecommerce-product-photography/
 *   (NOT /product-photography/); §7 intro link "how we shoot it" →
 *   /ecommerce-product-photography/; §10 closing + FAQ Q5 link
 *   "Marketplace management & marketing" → /marketplace-management-marketing/.
 * - §15 insight titles ALL link to /blog/ (generic index), not article URLs.
 * - Section backgrounds (live CSS): soft #F7F9FC on hero, §3, §4, §7, §9,
 *   §12; white on §2, §5, §6, §8, §10, §11, §13, §14, §15, §16.
 * - Live image alts kept verbatim. The §8 Social Proof alt is WRONG on live
 *   (alt says customer showing skin after a routine; photo is makeup being
 *   applied) — generated image matches the VIEWED scene, alt kept verbatim.
 *   Brand text omitted in generations (hero CIRCADIA/bioelements labels,
 *   merchandising ORIGINS/diptyque labels, conversion OLAPLEX/Glossier labels,
 *   insight-seo Pharmaceris labels, insight-conversion striped labels,
 *   insight-retention sachet/box labels).
 */

export const metadata: Metadata = {
  title: "Beauty eCommerce Agency | Cosmetics Brand Growth",
  description:
    "Beauty and cosmetics eCommerce agency for routine-led merchandising, education content, UGC, paid media, conversion and replenishment across every channel.",
  alternates: { canonical: "https://dazzlecommerce.com/beauty-ecommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/beauty-ecommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Beauty eCommerce Agency | Cosmetics Brand Growth",
    description:
      "Beauty and cosmetics eCommerce agency for routine-led merchandising, education content, UGC, paid media, conversion and replenishment across every channel.",
    modifiedTime: "2026-09-04T05:44:31-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beauty eCommerce Agency | Cosmetics Brand Growth",
    description:
      "Beauty and cosmetics eCommerce agency for routine-led merchandising, education content, UGC, paid media, conversion and replenishment across every channel.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How is beauty and cosmetics eCommerce marketing different?",
    a: "Two things change everything. First, the category is researched by concern and ingredient rather than by product name, so the content and category architecture that earn demand look nothing like a standard catalog. Second, beauty is a replenishment category — the economics only work if the second and third orders are designed deliberately. An agency that runs beauty like general retail will buy first purchases efficiently and still lose money.",
  },
  {
    q: "Can you help with shade and skin-type matching?",
    a: "Yes, and it is usually one of the highest-return pieces of work available. We rebuild the shade library so filters actually function, add a finder or quiz where it genuinely helps rather than as a gimmick, rework product imagery to show the product on a range of skin tones, and tag reviews by skin type so a shopper can read feedback from people like them. Conversion goes up and shade-related returns go down together.",
  },
  {
    q: "How do you handle claims and compliance?",
    a: "Carefully, and before publication rather than after a complaint. Copy, creative and email are written inside the claim boundary you operate in, before-and-after imagery is treated as a compliance-checked asset, and anything genuinely borderline goes to your regulatory contact rather than being guessed at. We are not your legal advisers, but we will not knowingly write something that creates a problem for you later.",
  },
  {
    q: "Do you set up subscriptions?",
    a: "Where the cadence genuinely fits the product. Subscription works for consumables with predictable usage and fails badly for products people buy occasionally — forcing it damages trust and inflates churn. We model the usage cycle per SKU first, then decide between subscribe-and-save, timed replenishment reminders, or both.",
  },
  {
    q: "Can you manage our marketplace channels as well as our own store?",
    a: (
      <>
        Yes. Beauty sells strongly on Amazon, TikTok Shop and the regional marketplaces, each
        with stricter rules on claims, ingredients and listing content than your own site. We
        run them alongside the DTC store and report one blended contribution number.{" "}
        <Link href="/marketplace-management-marketing/">
          Marketplace management &amp; marketing
        </Link>{" "}
        covers that side in full.
      </>
    ),
  },
  {
    q: "How do you use creators and UGC?",
    a: "As a system rather than a series of favours. Briefs are built from the angles already converting in paid and on-site, content is licensed so it can be reused across ads, email and product pages, and performance is measured on what it does to conversion rather than on impressions. Sampling and affiliate sit inside the same programme so the spend compounds.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. If you are choosing or migrating, we will tell you where your shade complexity, subscription needs and margin actually point.",
  },
  {
    q: "How long before we see results?",
    a: "Matching and conversion work usually shows inside six to eight weeks because it acts on traffic you already have. Paid stabilises over a similar period once creative and feed work land. Concern-led SEO typically compounds over three to six months. Replenishment shows up as repeat rate, which needs at least one usage cycle to read honestly.",
  },
];

const heroStats = [
  { value: "+64%", label: "Beauty revenue growth", icon: "fa-solid fa-chart-line" },
  { value: "+52%", label: "Repeat purchase rate", icon: "fa-solid fa-repeat" },
  { value: "+2.6x", label: "Subscriber growth", icon: "fa-solid fa-arrow-trend-up" },
  { value: "3.8x", label: "Blended ROAS", icon: "fa-solid fa-magnifying-glass" },
];

const heroChecks = [
  "Merchandised by routine and concern, not by an alphabetical product list",
  "Education, reviews and creator content treated as conversion assets",
  "Replenishment and subscription designed around real usage cycles",
];

const problems = [
  {
    title: "Shade and skin-type matching",
    body: "A shopper who cannot work out which shade or formulation is theirs does not buy, or buys the wrong one and returns it.",
    icon: "fa-solid fa-palette",
  },
  {
    title: "Ingredient and claim complexity",
    body: "Actives, concentrations and claims need explaining accurately — and, in most markets, within a compliance boundary.",
    icon: "fa-solid fa-flask",
  },
  {
    title: "Products sold as items, not routines",
    body: "Beauty is bought as a system. Catalogs that list SKUs in isolation leave order value and repeat rate on the table.",
    icon: "fa-solid fa-layer-group",
  },
  {
    title: "No replenishment logic",
    body: "Every product has a usage cycle. Without one, the reminder to reorder arrives weeks after the customer already bought elsewhere.",
    icon: "fa-solid fa-repeat",
  },
  {
    title: "Reviews and UGC left unused",
    body: "Social proof is the strongest conversion asset in the category, and it usually sits in a widget nobody reads.",
    icon: "fa-solid fa-star",
  },
  {
    title: "Creator spend without a system",
    body: "Gifting and paid creator work happen ad hoc, so nothing compounds and nothing is measurable.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    title: "Concern-led search missed",
    body: "People search by problem, not by product name, and most beauty sites have no page that answers the problem.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    title: "Shade and size variant sprawl",
    body: "Forty shades across three sizes becomes an unmanageable feed, a broken filter and a hidden bestseller.",
    icon: "fa-solid fa-boxes-stacked",
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, routines, shade libraries, promotions and ongoing store management.",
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
    title: "Beauty SEO",
    href: "/ecommerce-seo/",
    body: "Concern-led categories, ingredient content, products and editorial.",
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
    body: "Shade finders, routine builders, PDPs, cart and checkout.",
    icon: "fa-solid fa-bullseye",
  },
  {
    num: "06",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle, replenishment, subscription and loyalty.",
    icon: "fa-solid fa-envelope",
  },
  {
    num: "07",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Storefront performance, quiz and finder tooling, integrations.",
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
  "Learn",
  "Match",
  "Purchase",
  "Use",
  "Reorder",
  "Advocate",
];

const journeyCards = [
  {
    title: "Discover",
    body: "Creators, social, organic search and paid media introduce the brand at the moment a concern becomes conscious.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    title: "Learn",
    body: "Ingredient, concern and routine content answers the research question before a competitor does.",
    icon: "fa-solid fa-book-open",
  },
  {
    title: "Match",
    body: "Shade finders, skin-type guidance and routine builders turn interest into a specific, confident selection.",
    icon: "fa-solid fa-palette",
  },
  {
    title: "Purchase",
    body: "Product pages, bundles, cart and checkout convert the match into an order without reintroducing doubt.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Use",
    body: "Post-purchase education sets expectations for a category where results take weeks, not days.",
    icon: "fa-solid fa-clock",
  },
  {
    title: "Reorder",
    body: "Replenishment timing, subscription and loyalty turn a first bottle into a routine.",
    icon: "fa-solid fa-repeat",
  },
];

const merchChecks = [
  "Concern-led and skin-type-led collections alongside conventional categories",
  "Routine architecture: cleanse, treat, moisturise, protect — merchandised as steps",
  "Ingredient and actives content written to rank and to reassure",
  "Shade libraries and family structures that keep filters usable",
  "Bundles and routine kits built from what customers already buy together",
  "Regimen builders and quizzes that end in a populated cart",
  "Claims and compliance language reviewed before it goes live",
  "New launch merchandising planned against sampling and creator activity",
];

const socialChecks = [
  "Review collection timed to when a customer can actually judge results",
  "Reviews tagged by skin type, concern, age and shade so they can be filtered",
  "Customer photography surfaced on collection and product pages",
  "Creator content licensed and reused across paid, email and PDPs",
  "Before-and-after treated as a compliance-checked asset, not a gamble",
  "Q&A used to answer the objections that reviews do not cover",
  "Social proof measured by its effect on conversion, not by volume collected",
];

const acquisitionCards = [
  {
    title: "Organic",
    body: "Concern and ingredient queries carry enormous volume and almost no brand loyalty. That is where a beauty brand earns cheap, compounding demand.",
    icon: "fa-solid fa-seedling",
    bullets: [
      "Concern and ingredient category SEO",
      "Product-level SEO across shade and size variants",
      "Editorial answering routine and how-to questions",
      "Internal linking from education into collections",
      "Visibility tracked by concern cluster, not just keyword",
    ],
  },
  {
    title: "Paid",
    body: "Beauty creative fatigues fast and the feed decides Shopping performance. We fix both before touching bids.",
    icon: "fa-solid fa-bullhorn",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on concern, ingredient and competitor terms",
      "Meta prospecting with education-led creative",
      "Retargeting segmented by routine step viewed",
      "Creative testing on a fixed production rhythm",
    ],
  },
  {
    title: "Social commerce",
    body: "Beauty is the most creator-driven category in eCommerce. We make that a system rather than a series of gifting favours.",
    icon: "fa-solid fa-video",
    bullets: [
      "Instagram shopping and creator-led discovery",
      "TikTok content and TikTok Shop where you sell there",
      "Creator briefs built from converting angles",
      "Whitelisted and spark creative from top performers",
      "Affiliate and sampling programmes that compound",
    ],
  },
];

const conversionCards = [
  {
    title: "Matching & discovery",
    body: "Helping a shopper identify the exact product that is theirs.",
    icon: "fa-solid fa-palette",
    bullets: [
      "Shade finders and skin-type quizzes",
      "Routine builders that populate a cart",
      "Filtering by concern, ingredient, skin type and finish",
      "On-site search tuned to concern language",
      "Mobile-first browsing throughout",
    ],
  },
  {
    title: "Product page & proof",
    body: "The page where a claim has to become believable.",
    icon: "fa-solid fa-flask",
    bullets: [
      "Ingredient lists explained in plain language",
      "Before-and-after and texture imagery",
      "Application video where it changes the decision",
      "Reviews filtered by skin type and concern",
      "Routine cross-sells rather than random cross-sells",
    ],
  },
  {
    title: "Cart & checkout",
    body: "Removing the last points of friction, and raising order value honestly.",
    icon: "fa-solid fa-cart-shopping",
    bullets: [
      "Sampling and gift-with-purchase mechanics",
      "Subscribe-and-save offered where it genuinely suits",
      "Checkout tested on mobile before desktop",
      "Payment and wallet options matched to your markets",
      "Bundle upgrades presented at the right moment",
    ],
  },
];

const loopSteps = [
  "First purchase",
  "Onboarding",
  "Results window",
  "Replenishment",
  "Routine expansion",
  "VIP",
];

const retentionCards = [
  {
    title: "Lifecycle messaging",
    icon: "fa-solid fa-envelope",
    bullets: [
      "Welcome and how-to-use onboarding",
      "Results-window check-ins timed to the product",
      "Cart and browse recovery",
      "Win-back built on usage cycle, not a generic 90 days",
    ],
  },
  {
    title: "Replenishment & subscription",
    icon: "fa-solid fa-repeat",
    bullets: [
      "Reorder timing modelled per product and size",
      "Subscribe-and-save where the cadence genuinely fits",
      "Subscription pause, swap and skip that reduce churn",
      "Low-stock and back-in-stock alerts by shade",
    ],
  },
  {
    title: "Routine expansion",
    icon: "fa-solid fa-wand-magic-sparkles",
    bullets: [
      "Next-step recommendations based on what they own",
      "Cross-sell into adjacent concerns and routine steps",
      "New launch targeting by skin type and purchase history",
      "Sampling used deliberately to open the next category",
    ],
  },
  {
    title: "Measurement",
    icon: "fa-solid fa-chart-line",
    bullets: [
      "Repeat purchase rate by cohort and by product",
      "Subscriber retention and churn reasons",
      "Lifetime value against acquisition cost by channel",
      "Contribution margin after discounts and sampling",
    ],
  },
];

const platformGroups = [
  {
    title: "DTC commerce",
    body: "Where the routine, the subscription and the customer relationship all belong to you.",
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
    body: "Where discovery already happens, with stricter listing and claim rules than your own site.",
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
    body: "Fast-growing beauty demand in Asia, the Gulf and Africa, handled with local catalog and campaign calendars.",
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
    model: "DTC beauty brands",
    focus:
      "Acquisition economics, education content and a replenishment programme built around your actual usage cycles.",
  },
  {
    model: "Multi-brand beauty retailers",
    focus:
      "Catalog and attribute governance across dozens of brands, concern-led category SEO, and merchandising that survives thousands of variants.",
  },
  {
    model: "Emerging beauty brands",
    focus:
      "Launch mechanics, creator-led awareness, sampling that converts, and an acquisition model that stays affordable at scale.",
  },
  {
    model: "Established brands",
    focus:
      "Conversion depth, routine expansion, subscription performance and margin recovery from discounting.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Listing quality under strict beauty rules, catalog structure, marketplace advertising and account health.",
  },
  {
    model: "Skincare & treatment",
    focus:
      "Ingredient-led content, results-window communication, and a claim set that stands up to scrutiny.",
  },
  {
    model: "Colour cosmetics",
    focus:
      "Shade architecture, matching tools, trend-led creative and launch cadence.",
  },
  {
    model: "Haircare & body",
    focus:
      "Routine bundling, size and format strategy, and replenishment timing that reflects real consumption.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, customer, formulations, claim boundaries, margin structure and launch calendar.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, catalog, education content, marketing, technology and performance, including repeat rate by product.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise growth opportunities by expected contribution rather than by how interesting they look.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that move revenue and repeat rate.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning concerns, channels and markets, and stop funding what only looks good on a dashboard.",
  },
];

const whyUs = [
  {
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number, not to win a creative award.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Category understanding",
    body: "Shade, skin type, actives, results windows and claim boundaries are in the plan from week one.",
    icon: "fa-solid fa-flask",
  },
  {
    title: "Multi-channel growth",
    body: "Store, marketplaces and social commerce run by one team and reported as one blended number.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
    icon: "fa-solid fa-gears",
  },
  {
    title: "Performance creative",
    body: "Education and UGC-led creative produced against what is converting, on a rhythm that beats fatigue.",
    icon: "fa-solid fa-camera",
  },
  {
    title: "Replenishment thinking",
    body: "We design for the second and third order from the first week, because that is where beauty margin lives.",
    icon: "fa-solid fa-repeat",
  },
  {
    title: "Claims handled carefully",
    body: "Compliance-aware copy and creative, so growth does not create a regulatory problem later.",
    icon: "fa-solid fa-shield-halved",
  },
  {
    title: "Scalable systems",
    body: "Shade libraries, feeds, flows and reporting built so doubling the catalog does not double the headcount.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const cases = [
  {
    name: "Clinical skincare, DTC",
    intro:
      "Strong first-purchase performance on paid social, repeat rate under 20% and no replenishment programme at all.",
    challenge:
      "Acquisition cost was rising and nothing existed to bring a customer back when their bottle ran out.",
    strategy:
      "Modelled usage cycles per SKU, built a results-window and replenishment programme, and added a routine builder to the store.",
    services: "Email & retention, CRO, store management, creative.",
    metrics: [
      { value: "+52%", label: "Repeat rate" },
      { value: "+31%", label: "Average order value" },
      { value: "+2.1x", label: "Lifetime value" },
    ],
  },
  {
    name: "Colour cosmetics brand",
    intro:
      "Forty-two shades across three formats, a broken filter experience and heavy shade-related returns.",
    challenge:
      "Shoppers could not find their shade, so conversion was low and the orders that did land came back.",
    strategy:
      "Rebuilt the shade library and filters, launched a shade finder, and reworked PDP imagery to show product on a range of skin tones.",
    services: "CRO, development, creative & content, store management.",
    metrics: [
      { value: "+44%", label: "Conversion rate" },
      { value: "-29%", label: "Return rate" },
      { value: "+64%", label: "Revenue" },
    ],
  },
  {
    name: "Multi-brand beauty retailer",
    intro:
      "Nine thousand SKUs across sixty brands, ranking on brand terms only and invisible for concern-led search.",
    challenge:
      "All demand was brand-driven, so the retailer competed on price with everyone else stocking the same lines.",
    strategy:
      "Built concern and ingredient category architecture, wrote the education layer, and restructured internal linking and the product feed.",
    services: "eCommerce SEO, store management, paid advertising, development.",
    metrics: [
      { value: "+127%", label: "Non-brand sessions" },
      { value: "+58%", label: "Organic revenue" },
      { value: "3.8x", label: "Blended ROAS" },
    ],
  },
];

const insights = [
  {
    category: "SEO",
    title: "Why concern-led categories outrank product categories in beauty",
    excerpt:
      "People search for the problem long before they search for the product. Most beauty catalogs have no page that meets them there.",
    img: "/images/bty-insight-seo.webp",
    alt: "White and blue skincare bottles on a table",
  },
  {
    category: "Conversion",
    title: "Shade matching, quizzes and the cost of getting it wrong",
    excerpt:
      "Which matching tools actually raise conversion, and which ones simply move the return from one shade to another.",
    img: "/images/bty-insight-conversion.webp",
    alt: "A shelf lined with bottles of beauty products",
  },
  {
    category: "Retention",
    title: "Building a replenishment programme around real usage cycles",
    excerpt:
      "A reminder sent at the wrong moment is worse than no reminder. Here is how to work out the right one per product.",
    img: "/images/bty-insight-retention.webp",
    alt: "Beauty products beside an open box on a white surface",
  },
];

export default function BeautyEcommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bty-page" id="beauty-hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-layer-group">Beauty &amp; Cosmetics</Pill>
              <h1>
                A Beauty &amp; Cosmetics eCommerce Agency Built on Routine, Not the One-Off Sale
              </h1>
              <p className="lead">
                Catalog, education, acquisition, conversion and replenishment for beauty and
                cosmetics brands — run by one team, because in this category the second bottle
                is where the business actually is.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a beauty
                  growth audit
                </Link>
                <Link className="btn btn-white" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bty-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bty-hero.webp"
                  alt="Shelves stocked with skincare and cosmetics products"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bty-hero-stats">
                {heroStats.map((s) => (
                  <div className="bty-hero-stat" key={s.value}>
                    <span className="bty-hero-stat-icon" aria-hidden="true">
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
      <section className="section bty-page" id="beauty-problem">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The problem
            </Pill>
            <h2>Beauty &amp; cosmetics challenges we solve</h2>
            <p className="lead">
              Beauty is a repeat-purchase category sold as if it were a one-off one. Shade,
              skin type, sensitivity, ingredients and claims all shape the decision, and
              almost none of that fits a standard product template.
            </p>
          </div>
          <div className="bty-grid-problem">
            {problems.map((p) => (
              <article className="bty-card bty-problem-card" key={p.title}>
                <span className="bty-icon-tile bty-tile-orange" aria-hidden="true">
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
      <section className="section section-soft bty-page" id="beauty-services">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-compass" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for beauty brands</h2>
            <p className="lead">
              The same eight disciplines we run for every client, applied to a category where
              education and repeat purchase decide the outcome. Each card links to the service
              page.
            </p>
          </div>
          <div className="bty-grid-services">
            {services.map((s) => (
              <article className="bty-card bty-service-card" key={s.num}>
                <span className="bty-step-num">{s.num}</span>
                <div className="bty-svc-title-row">
                  <span className="bty-icon-tile-sm bty-tile-blue" aria-hidden="true">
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
                      education content and performance creative.
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>
          <p className="bty-close">
            This page covers how those services change for beauty. The service pages hold the
            full methodology, deliverables and pricing.
          </p>
        </div>
      </section>

      {/* 4. The Customer Journey */}
      <section className="section section-soft bty-page" id="beauty-journey">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-user-group" center>
              The journey
            </Pill>
            <h2>The beauty customer journey</h2>
            <p className="lead">
              Beauty buying starts with a problem, not a product. Somebody has a concern,
              researches it, works out what might suit them, buys, uses it for six weeks, and
              then either reorders or moves on.
            </p>
          </div>
          <div className="bty-journey-steps" aria-label="Customer journey steps">
            {journeySteps.map((step, i) => (
              <span className="bty-journey-step-wrap" key={step}>
                <span className="bty-journey-step">{step}</span>
                {i < journeySteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bty-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bty-grid-journey">
            {journeyCards.map((j) => (
              <article className="bty-card bty-journey-card" key={j.title}>
                <span className="bty-icon-tile-sm bty-tile-blue" aria-hidden="true">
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
      <section className="section bty-page" id="beauty-merchandising">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-box-open" center>
              Merchandising
            </Pill>
            <h2>Product discovery, education &amp; routine-based merchandising</h2>
            <p className="lead">
              People do not shop beauty by product type. They shop by concern, by skin type,
              by routine step and by what a creator told them last week. The catalog has to be
              organised the same way.
            </p>
          </div>
          <div className="bty-split">
            <div className="bty-split-text">
              <p className="bty-split-body">
                We restructure the catalog around how the category is actually researched,
                then build the education layer that carries the decision. That means
                concern-led collections, routine steps that cross-sell naturally, and
                ingredient content that ranks and converts rather than sitting in a blog
                archive.
              </p>
              <ul className="check-list">
                {merchChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bty-split-btn">
                <Link className="btn btn-white" href="/ecommerce-management/">
                  See how we run store management{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="bty-split-img">
              <Image
                src="/images/bty-merchandising.webp"
                alt="Skincare products and a jade roller laid out as a daily routine"
                width={1920}
                height={1280}
              />
              <figcaption>
                A routine is the unit of purchase in beauty — the catalog should be built to
                sell one.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Acquisition */}
      <section className="section bty-page" id="beauty-acquisition">
        <div className="container">
          <div className="bty-split-head">
            <div className="bty-split-head-text">
              <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
              <h2>SEO, paid media &amp; social commerce</h2>
              <p className="lead">
                Beauty demand starts with a question, a creator or a feed. All three need
                running against one blended target rather than three separate dashboards.
              </p>
            </div>
            <div className="bty-split-head-img">
              <Image
                src="/images/bty-acquisition.webp"
                alt="Beauty shopper holding an open compact"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="bty-grid-acq">
            {acquisitionCards.map((c) => (
              <article className="bty-card bty-acq-card" key={c.title}>
                <span className="bty-icon-tile-sm bty-tile-blue" aria-hidden="true">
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
          <p className="bty-close">
            The underlying method lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
            <Link href="/ecommerce-ppc/">paid advertising</Link>.
          </p>
        </div>
      </section>

      {/* 7. Conversion */}
      <section className="section section-soft bty-page" id="beauty-conversion">
        <div className="container">
          <div className="bty-split-head">
            <div className="bty-split-head-img">
              <Image
                src="/images/bty-conversion.webp"
                alt="Three skincare products arranged on a white table"
                width={1920}
                height={1280}
              />
            </div>
            <div className="bty-split-head-text">
              <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
              <h2>Conversion, shade accuracy &amp; beauty product photography</h2>
              <p className="lead">
                Beauty conversion turns on three questions: is this for my skin, will it
                actually work, and can I trust the brand making the claim. Beauty product
                photography answers the first one or loses it — swatches on a single skin
                tone, inconsistent lighting between shades and retouching that removes texture
                all cost more orders than any copy change. See{" "}
                <Link href="/ecommerce-product-photography/">how we shoot it</Link>.
              </p>
            </div>
          </div>
          <div className="bty-grid-acq">
            {conversionCards.map((c) => (
              <article className="bty-card bty-acq-card" key={c.title}>
                <span className="bty-icon-tile-sm bty-tile-blue" aria-hidden="true">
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
          <p className="bty-close">
            Every change is measured on conversion rate, average order value and repeat rate
            together.
          </p>
        </div>
      </section>

      {/* 8. Social Proof */}
      <section className="section bty-page" id="beauty-social-proof">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Social proof
            </Pill>
            <h2>UGC, reviews &amp; social proof</h2>
            <p className="lead">
              In beauty, other people are the evidence. A shopper trusts a review from
              somebody with their skin type far more than any claim a brand makes about
              itself.
            </p>
          </div>
          <div className="bty-split">
            <figure className="bty-split-img">
              <Image
                src="/images/bty-socialproof.webp"
                alt="Customer showing her skin after a skincare routine"
                width={1920}
                height={1280}
              />
              <figcaption>
                Filtered, specific social proof converts. A five-star average on its own does
                not.
              </figcaption>
            </figure>
            <div className="bty-split-text">
              <p className="bty-split-body">
                We treat reviews, customer photography and creator content as a supply chain:
                collected deliberately, structured so it can be filtered, and placed where the
                decision is actually made rather than at the bottom of a page nobody scrolls
                to.
              </p>
              <ul className="check-list">
                {socialChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bty-split-btn">
                <Link className="btn btn-white" href="/ecommerce-creative-content/">
                  See our creative &amp; content work{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Retention */}
      <section className="section section-soft bty-page" id="beauty-retention">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Retention
            </Pill>
            <h2>Retention, replenishment &amp; customer lifetime value</h2>
            <p className="lead">
              Beauty products run out on a schedule. A brand that knows that schedule and
              acts on it earns a second purchase; one that does not pays to acquire the same
              customer twice.
            </p>
          </div>
          <div className="bty-loop" aria-label="Retention lifecycle">
            {loopSteps.map((step, i) => (
              <span className="bty-loop-step-wrap" key={step}>
                <span className="bty-loop-step">{step}</span>
                {i < loopSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bty-loop-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bty-grid-retention">
            {retentionCards.map((c) => (
              <article className="bty-card bty-retention-card" key={c.title}>
                <span className="bty-icon-tile-sm bty-tile-blue" aria-hidden="true">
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
          <p className="bty-close">
            The full lifecycle methodology lives on{" "}
            <Link href="/email-retention-marketing/">email &amp; retention marketing</Link>.
          </p>
        </div>
      </section>

      {/* 10. Platforms & Marketplaces */}
      <section className="section bty-page" id="beauty-platforms">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Platforms
            </Pill>
            <h2>Platforms &amp; marketplaces for beauty brands</h2>
            <p className="lead">
              Beauty sells across three layers of the stack, and each has its own rules about
              claims, ingredients and advertising. We run them on one catalog and one margin
              logic.
            </p>
          </div>
          <div className="bty-grid-platforms">
            {platformGroups.map((g) => (
              <article className="bty-card bty-platform-card" key={g.title}>
                <span className="bty-icon-tile-sm bty-tile-blue" aria-hidden="true">
                  <i className={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="bty-platform-links">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bty-close">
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
      <section className="section bty-page" id="beauty-business-model">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              By business model
            </Pill>
            <h2>Growth solutions by beauty business model</h2>
            <p className="lead">
              A single-hero skincare brand and a multi-brand beauty retailer both sell
              cosmetics. The catalog, the content and the economics have almost nothing in
              common.
            </p>
          </div>
          <div className="bty-model-rows">
            <div className="bty-model-row bty-model-row-head">
              <h4>Your business model</h4>
              <h4>Where we focus</h4>
            </div>
            {modelRows.map((r) => (
              <div className="bty-model-row" key={r.model}>
                <h4>{r.model}</h4>
                <p>{r.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Framework */}
      <section className="section section-soft bty-page" id="beauty-framework">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our beauty eCommerce growth framework</h2>
            <p className="lead">
              The same six-stage method we run for every client, with the beauty specifics
              built into each stage rather than bolted on afterwards.
            </p>
          </div>
          <div className="bty-grid-framework">
            {frameworkSteps.map((s) => (
              <article className="bty-card bty-step-card" key={s.num}>
                <span className="bty-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section bty-page" id="beauty-why-us">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-award" center>
              Why us
            </Pill>
            <h2>Why beauty &amp; cosmetics brands choose us</h2>
            <p className="lead">
              Because the work holds together across education, acquisition and replenishment
              instead of optimising one at the expense of the others.
            </p>
          </div>
          <div className="bty-grid-whyus">
            {whyUs.map((w) => (
              <article className="bty-card bty-whyus-card" key={w.title}>
                <span className="bty-icon-tile-sm bty-tile-blue" aria-hidden="true">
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
      <section className="section bty-page" id="beauty-results">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Results
            </Pill>
            <h2>Beauty &amp; cosmetics results</h2>
            <p className="lead">
              Three beauty engagements, written the way we report internally. Figures are
              rounded and named brands are withheld under NDA.
            </p>
          </div>
          <div className="bty-case-grid">
            {cases.map((c) => (
              <article className="bty-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="bty-case-sub">{c.intro}</p>
                <h4 className="bty-case-label">CHALLENGE</h4>
                <p>{c.challenge}</p>
                <h4 className="bty-case-label">STRATEGY</h4>
                <p>{c.strategy}</p>
                <h4 className="bty-case-label">SERVICES</h4>
                <p>{c.services}</p>
                <div className="bty-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bty-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bty-case-btns">
            <Link className="btn btn-white" href="/case-studies/">
              Read the full case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <p className="bty-close">
            Closest matching case study —{" "}
            <Link href="/sabaa-beauty-noon-seo-gcc/">Sabaa Beauty</Link>, filed as SEO +
            Noon + Beauty + Gulf. <Link href="/case-studies/">See all six</Link>.
          </p>
        </div>
      </section>

      {/* 15. Insights */}
      <section className="section bty-page" id="beauty-insights">
        <div className="container">
          <div className="bty-head">
            <Pill icon="fa-solid fa-book-open" center>
              Insights
            </Pill>
            <h2>Beauty &amp; cosmetics insights</h2>
            <p className="lead">
              Three pieces from The Margin Memo that come up in almost every beauty
              conversation we have.
            </p>
          </div>
          <div className="bty-grid-insights">
            {insights.map((a) => (
              <article className="bty-card bty-insight-card" key={a.title}>
                <Image src={a.img} alt={a.alt} width={1920} height={1280} />
                <h4>{a.category}</h4>
                <h3>
                  <Link href="/blog/">{a.title}</Link>
                </h3>
                <p>{a.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="btn-row bty-insights-btn">
            <Link className="btn btn-white" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQ */}
      <section className="section bty-page" id="beauty-faqs">
        <div className="container center">
          <div className="bty-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Beauty eCommerce FAQs</h2>
            <p className="lead">
              The questions beauty and cosmetics brands ask us most often, answered properly.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section final-cta final-cta-blue bty-page bty-cta">
        <div className="container">
          <h2>Tell us about your range</h2>
          <p className="lead">
            Send us your store, your catalog and the number you want to move. We will come
            back with where the repeat purchase is leaking and what we would fix first.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a beauty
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
