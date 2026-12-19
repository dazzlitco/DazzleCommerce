import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "TikTok Shop Agency | Management Services | Dazzle",
  description:
    "TikTok Shop agency and TikTok Shop management services: catalog, creators, affiliates, LIVE commerce, shoppable video and Shop Ads, run as one plan.",
  alternates: { canonical: "https://dazzlecommerce.com/tiktok-shop-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tiktok-shop-agency/",
    siteName: "Dazzle Commerce",
    title: "TikTok Shop Agency | Management Services | Dazzle",
    description:
      "TikTok Shop agency and TikTok Shop management services: catalog, creators, affiliates, LIVE commerce, shoppable video and Shop Ads, run as one plan.",
    modifiedTime: "2026-09-04T08:35:04-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "TikTok Shop Agency | Management Services | Dazzle",
    description:
      "TikTok Shop agency and TikTok Shop management services: catalog, creators, affiliates, LIVE commerce, shoppable video and Shop Ads, run as one plan.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Is TikTok Shop just influencer marketing with a checkout?",
    a: "No, though the creator programme is central. It is a full marketplace with a catalog, a search surface, ads, fulfilment options, seller performance standards and compliance rules. What makes it different is that demand starts with content someone chose to watch rather than with a search query, which changes what the catalog has to do and what the creative has to do.",
  },
  {
    q: "What commission rate should we offer affiliates?",
    a: "It depends on margin, category norms and how much creator competition exists for attention in your space. Too low and you cannot recruit; too high and volume makes you poorer. We model it by margin band and creator tier rather than picking one number for everything, and we review it as the programme matures.",
  },
  {
    q: "Do we need to go LIVE?",
    a: "In several categories it is a large share of GMV and hard to ignore. In others it is optional. What matters is whether you can staff it consistently, because an occasional LIVE with no rhythm rarely builds an audience. We will tell you honestly whether your category and your capacity justify it before you invest in staging and hosts.",
  },
  {
    q: "Can you produce the content, or do we?",
    a: "Both, usually. We produce brand-owned shoppable content and art-direct creator output through briefs. The strongest programmes have three sources running: brand content, creator affiliate content, and paid amplification of whichever of those is performing.",
  },
  {
    q: "How do violation points work and how worried should we be?",
    a: "Listing and content violations accumulate points against the shop, and enough of them restrict features or the shop itself. Most are avoidable with compliance review before publish, particularly around claims in supplements, beauty and health categories. We treat it as a pre-publish process rather than an appeals process.",
  },
  {
    q: "Should we use Fulfilled by TikTok?",
    a: "It depends on your margins, existing 3PL costs and how spiky your demand is. FBT helps with dispatch speed and handles the volume spike from a viral video or a good LIVE. It is not always cheaper. We model it rather than assume it, and a split across FBT and seller-fulfilled is often the answer.",
  },
  {
    q: "How fast can we expect results?",
    a: "Content and ads show inside 30 days. Creator programmes take longer — recruitment, seeding and the first content cycle typically means a meaningful base at 90 days and compounding after that. Anyone promising a large affiliate base in a month is describing a list, not a programme.",
  },
  {
    q: "Who owns the shop and the creator relationships?",
    a: "You do. We work under our own permissions in your Seller Center, and creator relationships are built in your name with the agreements held by you. If the relationship ends, we remove our access and everything stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-clock", value: "340", label: "Active affiliates" },
  { icon: "fa-solid fa-store", value: "+4.8x", label: "Shop GMV" },
  { icon: "fa-solid fa-chart-line", value: "3.1x", label: "Shop Ads ROAS" },
  { icon: "fa-solid fa-star", value: "4.8", label: "Shop rating" },
];

