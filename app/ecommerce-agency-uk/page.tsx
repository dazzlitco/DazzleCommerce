import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Agency UK | Dazzle Commerce",
  description:
    "UK eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention for British brands and sellers. Book a UK growth call.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-uk/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-uk/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency UK | Dazzle Commerce",
    description:
      "UK eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention for British brands and sellers. Book a UK growth call.",
    modifiedTime: "2026-09-04T11:35:57-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency UK | Dazzle Commerce",
    description:
      "UK eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention for British brands and sellers. Book a UK growth call.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do you work with brands outside the UK that want to sell here?",
    a: "Yes, and it is a large part of what we do. For overseas brands we start with VAT treatment, fulfilment model and marketplace account structure before any marketing spend, because those decisions constrain everything that follows.",
  },
  {
    q: "Can you manage both our own store and our marketplace accounts?",
    a: (
      <>
        That is the setup we prefer. Running them separately is how brands
        end up competing against themselves on price and cannibalising their
        own margin channel. See{" "}
        <Link href="/ecommerce-management/">eCommerce management</Link> and{" "}
        <Link href="/marketplace-management-marketing/">
          marketplace management
        </Link>
        .
      </>
    ),
  },
  {
    q: "How do you handle selling into the EU after Brexit?",
    a: "We plan around the VAT and duty treatment your accountant confirms, then make sure stock placement, delivered-duty pricing, listing content and checkout all reflect it. We advise on commercial structure, not on tax law.",
  },
  {
    q: "Is Amazon or eBay more important for UK sellers?",
    a: (
      <>
        It depends entirely on your category and margin structure. Both matter
        in the UK, and for some catalogues eBay still outperforms. See the{" "}
        <Link href="/amazon-agency/">Amazon</Link> and{" "}
        <Link href="/ebay-store-management/">eBay</Link> pages for how each
        engagement is scoped, or our{" "}
        <Link href="/amazon-agency-uk/">Amazon Agency UK</Link> page for
        Amazon.co.uk specifically.
      </>
    ),
  },
  {
    q: "Which platforms do you support?",
    a: (
      <>
        Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace
        on the store side, and the major marketplaces on the channel side.
        Each has its own <Link href="/platforms/">platform page</Link> with
        the detail.
      </>
    ),
  },
  {
    q: "What size of brand do you usually work with?",
    a: "Most of our UK clients are established brands doing meaningful volume who have outgrown a single-channel setup. We are a poor fit for pre-launch brands with no demand signal yet.",
  },
  {
    q: "How is the work priced?",
    a: (
      <>
        Retainer-based, scoped to the channels and service lines in play, with
        a clear list of what is included. Indicative ranges are on the{" "}
        <Link href="/pricing/">pricing page</Link>.
      </>
    ),
  },
  {
    q: "How quickly do results show up?",
    a: "Merchandising, listing and conversion fixes usually move numbers within weeks. Earned search visibility and retention gains build over quarters. We set expectations per workstream rather than promising one blended timeline.",
  },
];

const heroChecks = [
  "One team across store, marketplaces, paid media and retention",
  "Next-day and click-and-collect expectations built into the plan",
  "VAT, duty and post-Brexit EU trade handled as a first-class constraint",
  "Reporting tied to contribution margin, not vanity traffic",
];

const heroStats = [
  { value: "Top 3", label: "eCommerce market", icon: "fa-solid fa-trophy" },
  { value: "9", label: "Service lines", icon: "fa-solid fa-store" },
  {
    value: "10",
    label: "Industry practices",
    icon: "fa-solid fa-chart-column",
  },
];

const marketStats = [
  {
    value: "25%+",
    label: "Retail sold online",
    sub: "One of the highest shares globally",
  },
  {
    value: "Next day",
    label: "Delivery expectation",
    sub: "Standard, not premium",
  },
  {
    value: "3-4",
    label: "Channels per brand",
    sub: "Own store plus marketplaces",
  },
  {
    value: "Q4",
    label: "Demand concentration",
    sub: "Peak trading decides the year",
  },
];

