import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Agency USA | Dazzle Commerce",
  description:
    "US eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention for brands selling across all 50 states. Book a growth call.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-usa/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-usa/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency USA | Dazzle Commerce",
    description:
      "US eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention for brands selling across all 50 states. Book a growth call.",
    modifiedTime: "2026-09-04T11:30:52-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency USA | Dazzle Commerce",
    description:
      "US eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention for brands selling across all 50 states. Book a growth call.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do you work with brands outside the United States that want to sell here?",
    a: "Yes, and it is a large part of what we do. For overseas brands we start with fulfilment model, landed cost and marketplace account structure before any marketing spend, because those decisions constrain everything that follows.",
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
    q: "How do you handle regional differences across the US?",
    a: "We split reporting by region first, then let the data decide where separate budgets, creative or delivery promises are justified. Most brands need regional splits in three or four places, not everywhere.",
  },
  {
    q: "What size of brand do you usually work with?",
    a: "Most of our US clients are established brands doing meaningful volume who have outgrown a single-channel setup. We are a poor fit for pre-launch brands with no demand signal yet.",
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
    q: "Do you offer Amazon-only or Walmart-only engagements?",
    a: (
      <>
        Yes. If your priority is a single marketplace, start on the{" "}
        <Link href="/amazon-agency/">Amazon</Link> or{" "}
        <Link href="/walmart-marketplace-management/">Walmart</Link> page —
        those engagements are scoped and priced differently to a full
        multi-channel programme.
      </>
    ),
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
  "Regional targeting rather than one flat national campaign",
  "Shipping, returns and delivery promises built into the plan",
  "Reporting tied to contribution margin, not vanity traffic",
];

const heroStats = [
  { value: "50", label: "States served", icon: "fa-solid fa-earth-americas" },
  { value: "9", label: "Service lines", icon: "fa-solid fa-store" },
  {
    value: "10",
    label: "Industry practices",
    icon: "fa-solid fa-chart-column",
  },
];

const marketStats = [
  {
    value: "No.1",
    label: "Largest single market",
    sub: "By consumer eCommerce spend",
  },
  {
    value: "3-5",
    label: "Channels per brand",
    sub: "Own store plus marketplaces",
  },
  {
    value: "2 days",
    label: "Delivery expectation",
    sub: "The benchmark shoppers compare you to",
  },
  {
    value: "70%+",
    label: "Mobile sessions",
    sub: "Across most US categories",
  },
];

const oppGroups = [
  {
    title: "Where the opportunity sits",
    items: [
      "Deep category demand in every vertical, so niche positioning still pays",
      "Mature marketplace infrastructure you can plug into quickly",
      "High card and digital-wallet penetration, so checkout friction is low",
      "Strong subscription and replenishment behaviour in consumable categories",
      "Retail media inventory that can be bought precisely by region",
    ],
  },
  {
    title: "What makes it hard",
    items: [
      "Acquisition costs bid up by well-funded competitors in every category",
      "Delivery expectations set by the largest players, not by your margins",
      "Return rates that quietly erase contribution margin if left unmanaged",
      "Demand that varies sharply by state, climate and season",
      "Marketplace policy and compliance changes that arrive without notice",
    ],
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    icon: "fa-solid fa-store",
    body: "Day-to-day ownership of catalogue, pricing, promotions, inventory signals and channel health across every US storefront you run.",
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
    body: "Category, collection and product-page visibility for high-intent US search, plus the technical work that keeps large catalogues indexable.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, shopping, social and retail media managed against blended acquisition cost across states and seasons.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Research-led testing on the pages that carry your revenue: PDP, cart, checkout, shipping messaging and returns policy.",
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
    body: "Product photography direction, listing imagery, A+ content, video and ad creative built for US shopper expectations.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box health, retail media and account operations across the marketplaces that matter in the US.",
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
    img: "/images/usa-journey-discover.webp",
    alt: "Shoppers checking their phones after browsing stores on a city street",
    eyebrow: "DISCOVER",
    title: "Discovery is split across channels",
    body: "Short-form video, social feeds, creators, search and marketplace browse all seed demand. Attribution rarely credits them fairly, so we plan discovery on incrementality instead of last click.",
  },
  {
    img: "/images/usa-journey-research.webp",
    alt: "Shopper comparing clothing options in an online store on a laptop",
    eyebrow: "RESEARCH & COMPARE",
    title: "Comparison decides the sale",
    body: "Shoppers cross-check price, reviews, shipping speed and return terms — usually against a marketplace listing. Winning here is a content and merchandising problem, not an ad problem.",
  },
  {
    img: "/images/usa-journey-deliver.webp",
    alt: "Courier in uniform delivering an online order at a residential front door",
    eyebrow: "DELIVERY & REPEAT",
    title: "Delivery is part of the product",
    body: "The unboxing, the tracking updates and the returns experience decide whether a first order becomes a second one. We treat post-purchase as a retention channel with its own targets.",
  },
];

