import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Walmart Marketplace Management Services | Dazzle Commerce",
  description:
    "Walmart marketplace management services and Walmart marketplace SEO: account operations, catalog, listing quality, Connect ads and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/walmart-marketplace-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/walmart-marketplace-management/",
    siteName: "Dazzle Commerce",
    title: "Walmart Marketplace Management Services | Dazzle Commerce",
    description:
      "Walmart marketplace management services and Walmart marketplace SEO: account operations, catalog, listing quality, Connect ads and growth.",
    modifiedTime: "2026-09-04T08:34:24-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Walmart Marketplace Management Services | Dazzle Commerce",
    description:
      "Walmart marketplace management services and Walmart marketplace SEO: account operations, catalog, listing quality, Connect ads and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Can we just copy our Amazon listings to Walmart?",
    a: "You can, and it is the single most common reason Walmart channels underperform. Title conventions, character limits, attribute schemas and the content that earns a good listing quality score are all different. Ingesting the Amazon feed gets you live; it does not get you visible. The rebuild is usually the highest-return work in the first ninety days.",
  },
  {
    q: "What is the listing quality score and does it really matter?",
    a: "It is Walmart’s composite measure of content completeness, offer competitiveness, ratings and post-purchase performance. It affects search placement and eligibility for some programmes. It is also the closest thing to a scoreboard a Walmart seller gets, and unlike most ranking factors you can see it and act on it directly.",
  },
  {
    q: "Should we use Walmart Fulfillment Services?",
    a: "It depends on your margins, your existing 3PL costs, your delivery speed without it, and how much the delivery badge is worth in your category. We model it rather than assume it. WFS often wins on visibility and conversion; it does not always win on contribution, and for some catalogs the answer is a split.",
  },
  {
    q: "Is Walmart Connect advertising worth it compared to Amazon?",
    a: "In most categories it is less competitive and cheaper per click, which makes it attractive for sellers who are being priced out of Amazon advertising. The inventory is smaller, so it will not replace Amazon volume, but the efficiency is frequently better and the structure discipline transfers directly.",
  },
  {
    q: "How long does it take to see results?",
    a: "Listing quality and catalog work show inside 30 to 60 days, because the score updates and visibility follows. Advertising restructures show in 30 days. Scorecard recovery depends on the metric window, typically 60 to 90 days. We will tell you which of these your account needs before you sign anything.",
  },
  {
    q: "Do you handle item setup and failed items?",
    a: "Yes. Item setup, spec-file work, failed-item diagnosis and variant group assembly are part of catalog management. On most accounts we take on there is a backlog of unpublished items nobody has worked through, and clearing it is usually free revenue.",
  },
  {
    q: "Can you manage Walmart alongside Amazon?",
    a: (
      <>
        Yes, and most of our clients do. One catalog strategy, one forecast and one
        team, with the channel differences respected rather than flattened. See{" "}
        <Link href="/amazon-agency/">our Amazon page</Link> or{" "}
        <Link href="/platforms/">all platforms</Link>.
      </>
    ),
  },
  {
    q: "Who owns the Seller Center and advertising accounts?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you.",
  },
  {
    q: "What does Walmart marketplace SEO involve?",
    a: "Keyword research from Walmart search behaviour rather than Amazon terms, titles and attributes that match the category taxonomy, complete item specifics, and the listing quality signals Walmart scores — content completeness, imagery, price competitiveness and delivery speed. It sits inside our Walmart marketplace management services because visibility, offer and fulfilment move together.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-boxes-stacked", value: "94", label: "Listing quality score" },
  { icon: "fa-solid fa-chart-line", value: "+2.4x", label: "Marketplace revenue" },
  { icon: "fa-solid fa-chart-column", value: "3.8x", label: "Advertising ROAS" },
  { icon: "fa-solid fa-truck-fast", value: "99.1%", label: "On-time delivery" },
];