const oppGroups = [
  {
    title: "Where the opportunity sits",
    items: [
      "High online penetration across almost every consumer category",
      "Excellent carrier and fulfilment infrastructure for a small landmass",
      "Strong marketplace habit alongside healthy direct-to-consumer demand",
      "Mature payment rails, so checkout abandonment is a UX problem not a plumbing one",
      "A natural launchpad into Ireland and wider European demand",
    ],
  },
  {
    title: "What makes it hard",
    items: [
      "Next-day delivery treated as standard rather than a premium service",
      "Thin margins once carriage, returns and marketplace fees are counted",
      "Post-Brexit VAT, duty and customs friction on EU trade",
      "Crowded paid auctions in every established category",
      "Heavy demand concentration around a short Q4 peak",
    ],
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    icon: "fa-solid fa-store",
    body: "Day-to-day ownership of catalogue, pricing, promotions, inventory signals and channel health across every UK storefront you run.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "A single demand plan across search, social, marketplaces and email, budgeted to contribution margin rather than channel silos.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Category, collection and product-page visibility for high-intent UK search, plus the technical work that keeps large catalogues indexable.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, shopping, social and retail media managed against blended acquisition cost across regions and seasons.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Research-led testing on the pages that carry your revenue: PDP, basket, checkout, delivery messaging and returns policy.",
  },
  {
    num: "06",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    icon: "fa-solid fa-envelope-open-text",
    body: "Lifecycle flows, segmentation and win-back built to raise repeat rate and lifetime value, not just open rate.",
  },
  {
    num: "07",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    icon: "fa-solid fa-code",
    body: "Theme, template and integration work on Shopify, WooCommerce, BigCommerce and Adobe Commerce, including speed and accessibility.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Product photography direction, listing imagery, A+ content, video and ad creative built for UK shopper expectations.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box health, retail media and account operations across the marketplaces that matter in the UK.",
  },
];

const journeySteps = [
  "Discover",
  "Research",
  "Compare",
  "Purchase",
  "Delivery",
  "Experience",
  "Repeat",
];

const journeySubs = [
  {
    img: "/images/uk-journey-discover.webp",
    alt: "Shopper browsing an online store on a smartphone at home",
    eyebrow: "DISCOVER",
    title: "Discovery starts on the phone",
    body: "Social feeds, creators, search and marketplace browse seed demand, overwhelmingly on mobile. We plan discovery on incrementality rather than last-click credit.",
  },
  {
    img: "/images/uk-journey-research.webp",
    alt: "Shopper comparing products on a laptop with a payment card in hand",
    eyebrow: "RESEARCH & COMPARE",
    title: "Delivery terms are part of the comparison",
    body: "Price, reviews, delivery speed and returns policy get compared side by side — usually against a marketplace listing. Clear delivery messaging wins as many sales as discounting does.",
  },
  {
    img: "/images/uk-journey-deliver.webp",
    alt: "Courier handing a parcel to a customer at the door",
    eyebrow: "DELIVERY & REPEAT",
    title: "The second order is won post-purchase",
    body: "Tracking, packaging and how painless a return is decide whether there is a second order. We treat post-purchase as a retention channel with its own targets.",
  },
];

const channels = [
  {
    img: "/images/uk-channel-store.webp",
    alt: "Smartphone beside a miniature shopping trolley representing a brand own online store",
    title: "Your own storefront",
    body: "The margin channel and the place your brand story lives. We manage the platform, merchandising and checkout experience, and the development work behind it.",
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
    img: "/images/uk-channel-market.webp",
    alt: "Warehouse operative arranging marketplace stock on shelving",
    title: "UK marketplaces",
    body: "Where a large share of UK discovery and comparison happens. Listing quality, buy-box health, retail media and account operations, run as an owned channel.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/uk-channel-acq.webp",
    alt: "Tablet showing eCommerce performance charts on a desk",
    title: "Acquisition and retention",
    body: "The demand engine that feeds both. Search, paid media, creative and lifecycle planned together against one blended acquisition target.",
    links: [
      { label: "eCommerce SEO", href: "/ecommerce-seo/" },
      { label: "eCommerce PPC", href: "/ecommerce-ppc/" },
      { label: "CRO", href: "/conversion-rate-optimization/" },
      { label: "Email & retention", href: "/email-retention-marketing/" },
    ],
  },
];

