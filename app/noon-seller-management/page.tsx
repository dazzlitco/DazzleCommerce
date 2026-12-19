import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "noon Seller Management Agency | KSA, UAE & Egypt",
  description:
    "noon seller management for Saudi Arabia, the UAE and Egypt: Seller Lab operations, catalog and listings, Sponsored Products, campaign planning, bilingual Arabic and English content and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/noon-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/noon-seller-management/",
    siteName: "Dazzle Commerce",
    title: "noon Seller Management Agency | KSA, UAE & Egypt",
    description:
      "noon seller management for Saudi Arabia, the UAE and Egypt: Seller Lab operations, catalog and listings, Sponsored Products, campaign planning, bilingual Arabic and English content and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "noon Seller Management Agency | KSA, UAE & Egypt",
    description:
      "noon seller management for Saudi Arabia, the UAE and Egypt: Seller Lab operations, catalog and listings, Sponsored Products, campaign planning, bilingual Arabic and English content and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which noon markets do you cover?",
    a: "Saudi Arabia, the United Arab Emirates and Egypt. The platform mechanics are consistent across them; price points, category demand, delivery expectations and campaign behaviour are not, so each market gets its own plan rather than a copy of the last one.",
  },
  {
    q: "Do listings really need Arabic content?",
    a: "Yes, and properly rather than machine-translated. A large share of buyers search and browse in Arabic, and the difference between native Arabic copy and translated English shows up in both search visibility and conversion. It is one of the clearest differentiators available on this platform.",
  },
  {
    q: "Why is our catalog stuck in approval?",
    a: "Usually a small number of repeated causes: missing required attributes, images that breach the guidelines, brand authorisation not on file, or category restrictions that were not checked before submission. We diagnose the pattern rather than resubmitting item by item, fix the standard, then resubmit in batches. It is normally the fastest revenue available on a new engagement.",
  },
  {
    q: "Should we use noon Express?",
    a: "It depends on your margins, your existing logistics, and how much the delivery promise is worth in your category. noon Express usually wins on visibility, conversion and delivery-speed badging; it does not always win on contribution. We model it rather than assume it, and a split across fulfilment methods is often the answer.",
  },
  {
    q: "Can you actually reduce cash-on-delivery returns?",
    a: "In most cases yes, meaningfully. High refusal rates are typically expectation gaps — vague specifications, flattering images, unclear sizing, or delivery times that overrun what was promised. Fixing those plus a confirmation contact before dispatch is usually worth more to margin than an equivalent gain in traffic.",
  },
  {
    q: "How far ahead does Ramadan need planning?",
    a: "A quarter, at least. Ramadan is a behaviour change rather than a discount event: browsing shifts to late evening, delivery expectations tighten, and category demand reshapes. Stock, pricing, creative and advertising budget all need to be set before it starts, not adjusted during it.",
  },
  {
    q: "Can you manage noon alongside Amazon in the region?",
    a: (
      <>
        Yes, and most sellers here run both. The catalog, pricing and campaign
        calendars benefit from being planned together, with the platform
        differences respected. See{" "}
        <Link href="/amazon-agency/">Amazon</Link> or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the Seller Lab account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+2.8x", label: "White Friday GMV" },
  { icon: "fa-solid fa-rotate-left", value: "-27%", label: "COD return rate" },
  { icon: "fa-solid fa-chart-line", value: "3.3x", label: "Sponsored ROAS" },
  { icon: "fa-solid fa-boxes-stacked", value: "96%", label: "Catalog approved" },
];

const heroChecks = [
  "Arabic and English listings written properly, not machine-translated and hoped over",
  "noon Express versus seller-fulfilled modelled rather than assumed",
  "Ramadan, Eid and White Friday planned a quarter out, because that is where the year sits",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-file-circle-xmark",
    title: "Catalog stuck in approval",
    body: "Products submitted months ago sitting in review or rejected for attribute and image issues nobody has worked through.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Arabic content that reads as translated",
    body: "Machine-translated titles and specifications in markets where a large share of buyers browse and search in Arabic.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Cash-on-delivery returns eating margin",
    body: "A high refusal rate at the door, absorbed as a regional cost rather than diagnosed as a listing-accuracy problem.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Fulfilment decisions made on instinct",
    body: "noon Express adopted or avoided without modelling the fee, delivery-promise and visibility effects.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Peak windows missed",
    body: "Ramadan and White Friday nominations left too late, so the highest-traffic weeks happen without campaign placement.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete attributes",
    body: "Required and recommended fields left blank, so products never appear in filtered browsing where much of the traffic sits.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Sponsored Products on a flat budget",
    body: "The same daily budget in a quiet week and during White Friday, which is exactly backwards.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Buy Box lost on price",
    body: "Competing offers on the same catalog item winning the box, with no repricing rule and no visibility of it happening.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Seller score drifting",
    body: "Late handover, cancellations and returns pulling the score below the level where placement and programme access suffer.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "Three markets treated as one",
    body: "Saudi Arabia, the UAE and Egypt run at different price points and category demand, managed from a single plan.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, fulfilment fees, COD handling, returns and VAT living outside the reporting.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person handling noon alongside another job, so approvals and nominations get noticed too late.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "noon Account Management",
    href: "/ecommerce-management/",
    body: "Seller Lab operations, store settings, fulfilment configuration and the weekly rhythm that keeps the store healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog & Listing Management",
    body: "Product submission, approval management, attributes, variants and catalog hygiene.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "noon SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for noon search in both Arabic and English.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "noon Sponsored Advertising",
    href: "/ecommerce-ppc/",
    body: "Sponsored Products structure, targeting and bids, paced around the regional campaign calendar.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Promotion Management",
    body: "Ramadan, Eid, White Friday and category campaign nomination, pricing and post-campaign analysis.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery to noon guidelines, Arabic and English copy, campaign banners and storefront creative.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, Buy Box position, offer presentation and COD return reduction.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Performance analysis, contribution modelling and cross-market expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research in Arabic and English",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to noon conventions in both languages",
      "Specifications and highlights completed in full",
      "Descriptions that set expectations and reduce COD refusals",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Product submission and approval workflow management",
      "Category placement and product taxonomy",
      "Variants, partner SKUs and catalog structure",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Approval rate and rejection-cause tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Lab account management — users, settings and notifications",
    "Product submission, approval tracking and rejection resolution",
    "Pricing, deals, coupons and Buy Box position monitoring",
  ],
  [
    "Storefront and brand page management where eligible",
    "Operational monitoring — out-of-stock, unpublished and restricted items",
    "Inventory coordination including peak-window stock planning",
  ],
  [
    "Fulfilment management across noon Express and seller-fulfilled",
    "Performance reporting on GMV, ad spend, seller score and return rate",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from noon search behaviour in Arabic and English",
    "Title optimization within character limits and for mobile truncation",
    "Arabic keyword coverage, which a large share of buyers actually search in",
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality — images, highlights, specifications and description depth",
  ],
  [
    "Price position and delivery-promise effects on placement",
    "Competitor visibility tracking by keyword and category",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored Products campaign structure by product, margin and intent",
    "Keyword and product targeting in both Arabic and English",
    "Bid management by placement and competitive position",
  ],
  [
    "Budget pacing built around Ramadan, Eid, White Friday and category peaks",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend",
  ],
  [
    "Deal and coupon interaction with advertising modelled together",
    "Market-level budget split across Saudi Arabia, the UAE and Egypt",
    "Advertising performance measured against contribution after all costs",
  ],
];