const heroChecks = [
  "Affiliate and creator programmes managed actively, not opened and abandoned",
  "Shoppable video and LIVE treated as inventory, with a production calendar behind them",
  "Shop rating and violation points watched weekly, because they gate everything",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-user-slash",
    title: "Affiliate programme opened and abandoned",
    body: "An Open Plan switched on at launch, a handful of creators who found it themselves, and no recruitment since.",
  },
  {
    icon: "fa-solid fa-percent",
    title: "Commission set without maths",
    body: "A round-number commission rate chosen because it sounded reasonable, with no view of contribution after fees and returns.",
  },
  {
    icon: "fa-solid fa-video-slash",
    title: "No content pipeline",
    body: "Two videos a month from the brand and nothing from creators, in a feed that consumes content faster than any other channel.",
  },
  {
    icon: "fa-solid fa-tower-broadcast",
    title: "LIVE never attempted",
    body: "A format that drives a large share of category GMV, left unused because nobody owns the run sheet.",
  },
  {
    icon: "fa-solid fa-triangle-exclamation",
    title: "Violation points accumulating",
    body: "Listing and content violations nobody is tracking, until the shop is restricted and the reason is three weeks old.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Shop rating drifting down",
    body: "Late dispatch and unanswered messages pulling the rating below the threshold where placement and creator interest suffer.",
  },
  {
    icon: "fa-solid fa-copy",
    title: "Catalog copied from Amazon",
    body: "Titles and images built for a search-driven marketplace, dropped into a discovery-driven one where they do nothing.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Shop Ads run like Meta ads",
    body: "Broad prospecting campaigns with polished brand creative, on a platform that rewards native content and proven organic performance.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Fulfilment not set up for the spike",
    body: "A LIVE or a viral video sells three months of stock in an evening, and dispatch times collapse along with the rating.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true unit economics",
    body: "Commission, platform fees, sample seeding, returns and shipping outside the reporting, so GMV looks great and margin is unknown.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Response times too slow for the channel",
    body: "Creator messages and buyer questions answered on a next-business-day rhythm in a channel that moves hourly.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Split across three vendors",
    body: "An influencer agency, a media buyer and an ops person, none of whom can see the creator-to-conversion path end to end.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "TikTok Shop Account Management",
    href: "/ecommerce-management/",
    body: "Seller Center operations, compliance, fulfilment coordination and the weekly rhythm that keeps the shop healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Product & Catalog Management",
    body: "Listings, variants, attributes and catalog structure built for a discovery feed rather than a search box.",
  },
  {
    num: "03",
    icon: "fa-solid fa-user-group",
    title: "Creator & Affiliate Management",
    body: "Sourcing, outreach, seeding, commission strategy and ongoing performance management.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "TikTok Shop Ads",
    href: "/ecommerce-ppc/",
    body: "Video Shopping Ads, LIVE Shopping Ads, Product Shopping Ads and Spark Ads on content that already works.",
  },
  {
    num: "05",
    icon: "fa-solid fa-video",
    title: "Shoppable Video & Creative",
    href: "/ecommerce-creative-content/",
    body: "Native content production, product tagging and the testing cadence the feed demands.",
  },
  {
    num: "06",
    icon: "fa-solid fa-tower-broadcast",
    title: "LIVE Commerce",
    body: "Run sheets, hosts, product sequencing, scheduling and post-LIVE repurposing.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Product cards, pricing, offers and the checkout-adjacent levers the platform actually exposes.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "GMV, contribution after commission and fees, creator cohort analysis and scaling decisions.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Category and trend research from Product Opportunity data",
      "Competitor product and price-position analysis",
      "Creator-content research on what is already selling",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles written for a mobile product card, not a search index",
      "Images that read at product-card size in a vertical feed",
      "Attributes and specification completeness",
      "Descriptions that close rather than describe",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Categories and product structure",
      "Variants and SKU organization",
      "Bundles and value-set construction for the format",
      "Compliance review before publish rather than after restriction",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Product-card conversion rate tracked by SKU",
      "Content-to-product attribution",
      "Price and offer testing",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Center account management — users, settings and notifications",
    "Product listing creation, updates and compliance review before publish",
    "Pricing, flash deals, vouchers and campaign participation",
  ],
  [
    "Shop storefront, showcase and pinned product management",
    "Operational monitoring — violation points, restricted listings and appeals",
    "Inventory coordination including spike planning around LIVE and creator drops",
  ],
  [
    "Fulfilment management across seller-fulfilled and Fulfilled by TikTok",
    "Performance reporting on GMV, creator contribution, ad spend and shop rating",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Product title and keyword optimization for the in-app search surface",
    "Category placement and attribute completeness",
    "Hashtag and caption strategy on shoppable content",
  ],
  [
    "Content SEO — hooks and spoken keywords that the platform indexes",
    "Product card optimization for the search results view",
    "Trend monitoring so content is published while demand exists rather than after",
  ],
  [
    "Competitor and category visibility tracking",
    "Review volume and rating, which affect both search and creator willingness",
    "Ongoing optimization cycles across both search and feed surfaces",
  ],
];