const landscape = [
  {
    img: "/images/uk-land-omnichannel.webp",
    alt: "Shoppers on a busy London high street",
    eyebrow: "OMNICHANNEL",
    title: "Online and high street are one market",
    body: "UK shoppers move between store and online without thinking about it. Click-and-collect, in-store returns and local stock visibility all affect online conversion, so we plan them together.",
  },
  {
    img: "/images/uk-land-delivery.webp",
    alt: "Delivery van on a city street making parcel drops",
    eyebrow: "DELIVERY",
    title: "Next-day is the baseline",
    body: "Delivery speed, cost thresholds and pick-up point options are compared before checkout. We align the promise with what your margin genuinely supports rather than matching the biggest player.",
  },
  {
    img: "/images/uk-land-payments.webp",
    alt: "Customer paying by contactless card at a payment terminal",
    eyebrow: "PAYMENTS",
    title: "Payment choice and buy-now-pay-later",
    body: "Card, wallet and instalment options each change average order value and return behaviour differently. We test the mix rather than adding every provider available.",
  },
  {
    img: "/images/uk-land-peak.webp",
    alt: "Christmas lights over a London shopping street during peak trading",
    eyebrow: "PEAK TRADING",
    title: "A short, decisive Q4",
    body: "Black Friday through to January returns compresses a disproportionate share of the year. Inventory, creative and budget plans are built backwards from that window.",
  },
  {
    img: "/images/uk-land-paid.webp",
    alt: "Laptop showing paid media performance analytics",
    eyebrow: "PAID MEDIA",
    title: "Crowded auctions, tight margins",
    body: "Brand and generic terms are expensive in almost every UK category. Budget follows contribution margin by product and region, not headline ROAS.",
  },
  {
    img: "/images/uk-land-brand.webp",
    alt: "Retail store window display in a UK city centre",
    eyebrow: "BRAND",
    title: "Brand still does the heavy lifting",
    body: "In a mature market, differentiation is what stops you competing purely on price. Creative, content and merchandising carry more weight here than in newer markets.",
  },
];

const acqFlow = ["Demand", "Traffic", "Customer", "Revenue"];

const acqCards = [
  {
    img: "/images/uk-acq-earned.webp",
    alt: "Search analytics charts on a laptop screen",
    title: "Earned demand",
    href: "/ecommerce-seo/",
    body: "Category and product visibility in UK search, built on genuinely useful content and a technically sound catalogue. The compounding channel that lowers blended acquisition cost over time.",
  },
  {
    img: "/images/uk-acq-paid.webp",
    alt: "Advertising performance dashboard on a laptop",
    title: "Paid demand",
    href: "/ecommerce-ppc/",
    body: "Search, shopping, social and retail media managed to a blended target, with budget concentrated where UK margin actually holds up after carriage and returns.",
  },
  {
    img: "/images/uk-acq-creative.webp",
    alt: "Photographer setting up studio lighting for product photography",
    title: "Creative that carries the message",
    href: "/ecommerce-creative-content/",
    body: "Creative is the biggest lever left in paid media. We produce and iterate ad creative, listing imagery and video against performance data rather than taste.",
  },
];

const convFlow = ["Acquire", "Convert", "Retain", "Grow"];

const convCards = [
  {
    img: "/images/uk-conv-conversion.webp",
    alt: "Online checkout screen showing payment details and cart",
    title: "Conversion",
    href: "/conversion-rate-optimization/",
    body: "Research-led testing across PDP, basket and checkout, with delivery and returns messaging treated as first-class conversion levers rather than legal small print.",
  },
  {
    img: "/images/uk-conv-retention.webp",
    alt: "Phone showing unread email notifications",
    title: "Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle flows, segmentation, replenishment timing and win-back campaigns built around real purchase intervals for your category.",
  },
  {
    img: "/images/uk-conv-ltv.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    title: "Lifetime value",
    href: "/ecommerce-management/",
    body: "Cohort reporting that shows what a customer is worth by channel, region and first product — so acquisition budget can be set with confidence instead of guesswork.",
  },
];