const heroChecks = [
  "Listing quality score treated as the ranking lever it actually is",
  "Walmart Connect advertising structured against margin, not just against ROAS",
  "Seller performance standards monitored weekly, not after a scorecard warning",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-clipboard-check",
    title: "Low listing quality score",
    body: "Missing attributes, short titles and no rich media. The score is a ranking input and most sellers never look at it.",
  },
  {
    icon: "fa-solid fa-copy",
    title: "Amazon content pasted across",
    body: "Titles built to Amazon conventions and character limits, which read badly and rank badly on Walmart.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Losing the Buy Box on price",
    body: "Walmart is more price-sensitive in its algorithm than sellers expect, and repricing rules were never adapted.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Missing delivery standards",
    body: "On-time delivery and cancellation rates below standard, quietly suppressing visibility across the whole catalog.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Walmart Connect left on autopilot",
    body: "One automatic campaign, no manual coverage on head terms, and search-term data nobody reviews.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog and item setup problems",
    body: "Failed items, unpublished SKUs and variant groups that never assembled properly after upload.",
  },
  {
    icon: "fa-solid fa-image",
    title: "Thin content and no rich media",
    body: "A single image, no comparison content and no video, against competitors who have all three.",
  },
  {
    icon: "fa-solid fa-truck-ramp-box",
    title: "WFS decisions made on instinct",
    body: "Walmart Fulfillment Services adopted or avoided without modelling the fee, delivery-speed and visibility effects.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "No review velocity",
    body: "Reviews imported nowhere and requested never, so new items launch into a category where everyone else has social proof.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of channel profitability",
    body: "Referral fees, WFS charges, returns and shipping living outside the reporting, so nobody knows what the channel earns.",
  },
  {
    icon: "fa-solid fa-triangle-exclamation",
    title: "Scorecard surprises",
    body: "Seller performance warnings discovered after visibility drops rather than when the metric started drifting.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Treated as an afterthought",
    body: "One person managing Walmart alongside their real job, so it gets attention only when something breaks.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Walmart Account Management",
    href: "/ecommerce-management/",
    body: "Seller Center operations, item setup, pricing and the weekly rhythm that keeps the channel healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Item setup, attributes, variant groups and catalog hygiene at scale.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Walmart Marketplace SEO",
    href: "/ecommerce-seo/",
    body: "Keyword research and organic visibility built around Walmart search behaviour and listing quality scoring.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Walmart Connect Advertising",
    href: "/ecommerce-ppc/",
    body: "Sponsored Products, Sponsored Brands and Display — structure, targeting, bids and search-term discipline.",
  },
  {
    num: "05",
    icon: "fa-solid fa-camera",
    title: "Content & Rich Media",
    href: "/ecommerce-creative-content/",
    body: "Imagery, enhanced content, comparison graphics and video produced for Walmart’s templates.",
  },
  {
    num: "06",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, offer presentation and the levers that actually move Walmart conversion rate.",
  },
  {
    num: "07",
    icon: "fa-solid fa-truck-ramp-box",
    title: "Fulfillment & WFS Strategy",
    body: "WFS versus seller-fulfilled modelling, delivery speed badges and inventory placement.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Channel profitability, Walmart Luminate where available, and the scaling decisions that follow.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Product Discovery",
    items: [
      "Keyword research from Walmart search behaviour",
      "Competitor research across the category",
      "Category and taxonomy analysis",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to Walmart conventions, not Amazon ones",
      "Key features written for the shopper and the score",
      "Descriptions and rich media modules",
      "Product attributes completed to category spec",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Categories and product taxonomy placement",
      "Variant groups assembled and repaired",
      "Product data, spec files and feed hygiene",
      "Catalog organization across the item estate",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Listing quality score tracked item by item",
      "Search visibility by keyword and item",
      "Conversion rate by item and traffic source",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Center account management — users, settings and notifications",
    "Item setup, updates and failed-item resolution across the catalog",
    "Pricing and promotions — rollbacks, clearance and repricing rules",
  ],
  [
    "Storefront and brand page management where the brand is eligible",
    "Operational monitoring — unpublished items, price parity flags, item errors",
    "Inventory coordination across seller-fulfilled and WFS",
  ],
  [
    "Marketplace compliance — category, content and prohibited-item requirements",
    "Performance reporting on sales, ad spend, Buy Box share and scorecard metrics",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Marketplace keyword research from Walmart search and category data",
    "Listing keyword optimization across title, features and description",
    "Product titles built for Walmart conventions and mobile truncation",
  ],
  [
    "Attribute completeness, which feeds both relevance and filtering",
    "Category and taxonomy relevance",
    "Content depth, rich media and the listing quality score",
  ],
  [
    "Organic ranking analysis by keyword and item over time",
    "Competitor visibility and price-position tracking",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored Products — automatic and manual campaigns run deliberately, not by default",
    "Sponsored Brands and brand keyword defence",
    "Sponsored Display and onsite display placements where eligible",
  ],
  [
    "Campaign structure built so performance is readable by item and intent",
    "Keyword and item targeting, including conquesting placements",
    "Bid and placement optimization including search carousel and buy box positions",
  ],
  [
    "Budget management across campaigns, items and seasonality",
    "Search-term analysis and negative keyword discipline, run weekly",
    "Advertising performance measured against total channel contribution",
  ],
];