const paidLists: string[][] = [
  [
    "Video Shopping Ads built from content with proven organic performance",
    "LIVE Shopping Ads run during broadcast to extend reach in real time",
    "Product Shopping Ads for catalog coverage and lower-funnel capture",
  ],
  [
    "Spark Ads whitelisting on creator content that is already converting",
    "Campaign structure built so creator, content and product performance are readable",
    "Audience and targeting strategy appropriate to a discovery feed",
  ],
  [
    "Budget management across campaigns, creators and LIVE scheduling",
    "Creative testing cadence matched to how fast the feed exhausts a format",
    "Advertising performance measured against contribution after commission and fees",
  ],
];

const healthLists: string[][] = [
  [
    "Violation point monitoring, cause analysis and appeal management",
    "Shop rating tracking against the thresholds that affect placement",
    "Listing status — restricted, unpublished and under-review products",
  ],
  [
    "Content compliance review before publish rather than after takedown",
    "Inventory and availability monitoring with spike planning for LIVE and drops",
    "Fulfilment performance — dispatch time, tracking and delivery rate",
  ],
  [
    "Returns, refunds and buyer-dispute handling",
    "Creator payout, commission reconciliation and sample-seeding tracking",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/tiktok-tile-hook.webp",
    alt: "A phone mounted on a tripod for filming",
    title: "Hook-led product video",
  },
  {
    img: "/images/tiktok-tile-ugc.webp",
    alt: "A camera mounted on a tripod",
    title: "Creator UGC",
  },
  {
    img: "/images/tiktok-tile-demo.webp",
    alt: "A tripod set up on a shelf",
    title: "Demo & how-to",
  },
  {
    img: "/images/tiktok-tile-beforeafter.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Before & after",
  },
  {
    img: "/images/tiktok-tile-unboxing.webp",
    alt: "A camera and tripod ready to shoot",
    title: "Unboxing",
  },
  {
    img: "/images/tiktok-tile-live.webp",
    alt: "A camera recording a live studio session",
    title: "LIVE set & staging",
  },
  {
    img: "/images/tiktok-tile-card.webp",
    alt: "A simple bowl photographed on a white background",
    title: "Product card imagery",
  },
  {
    img: "/images/tiktok-tile-offer.webp",
    alt: "A laptop being used for design work",
    title: "Offer & promo graphics",
  },
];

const creativeLists: string[][] = [
  [
    "Hook-led product video where the first two seconds do all the work",
    "Creator UGC briefed for intent and left free on execution",
    "Demonstration and how-to content, which converts hardest in most categories",
    "Before-and-after formats where the category allows a credible claim",
  ],
  [
    "Unboxing and packaging content, which is cheap and consistently effective",
    "LIVE set design, lighting and staging that survives a two-hour broadcast",
    "Product card imagery that reads at thumbnail size in a vertical feed",
    "Offer, voucher and flash-deal graphics for campaign moments",
  ],
];