const healthLists: string[][] = [
  [
    "Seller score and performance metric monitoring against thresholds",
    "Catalog status — pending, rejected, unpublished and restricted items",
    "Ready-to-ship time and fulfilment centre or courier handover performance",
  ],
  [
    "Cancellation, return and refusal rate tracking with cause analysis",
    "Inventory and availability monitoring, including peak-window stock cover",
    "Pricing and Buy Box monitoring across competing offers",
  ],
  [
    "Brand approval, authenticity and category compliance maintenance",
    "VAT, invoicing and market-specific regulatory awareness",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/noon-tile-main.webp",
    alt: "A close product shot of a games controller",
    title: "Main product image",
  },
  {
    img: "/images/noon-tile-spec.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Specification graphics",
  },
  {
    img: "/images/noon-tile-arabic.webp",
    alt: "Decorative lanterns for a seasonal campaign",
    title: "Arabic-first graphics",
  },
  {
    img: "/images/noon-tile-lifestyle.webp",
    alt: "Opening a drawer of neatly organised homeware",
    title: "Lifestyle images",
  },
  {
    img: "/images/noon-tile-scale.webp",
    alt: "A yellow and black measuring tape",
    title: "Size & scale reference",
  },
  {
    img: "/images/noon-tile-ramadan.webp",
    alt: "A glass and metal lantern",
    title: "Ramadan & Eid creative",
  },
  {
    img: "/images/noon-tile-storefront.webp",
    alt: "Two people reviewing a design on a desktop screen",
    title: "Storefront & brand page",
  },
  {
    img: "/images/noon-tile-video.webp",
    alt: "A camera set for a product shoot",
    title: "Product video",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting noon size, background and watermark guidelines",
    "Specification graphics that answer the questions causing COD refusals",
    "Arabic-first graphics and copy rather than translated English layouts",
    "Lifestyle imagery establishing context and use case for the region",
  ],
  [
    "Size and scale references, a leading cause of returns in apparel and homeware",
    "Ramadan, Eid and White Friday creative produced ahead of nomination deadlines",
    "Storefront and brand page creative maintained across peak windows",
    "Short product video where the category supports it",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Order placed", "Parcel accepted"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Buy Box position and price competitiveness",
      "Titles and attributes aligned to buying intent in both languages",
      "Variant and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise and fulfilment badge presentation",
    ],
  },
  {
    title: "Trust",
    items: [
      "Seller ratings, reviews and store credibility signals",
      "Warranty, returns and authenticity assurances",
      "Brand presentation in a counterfeit-sensitive market",
    ],
  },
  {
    title: "COD Acceptance",
    items: [
      "Listing accuracy to reduce refusal at the door",
      "Order confirmation contact before dispatch",
      "Packaging and delivery experience quality",
    ],
  },
];