const healthLists: string[][] = [
  [
    "Seller scorecard monitoring — on-time delivery, cancellation and defect rates",
    "Listing status — unpublished, failed and suppressed items",
    "Catalog issues — item errors, spec failures and duplicate items",
  ],
  [
    "Inventory and availability monitoring across WFS and seller-fulfilled",
    "Order performance, shipping accuracy and tracking upload compliance",
    "Pricing monitoring including price parity and Buy Box share",
  ],
  [
    "Returns and customer-service metrics tracked to target, not to threshold",
    "Policy and compliance awareness across category requirements",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/walmart-tile-main.webp",
    alt: "A close product shot of a games controller",
    title: "Main product image",
  },
  {
    img: "/images/walmart-tile-infographics.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Feature infographics",
  },
  {
    img: "/images/walmart-tile-lifestyle.webp",
    alt: "A styled interior detail",
    title: "Lifestyle images",
  },
  {
    img: "/images/walmart-tile-comparison.webp",
    alt: "A laptop being used for design work",
    title: "Comparison graphics",
  },
  {
    img: "/images/walmart-tile-video.webp",
    alt: "A camera on a tripod in front of a window",
    title: "Product video",
  },
  {
    img: "/images/walmart-tile-richmedia.webp",
    alt: "A designer reviewing work on screen",
    title: "Rich media modules",
  },
  {
    img: "/images/walmart-tile-brandpage.webp",
    alt: "A large monitor on a wooden studio desk",
    title: "Brand page creative",
  },
  {
    img: "/images/walmart-tile-seasonal.webp",
    alt: "A flat screen monitor in a design workspace",
    title: "Seasonal & promo assets",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery shot to Walmart image standards and thumbnail legibility",
    "Infographics answering the questions the reviews keep raising",
    "Lifestyle images establishing scale, context and use case",
    "Listing copy written for Walmart conventions and the quality score",
  ],
  [
    "Comparison graphics for variant and bundle decisions",
    "Video for the gallery and for Sponsored Brands placements",
    "Rich media modules built as a sequence rather than a set of banners",
    "Brand page creative maintained seasonally rather than once at launch",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Product engagement", "Purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Product positioning against the category set",
      "Titles and content aligned to buying intent",
      "Variant and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Imagery sequence and thumbnail legibility",
      "Rich media structure and scroll depth",
      "Offer presentation and delivery-speed badging",
    ],
  },
  {
    title: "Price & Trust",
    items: [
      "Pricing strategy against Buy Box and price-parity rules",
      "Reviews and ratings strategy within platform rules",
      "Returns and delivery promise presentation",
    ],
  },
  {
    title: "Alignment",
    items: [
      "Advertising-to-listing alignment by keyword and item",
      "Listing quality score remediation",
      "Conversion rate tracked by item and traffic source",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account, catalog, listing quality, SEO, advertising, content, fulfillment and scorecard reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and price-position research, plus a profitability model with referral fees, WFS charges and returns in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, named owners, target metrics and the sequence work will run in.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Catalog, listing quality and content first, so advertising spends against items that can rank and convert.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Walmart Connect restructure, targeting and bid work, with search-term discipline run weekly.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Scorecard and performance monitoring, then scaling into what proved out — more items, WFS expansion, or more marketplaces.",
  },
];