const journeyLabels = ["Content", "Product card", "Add to cart", "Purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Content",
    items: [
      "Hook strength and watch-through rate",
      "Product tagging placement and timing in the video",
      "Creator credibility fit with the product",
    ],
  },
  {
    title: "Product Card",
    items: [
      "Card imagery and title legibility at feed size",
      "Price, voucher and shipping presentation",
      "Reviews, rating and social proof density",
    ],
  },
  {
    title: "Offer",
    items: [
      "Bundle and value-set construction for the format",
      "Flash deals and voucher timing around content drops",
      "Free-shipping thresholds tested against contribution",
    ],
  },
  {
    title: "Trust",
    items: [
      "Shop rating and review response",
      "Dispatch speed and delivery promise",
      "Returns handling and message response time",
    ],
  },
];

const flowLabels = ["Content", "Creator / affiliate", "Product discovery", "Shop", "Conversion"];

const socialCards: OpsCard[] = [
  {
    icon: "fa-solid fa-user-group",
    title: "Creator Sourcing",
    items: [
      "Creator identification by category, audience and conversion history",
      "Outreach, negotiation and relationship management",
      "Sample seeding programmes with tracked attribution",
      "Creator briefing that leaves room for their voice",
    ],
  },
  {
    icon: "fa-solid fa-handshake",
    title: "Affiliate Programme",
    items: [
      "Open Plan, Targeted Plan and Shop Plan configured deliberately",
      "Commission strategy by margin band and creator tier",
      "Affiliate recruitment, approval and performance management",
      "Top-performer identification and exclusive arrangements",
    ],
  },
  {
    icon: "fa-solid fa-video",
    title: "Shoppable Content",
    items: [
      "Shoppable video production and product tagging",
      "Content formats tested against watch time and conversion",
      "Organic content calendar alongside creator output",
      "Whitelisting and Spark Ads on content that already proved out",
    ],
  },
  {
    icon: "fa-solid fa-tower-broadcast",
    title: "LIVE Commerce",
    items: [
      "LIVE shopping run sheets, hosts and product sequencing",
      "LIVE scheduling around category traffic patterns",
      "LIVE Shopping Ads amplification during broadcast",
      "Post-LIVE clip repurposing into evergreen shoppable video",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Shop health, catalog, content, creator programme, ads and unit economics reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Category, trend and creator research, plus a contribution model with commission, platform fees, seeding and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, commission structure, content calendar and creator recruitment targets.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Catalog and product cards fixed first, creator recruitment started immediately, content pipeline stood up in parallel.",
  },
  {
    num: "05",
    title: "Amplify & Grow",
    body: "Spark Ads on proven content, LIVE scheduling, Video Shopping Ads scaled onto what converted organically.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Shop health, creator cohorts and contribution monitored weekly, then scaling into what proved out.",
  },
];

const fitRows = [
  {
    goal: "Launch on TikTok Shop",
    fit: "Shop setup, catalog build, compliance review, commission structure and a launch content plan.",
  },
  {
    goal: "Build a creator base",
    fit: "Creator and affiliate management — sourcing, outreach, seeding and performance management.",
  },
  {
    goal: "Increase GMV",
    fit: "Creator programme plus shoppable content plus Shop Ads, sequenced rather than run in parallel from cold.",
  },
  {
    goal: "Start LIVE selling",
    fit: "LIVE commerce — run sheets, hosts, scheduling, staging and post-LIVE repurposing.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Shop Ads restructure — Spark Ads on proven content and creative testing cadence.",
  },
  {
    goal: "Improve conversion",
    fit: "Product cards, offers, bundles and the trust signals that close a feed-driven buyer.",
  },
  {
    goal: "Fix shop health",
    fit: "Operations — violation points, shop rating, dispatch performance and appeals.",
  },
  {
    goal: "Scale marketplace revenue",
    fit: "Integrated strategy across TikTok Shop, Amazon and your own store on one forecast.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-user-group", title: "We Actually Run Creator Programmes", items: [] },
  {
    icon: "fa-solid fa-layer-group",
    title: "Content, Creators and Catalog in One Team",
    items: [],
  },
  { icon: "fa-solid fa-video", title: "Content Treated as Inventory", items: [] },
  { icon: "fa-solid fa-calculator", title: "Honest Unit Economics", items: [] },
  { icon: "fa-solid fa-tower-broadcast", title: "LIVE Capability", items: [] },
  { icon: "fa-solid fa-shield-halved", title: "Shop Health Managed", items: [] },
  { icon: "fa-solid fa-bolt", title: "We Move at Channel Speed", items: [] },
  { icon: "fa-solid fa-globe", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = [
  "Sourcing, outreach, seeding, negotiation and ongoing management — not an Open Plan switched on and left.",
  "The creator-to-conversion path is visible end to end rather than split across three vendors.",
  "A production calendar and a testing cadence, because the feed exhausts a format faster than any other channel.",
  "Commission, platform fees, seeding cost, returns and shipping in the reporting. GMV alone is not a result.",
  "Run sheets, hosts and staging, plus the fulfilment planning that stops a good LIVE becoming a rating problem.",
  "Violation points and rating tracked weekly, with compliance review before publish rather than appeals after.",
  "Trends and creator conversations do not wait for a monthly call. Response times are set to match.",
  "TikTok Shop alongside Amazon, Walmart, eBay and your own store, on one catalog strategy and one forecast.",
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Men’s grooming brand",
    sub: "TikTok Shop US — grooming",
    img: "/images/tiktok-case-grooming.webp",
    alt: "A grooming tool on a wooden board",
    gallery: "Creator content for a men’s grooming brand",
    challenge:
      "Open Plan affiliate programme with twelve active creators, all self-recruited. No outreach, no seeding, no commission strategy.",
    services: "Creator & affiliate management, shoppable content, shop management.",
    strategy:
      "Treat creator recruitment as a pipeline with targets, and set commission by margin band rather than by round number.",
    result:
      "340 active affiliates within four months, shop GMV up 4.8x, and creator-attributed sales at 71% of total.",
    metrics: [
      { value: "340", label: "Affiliates" },
      { value: "4.8x", label: "GMV" },
      { value: "71%", label: "Creator-driven" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "TikTok Shop US — supplements",
    img: "/images/tiktok-case-nutriblend.webp",
    alt: "A bottle of capsules with a blank label",
    gallery: "Nutriblend shoppable video",
    challenge:
      "Shop Ads running polished brand creative as cold prospecting. High spend, low ROAS, and no organic content to learn from.",
    services: "Shop Ads, shoppable video and analytics.",
    strategy:
      "Build an organic content pipeline first, then put paid budget only behind what the feed had already validated.",
    result:
      "Shop Ads ROAS from 1.2x to 3.1x, with Spark Ads on creator content outperforming brand creative by more than double.",
    metrics: [
      { value: "3.1x", label: "Ads ROAS" },
      { value: "2.2x", label: "Spark vs brand" },
      { value: "+64%", label: "Paid GMV" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "TikTok Shop UK — jewellery & accessories",
    img: "/images/tiktok-case-aurelia.webp",
    alt: "A studio set prepared for filming",
    gallery: "Aurelia LIVE set",
    challenge:
      "Shop rating at 4.2 after a fulfilment backlog, and creators declining collaboration because of it.",
    services: "Shop operations, fulfilment coordination and LIVE commerce.",
    strategy:
      "Fix dispatch and rating first, because creator recruitment was blocked behind it, then start LIVE with realistic stock cover.",
    result:
      "Shop rating to 4.8 within a quarter, creator acceptance rate up 3x, and a weekly LIVE now contributing 28% of GMV.",
    metrics: [
      { value: "4.8", label: "Shop rating" },
      { value: "3x", label: "Creator accept" },
      { value: "28%", label: "GMV from LIVE" },
    ],
  },
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="tks-card-head">
      <span className="tks-tile tks-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tks-list-card">
      <div className="tks-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

function Journey({ labels }: { labels: string[] }) {
  return (
    <div className="tks-journey" aria-label="Customer journey">
      {labels.map((label, i) => (
        <span key={label} className="tks-journey-item">
          <h4 className="tks-journey-chip">{label}</h4>
          {i < labels.length - 1 ? (
            <i
              className="fa-solid fa-arrow-right tks-journey-arrow"
              aria-hidden="true"
            />
          ) : null}
        </span>
      ))}
    </div>
  );
}

export default function TiktokShopAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tks-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">TikTok Shop Agency</Pill>
              <h1>
                A TikTok Shop Agency That Runs Creators, Content and Catalog as One System
              </h1>
              <p className="lead">
                Shop operations, catalog, affiliate and creator management, LIVE commerce,
                Shop Ads and creative — run by one team, because on TikTok Shop these are
                not separate channels.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tks-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  TikTok Shop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tks-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="Smartphone mounted on a tripod for filming content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tks-hero-stats">
                {heroStats.map((s) => (
                  <div className="tks-hero-stat" key={s.label}>
                    <span className="tks-hero-stat-icon">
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

      {/* 2. The Problem */}
      <section className="section tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>TikTok Shop seller challenges we solve</h2>
            <p className="lead">
              TikTok Shop punishes the things that work everywhere else and rewards things
              most eCommerce teams have never had to do. Twelve of the recurring failure
              modes.
            </p>
          </div>
          <div className="tks-prob-grid">
            {problems.map((p) => (
              <article className="tks-prob-card" key={p.title}>
                <span className="tks-tile tks-tile-orange tks-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our TikTok Shop services</h2>
            <p className="lead">
              Eight services covering the whole shop. On TikTok Shop the creator and
              content work is not marketing support — it is the primary demand engine.
            </p>
          </div>
          <div className="tks-services-grid">
            {services.map((s) => (
              <article className="tks-service-card" key={s.num}>
                <p className="tks-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tks-closing">
            Selling on Amazon or Shopify too? Most of our clients do. See{" "}
            <Link href="/amazon-agency/">Amazon</Link>,{" "}
            <Link href="/shopify-agency/">Shopify</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Shop account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On TikTok Shop it moves faster than anywhere
              else, because a single video can change your fulfilment requirement
              overnight.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tks-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service,
            running at the pace this channel needs.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              The catalog on TikTok Shop is mostly a conversion asset rather than a
              discovery asset. It has to close the sale that a video started.
            </p>
          </div>
          <div className="tks-ops-grid">
            {catalogCards.map((c) => (
              <article className="tks-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tks-closing">
            A product card that works on Amazon frequently fails here, because the buyer
            arrived from a fifteen-second video rather than a search result.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>TikTok Shop search &amp; organic discovery</h2>
            <p className="lead">
              TikTok Shop has a search surface and it is growing, but most organic
              discovery still runs through the feed. Both need attention, and they need
              different work.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tks-closing">
            Web search is a separate opportunity and a separate discipline — our
            methodology for that is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>TikTok Shop Ads &amp; paid growth</h2>
            <p className="lead">
              Paid works best here as an amplifier of content that already proved itself
              organically. Running it as cold prospecting with brand creative is the
              expensive way to learn that.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tks-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Shoppable content &amp; creative production</h2>
            <p className="lead">
              Content is inventory on this channel and it depletes fast. Eight formats
              below, in roughly the order they earn their production cost.
            </p>
          </div>
          <div className="tks-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tks-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tks-bullets-card">
            <div className="tks-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tks-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tks-page tks-navy">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; shop performance optimization</h2>
            <p className="lead">
              The funnel here starts with content, not search. Each transition has its
              own levers, and the first one is not a merchandising problem.
            </p>
          </div>
          <Journey labels={journeyLabels} />
          <div className="tks-conv-grid">
            {conversionCards.map((c) => (
              <article className="tks-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tks-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tks-closing-navy">
            Shop rating is a conversion factor and a creator-recruitment factor at the
            same time. Creators check it before they agree to promote you.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Shop operations &amp; account performance</h2>
            <p className="lead">
              The monitoring layer. Violation points and shop rating gate visibility, ad
              eligibility and creator willingness, so this is commercial work.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Social Commerce */}
      <section className="section section-soft tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Social Commerce
            </Pill>
            <h2>Creator, affiliate &amp; social commerce</h2>
            <p className="lead">
              This is the section that makes TikTok Shop different from every other
              marketplace. Demand does not start with a search box — it starts with
              content someone chose to watch.
            </p>
          </div>
          <Journey labels={flowLabels} />
          <div className="tks-ops-grid">
            {socialCards.map((c) => (
              <article className="tks-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tks-closing">
            Creator and affiliate performance is where most TikTok Shop growth actually
            comes from. Burying it inside “creative” is how sellers end up with a shop
            nobody discovers.
          </p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our TikTok Shop growth process</h2>
            <p className="lead">
              Six steps. Creator recruitment starts early, because building an affiliate
              base takes longer than anything else on this list.
            </p>
          </div>
          <div className="tks-steps-grid">
            {steps.map((s) => (
              <article className="tks-step-card" key={s.num}>
                <p className="tks-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tks-closing">
            Creator recruitment has a lead time. Starting it in month three is the most
            common reason TikTok Shop programmes stall at month six.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Fit
            </Pill>
            <h2>TikTok Shop services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most shops need two of these,
              not eight.
            </p>
          </div>
          <div className="tks-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tks-compare-row${i % 2 === 1 ? " tks-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for TikTok Shop</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence
              on any of them.
            </p>
          </div>
          <div className="tks-why-grid">
            {whyUs.map((w, i) => (
              <article className="tks-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>TikTok Shop results &amp; case studies</h2>
            <p className="lead">
              Three shops with the baseline, the work and the outcome. Full write-ups on
              the case studies page.
            </p>
          </div>
          <div className="tks-case-grid">
            {cases.map((c) => (
              <article className="tks-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="tks-case-sub">{c.sub}</p>
                <Image
                  className="tks-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="tks-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tks-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tks-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tks-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tks-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tks-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tks-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tks-case-btns">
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

      {/* TikTok Shop management services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft tks-page">
        <div className="container">
          <Pill icon="fa-solid fa-gears" center>
            Management Services
          </Pill>
          <h2>TikTok Shop management services, day to day</h2>
          <p className="lead">
            Agency strategy only matters if the shop is run properly between campaigns. Our
            TikTok Shop management services cover the operating work sellers usually discover
            only when a violation point, a suppressed product or a stock mismatch forces it.
          </p>
          <div className="card-grid">
            <div className="card">
              <h3>Shop and catalog operations</h3>
              <p>
                Product setup, category and attribute accuracy, pricing and promotion
                calendars, and stock kept in step with your store — including catalog sync
                work handled with our{" "}
                <Link href="/shopify-development-services/">Shopify development services</Link>{" "}
                team where Shopify is the source of truth.
              </p>
            </div>
            <div className="card">
              <h3>Creator and affiliate management</h3>
              <p>
                Affiliate recruitment, commission structure, sample requests, briefs and
                follow-up, so creator output is a managed pipeline rather than a burst of
                posts nobody tracks back to orders.
              </p>
            </div>
            <div className="card">
              <h3>Health, compliance and reporting</h3>
              <p>
                Shop health, violation points, dispatch and returns performance watched
                weekly, reported alongside Shop Ads and LIVE results — and coordinated with{" "}
                <Link href="/google-shopping-agency/">Google Shopping</Link> when the same
                catalog is advertised off TikTok.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section tks-page">
        <div className="container">
          <div className="tks-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>TikTok Shop FAQs</h2>
            <p className="lead">
              Eight questions that come up in most TikTok Shop conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tks-page final-cta-blue tks-cta">
        <div className="container">
          <h2>Find out whether TikTok Shop can actually work for your category</h2>
          <p className="lead">
            Book a TikTok Shop audit. We will review your shop health, catalog, creator
            programme, content, ads and unit economics, and tell you honestly whether the
            category supports it — and what to fix first.
          </p>
          <div className="btn-row tks-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              TikTok Shop audit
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