const channels = [
  {
    img: "/images/usa-channel-store.webp",
    alt: "Miniature shopping cart beside a laptop representing a direct-to-consumer online store",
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
    img: "/images/usa-channel-market.webp",
    alt: "Warehouse worker moving pallets of marketplace orders with a pallet jack",
    title: "US marketplaces",
    body: "Where discovery and comparison happen at scale. Listing quality, buy-box health, retail media and account operations, run as an owned channel rather than an afterthought.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/usa-channel-acq.webp",
    alt: "Laptop showing an eCommerce analytics dashboard with live performance data",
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

const bigTwo = [
  {
    img: "/images/usa-bigtwo-amazon.webp",
    alt: "Cardboard shipping boxes stacked in a delivery van",
    title: "Amazon",
    href: "/amazon-agency/",
    body: "Catalogue and variation hygiene, A+ content, Sponsored Products, Brands and Display, buy-box and inventory health, plus the account operations that keep listings live.",
    linkLabel: "Amazon agency services",
    linkHref: "/amazon-agency/",
  },
  {
    img: "/images/usa-bigtwo-walmart.webp",
    alt: "Retail store aisle with fully stocked shelves",
    title: "Walmart Marketplace",
    href: "/walmart-marketplace-management/",
    body: "Listing quality and content scoring, Walmart Connect sponsored placements, pricing and repricing discipline, fulfilment settings and seller performance metrics.",
    linkLabel: "Walmart management",
    linkHref: "/walmart-marketplace-management/",
  },
];

const regionCards = [
  {
    img: "/images/usa-region-national.webp",
    alt: "Freight truck travelling a United States highway under a dramatic sky",
    eyebrow: "NATIONAL VS REGIONAL",
    title: "National reach, regional targeting",
    body: "We start with a national position, then split budget and messaging by region where the data justifies it — rather than running one flat campaign and hoping the averages work out.",
  },
  {
    img: "/images/usa-region-demand.webp",
    alt: "Semi truck on an open highway serving regional demand across the United States",
    eyebrow: "DEMAND",
    title: "Regional demand differences",
    body: "Climate, income, household size and local competition all move category demand. We segment campaigns and merchandising against real regional demand, not assumptions.",
  },
  {
    img: "/images/usa-region-fulfilment.webp",
    alt: "Courier checking packages ready for nationwide shipping in a warehouse",
    eyebrow: "FULFILMENT",
    title: "Shipping and delivery promises",
    body: "Transit time is a conversion variable. We align delivery promises, thresholds and carrier mix with what your margin can actually support in each zone.",
  },
  {
    img: "/images/usa-region-seasonality.webp",
    alt: "Shopper carrying Black Friday shopping bags during the United States peak season",
    eyebrow: "SEASONALITY",
    title: "Seasonality and peak trading",
    body: "Back-to-school, Prime events, Black Friday, Cyber Monday and the post-holiday return wave each need their own inventory, creative and budget plan.",
  },
  {
    img: "/images/usa-region-paid.webp",
    alt: "Overhead view of a laptop showing paid media performance charts",
    eyebrow: "PAID MEDIA",
    title: "Localized paid campaigns",
    body: "Geo-modified bidding, regional creative and store-aware audiences, so spend follows demand instead of spreading evenly across states that behave nothing alike.",
  },
  {
    img: "/images/usa-region-multilocation.webp",
    alt: "Glass storefront of a multi-location retail business",
    eyebrow: "MULTI-LOCATION",
    title: "Multi-location and hybrid retail",
    body: "For brands with physical locations we connect local visibility, inventory availability and online demand so the two channels stop competing for the same customer.",
  },
];

const acqFlow = ["Demand", "Traffic", "Customer", "Revenue"];

const acqCards = [
  {
    img: "/images/usa-acq-earned.webp",
    alt: "Search analytics charts on a laptop screen",
    title: "Earned demand",
    href: "/ecommerce-seo/",
    body: "Category and product visibility in US search, built on genuinely useful content and a technically sound catalogue. The compounding channel that lowers blended acquisition cost over time.",
  },
  {
    img: "/images/usa-acq-paid.webp",
    alt: "Advertising performance dashboard on a laptop",
    title: "Paid demand",
    href: "/ecommerce-ppc/",
    body: "Search, shopping, social and retail media managed to a blended target. Budget moves toward the regions, products and seasons that actually return, not the ones with the best-looking ROAS.",
  },
  {
    img: "/images/usa-acq-creative.webp",
    alt: "Photographer setting up studio lighting for product photography",
    title: "Creative that carries the message",
    href: "/ecommerce-creative-content/",
    body: "Creative is the biggest lever left in paid media. We produce and iterate ad creative, listing imagery and video against performance data rather than taste.",
  },
];

const convFlow = ["Acquire", "Convert", "Retain", "Grow"];

const convCards = [
  {
    img: "/images/usa-conv-conversion.webp",
    alt: "Online checkout screen showing payment details and cart",
    title: "Conversion",
    href: "/conversion-rate-optimization/",
    body: "Research-led testing across PDP, cart and checkout, with shipping and returns messaging treated as first-class conversion levers rather than legal small print.",
  },
  {
    img: "/images/usa-conv-retention.webp",
    alt: "Phone showing unread email notifications",
    title: "Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle flows, segmentation, replenishment timing and win-back campaigns built around real purchase intervals for your category.",
  },
  {
    img: "/images/usa-conv-ltv.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    title: "Lifetime value",
    href: "/ecommerce-management/",
    body: "Cohort reporting that shows what a customer is worth by channel, region and first product — so acquisition budget can be set with confidence instead of guesswork.",
  },
];

const industries = [
  {
    img: "/images/usa-ind-fashion.webp",
    alt: "Rails of colourful garments in a fashion boutique",
    title: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "Fit, returns and seasonal merchandising.",
  },
  {
    img: "/images/usa-ind-beauty.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    title: "Beauty & Cosmetics",
    href: "/beauty-ecommerce-agency/",
    body: "Shade matching, routines and replenishment.",
  },
  {
    img: "/images/usa-ind-health.webp",
    alt: "A row of supplement and vitamin bottles on a shelf",
    title: "Health & Wellness",
    href: "/health-wellness-ecommerce-agency/",
    body: "Subscriptions, trust and claim compliance.",
  },
  {
    img: "/images/usa-ind-home.webp",
    alt: "A modern living room furnished around a large window",
    title: "Home & Furniture",
    href: "/home-furniture-ecommerce-agency/",
    body: "Considered purchases and bulky delivery.",
  },
  {
    img: "/images/usa-ind-electronics.webp",
    alt: "A retail display of headphones, audio devices and a speaker",
    title: "Electronics",
    href: "/electronics-ecommerce-agency/",
    body: "Specifications, comparison and warranty.",
  },
  {
    img: "/images/usa-ind-food.webp",
    alt: "Bags of roasted coffee lined up on a shelf",
    title: "Food & Beverage",
    href: "/food-beverage-ecommerce-agency/",
    body: "Freshness, shipping constraints and repeat.",
  },
  {
    img: "/images/usa-ind-sports.webp",
    alt: "A group training together in a gym",
    title: "Sports & Fitness",
    href: "/sports-fitness-ecommerce-agency/",
    body: "Goal-led discovery and community.",
  },
  {
    img: "/images/usa-ind-jewelry.webp",
    alt: "A jewellery display case filled with rings and necklaces",
    title: "Jewelry & Accessories",
    href: "/jewelry-ecommerce-agency/",
    body: "Gifting peaks and craftsmanship storytelling.",
  },
  {
    img: "/images/usa-ind-auto.webp",
    alt: "A mechanic inspecting a car engine in a workshop",
    title: "Automotive & Parts",
    href: "/automotive-ecommerce-agency/",
    body: "Fitment data and catalogue accuracy.",
  },
  {
    img: "/images/usa-ind-b2b.webp",
    alt: "A forklift moving pallets through a distribution warehouse",
    title: "B2B & Wholesale",
    href: "/b2b-wholesale-ecommerce-agency/",
    body: "Account pricing and reorder workflows.",
  },
];

const expGroups = [
  {
    img: "/images/usa-exp-inbound.webp",
    alt: "Container ships being unloaded at a major import terminal",
    eyebrow: "INBOUND",
    title: "Entering the United States",
    body: "For overseas brands opening a US channel: entity and tax setup guidance, fulfilment model selection, marketplace account structure, catalogue localisation and a launch plan that does not burn budget proving demand that already exists.",
    bullets: [
      "Choosing between 3PL, marketplace fulfilment or hybrid",
      "US-specific listing content, sizing and compliance detail",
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
    img: "/images/usa-exp-outbound.webp",
    alt: "Cargo cranes and stacked containers at a busy export port",
    eyebrow: "OUTBOUND",
    title: "Expanding beyond the United States",
    body: "For US brands with proven domestic demand, the next market is usually chosen badly — on gut feel rather than on landed cost, duty treatment and channel fit. We size the opportunity before you commit inventory.",
    bullets: [
      "Canada and the UK as the usual first steps",
      "Australia, the Gulf and wider Europe where category fit is strong",
      "Asia Pacific and Latin America where marketplaces lead",
    ],
    links: [
      { label: "Canada", href: "/ecommerce-agency-canada/" },
      { label: "United Kingdom", href: "/ecommerce-agency-uk/" },
      { label: "Australia", href: "/ecommerce-agency-australia/" },
      { label: "Europe", href: "/international-ecommerce-expansion/" },
      { label: "Gulf", href: "/ecommerce-agency-dubai/" },
      { label: "Asia Pacific", href: "/international-ecommerce-expansion/" },
      { label: "Latin America", href: "/international-ecommerce-expansion/" },
      { label: "All markets we serve", href: "/locations-we-serve/" },
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Understand",
    body: "We start with your margin structure, inventory reality and current channel mix — not with a tactic list. Nothing is proposed before we know what a customer is worth to you.",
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
    body: "One team delivering across store, marketplaces, media, creative and lifecycle, working to a shared calendar rather than separate channel plans.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Continuous testing and reallocation against contribution margin, with a weekly rhythm and a monthly deep review.",
  },
  {
    num: "06",
    title: "Scale",
    body: "New regions, new channels and new categories added only once the core is profitable and the operation can absorb them.",
  },
];

const whyCards = [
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
    body: "We report contribution margin and cohort value, not just revenue and ROAS.",
    bullets: [
      "Returns and shipping cost included in the numbers",
      "Cohort value by channel, region and first product",
      "Budget decisions defended with evidence",
    ],
  },
  {
    icon: "fa-solid fa-earth-americas",
    title: "Regional and global depth",
    body: "Deep US execution, plus the cross-border experience to take you into the next market properly.",
    bullets: [
      "Regional segmentation built into campaigns",
      "Marketplace expertise across US and international platforms",
      "Category practices behind every engagement",
    ],
  },
];

const cases = [
  {
    img: "/images/usa-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, DTC plus Amazon",
    challenge:
      "Strong national demand but flat margin: bulky items shipped free nationwide, and paid budget spread evenly across states with very different delivery costs.",
    strategy:
      "Rebuilt shipping thresholds by zone, then re-weighted paid spend toward regions where landed cost supported the promise.",
    services: "eCommerce management, PPC, CRO, Amazon marketplace management.",
    result:
      "Contribution margin recovered without cutting volume, and the Amazon account stopped competing with the owned store on price.",
    metrics: [
      { value: "+38%", label: "Contribution margin" },
      { value: "-21%", label: "Blended CAC" },
      { value: "+12%", label: "Repeat rate" },
    ],
  },
  {
    img: "/images/usa-case-nutriblend.webp",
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
    img: "/images/usa-case-vac.webp",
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
    img: "/images/usa-insight-conversion.webp",
    alt: "Close-up of a shopper completing an online purchase on a smartphone",
    eyebrow: "CONVERSION",
    title: "Mobile checkout is still where US revenue leaks",
    href: "/blog/",
    body: "Most US traffic is mobile, but the checkout work usually gets tested on desktop. The gap between the two is where a surprising share of lost revenue sits.",
  },
  {
    img: "/images/usa-insight-retention.webp",
    alt: "Customer unpacking a repeat online order at home",
    eyebrow: "RETENTION",
    title: "Second-order rate beats first-order volume",
    href: "/blog/",
    body: "When acquisition costs rise, the brands that hold margin are the ones that measured and moved second-order rate before they needed to.",
  },
  {
    img: "/images/usa-insight-strategy.webp",
    alt: "Team reviewing an eCommerce strategy in a conference room",
    eyebrow: "STRATEGY",
    title: "Regional splits beat national averages",
    href: "/blog/",
    body: "National ROAS hides both your best and your worst regions. Splitting reporting by region is usually the cheapest performance win available.",
  },
];

export default function UsaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero usa-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">United States</Pill>
              <h1>
                eCommerce Agency for Brands Selling Across the United States
              </h1>
              <p className="lead">
                We run eCommerce management and marketing for US brands and
                sellers — your own storefront, Amazon, Walmart and the wider
                marketplace stack — with the regional nuance a country this
                big actually demands.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row usa-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a US growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="usa-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-hero.webp"
                  alt="Warehouse team managing inventory in a United States fulfilment centre aisle"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="usa-hero-stats">
                {heroStats.map((s) => (
                  <div className="usa-hero-stat" key={s.label}>
                    <span className="usa-hero-stat-icon">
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
      <section className="section usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>The largest eCommerce market — and the most crowded</h2>
            <p className="lead">
              Scale is the reason to sell in the United States. Scale is also
              why undifferentiated brands stall here.
            </p>
          </div>
          <div className="usa-market-split">
            <div className="usa-market-lists">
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
            <div className="usa-market-img">
              <Image
                src="/images/usa-market.webp"
                alt="United States city skyline along the waterfront representing the national eCommerce market"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="usa-market-stats">
            {marketStats.map((s) => (
              <div className="usa-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for the US market</h2>
            <p className="lead">
              Nine service lines, each with a specialist page behind it. On
              this page they are the US-specific view; follow any card for the
              full method.
            </p>
          </div>
          <div className="usa-service-grid">
            {services.map((s) => (
              <article className="usa-service-card" key={s.num}>
                <div className="usa-service-top">
                  <span className="usa-service-num">{s.num}</span>
                  <span className="usa-tile usa-tile-blue">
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
          <p className="usa-closing">
            Every service is delivered by the same team that owns your number,
            so nothing falls between store, ads and lifecycle.
          </p>
        </div>
      </section>

      {/* 4. Buying Journey */}
      <section className="section section-soft usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-store" center>
              Buying journey
            </Pill>
            <h2>How US shoppers actually decide</h2>
            <p className="lead">
              The path is rarely linear. Most US purchases involve at least
              one marketplace check and one review check before the card comes
              out.
            </p>
          </div>
          <div className="usa-flow">
            {journeySteps.map((step, i) => (
              <span key={step} className="usa-flow-item">
                <span className="usa-flow-chip">{step}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right usa-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="usa-journey-grid">
            {journeySubs.map((j) => (
              <article className="usa-journey-card" key={j.title}>
                <Image
                  className="usa-journey-img"
                  src={j.img}
                  alt={j.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="usa-card-eyebrow">{j.eyebrow}</h4>
                <h3>{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Channels */}
      <section className="section usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where US revenue is won</h2>
            <p className="lead">
              Most US brands run three layers at once. We keep them
              coordinated so they compound instead of cannibalising each
              other.
            </p>
          </div>
          <div className="usa-channel-grid">
            {channels.map((c) => (
              <article className="usa-channel-card" key={c.title}>
                <Image
                  className="usa-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="usa-link-rows">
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

      {/* 6. The Big Two */}
      <section className="section section-soft usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-tags" center>
              The big two
            </Pill>
            <h2>Amazon and Walmart deserve their own plan</h2>
            <p className="lead">
              Together they account for the majority of US marketplace volume,
              and they reward very different things. We run both, and we run
              them separately.
            </p>
          </div>
          <div className="usa-bigtwo-grid">
            {bigTwo.map((b) => (
              <article className="usa-bigtwo-card" key={b.title}>
                <Image
                  className="usa-bigtwo-img"
                  src={b.img}
                  alt={b.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={b.href}>{b.title}</Link>
                </h3>
                <p>{b.body}</p>
                <div className="usa-link-rows">
                  <p>
                    <Link href={b.linkHref}>{b.linkLabel}</Link>
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="usa-closing">
            Selling on both is normal. Running one strategy across both is
            the mistake we see most often.
          </p>
        </div>
      </section>

      {/* 7. Selling Across the United States */}
      <section className="section usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Selling across the United States
            </Pill>
            <h2>A national market that behaves like several regional ones</h2>
            <p className="lead">
              Treating the US as one audience is the fastest way to overspend.
              These are the six places where geography changes the plan.
            </p>
          </div>
          <div className="usa-region-grid">
            {regionCards.map((r) => (
              <article className="usa-region-card" key={r.title}>
                <Image
                  className="usa-region-img"
                  src={r.img}
                  alt={r.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="usa-card-eyebrow">{r.eyebrow}</h4>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <p className="usa-closing">
            Expanding into a new region is a merchandising and fulfilment
            decision before it is a marketing one. We plan it in that order.
          </p>
        </div>
      </section>

      {/* 8. Acquisition */}
      <section className="section section-soft usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-code" center>
              Acquisition
            </Pill>
            <h2>How we build demand in a competitive market</h2>
            <p className="lead">
              Demand becomes traffic, traffic becomes customers, customers
              become revenue. Each stage has its own owner and its own number.
            </p>
          </div>
          <div className="usa-flow">
            {acqFlow.map((step, i) => (
              <span key={step} className="usa-flow-item">
                <span className="usa-flow-chip">{step}</span>
                {i < acqFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right usa-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="usa-acq-grid">
            {acqCards.map((c) => (
              <article className="usa-acq-card" key={c.title}>
                <Image
                  className="usa-acq-img"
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

      {/* 9. Conversion and Retention */}
      <section className="section usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Conversion and retention
            </Pill>
            <h2>Turning traffic into repeat revenue</h2>
            <p className="lead">
              Acquisition gets expensive fast in the US. Margin is protected
              on the conversion and retention side of the equation.
            </p>
          </div>
          <div className="usa-flow">
            {convFlow.map((step, i) => (
              <span key={step} className="usa-flow-item">
                <span className="usa-flow-chip">{step}</span>
                {i < convFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right usa-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="usa-conv-grid">
            {convCards.map((c) => (
              <article className="usa-conv-card" key={c.title}>
                <Image
                  className="usa-conv-img"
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

      {/* 10. Industries */}
      <section className="section section-soft usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-headset" center>
              Industries
            </Pill>
            <h2>Categories we help grow in the US</h2>
            <p className="lead">
              Category economics differ more than channel tactics do. Each of
              these has a dedicated practice page with the full method.
            </p>
          </div>
          <div className="usa-industry-grid">
            {industries.map((ind) => (
              <article className="usa-industry-card" key={ind.title}>
                <Image
                  className="usa-industry-img"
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
          <p className="usa-closing">
            Not listed? The framework still applies — see all{" "}
            <Link href="/industries/">industries we work with</Link>.
          </p>
        </div>
      </section>

      {/* 11. Market Expansion */}
      <section className="section usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Market expansion
            </Pill>
            <h2>Entering the US, or growing out of it</h2>
            <p className="lead">
              Cross-border works in both directions. The constraint is almost
              always fulfilment and compliance rather than demand.
            </p>
          </div>
          <div className="usa-exp-grid">
            {expGroups.map((g) => (
              <article className="usa-exp-card" key={g.title}>
                <Image
                  className="usa-exp-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="usa-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="usa-link-rows">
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

      {/* 12. How We Work */}
      <section className="section section-soft usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="usa-step-grid">
            {steps.map((s) => (
              <article className="usa-step-card" key={s.num}>
                <span className="usa-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="usa-closing">
            You get the same senior team through all six steps — no handover
            to a junior pod after the pitch.
          </p>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section usa-page">
        <div className="container">
          <div className="usa-why-split">
            <div className="usa-head usa-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why US brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us.
              </p>
            </div>
            <div className="usa-why-img">
              <Image
                src="/images/usa-whyus.webp"
                alt="eCommerce strategists brainstorming a growth plan around a meeting table"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="usa-why-grid">
            {whyCards.map((w) => (
              <article className="usa-why-card" key={w.title}>
                <span className="usa-tile usa-tile-blue">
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
          <p className="usa-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 14. Results */}
      <section className="section section-soft usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three US engagements, with the constraint we found and what
              changed after it was fixed.
            </p>
          </div>
          <div className="usa-case-grid">
            {cases.map((c) => (
              <article className="usa-case-card" key={c.name}>
                <Image
                  className="usa-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="usa-case-sub">{c.sub}</p>
                <div>
                  <p className="usa-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="usa-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="usa-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="usa-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="usa-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="usa-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row usa-case-btns">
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
      <section className="section usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-book-open" center>
              Market insights
            </Pill>
            <h2>What we are seeing in the US right now</h2>
            <p className="lead">
              Short reads from the accounts we run, updated as the market
              moves.
            </p>
          </div>
          <div className="usa-insight-grid">
            {insights.map((ins) => (
              <article className="usa-insight-card" key={ins.title}>
                <Image
                  className="usa-insight-img"
                  src={ins.img}
                  alt={ins.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="usa-card-eyebrow">{ins.eyebrow}</h4>
                <h3>
                  <Link href={ins.href}>{ins.title}</Link>
                </h3>
                <p>{ins.body}</p>
              </article>
            ))}
          </div>
          <div className="btn-row usa-insight-btns">
            <Link className="btn btn-outline" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section usa-page">
        <div className="container">
          <div className="usa-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions US brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section usa-page final-cta-blue usa-cta">
        <div className="container">
          <h2>Ready to grow properly in the United States?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and where margin is
            leaking. We will come back with an honest read on what is fixable
            first — and what is not worth doing at all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a US growth call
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
