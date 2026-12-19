import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eBay Store Management Services | Dazzle Commerce",
  description:
    "eBay store management services: listing optimization, item specifics, Promoted Listings, pricing strategy and seller performance, run as one channel.",
  alternates: { canonical: "https://dazzlecommerce.com/ebay-store-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ebay-store-management/",
    siteName: "Dazzle Commerce",
    title: "eBay Store Management Services | Dazzle Commerce",
    description:
      "eBay store management services: listing optimization, item specifics, Promoted Listings, pricing strategy and seller performance, run as one channel.",
    modifiedTime: "2026-09-04T08:34:40-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eBay Store Management Services | Dazzle Commerce",
    description:
      "eBay store management services: listing optimization, item specifics, Promoted Listings, pricing strategy and seller performance, run as one channel.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do item specifics really affect ranking that much?",
    a: "Yes, and more than most sellers expect. They feed Best Match relevance directly, they determine whether your listing appears in filtered search at all, and buyers use the filters heavily in categories with any technical dimension. On the last four accounts we took on, average completion was under 55%. Getting it to 95% is normally the largest free visibility gain available.",
  },
  {
    q: "What is the difference between Promoted Listings Standard and Advanced?",
    a: "Standard charges a percentage of the sale price when a buyer clicks your promoted listing and then buys it. Advanced is cost-per-click on keywords you choose. They solve different problems: Standard buys placement broadly, Advanced buys specific search terms. Running both at defaults across the whole catalog is how sellers end up paying a percentage on sales they would have made anyway.",
  },
  {
    q: "Should we run auctions or fixed price?",
    a: "Mostly fixed price with Best Offer for anything with margin flexibility. Auctions still earn their place for genuinely scarce, collectible or hard-to-value stock where price discovery is the point. For repeatable inventory, auctions add volatility without adding much.",
  },
  {
    q: "How do we get Top Rated Seller back?",
    a: "Dispatch on time with tracking uploaded before the deadline, keep defect rate and cases-closed-without-resolution below threshold, and reduce returns at source. It is operational work, not marketing work, and it usually recovers within one or two evaluation cycles once the process is fixed. It is worth doing because it affects both placement and the fee you pay.",
  },
  {
    q: "Can you consolidate our duplicate listings?",
    a: "Yes, carefully. Duplicates split sales history, which Best Match uses as relevance evidence, so consolidating them badly can cost you more than leaving them. We identify which listing carries the useful history, migrate the rest into it or into a variation listing, and redirect the demand rather than just ending the extras.",
  },
  {
    q: "Is an eBay Store subscription worth it?",
    a: "It depends on listing volume and category fee structure. The free-listing allowance and reduced final value fees pay for the subscription at fairly modest volumes, and the store pages and branding help. We model your actual volume against the tiers rather than defaulting to the biggest one.",
  },
  {
    q: "Can you manage eBay alongside Amazon and Walmart?",
    a: (
      <>
        Yes, and most of our clients run at least two. One catalog strategy, one
        forecast, one team, with the channel differences respected rather than
        flattened. See{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the eBay account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, templates, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-chart-column", value: "+3.4x", label: "Impressions" },
  { icon: "fa-solid fa-chart-line", value: "-38%", label: "Promoted ad rate" },
  { icon: "fa-solid fa-boxes-stacked", value: "+52%", label: "Sell-through rate" },
  { icon: "fa-solid fa-gauge-high", value: "TRS", label: "Status recovered" },
];

const heroChecks = [
  "Item specifics completed properly, because they are the ranking input most sellers ignore",
  "Promoted Listings Standard and Advanced run separately, with different jobs",
  "Top Rated Seller status protected as a visibility asset, not treated as a badge",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete item specifics",
    body: "Recommended and required specifics left blank, which caps Best Match placement and removes the listing from every filtered search.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Promoted Listings on autopilot",
    body: "A flat ad rate applied across the whole catalog because it was suggested once, costing a percentage of every sale that would have happened anyway.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing that ignores the market",
    body: "Prices set on cost-plus with no view of what comparable sold listings actually achieved in the last ninety days.",
  },
  {
    icon: "fa-solid fa-award",
    title: "Seller status slipping",
    body: "Late dispatch, tracking uploaded after the deadline and defect rate creeping up, quietly costing the Top Rated discount and the placement boost.",
  },
  {
    icon: "fa-solid fa-copy",
    title: "Duplicate and competing listings",
    body: "The same item listed four times by four people over four years, splitting sales history and cannibalising its own placement.",
  },
  {
    icon: "fa-solid fa-images",
    title: "Weak listing presentation",
    body: "One photo, a wall of unformatted description text and no mobile-friendly layout, in a category where everyone else has twelve images.",
  },
  {
    icon: "fa-solid fa-clock-rotate-left",
    title: "Stale Good Til Cancelled listings",
    body: "GTC listings running for years with no refresh, no price movement and no sell-through, dragging the whole account average down.",
  },
  {
    icon: "fa-solid fa-store",
    title: "Store subscription mismatch",
    body: "Paying for a store tier that does not match listing volume, or missing the free-listing allowance that would pay for itself.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "International demand left on the table",
    body: "Buyers in other markets who can see the listing and cannot buy it, because shipping and programme settings were never configured.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Final value fees, promoted ad rates, shipping subsidy and returns living outside the reporting, so margin per listing is unknown.",
  },
  {
    icon: "fa-solid fa-eye-slash",
    title: "Watchers who never convert",
    body: "Hundreds of watchers and no offer strategy, no Best Offer configuration and no markdown plan to convert them.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Treated as a legacy channel",
    body: "One person listing when they have time, so the account drifts and each month costs slightly more attention to recover.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "eBay Account Management",
    href: "/ecommerce-management/",
    body: "Seller Hub operations, business policies, store configuration and the weekly rhythm that keeps the channel healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Bulk listing, item specifics, multi-variation listings and catalog hygiene at scale.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "eBay SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and item-specific research built around Best Match rather than around web search habits.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Promoted Listings & eBay Ads",
    href: "/ecommerce-ppc/",
    body: "Standard and Advanced run as separate tools with separate jobs, measured on incremental sales.",
  },
  {
    num: "05",
    icon: "fa-solid fa-camera",
    title: "Listing Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Photography, gallery sequence, mobile-first descriptions and store branding.",
  },
  {
    num: "06",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Pricing, offers, watchers and the presentation levers that move eBay conversion rate.",
  },
  {
    num: "07",
    icon: "fa-solid fa-award",
    title: "Seller Performance Management",
    body: "Dispatch, tracking, defect and return metrics managed to protect Top Rated status.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Terapeak research, sell-through analysis, profitability modelling and scaling decisions.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Terapeak sold-listing research by category",
      "Competitor listing and price-position analysis",
      "Category and item-specific requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built for Best Match within the character limit",
      "Item specifics completed to required and recommended level",
      "Mobile-first descriptions without legacy HTML templates",
      "Condition descriptions that reduce returns",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Store categories and listing organization",
      "Multi-variation listings assembled and repaired",
      "Duplicate listing consolidation with history preserved",
      "Bulk listing tools, feeds and inventory sync",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Sell-through rate tracked listing by listing",
      "Impression and click-through analysis from Seller Hub",
      "Conversion rate by listing and traffic source",
      "Refresh cycles on stale Good Til Cancelled listings",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Hub account management — users, business policies and settings",
    "Listing creation, revision and bulk edits across the catalog",
    "Pricing, Best Offer rules, markdown manager and promotional pricing",
  ],
  [
    "eBay Store configuration — categories, tier, branding and store pages",
    "Operational monitoring — ended listings, out-of-stock control, duplicate items",
    "Inventory coordination across eBay and your other sales channels",
  ],
  [
    "Marketplace compliance — category, condition and prohibited-item requirements",
    "Performance reporting on sales, sell-through, ad rate and seller metrics",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from eBay search behaviour and Terapeak data",
    "Title optimization within the character limit and against buyer search language",
    "Item specifics completion, which drives both relevance and filtered search",
  ],
  [
    "Category and store-category placement",
    "Listing quality — images, description structure and mobile rendering",
    "Sell-through and pricing signals, which Best Match treats as relevance evidence",
  ],
  [
    "Organic ranking analysis by keyword and listing over time",
    "Competitor visibility and price-position tracking",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Promoted Listings Standard — ad rate set by listing, not by account default",
    "Promoted Listings Advanced — cost-per-click campaigns on keywords worth buying",
    "Ad rate strategy by margin band, sell-through and competitive position",
  ],
  [
    "Campaign structure built so performance is readable by listing and category",
    "Keyword targeting and negative keyword discipline on Advanced campaigns",
    "Budget management across campaigns, listings and seasonality",
  ],
  [
    "Incrementality thinking — not paying a percentage on sales that would happen anyway",
    "Offsite Ads and eBay-managed placements where they are available and worthwhile",
    "Advertising performance measured against total channel contribution",
  ],
];

const healthLists: string[][] = [
  [
    "Seller level monitoring — Top Rated, Above Standard and Below Standard risk",
    "Dispatch time, tracking upload deadlines and late delivery rate",
    "Transaction defect rate and cases closed without seller resolution",
  ],
  [
    "Return rate, return reasons and the listing changes that reduce them",
    "Listing status — ended, out-of-stock, blocked and duplicate items",
    "Inventory and availability monitoring across channels",
  ],
  [
    "Pricing monitoring including price position and competitor movement",
    "Policy and compliance awareness across category and condition requirements",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/ebay-tile-main.webp",
    alt: "An oil product displayed with its ingredients",
    title: "Main gallery image",
  },
  {
    img: "/images/ebay-tile-detail.webp",
    alt: "A cylindrical product on a plain white surface",
    title: "Detail & condition shots",
  },
  {
    img: "/images/ebay-tile-lifestyle.webp",
    alt: "Haircare bottles styled on a book",
    title: "Lifestyle images",
  },
  {
    img: "/images/ebay-tile-scale.webp",
    alt: "Measuring tapes for sizing reference",
    title: "Scale & size reference",
  },
  {
    img: "/images/ebay-tile-infographic.webp",
    alt: "Two people reviewing a design on a desktop screen",
    title: "Feature infographics",
  },
  {
    img: "/images/ebay-tile-swatches.webp",
    alt: "Coloured textile samples laid side by side",
    title: "Variation swatches",
  },
  {
    img: "/images/ebay-tile-branding.webp",
    alt: "A designer working with a drawing tablet and colour swatches",
    title: "Store branding",
  },
  {
    img: "/images/ebay-tile-promo.webp",
    alt: "Design books open beside a tablet and stylus",
    title: "Promo & sale banners",
  },
];

const creativeLists: string[][] = [
  [
    "Photography shot to eBay image standards with a clean, legible thumbnail",
    "Detail and condition shots that pre-empt the questions that cause returns",
    "Lifestyle images establishing scale, context and use case",
    "Mobile-first descriptions without legacy table-based HTML templates",
  ],
  [
    "Feature infographics answering the questions buyers keep messaging about",
    "Variation imagery so multi-variation listings are actually navigable",
    "Store branding and store page creative kept current",
    "Seasonal and promotional assets for markdown and campaign events",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Watchers & engagement", "Purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price position against comparable sold listings",
      "Titles and specifics aligned to buying intent",
      "Auction, fixed price and Best Offer format choice",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Gallery sequence and thumbnail legibility",
      "Mobile description structure and scroll depth",
      "Shipping cost, speed and returns presentation",
    ],
  },
  {
    title: "Engagement",
    items: [
      "Watcher conversion — offers to watchers and markdown timing",
      "Best Offer auto-accept and auto-decline thresholds",
      "Message response time and pre-sale question handling",
    ],
  },
  {
    title: "Alignment",
    items: [
      "Promoted Listings alignment with margin and sell-through",
      "Listing refresh cycles on stale GTC items",
      "Conversion rate tracked by listing and traffic source",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account, store, listings, item specifics, pricing, Promoted Listings, content and seller performance reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Terapeak sold-listing research, competitor and price-position analysis, plus a profitability model with final value fees, ad rates and shipping in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, named owners, target metrics and the sequence work will run in.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Item specifics, listing quality and pricing first, so promoted spend lands on listings that can actually rank and convert.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Promoted Listings restructure by margin band, Advanced campaigns on keywords worth buying, reviewed weekly.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Seller performance and sell-through monitoring, then scaling into what proved out — more listings, international, or more marketplaces.",
  },
];

const fitRows = [
  {
    goal: "Launch or relaunch on eBay",
    fit: "Account and store setup, business policies, bulk listing, item specifics and a launch plan.",
  },
  {
    goal: "Improve listing visibility",
    fit: "eBay SEO — title optimization, item specifics completion and listing quality work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus pricing strategy plus Promoted Listings, in that order.",
  },
  {
    goal: "Reduce promoted ad cost",
    fit: "Promoted Listings restructure — ad rate by margin band and incrementality analysis.",
  },
  {
    goal: "Improve conversion",
    fit: "Listing content, gallery imagery, mobile descriptions and offer strategy.",
  },
  {
    goal: "Manage a large catalog",
    fit: "Listing management — bulk edits, variation repair, duplicate consolidation and GTC refresh cycles.",
  },
  {
    goal: "Recover seller status",
    fit: "Seller performance management — dispatch, tracking, defects and returns brought back to Top Rated.",
  },
  {
    goal: "Scale marketplace revenue",
    fit: "Integrated marketplace strategy across eBay, Amazon, Walmart and the rest on one forecast.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  {
    icon: "fa-solid fa-layer-group",
    title: "Management + Marketing Under One Team",
    items: [],
  },
  { icon: "fa-solid fa-list-check", title: "We Do the Unglamorous Work", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-percent", title: "Ad Rate Discipline", items: [] },
  { icon: "fa-solid fa-award", title: "Seller Performance Protected", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-globe", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = [
  "eBay behaves differently from Amazon and we do not run an Amazon playbook against it and hope.",
  "Listings, pricing, content and Promoted Listings in one place, so the fix and the campaign change land in the same week.",
  "Item specifics completion across thousands of listings is dull and it is usually the highest-return work available.",
  "Terapeak sold data, Seller Hub impressions and listing-level conversion drive decisions rather than category folklore.",
  "We treat Promoted Listings as an incremental-sales question rather than a visibility subscription.",
  "Top Rated status is managed as a commercial asset, because it affects both placement and the fee you pay.",
  "Contribution after final value fees, ad rates, shipping subsidy and returns — less flattering, more useful.",
  "eBay alongside Amazon, Walmart, Etsy and the regional marketplaces, on one catalog strategy and one forecast.",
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
    name: "VAC Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "eBay US & UK — appliances & parts, 2,100 listings",
    img: "/images/ebay-case-vac.webp",
    alt: "A cream jar photographed on a tiered display",
    gallery: "VAC listing imagery",
    challenge:
      "Item specifics under 50% complete across the catalog. Listings were invisible in filtered search, which is how most people shop a parts category.",
    services: "Listing management, eBay SEO and account management.",
    strategy:
      "Complete the free ranking lever before spending anything on promoted placement.",
    result:
      "Item specifics to 96%, impressions up 3.4x, and sell-through rate up 52% over nine months with no increase in ad rate.",
    metrics: [
      { value: "3.4x", label: "Impressions" },
      { value: "+52%", label: "Sell-through" },
      { value: "96%", label: "Specifics" },
    ],
  },
  {
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "eBay UK — kitchenware",
    img: "/images/ebay-case-kitchenary.webp",
    alt: "Steel cooking pots on a serving tray",
    gallery: "Kitchenary promoted creative",
    challenge:
      "A flat 8% Promoted Listings rate applied across the entire catalog, including best-sellers that ranked organically anyway.",
    services: "Promoted Listings, analytics and account management.",
    strategy:
      "Set ad rate by margin band and organic position, and measure incremental sales rather than attributed sales.",
    result:
      "Ad spend down 38% at the same sales volume, and the freed margin redeployed into Advanced campaigns on genuinely contested keywords.",
    metrics: [
      { value: "-38%", label: "Ad cost" },
      { value: "=", label: "Sales held" },
      { value: "+14%", label: "Contribution" },
    ],
  },
  {
    name: "Men’s grooming brand",
    sub: "eBay US — grooming",
    img: "/images/ebay-case-grooming.webp",
    alt: "Beard oil and wax styled on leather",
    gallery: "Men’s grooming listing creative",
    challenge:
      "Dropped from Top Rated to Above Standard after a fulfilment change. Placement fell and the fee discount went with it.",
    services: "Seller performance management, operations and listing content.",
    strategy:
      "Fix dispatch and tracking compliance first, then reduce returns by pre-empting the questions causing them.",
    result:
      "Top Rated status recovered within one evaluation cycle, defect rate under 0.3%, and return rate down 22% after condition and detail imagery was added.",
    metrics: [
      { value: "TRS", label: "Recovered" },
      { value: "0.3%", label: "Defect rate" },
      { value: "-22%", label: "Returns" },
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
    <div className="eby-card-head">
      <span className="eby-tile eby-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="eby-list-card">
      <div className="eby-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EbayStoreManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero eby-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">eBay Store Management</Pill>
              <h1>
                eBay Store Management Services for Sellers Tired of Guessing at Best Match
              </h1>
              <p className="lead">
                Listing management, item specifics, Promoted Listings, pricing strategy
                and seller performance — run as one managed channel by a team that reads
                the Cassini signals rather than folklore.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row eby-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
                  eBay audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="eby-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of assorted clothing in a resale store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="eby-hero-stats">
                {heroStats.map((s) => (
                  <div className="eby-hero-stat" key={s.label}>
                    <span className="eby-hero-stat-icon">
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
      <section className="section eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>eBay seller challenges we solve</h2>
            <p className="lead">
              eBay rewards listing completeness, competitive pricing and seller
              performance more than it rewards clever copy. Most struggling accounts are
              losing on one of those three.
            </p>
          </div>
          <div className="eby-prob-grid">
            {problems.map((p) => (
              <article className="eby-prob-card" key={p.title}>
                <span className="eby-tile eby-tile-orange eby-tile-lg">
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
      <section className="section section-soft eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our eBay services</h2>
            <p className="lead">
              Eight services covering the whole store. On eBay, listing completeness and
              seller performance gate everything else, so that is where the work starts.
            </p>
          </div>
          <div className="eby-services-grid">
            {services.map((s) => (
              <article className="eby-service-card" key={s.num}>
                <p className="eby-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="eby-closing">
            Running Amazon or Walmart too? Most of our clients do. See{" "}
            <Link href="/amazon-agency/">Amazon</Link>,{" "}
            <Link href="/walmart-marketplace-management/">Walmart</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On eBay much of it is listing maintenance,
              which is exactly the work that gets deferred first and costs most.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="eby-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service,
            applied to eBay Seller Hub.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing management &amp; catalog optimization</h2>
            <p className="lead">
              On eBay this is the whole game. Item specifics are a ranking input, a
              filter input and a buyer-confidence input at the same time, and most
              catalogs are half empty.
            </p>
          </div>
          <div className="eby-ops-grid">
            {catalogCards.map((c) => (
              <article className="eby-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <div className="eby-callout-card">
            <p>
              On the last four eBay accounts we took on, average item-specific
              completion was under 55%. Getting that to 95% is usually the single
              biggest visibility gain available.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>eBay SEO &amp; organic visibility</h2>
            <p className="lead">
              Best Match weighs relevance, listing quality, price competitiveness,
              sell-through history and seller performance. Optimising only the title
              addresses one of five.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="eby-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Promoted Listings &amp; paid growth</h2>
            <p className="lead">
              Standard and Advanced are different tools solving different problems.
              Running both at a default rate across the whole catalog is the most common
              way to donate margin.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="eby-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Listing content &amp; marketplace creative</h2>
            <p className="lead">
              eBay buyers scroll fast and mostly on mobile. Eight asset types below, in
              the order they usually move sell-through.
            </p>
          </div>
          <div className="eby-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="eby-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="eby-bullets-card">
            <div className="eby-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="eby-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section eby-page eby-navy">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything upstream.
              On eBay, price position and offer strategy sit inside conversion rather
              than beside it.
            </p>
          </div>
          <div className="eby-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="eby-journey-item">
                <h4 className="eby-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right eby-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="eby-conv-grid">
            {conversionCards.map((c) => (
              <article className="eby-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list eby-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="eby-callout-navy">
            <p>
              Watchers are the most under-used signal on eBay. An offer-to-watcher
              programme with sensible thresholds routinely converts stock that has been
              sitting for months.
            </p>
          </div>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">
              The monitoring layer. On eBay, seller performance affects both placement
              and fees, so this is commercial work rather than administrative work.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. How It Works — Process */}
      <section className="section section-soft eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our eBay growth process</h2>
            <p className="lead">
              Six steps. The audit covers the whole channel, because on eBay the
              constraint is frequently seller performance or item specifics rather than
              anything a marketer looks at first.
            </p>
          </div>
          <div className="eby-steps-grid">
            {steps.map((s) => (
              <article className="eby-step-card" key={s.num}>
                <p className="eby-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="eby-closing">
            Raising the promoted ad rate on a listing with incomplete item specifics is
            the most common expensive mistake on eBay. Fix the free lever first.
          </p>
        </div>
      </section>

      {/* 12. Fit — Services by Business Goal */}
      <section className="section eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-compass" center>
              Fit
            </Pill>
            <h2>eBay services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most accounts need two of
              these, not eight.
            </p>
          </div>
          <div className="eby-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`eby-compare-row${i % 2 === 1 ? " eby-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section section-soft eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for eBay</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence
              on any of them.
            </p>
          </div>
          <div className="eby-why-grid">
            {whyUs.map((w, i) => (
              <article className="eby-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Proof — Results / Case Studies */}
      <section className="section eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>eBay results &amp; case studies</h2>
            <p className="lead">
              Three accounts with the baseline, the work and the outcome. Full write-ups
              on the case studies page.
            </p>
          </div>
          <div className="eby-case-grid">
            {cases.map((c) => (
              <article className="eby-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="eby-case-sub">{c.sub}</p>
                <Image
                  className="eby-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="eby-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="eby-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="eby-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="eby-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="eby-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="eby-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="eby-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row eby-case-btns">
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

      {/* 15. FAQs */}
      <section className="section eby-page">
        <div className="container">
          <div className="eby-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>eBay FAQs</h2>
            <p className="lead">
              Eight questions that come up in most eBay conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft eby-page">
        <div className="container">
          <Pill icon="fa-solid fa-link" center>
            Related Services
          </Pill>
          <h2>Running eBay alongside other channels?</h2>
          <p className="lead">Catalog, pricing and stock decisions on eBay affect every other channel you sell through.</p>
          <div className="card-grid">
            <div className="card">
              <h3>
                <Link href="/marketplace-management-marketing/">Marketplace management services</Link>
              </h3>
              <p>One team coordinating accounts, listings, SEO and advertising across your marketplaces.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/google-shopping-agency/">Google Shopping agency</Link>
              </h3>
              <p>Product feeds and Shopping campaigns for the same catalog, outside the marketplace.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/amazon-virtual-assistant/">Amazon virtual assistant</Link>
              </h3>
              <p>Supervised day-to-day marketplace operations for sellers whose second channel is Amazon.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Final CTA */}
      <section className="section eby-page final-cta-blue eby-cta">
        <div className="container">
          <h2>Find out what your eBay store is leaving on the table</h2>
          <p className="lead">
            Book an eBay audit. We will review listings, item specifics, pricing,
            Promoted Listings, content and seller performance, and tell you which two
            things to fix first — whether or not you hire us.
          </p>
          <div className="btn-row eby-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
              eBay audit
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