const campaignTimeline = [
  "Nominate",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Peak window",
  "Post-campaign",
];

const campaignCards: OpsCard[] = [
  {
    icon: "fa-solid fa-calendar-days",
    title: "Regional Calendar",
    items: [
      "Ramadan and Eid planning, including shifted shopping and delivery patterns",
      "White Friday, 11.11 and Back to School campaign nomination",
      "Stock and cash-flow planning against forecast peak volume",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Promotion Mechanics",
    items: [
      "Deal and flash-sale nomination with modelled pricing",
      "Seller-funded discounts, coupons and bundle construction",
      "Price-competitiveness monitoring against the Buy Box",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Campaign Traffic",
    items: [
      "Sponsored Products budget scaling for peak windows",
      "Category and campaign page placement where available",
      "Storefront and campaign asset refresh in Arabic and English",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Post-Campaign",
    items: [
      "Contribution analysis after discount, commission, fulfilment and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next nomination cycle",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, catalog and approval status, listing quality, search visibility, advertising, campaign history and return economics. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword research in both languages, competitor and price-position analysis, plus a contribution model with commission, fulfilment, COD and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around the regional calendar, with named owners, target metrics and stock and cash planning per market.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Clear the approval backlog, complete attributes and rebuild content in both languages before spending on traffic.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Sponsored Products structured and paced to the calendar, scaled hard into peak windows and pulled back between them.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Seller score, returns and contribution monitored weekly, then scaling — more SKUs, noon Express, or additional markets.",
  },
];

const fitRows = [
  {
    goal: "Launch on noon",
    fit: "Account setup, brand approval, catalog submission, fulfilment configuration and a launch plan.",
  },
  {
    goal: "Clear the approval backlog",
    fit: "Catalog management — rejection-cause analysis, attribute completion and resubmission.",
  },
  {
    goal: "Improve product visibility",
    fit: "noon SEO — bilingual keyword research, attribute completion and content quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus Sponsored Products plus campaign participation, in that order.",
  },
  {
    goal: "Win the peak windows",
    fit: "Campaign management — Ramadan, Eid and White Friday nomination, pricing, stock and assets.",
  },
  {
    goal: "Reduce COD returns",
    fit: "Conversion work — listing accuracy, expectation setting and order confirmation process.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Sponsored advertising restructure — targeting, bids and calendar-aware budget pacing.",
  },
  {
    goal: "Expand across markets",
    fit: "Multi-market strategy across Saudi Arabia, the UAE and Egypt on one catalog plan.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Marketplace-Focused Expertise",
    items: [],
  },
  {
    icon: "fa-solid fa-language",
    title: "Bilingual Content as Standard",
    items: [],
  },
  {
    icon: "fa-solid fa-file-circle-check",
    title: "We Clear Approval Backlogs",
    items: [],
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "We Treat COD Returns as Economics",
    items: [],
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Regional Calendar Discipline",
    items: [],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    items: [],
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    items: [],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Marketplace Capability",
    items: [],
  },
];

const whyUsBodies = [
  "noon behaves differently from Western marketplaces, and we work to how it actually approves, ranks and sells.",
  "Arabic-first copy and creative rather than translated English, because that is how a large share of buyers search.",
  "Rejection causes diagnosed and resubmissions managed, which is normally the fastest revenue available.",
  "Refusal rate is diagnosed and reduced rather than absorbed, because it decides whether the channel is profitable.",
  "Ramadan, Eid and White Friday planned a quarter ahead rather than reactively.",
  "Search terms, Buy Box data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, fulfilment, COD handling, returns and VAT — less flattering, more useful.",
  "noon alongside Amazon, your own store and other regional marketplaces, on one catalog strategy.",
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
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "noon UAE & KSA — kitchenware",
    img: "/images/noon-case-kitchenary.webp",
    alt: "Stainless steel kitchen utensils",
    gallery: "Kitchenary listing imagery",
    challenge:
      "A third of the submitted catalog unapproved, with rejection reasons unread and products sitting invisible for months.",
    services: "Catalog management, account management and content.",
    strategy:
      "Diagnose rejection causes as a pattern rather than case by case, fix the attribute and image standards, then resubmit in batches.",
    result:
      "Catalog approval from 68% to 96%, and White Friday GMV up 2.8x year on year on the newly live products alone.",
    metrics: [
      { value: "96%", label: "Approved" },
      { value: "2.8x", label: "Peak GMV" },
      { value: "+41%", label: "Revenue" },
    ],
  },
  {
    name: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "noon KSA & Egypt — supplements",
    img: "/images/noon-case-nutriblend.webp",
    alt: "Festive string lights hung overhead",
    gallery: "Nutriblend Arabic graphics",
    challenge:
      "Cash-on-delivery refusal rate near a quarter of orders, treated as a regional cost of doing business.",
    services: "Conversion optimization, listing management and operations.",
    strategy:
      "Treat refusals as a listing-accuracy problem: rebuild specifications and imagery in Arabic, then confirm orders before dispatch.",
    result:
      "COD return rate down 27%, effective margin per order up 19%, and seller score improved as a side effect.",
    metrics: [
      { value: "-27%", label: "COD returns" },
      { value: "+19%", label: "Margin/order" },
      { value: "4.6", label: "Seller score" },
    ],
  },
  {
    name: "Aurelia Studio",
    sub: "noon UAE — apparel & accessories",
    img: "/images/noon-case-aurelia.webp",
    alt: "A cluster of lit lanterns",
    gallery: "Aurelia Ramadan creative",
    challenge:
      "Sponsored Products running a flat daily budget all year, so Ramadan and White Friday were under-funded and quiet weeks over-funded.",
    services: "Sponsored advertising, campaign management and analytics.",
    strategy:
      "Make the budget breathe with the regional calendar and restructure campaigns by margin band.",
    result:
      "Sponsored ROAS from 1.7x to 3.3x on the same annual spend, with 64% of it now deployed inside peak windows.",
    metrics: [
      { value: "3.3x", label: "Sponsored ROAS" },
      { value: "64%", label: "Spend in peaks" },
      { value: "+33%", label: "Ad revenue" },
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
    <div className="non-card-head">
      <span className="non-tile non-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="non-list-card">
      <div className="non-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NoonSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero non-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">noon Seller Management</Pill>
              <h1>
                noon Seller Management for Saudi Arabia, the UAE and Egypt
              </h1>
              <p className="lead">
                Seller Lab operations, catalog and listing quality, noon
                Sponsored Products, campaign planning, Arabic content and
                fulfilment strategy — managed as one channel across the three
                markets.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row non-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  noon audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="non-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/noon-hero.webp"
                  alt="Dubai skyline with the Burj Khalifa and modern towers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="non-hero-stats">
                {heroStats.map((s) => (
                  <div className="non-hero-stat" key={s.label}>
                    <span className="non-hero-stat-icon">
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
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>noon seller challenges we solve</h2>
            <p className="lead">
              noon rewards catalog approval, content quality in both languages
              and reliable fulfilment. Most struggling sellers are stuck on one
              of those three before advertising is even relevant.
            </p>
          </div>
          <div className="non-prob-grid">
            {problems.map((p) => (
              <article className="non-prob-card" key={p.title}>
                <span className="non-tile non-tile-orange non-tile-lg">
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
      <section className="section section-soft non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our noon services</h2>
            <p className="lead">
              Eight services covering the whole store. On noon, catalog
              approval and content quality gate everything else, so that is
              where the work starts.
            </p>
          </div>
          <div className="non-services-grid">
            {services.map((s) => (
              <article className="non-service-card" key={s.num}>
                <p className="non-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="non-closing">
            Selling on Amazon in the region too? Most of our clients do. See{" "}
            <Link href="/amazon-agency/">Amazon</Link> or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On noon, catalog approval and
              fulfilment performance are the two things that most often hold a
              store back.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="non-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to noon Seller Lab.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              Catalog work on noon is unusually front-loaded, because nothing
              sells until it is approved and nothing ranks until the attributes
              and content are complete.
            </p>
          </div>
          <div className="non-ops-grid">
            {catalogCards.map((c) => (
              <article className="non-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="non-closing">
            On the last three noon accounts we took on, between a quarter and
            a third of submitted products were unapproved. Clearing that
            backlog is usually free revenue.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>noon search &amp; organic visibility</h2>
            <p className="lead">
              noon search weighs relevance, content completeness, price
              competitiveness, fulfilment promise and seller performance.
              Keywords alone address one of five.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="non-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>noon advertising &amp; paid growth</h2>
            <p className="lead">
              Sponsored budget should breathe with the regional calendar. A
              flat annual budget under-funds the weeks that matter and
              over-funds the ones that do not.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="non-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">
              Bilingual by default, and campaign-heavy around the regional
              peaks. Eight asset types below, in the order they usually
              matter.
            </p>
          </div>
          <div className="non-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="non-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="non-bullets-card">
            <div className="non-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="non-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section non-page non-navy">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything
              upstream — and in a cash-on-delivery region the sale is not
              complete until the parcel is accepted.
            </p>
          </div>
          <div className="non-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="non-journey-item">
                <h4 className="non-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right non-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="non-conv-grid">
            {conversionCards.map((c) => (
              <article className="non-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list non-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="non-closing non-closing-navy">
            In cash-on-delivery markets a high refusal rate is usually an
            accuracy problem in the listing rather than a customer problem. It
            is fixable, and it is worth real money.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">
              The monitoring layer. On noon, fulfilment performance and seller
              score affect placement and programme access directly.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">
              The Gulf retail calendar is unusually concentrated. Ramadan,
              Eid, White Friday and Back to School decide a large share of the
              year, and the planning has to start months before each one.
            </p>
          </div>
          <div className="non-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="non-timeline-item">
                <h4 className="non-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right non-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="non-ops-grid">
            {campaignCards.map((c) => (
              <article className="non-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="non-closing">
            Ramadan is not a discount event so much as a behaviour change —
            browsing shifts to late evening and delivery expectations tighten.
            Planning it as a normal sale is the common mistake.
          </p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our noon growth process</h2>
            <p className="lead">
              Six steps. Catalog approval sits at the front, because on noon
              nothing else can start until the products are actually live and
              complete.
            </p>
          </div>
          <div className="non-steps-grid">
            {steps.map((s) => (
              <article className="non-step-card" key={s.num}>
                <p className="non-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="non-closing">
            Advertising a catalog that is a third unapproved is the most
            common wasted spend on this platform. The approval queue comes
            first.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>noon services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="non-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`non-compare-row${i % 2 === 1 ? " non-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for noon</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="non-why-grid">
            {whyUs.map((w, i) => (
              <article className="non-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>noon results &amp; case studies</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="non-case-grid">
            {cases.map((c) => (
              <article className="non-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="non-case-sub">{c.sub}</p>
                <Image
                  className="non-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="non-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="non-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="non-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="non-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="non-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="non-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="non-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row non-case-btns">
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

      {/* 16. FAQs */}
      <section className="section non-page">
        <div className="container">
          <div className="non-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>noon FAQs</h2>
            <p className="lead">
              Eight questions that come up in most noon conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section non-page final-cta-blue non-cta">
        <div className="container">
          <h2>Find out what your noon store is actually capable of</h2>
          <p className="lead">
            Book a noon audit. We will review account health, catalog
            approval, listing quality in both languages, advertising, campaign
            history and return economics, and tell you which two things to fix
            first — whether or not you hire us.
          </p>
          <div className="btn-row non-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              noon audit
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