const industries = [
  {
    img: "/images/uk-ind-fashion.webp",
    alt: "Rails of colourful garments in a fashion boutique",
    title: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "Fit, returns and seasonal merchandising.",
  },
  {
    img: "/images/uk-ind-beauty.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    title: "Beauty & Cosmetics",
    href: "/beauty-ecommerce-agency/",
    body: "Shade matching, routines and replenishment.",
  },
  {
    img: "/images/uk-ind-health.webp",
    alt: "A row of supplement and vitamin bottles on a shelf",
    title: "Health & Wellness",
    href: "/health-wellness-ecommerce-agency/",
    body: "Subscriptions, trust and claim compliance.",
  },
  {
    img: "/images/uk-ind-home.webp",
    alt: "A modern living room furnished around a large window",
    title: "Home & Furniture",
    href: "/home-furniture-ecommerce-agency/",
    body: "Considered purchases and bulky delivery.",
  },
  {
    img: "/images/uk-ind-electronics.webp",
    alt: "A retail display of headphones, audio devices and a speaker",
    title: "Electronics",
    href: "/electronics-ecommerce-agency/",
    body: "Specifications, comparison and warranty.",
  },
  {
    img: "/images/uk-ind-food.webp",
    alt: "Bags of roasted coffee lined up on a shelf",
    title: "Food & Beverage",
    href: "/food-beverage-ecommerce-agency/",
    body: "Freshness, shipping constraints and repeat.",
  },
  {
    img: "/images/uk-ind-sports.webp",
    alt: "A group training together in a gym",
    title: "Sports & Fitness",
    href: "/sports-fitness-ecommerce-agency/",
    body: "Goal-led discovery and community.",
  },
  {
    img: "/images/uk-ind-jewelry.webp",
    alt: "A jewellery display case filled with rings and necklaces",
    title: "Jewelry & Accessories",
    href: "/jewelry-ecommerce-agency/",
    body: "Gifting peaks and craftsmanship storytelling.",
  },
  {
    img: "/images/uk-ind-auto.webp",
    alt: "A mechanic inspecting a car engine in a workshop",
    title: "Automotive & Parts",
    href: "/automotive-ecommerce-agency/",
    body: "Fitment data and catalogue accuracy.",
  },
  {
    img: "/images/uk-ind-b2b.webp",
    alt: "A forklift moving pallets through a distribution warehouse",
    title: "B2B & Wholesale",
    href: "/b2b-wholesale-ecommerce-agency/",
    body: "Account pricing and reorder workflows.",
  },
];

const expGroups = [
  {
    img: "/images/uk-exp-inbound.webp",
    alt: "Cargo ship and cranes at a commercial dock",
    eyebrow: "INBOUND",
    title: "Entering the United Kingdom",
    body: "For overseas brands opening a UK channel: VAT registration and thresholds, fulfilment model selection, marketplace account structure, UK-specific listing content and a launch plan that does not burn budget proving demand that already exists.",
    bullets: [
      "Choosing between UK 3PL, marketplace fulfilment or hybrid",
      "UK sizing, spelling, compliance and labelling detail",
      "Launch sequencing so paid spend follows proven demand",
    ],
    links: [
      {
        label: "Marketplace management",
        href: "/marketplace-management-marketing/",
      },
      { label: "eCommerce management", href: "/ecommerce-management/" },
    ],
  },
  {
    img: "/images/uk-exp-outbound.webp",
    alt: "Stacked containers at a European port terminal",
    eyebrow: "OUTBOUND",
    title: "Selling from the UK into new markets",
    body: "For UK brands with proven domestic demand, the next market is usually chosen on gut feel rather than on landed cost, duty treatment and channel fit. We size the opportunity before you commit inventory.",
    bullets: [
      "Ireland and the EU as the usual first steps",
      "The United States and the Gulf where category fit is strong",
      "Australia and Asia Pacific where marketplaces lead",
    ],
    links: [
      { label: "Cross-border EU", href: "/international-ecommerce-expansion/" },
      { label: "United States", href: "/ecommerce-agency-usa/" },
      { label: "Australia", href: "/ecommerce-agency-australia/" },
      { label: "Dubai", href: "/ecommerce-agency-dubai/" },
      { label: "All markets we serve", href: "/locations-we-serve/" },
    ],
  },
];