const fitRows = [
  {
    goal: "Launch on Walmart",
    fit: "Account setup, item ingestion, category approval, variant structure and a launch plan with a quality-score target.",
  },
  {
    goal: "Improve product visibility",
    fit: "Walmart SEO — keyword research, listing optimization and listing quality score remediation.",
  },
  {
    goal: "Increase sales",
    fit: "SEO plus Walmart Connect plus listing optimization, sequenced so ad spend lands on items that convert.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Walmart Connect optimization — campaign restructure, search-term discipline, bid and placement work.",
  },
  {
    goal: "Improve conversion",
    fit: "Listing content and rich media — imagery, infographics, video and comparison content.",
  },
  {
    goal: "Manage a large catalog",
    fit: "Catalog management — item setup, variant repair, attribute completion and spec-file hygiene.",
  },
  {
    goal: "Fix seller performance",
    fit: "Operations — delivery standards, cancellation rate, tracking compliance and scorecard recovery.",
  },
  {
    goal: "Scale marketplace revenue",
    fit: "Integrated marketplace strategy across Walmart, Amazon and the other channels on one forecast.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  {
    icon: "fa-solid fa-layer-group",
    title: "Management + Marketing Under One Team",
    items: [],
  },
  { icon: "fa-solid fa-clipboard-check", title: "We Manage the Score", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  {
    icon: "fa-solid fa-images",
    title: "Content and Advertising Integrated",
    items: [],
  },
  { icon: "fa-solid fa-arrows-rotate", title: "Ongoing Optimization", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-globe", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = [
  "Marketplaces are their own discipline. Walmart is its own discipline again, and we do not treat it as Amazon with a different logo.",
  "Catalog, listing quality, content and advertising in one place, so the fix and the campaign change land in the same week.",
  "Listing quality and seller scorecard are tracked as primary metrics, not as compliance chores mentioned in a footnote.",
  "Search-term reports, item-level conversion and price-position data drive decisions rather than category folklore.",
  "The creative team sees the search-term data. The ads team sees the conversion data. That is the whole point.",
  "Weekly cycles on search terms, listings and scorecard rather than a quarterly review that finds problems late.",
  "Contribution after referral fees, WFS charges, returns and COGS — a less flattering number and a more useful one.",
  "Walmart alongside Amazon, eBay, Etsy and the regional marketplaces, on one catalog strategy and one forecast.",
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
    sub: "Walmart US — kitchenware, 800 items",
    img: "/images/walmart-case-kitchenary.webp",
    alt: "Cooking pots on a gas hob",
    gallery: "Kitchenary listing imagery",
    challenge:
      "Catalog ingested from the Amazon feed. Average listing quality score of 61, with 140 items unpublished and nobody watching.",
    services: "Account management, catalog, Walmart SEO and content.",
    strategy:
      "Treat listing quality as the ranking lever it is, and rebuild the catalog to Walmart conventions rather than Amazon ones.",
    result:
      "Average quality score to 94, all items published, and marketplace revenue up 2.4x over eleven months.",
    metrics: [
      { value: "94", label: "Quality score" },
      { value: "2.4x", label: "Revenue" },
      { value: "140", label: "Items recovered" },
    ],
  },
  {
    name: "VAC Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Walmart US — appliances & parts",
    img: "/images/walmart-case-vac.webp",
    alt: "A labelled bottle photographed against a plain backdrop",
    gallery: "VAC campaign creative",
    challenge:
      "One automatic Walmart Connect campaign spending across 600 items with no manual coverage and no negatives.",
    services: "Walmart Connect advertising, analytics and account management.",
    strategy:
      "Rebuild the campaign architecture by margin band, then let the search-term data decide what deserves manual coverage.",
    result:
      "ROAS from 1.9x to 3.8x, wasted spend down 44%, and the freed budget moved onto the top forty items.",
    metrics: [
      { value: "3.8x", label: "ROAS" },
      { value: "-44%", label: "Wasted spend" },
      { value: "+28%", label: "Ad revenue" },
    ],
  },
  {
    name: "Harvest Table",
    sub: "Walmart US — food & pantry",
    img: "/images/walmart-case-harvest.webp",
    alt: "Stacked plastic stock crates",
    gallery: "Harvest Table fulfillment",
    challenge:
      "On-time delivery at 91% against a 95% standard, suppressing visibility across the whole catalog regardless of listing work.",
    services: "Operations, fulfillment strategy and account management.",
    strategy:
      "Fix the scorecard before spending anything on visibility, then model WFS against seller-fulfilled properly.",
    result:
      "On-time delivery to 99.1%, cancellation rate under 0.4%, and organic impressions up 3.2x with no listing changes at all.",
    metrics: [
      { value: "99.1%", label: "On-time" },
      { value: "3.2x", label: "Impressions" },
      { value: "0.4%", label: "Cancellations" },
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
    <div className="wlm-card-head">
      <span className="wlm-tile wlm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wlm-list-card">
      <div className="wlm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WalmartMarketplaceManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wlm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Walmart Marketplace</Pill>
              <h1>
                Walmart Marketplace Management for Sellers Who Want the Second Channel to
                Work
              </h1>
              <p className="lead">
                Account operations, catalog, listing quality, Walmart Connect advertising,
                content and analytics — run as one managed channel rather than a copy of
                your Amazon feed. Walmart Marketplace management services, owned end to end
                by one team.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wlm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Walmart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wlm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/walmart-hero.webp"
                  alt="Retail store aisle with fully stocked shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wlm-hero-stats">
                {heroStats.map((s) => (
                  <div className="wlm-hero-stat" key={s.label}>
                    <span className="wlm-hero-stat-icon">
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
      <section className="section wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Walmart seller challenges we solve</h2>
            <p className="lead">
              Walmart rewards different things than Amazon does, and most sellers arrive
              having copied an Amazon playbook that does not transfer. If you are still
              deciding whether to sell on Walmart at all, the honest test is whether you
              can hit the delivery speed and listing quality thresholds — the demand is
              there, but Walmart marketplace third-party sellers are ranked on seller
              performance in a way Amazon sellers are not.
            </p>
          </div>
          <div className="wlm-prob-grid">
            {problems.map((p) => (
              <article className="wlm-prob-card" key={p.title}>
                <span className="wlm-tile wlm-tile-orange wlm-tile-lg">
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
      <section className="section section-soft wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-globe" center>
              What We Do
            </Pill>
            <h2>Our Walmart Marketplace management services</h2>
            <p className="lead">
              Eight services covering the whole channel. On Walmart, listing quality and
              seller performance gate everything else, so that is where we start — and
              the Walmart Marketplace services below can be taken individually or as the
              full channel.
            </p>
          </div>
          <div className="wlm-services-grid">
            {services.map((s) => (
              <article className="wlm-service-card" key={s.num}>
                <p className="wlm-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wlm-closing">
            Selling on Amazon too? Most of our clients run both. See our{" "}
            <Link href="/amazon-agency/">Amazon agency</Link> page, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On Walmart it is more consequential than on
              most marketplaces, because seller performance directly suppresses
              visibility. Walmart seller management is mostly this: the unglamorous
              weekly rhythm nobody notices until it stops.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wlm-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service,
            applied to Walmart Seller Center.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              Walmart scores every listing on content quality and uses it as a ranking
              and eligibility input. That score is the most direct lever available to a
              seller.
            </p>
          </div>
          <div className="wlm-ops-grid">
            {catalogCards.map((c) => (
              <article className="wlm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wlm-closing">
            Listing quality score is the closest thing Walmart gives sellers to a
            scoreboard. We treat it as one.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Walmart marketplace SEO &amp; organic visibility</h2>
            <p className="lead">
              Organic placement on Walmart is driven by relevance, listing quality, price
              competitiveness and fulfillment speed together. Optimising only for
              keywords misses most of it.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wlm-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Walmart Connect advertising &amp; paid growth</h2>
            <p className="lead">
              Walmart Connect is less crowded than Amazon advertising and frequently
              cheaper per click, which makes structure discipline more valuable, not
              less. Hiring a Walmart advertising agency that treats Connect as a
              smaller Amazon is how that advantage gets spent.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wlm-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">
              Walmart’s rich media modules are underused by most sellers, which makes
              them a cheap differentiator in a lot of categories.
            </p>
          </div>
          <div className="wlm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wlm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wlm-bullets-card">
            <div className="wlm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wlm-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wlm-page wlm-navy">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything upstream of
              it. On Walmart, price and delivery speed sit inside conversion rather than
              beside it.
            </p>
          </div>
          <div className="wlm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wlm-journey-item">
                <h4 className="wlm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right wlm-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wlm-conv-grid">
            {conversionCards.map((c) => (
              <article className="wlm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wlm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wlm-closing wlm-closing-navy">
            Walmart weights price competitiveness and delivery speed heavily. Optimising
            content while ignoring those two is the most common wasted effort on this
            channel.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">
              The monitoring layer. On Walmart, seller performance standards suppress
              visibility across the whole catalog, so this is not administrative work.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. How It Works — Process */}
      <section className="section section-soft wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Walmart growth process</h2>
            <p className="lead">
              Six steps. The audit covers the whole channel, because on Walmart the
              constraint is often seller performance rather than anything a marketer
              would look at first.
            </p>
          </div>
          <div className="wlm-steps-grid">
            {steps.map((s) => (
              <article className="wlm-step-card" key={s.num}>
                <p className="wlm-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wlm-closing">
            Fixing advertising before listing quality is the most common expensive
            mistake on Walmart, because low-quality listings are capped on visibility
            no matter what you bid.
          </p>
        </div>
      </section>

      {/* 12. Fit — Services by Business Goal */}
      <section className="section wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-compass" center>
              Fit
            </Pill>
            <h2>Walmart services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most accounts need two of
              these, not eight.
            </p>
          </div>
          <div className="wlm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`wlm-compare-row${i % 2 === 1 ? " wlm-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section section-soft wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Walmart Marketplace</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence
              on any of them.
            </p>
          </div>
          <div className="wlm-why-grid">
            {whyUs.map((w, i) => (
              <article className="wlm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Proof — Results / Case Studies */}
      <section className="section wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Walmart results &amp; case studies</h2>
            <p className="lead">
              Three accounts with the baseline, the work and the outcome. Full write-ups
              on the case studies page.
            </p>
          </div>
          <div className="wlm-case-grid">
            {cases.map((c) => (
              <article className="wlm-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="wlm-case-sub">{c.sub}</p>
                <Image
                  className="wlm-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="wlm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wlm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wlm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wlm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wlm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wlm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wlm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wlm-case-btns">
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
      <section className="section wlm-page">
        <div className="container">
          <div className="wlm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Walmart Marketplace FAQs</h2>
            <p className="lead">
              Nine questions that come up in most Walmart conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft wlm-page">
        <div className="container">
          <Pill icon="fa-solid fa-link" center>
            Related Services
          </Pill>
          <h2>Selling on more than one marketplace?</h2>
          <p className="lead">Most Walmart sellers run Amazon alongside it. The catalog work should be coordinated, even though each marketplace ranks listings differently.</p>
          <div className="card-grid">
            <div className="card">
              <h3>
                <Link href="/amazon-seo-services/">Amazon SEO services</Link>
              </h3>
              <p>Amazon keyword research and listing copy, kept separate from your Walmart content rather than copied across.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/amazon-listing-optimization/">Amazon listing optimization</Link>
              </h3>
              <p>Titles, bullets, imagery and A+ content for the Amazon side of the same catalog.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/marketplace-management-marketing/">Marketplace management services</Link>
              </h3>
              <p>One team running account operations, listings, SEO and advertising across the marketplaces you sell on.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Final CTA */}
      <section className="section wlm-page final-cta-blue wlm-cta">
        <div className="container">
          <h2>Find out what your Walmart channel is actually capable of</h2>
          <p className="lead">
            Book a Walmart audit. We will review account health, catalog, listing
            quality, organic visibility, Walmart Connect, content and profitability,
            and tell you which two things to fix first — whether or not you hire us.
          </p>
          <div className="btn-row wlm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              Walmart audit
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