const europeGroups = [
  {
    img: "/images/uk-europe-out.webp",
    alt: "Delivery vans on a residential street in a European town",
    eyebrow: "UK INTO EUROPE",
    title: "Selling from the UK into the EU",
    body: "The decisions that matter are made before launch: whether you register for IOSS, where stock sits, who is importer of record, and whether duty is absorbed or passed on. Get those wrong and the marketing plan cannot rescue it.",
    bullets: [
      "IOSS and VAT registration route for your order profile",
      "EU stock placement versus shipping from UK warehouses",
      "Delivered-duty-paid pricing so checkout holds no nasty surprises",
      "Language and currency localisation by priority market",
    ],
    links: [
      { label: "eCommerce development", href: "/ecommerce-development/" },
      { label: "eCommerce management", href: "/ecommerce-management/" },
    ],
  },
  {
    img: "/images/uk-europe-in.webp",
    alt: "Worker loading boxes into a delivery truck for export",
    eyebrow: "EUROPE INTO THE UK",
    title: "Selling from Europe into the UK",
    body: "For EU brands the UK is a large, English-language market with excellent fulfilment infrastructure and a strong marketplace habit. The friction is customs and VAT treatment, not consumer appetite.",
    bullets: [
      "UK VAT registration and marketplace-facilitated VAT rules",
      "Whether to hold UK stock or ship cross-border per order",
      "Returns handling that does not consume the margin",
      "Marketplace account setup alongside a UK storefront",
    ],
    links: [
      {
        label: "Marketplace management",
        href: "/marketplace-management-marketing/",
      },
      { label: "Amazon", href: "/amazon-agency/" },
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Understand",
    body: "We start with your margin structure after carriage and returns, your inventory reality and your current channel mix — not with a tactic list.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A full read of store, listings, paid accounts, lifecycle and analytics. We report what is broken, what is wasted and what is already working better than you think.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "A prioritised plan with owners, budgets and expected outcomes, sequenced so the fastest margin recovery happens first.",
  },
  {
    num: "04",
    title: "Execute",
    body: "One team delivering across store, marketplaces, media, creative and lifecycle, working to a shared trading calendar built around UK peak.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Continuous testing and reallocation against contribution margin, with a weekly rhythm and a monthly deep review.",
  },
  {
    num: "06",
    title: "Scale",
    body: "New markets, new channels and new categories added only once the core is profitable and the operation can absorb them.",
  },
];

const whyCards: {
  icon: string;
  title: string;
  body: ReactNode;
  bullets: string[];
}[] = [
  {
    icon: "fa-solid fa-diagram-project",
    title: "One accountable team",
    body: "Store, marketplaces, media, creative and lifecycle under a single plan and a single owner.",
    bullets: [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Margin-first reporting",
    body: "We report contribution margin after carriage and returns, not just revenue and ROAS.",
    bullets: [
      "Carriage, returns and marketplace fees inside the numbers",
      "Cohort value by channel, region and first product",
      "Budget decisions defended with evidence",
    ],
  },
  {
    icon: "fa-solid fa-earth-americas",
    title: "Cross-border depth",
    body: (
      <>
        Deep UK execution, plus the EU and international experience to take
        you into the next market properly. London brands can start with our{" "}
        <Link href="/ecommerce-agency-london/">
          eCommerce SEO London page
        </Link>
        .
      </>
    ),
    bullets: [
      "VAT, duty and fulfilment planned before launch",
      "Marketplace expertise across UK and international platforms",
      "Category practices behind every engagement",
    ],
  },
];

const cases = [
  {
    img: "/images/uk-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, DTC plus marketplace",
    challenge:
      "Free delivery offered nationwide on bulky items, with no threshold logic. Carriage was quietly consuming the margin on exactly the products the ads promoted hardest.",
    strategy:
      "Rebuilt delivery thresholds and carrier mix by product weight, then re-weighted paid spend toward the range where margin survived the shipping cost.",
    services: "eCommerce management, PPC, CRO, marketplace management.",
    result:
      "Contribution margin recovered without losing volume, and the marketplace listings stopped undercutting the owned store.",
    metrics: [
      { value: "+38%", label: "Contribution margin" },
      { value: "-21%", label: "Blended CAC" },
      { value: "+12%", label: "Repeat rate" },
    ],
  },
  {
    img: "/images/uk-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, subscription-led",
    challenge:
      "Acquisition cost rising faster than lifetime value, with churn concentrated in the second and third months of the subscription.",
    strategy:
      "Reworked onboarding and replenishment timing around actual consumption intervals, then rebuilt win-back around the real churn window.",
    services: "Email and retention marketing, CRO, creative, eCommerce marketing.",
    result:
      "Longer subscriber life meant acquisition budget could be raised rather than cut, and paid media stopped being the only growth lever.",
    metrics: [
      { value: "+29%", label: "Subscriber LTV" },
      { value: "-34%", label: "Month-3 churn" },
      { value: "+18%", label: "Revenue per email" },
    ],
  },
  {
    img: "/images/uk-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, marketplace-heavy",
    challenge:
      "Listings competing against the brand’s own resellers, with buy-box share falling and returns creeping up on one core model.",
    strategy:
      "Cleaned up catalogue and variation structure, enforced pricing policy, and rewrote listing content around the specification questions driving returns.",
    services: "Marketplace management, creative and content, eCommerce SEO.",
    result:
      "Buy-box share and organic marketplace rank both recovered, and the return rate on the problem model fell within a quarter.",
    metrics: [
      { value: "+44%", label: "Buy-box share" },
      { value: "-17%", label: "Return rate" },
      { value: "+26%", label: "Marketplace revenue" },
    ],
  },
];

const insights = [
  {
    img: "/images/uk-insight-conversion.webp",
    alt: "Close-up of a shopper using a phone to buy online",
    eyebrow: "CONVERSION",
    title: "Delivery messaging converts better than discounting",
    href: "/blog/",
    body: "Making the delivery promise clear and specific on the product page consistently beats another five percent off — and it costs nothing per order.",
  },
  {
    img: "/images/uk-insight-retention.webp",
    alt: "Customer opening a repeat online order at home",
    eyebrow: "RETENTION",
    title: "Returns policy is a retention lever",
    href: "/blog/",
    body: "A painless return is one of the strongest predictors of a second order. Treating returns purely as a cost line misses where the value actually sits.",
  },
  {
    img: "/images/uk-insight-strategy.webp",
    alt: "Marketer reviewing eCommerce performance data on a tablet",
    eyebrow: "STRATEGY",
    title: "Peak is won in September, not November",
    href: "/blog/",
    body: "Inventory, creative and audience work done before the auction heats up is what separates a good Q4 from an expensive one.",
  },
];

export default function UkAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero uk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">United Kingdom</Pill>
              <h1>
                eCommerce Agency for Brands Selling Across the United Kingdom
              </h1>
              <p className="lead">
                We run eCommerce management and marketing for UK brands and
                sellers — your own storefront, Amazon, eBay and the wider
                marketplace stack — in a market where delivery expectations
                and margin discipline decide who grows. One eCommerce agency
                UK brands can hand the whole channel to, rather than three
                vendors and a spreadsheet.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row uk-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a UK growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="uk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-hero.webp"
                  alt="Warehouse team walking a fulfilment aisle at a UK distribution centre"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="uk-hero-stats">
                {heroStats.map((s) => (
                  <div className="uk-hero-stat" key={s.label}>
                    <span className="uk-hero-stat-icon">
                      <i className={s.icon} aria-hidden="true" />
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

      {/* 2. Market Opportunity */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>A mature market where the easy growth has already been taken</h2>
            <p className="lead">
              The UK has one of the highest online shares of retail anywhere.
              That maturity means demand is proven — and that every category
              already has an incumbent.
            </p>
          </div>
          <div className="uk-market-split">
            <div className="uk-market-lists">
              {oppGroups.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul className="check-list check-list-blue">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="uk-market-img">
              <Image
                src="/images/uk-market.webp"
                alt="Aerial view of the City of London financial district"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="uk-market-stats">
            {marketStats.map((s) => (
              <div className="uk-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce SEO agency UK services and the rest of the stack</h2>
            <p className="lead">
              Nine service lines, each with a specialist page behind it. On
              this page they are the UK-specific view; follow any card for the
              full method. Search sits at the centre of most engagements, so
              we function as your eCommerce SEO agency UK side as well as
              your paid and marketplace team.
            </p>
          </div>
          <div className="uk-service-grid">
            {services.map((s) => (
              <article className="uk-service-card" key={s.num}>
                <div className="uk-service-top">
                  <span className="uk-service-num">{s.num}</span>
                  <span className="uk-tile uk-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="uk-closing">
            Every service is delivered by the same team that owns your
            number, so nothing falls between store, ads and lifecycle.
          </p>
        </div>
      </section>

      {/* 4. Buying Journey */}
      <section className="section section-soft uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-store" center>
              Buying journey
            </Pill>
            <h2>How UK shoppers actually decide</h2>
            <p className="lead">
              UK shoppers compare hard and abandon fast. Most of the decision
              happens before anyone reaches your basket.
            </p>
          </div>
          <div className="uk-flow">
            {journeySteps.map((step, i) => (
              <span key={step} className="uk-flow-item">
                <span className="uk-flow-chip">{step}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right uk-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="uk-journey-grid">
            {journeySubs.map((j) => (
              <article className="uk-journey-card" key={j.title}>
                <Image
                  className="uk-journey-img"
                  src={j.img}
                  alt={j.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="uk-card-eyebrow">{j.eyebrow}</h4>
                <h3>{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Channels */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where UK revenue is won</h2>
            <p className="lead">
              Most UK brands run three layers at once. We keep them
              coordinated so they compound instead of cannibalising each
              other — which is the main thing an eCommerce marketing agency
              UK clients retain is actually being paid to do.
            </p>
          </div>
          <div className="uk-channel-grid">
            {channels.map((c) => (
              <article className="uk-channel-card" key={c.title}>
                <Image
                  className="uk-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="uk-link-rows">
                  {c.links.map((l) => (
                    <p key={l.label + l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. UK eCommerce Landscape */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-map" center>
              UK eCommerce landscape
            </Pill>
            <h2>The six things that shape UK eCommerce</h2>
            <p className="lead">
              This is what a UK plan has to account for that a generic
              international plan does not.
            </p>
          </div>
          <div className="uk-land-grid">
            {landscape.map((l) => (
              <article className="uk-land-card" key={l.title}>
                <Image
                  className="uk-land-img"
                  src={l.img}
                  alt={l.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="uk-card-eyebrow">{l.eyebrow}</h4>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
              </article>
            ))}
          </div>
          <p className="uk-closing">
            Marketplace-first, store-first and hybrid strategies all work in
            the UK. Choosing without looking at your margin structure does
            not.
          </p>
        </div>
      </section>

      {/* 7. Acquisition */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-code" center>
              Acquisition
            </Pill>
            <h2>How we build demand in a mature market</h2>
            <p className="lead">
              Demand becomes traffic, traffic becomes customers, customers
              become revenue. Each stage has its own owner and its own number.
            </p>
          </div>
          <div className="uk-flow">
            {acqFlow.map((step, i) => (
              <span key={step} className="uk-flow-item">
                <span className="uk-flow-chip">{step}</span>
                {i < acqFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right uk-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="uk-acq-grid">
            {acqCards.map((c) => (
              <article className="uk-acq-card" key={c.title}>
                <Image
                  className="uk-acq-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Conversion and Retention */}
      <section className="section section-soft uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Conversion and retention
            </Pill>
            <h2>Turning traffic into repeat revenue</h2>
            <p className="lead">
              With UK acquisition costs where they are, margin is protected on
              the conversion and retention side of the equation.
            </p>
          </div>
          <div className="uk-flow">
            {convFlow.map((step, i) => (
              <span key={step} className="uk-flow-item">
                <span className="uk-flow-chip">{step}</span>
                {i < convFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right uk-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="uk-conv-grid">
            {convCards.map((c) => (
              <article className="uk-conv-card" key={c.title}>
                <Image
                  className="uk-conv-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Industries */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-headset" center>
              Industries
            </Pill>
            <h2>Categories we help grow in the UK</h2>
            <p className="lead">
              Category economics differ more than channel tactics do. Each of
              these has a dedicated practice page with the full method.
            </p>
          </div>
          <div className="uk-industry-grid">
            {industries.map((ind) => (
              <article className="uk-industry-card" key={ind.title}>
                <Image
                  className="uk-industry-img"
                  src={ind.img}
                  alt={ind.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={ind.href}>{ind.title}</Link>
                </h3>
                <p>{ind.body}</p>
              </article>
            ))}
          </div>
          <p className="uk-closing">
            Not listed? The framework still applies — see all{" "}
            <Link href="/industries/">industries we work with</Link>.
          </p>
        </div>
      </section>

      {/* 10. Market Expansion */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Market expansion
            </Pill>
            <h2>Entering the UK, or growing out of it</h2>
            <p className="lead">
              Cross-border works in both directions. The constraint is almost
              always VAT, duty and fulfilment rather than demand.
            </p>
          </div>
          <div className="uk-exp-grid">
            {expGroups.map((g) => (
              <article className="uk-exp-card" key={g.title}>
                <Image
                  className="uk-exp-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="uk-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="uk-link-rows">
                  {g.links.map((l) => (
                    <p key={l.label + l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. UK and Europe */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-earth-europe" center>
              UK and Europe
            </Pill>
            <h2>UK ↔ EU cross-border commerce</h2>
            <p className="lead">
              Since Brexit the EU is a genuine cross-border decision rather
              than an extension of the domestic market. It is still one of the
              best opportunities most UK brands have — if the paperwork and
              pricing are set up properly first.
            </p>
          </div>
          <div className="uk-europe-grid">
            {europeGroups.map((g) => (
              <article className="uk-europe-card" key={g.title}>
                <Image
                  className="uk-europe-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="uk-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="uk-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="uk-closing">
            We are not tax advisers and we do not pretend to be. We plan
            around the treatment your accountant confirms, and we make sure
            the store, listings and pricing reflect it.
          </p>
        </div>
      </section>

      {/* 12. How We Work */}
      <section className="section section-soft uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="uk-step-grid">
            {steps.map((s) => (
              <article className="uk-step-card" key={s.num}>
                <span className="uk-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="uk-closing">
            You get the same senior team through all six steps — no handover
            to a junior pod after the pitch.
          </p>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-why-split">
            <div className="uk-head uk-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why UK brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us, and worth checking against any other UK eCommerce agency
                on your shortlist.
              </p>
            </div>
            <div className="uk-why-img">
              <Image
                src="/images/uk-whyus.webp"
                alt="Colleagues reviewing an eCommerce plan in a conference room"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="uk-why-grid">
            {whyCards.map((w) => (
              <article className="uk-why-card" key={w.title}>
                <span className="uk-tile uk-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <ul className="check-list check-list-blue">
                  {w.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="uk-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 14. Results */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements with a UK dimension, and the constraint that
              was actually holding growth back.
            </p>
          </div>
          <div className="uk-case-grid">
            {cases.map((c) => (
              <article className="uk-case-card" key={c.name}>
                <Image
                  className="uk-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="uk-case-sub">{c.sub}</p>
                <div>
                  <p className="uk-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="uk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="uk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="uk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="uk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="uk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row uk-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 15. Market Insights */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-book-open" center>
              Market insights
            </Pill>
            <h2>What we are seeing in the UK right now</h2>
            <p className="lead">
              Short reads from the accounts we run, updated as the market
              moves.
            </p>
          </div>
          <div className="uk-insight-grid">
            {insights.map((ins) => (
              <article className="uk-insight-card" key={ins.title}>
                <Image
                  className="uk-insight-img"
                  src={ins.img}
                  alt={ins.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="uk-card-eyebrow">{ins.eyebrow}</h4>
                <h3>
                  <Link href={ins.href}>{ins.title}</Link>
                </h3>
                <p>{ins.body}</p>
              </article>
            ))}
          </div>
          <div className="btn-row uk-insight-btns">
            <Link className="btn btn-outline" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section uk-page">
        <div className="container">
          <div className="uk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions UK brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section uk-page final-cta-blue uk-cta">
        <div className="container">
          <h2>Ready to grow properly in the United Kingdom?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and where margin is
            leaking after carriage and returns. We will come back with an
            honest read on what is fixable first — and what is not worth doing
            at all. If you are choosing an eCommerce agency United Kingdom
            side, that read is yours to keep either way.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a UK growth call
            </Link>
            <Link className="btn" href="/pricing/">
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
