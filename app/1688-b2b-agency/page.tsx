import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "1688 Agency | Supplier Store & Wholesale Management",
  description:
    "1688.com agency: supplier storefront management, wholesale catalog and tiered pricing, search visibility, Wangxiaobao advertising and inquiry handling.",
  alternates: { canonical: "https://dazzlecommerce.com/1688-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/1688-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "1688 Agency | Supplier Store & Wholesale Management",
    description:
      "1688.com agency: supplier storefront management, wholesale catalog and tiered pricing, search visibility, Wangxiaobao advertising and inquiry handling.",
    modifiedTime: "2026-09-04T08:36:28-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "1688 Agency | Supplier Store & Wholesale Management",
    description:
      "1688.com agency: supplier storefront management, wholesale catalog and tiered pricing, search visibility, Wangxiaobao advertising and inquiry handling.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "What is 1688 and how is it different from Alibaba.com?",
    a: "They are both Alibaba Group marketplaces, but they serve opposite ends of the same trade. 1688.com is the domestic Chinese wholesale marketplace — Chinese suppliers selling to Chinese buyers, in Chinese, priced in RMB, with domestic logistics. Alibaba.com is the export platform, aimed at international buyers, in English, with export documentation and freight built into the process. Suppliers frequently run both, but the listings, pricing, content and buyer expectations are genuinely different on each.",
  },
  {
    q: "Can we sell on 1688 as a foreign company?",
    a: "It is considerably harder than Alibaba.com. A domestic Chinese business entity, a Chinese bank account and Chinese-language operations are effectively required for a full supplier account, and Chengxintong verification assumes a domestic registration. Many overseas brands work through a Chinese entity, a partner or an agent instead. We will assess your situation honestly before recommending it — for some clients the right answer is Alibaba.com or Made-in-China rather than 1688.",
  },
  {
    q: "Do you help with sourcing from 1688 as well as selling on it?",
    a: "Yes. A lot of the brands we work with use 1688 as a supply source rather than a sales channel — finding manufacturers, comparing price ladders, arranging samples and coordinating consolidation and freight. That is a different engagement from supplier-side management, and we scope it separately. Tell us which side of the marketplace you are on and we will price accordingly.",
  },
  {
    q: "How important is Wangwang response time?",
    a: "It is the single most important operational metric on the platform. Chinese buyers message several suppliers at once and start shortlisting from whoever replies first with real information. Minutes matter, and response rate is also a visibility input, so slow replies cost you twice. We normally staff coverage against Chinese business hours before touching anything else.",
  },
  {
    q: "How should tiered pricing be structured?",
    a: "From your production economics, then designed to move buyers up rather than to reward them for staying small. A ladder with breaks at 50, 200 and 1,000 units gives a buyer a reason to increase the order; a single price gives them a reason to negotiate. We model it per product line and present it visually on the listing so buyers self-qualify before they message you.",
  },
  {
    q: "Is one-piece dropshipping worth enabling?",
    a: "Often, yes — if the packaging and margin support it. Yijian daifa buyers look small and unprofitable individually, but a meaningful share of them become regional distributors within a year, and they cost almost nothing to acquire once the listing exists. We model it rather than assume it, and it usually runs as a separate listing rather than a discount on the main one.",
  },
  {
    q: "Do we need Chengxintong membership?",
    a: "For a serious supplier account, effectively yes. It carries the verification and transaction history that domestic buyers use to filter out risk, and without it you are competing on price alone against suppliers who have it. We look at your actual search competition and pipeline before recommending a tier, rather than treating the upgrade as automatic.",
  },
  {
    q: "Who owns the 1688 account?",
    a: "You do, always. We work under our own sub-account permissions inside your account. If the relationship ends, we remove our access and everything — storefront, catalog, content, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-file-signature", value: "+2.9x", label: "Qualified inquiries" },
  { icon: "fa-solid fa-clock", value: "<30m", label: "Wangwang response" },
  { icon: "fa-solid fa-repeat", value: "+38%", label: "Repeat order rate" },
  { icon: "fa-solid fa-chart-column", value: "3.4x", label: "Ad-sourced leads" },
];

const heroChecks = [
  "Measured on qualified inquiries and repeat wholesale orders, not on page views",
  "Wangwang response handled inside the window Chinese buyers actually judge you on",
  "Tiered pricing and MOQ set from production economics rather than copied from a competitor",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Run like a retail listing",
    body: "Consumer product pages uploaded to a marketplace where buyers are comparing factories, MOQs and tier pricing.",
  },
  {
    icon: "fa-solid fa-comments",
    title: "Wangwang left unanswered",
    body: "Buyers messaging six suppliers at once and hearing back from four before you open the client.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "No tiered pricing logic",
    body: "A single unit price where buyers expect price breaks at 50, 200 and 1,000 units, so nobody engages.",
  },
  {
    icon: "fa-solid fa-id-badge",
    title: "No Chengxintong credibility",
    body: "No verified membership, no transaction history and no trade assurance, so serious buyers never shortlist you.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Listings written in translated English",
    body: "Machine-translated titles and descriptions that read wrong to domestic buyers and match no real search behaviour.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete product attributes",
    body: "Category fields left blank, so products never appear in the filtered search domestic buyers rely on.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-minus",
    title: "Invisible in 1688 search",
    body: "Keyword coverage built from how you describe the product rather than how a Chinese purchasing agent searches for it.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Wangxiaobao spent blind",
    body: "Budget on broad category terms generating inquiries from buyers well below your minimum order.",
  },
  {
    icon: "fa-solid fa-truck-ramp-box",
    title: "No one-piece dropship option",
    body: "Ignoring the yijian daifa buyers who become your highest-volume repeat accounts a year later.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Slow sample turnaround",
    body: "Sample requests treated as an interruption rather than the first step of a wholesale relationship.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No pipeline visibility",
    body: "Traffic reported, with no view of inquiries, samples, first orders or repeat rate.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Owned by nobody",
    body: "The account treated as an admin task rather than a sales channel, so response times and listing quality drift.",
  },
];

type ServiceCard = {
  num: string;
  icon: string;
  title: string;
  href?: string;
  body: string;
};

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Supplier Account Management",
    href: "/ecommerce-management/",
    body: "Day-to-day account operations, storefront upkeep, membership status and the weekly rhythm behind them.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Wholesale Catalog Management",
    body: "Product creation, attributes, MOQ and tiered price-break structure across the full range.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "1688 Search Visibility",
    href: "/ecommerce-seo/",
    body: "Keyword research from domestic purchasing behaviour, plus listing and attribute optimization.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Wangxiaobao Advertising",
    href: "/ecommerce-ppc/",
    body: "Keyword advertising structured by product line, buyer intent and the order sizes you can serve.",
  },
  {
    num: "05",
    icon: "fa-solid fa-comments-dollar",
    title: "Inquiry & Wangwang Management",
    body: "Response coverage, quotation templates, sample handling and follow-up cadence.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Product & Factory Content",
    href: "/ecommerce-creative-content/",
    body: "Product photography, specification graphics, factory imagery and storefront creative.",
  },
  {
    num: "07",
    icon: "fa-solid fa-truck-fast",
    title: "Dropship & Distribution Setup",
    body: "One-piece dropshipping configuration and the distributor programme built around it.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & B2B Performance",
    href: "/ecommerce-marketing/",
    body: "Business Advisor analysis, inquiry-to-order tracking and cost per qualified lead by product line.",
  },
];

type OpsCard = { icon: string; title: string; items: (string | ReactNode)[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Buyer Research",
    items: [
      "Domestic keyword research per product line",
      "Competitor supplier and price-ladder benchmarking",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to how purchasing agents actually search",
      "Full specification tables in native Chinese",
      "Customisation, OEM and ODM capability stated clearly",
      "Certification and compliance detail per product",
    ],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Commercial Structure",
    items: [
      "MOQ set from real production economics",
      "Tiered price breaks structured to move order sizes up",
      "Sample policy, lead times and packaging detail",
      "One-piece dropshipping enabled where it fits",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Information completeness tracked product by product",
      "Search visibility by keyword and product line",
      "Inquiry rate per product rather than conversion rate",
      "Continuous updates on a documented cycle",
    ],
  },
];

const profileLists: string[][] = [
  [
    "Company profile build-out — capability, scale, history and specialisation",
    "Chengxintong membership status maintained and presented properly",
    "Certifications, test reports and compliance documentation surfaced where buyers look",
  ],
  [
    "Factory, production line and quality-control imagery kept current",
    "Storefront layout, product grouping and featured product selection",
    "Company introduction written for a domestic purchasing audience",
  ],
  [
    "Trade capability detail — capacity, lead times, sample policy and terms",
    "Membership tier and showcase allocation reviewed against search competition",
    "Response rate, transaction history and rating monitored as credibility signals",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from domestic purchasing search behaviour",
    "Product title optimization within character limits and for scan-reading",
    "Attribute completeness, which drives the filtered search buyers rely on",
  ],
  [
    "Category placement and product grouping",
    "Specification depth as a relevance and quality input",
    "Price competitiveness and tier structure as ranking evidence",
  ],
  [
    "Supplier credibility inputs — membership, history and response rate",
    "Competitor supplier visibility and positioning analysis",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Keyword advertising structured by product line and buyer intent",
    "Showcase and featured placement allocated to products that convert to inquiries",
    "Negative and exclusion discipline against sub-MOQ and out-of-scope terms",
  ],
  [
    "Bid management by keyword competitiveness and lead value",
    "Budget weighted toward the buyer types you can serve profitably",
    "Landing product selection so the ad and the price ladder match intent",
  ],
  [
    "Search-term analysis reviewed weekly against inquiry quality, not click volume",
    "Advertising measured on cost per qualified inquiry and cost per won account",
    "Interaction between paid placement and organic visibility managed deliberately",
  ],
];

const journeyLabels = [
  "Visibility",
  "Wangwang inquiry",
  "Sample order",
  "First wholesale order",
  "Repeat account",
];

type PipelineCard = { title: string; items: string[] };

const pipelineCards: PipelineCard[] = [
  {
    title: "Response Coverage",
    items: [
      "Wangwang staffed against Chinese business hours",
      "First-reply templates that answer rather than greet",
      "Response rate protected because it feeds visibility",
    ],
  },
  {
    title: "Quotation Quality",
    items: [
      "Structured quotes with tier pricing and lead times",
      "Sample terms, packaging and shipping stated up front",
      "Capability evidence attached rather than promised",
    ],
  },
  {
    title: "Sample to First Order",
    items: [
      "Sample turnaround treated as a sales step, not a cost",
      "Defined follow-up cadence after a sample ships",
      "Objection handling on price, MOQ and lead time",
    ],
  },
  {
    title: "Account Development",
    items: [
      "Every inquiry tracked through to order and outcome",
      "Repeat-order prompts and distributor conversion",
      "Win and loss reasons recorded and fed back into listings",
    ],
  },
];

type ContentTile = { img: string; alt: string; title: string };

const contentTiles: ContentTile[] = [
  {
    img: "/images/1688-tile-main.webp",
    alt: "A simple bowl photographed on a white background",
    title: "Main product image",
  },
  {
    img: "/images/1688-tile-spec.webp",
    alt: "Design books open beside a tablet and stylus",
    title: "Specification graphics",
  },
  {
    img: "/images/1688-tile-ladder.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Price ladder graphics",
  },
  {
    img: "/images/1688-tile-factory.webp",
    alt: "Craftspeople assembling in a workshop",
    title: "Factory & production imagery",
  },
  {
    img: "/images/1688-tile-quality.webp",
    alt: "Inspecting factory machinery",
    title: "Quality control imagery",
  },
  {
    img: "/images/1688-tile-cert.webp",
    alt: "A worker in protective workwear on the factory floor",
    title: "Certification presentation",
  },
  {
    img: "/images/1688-tile-packaging.webp",
    alt: "A warehouse of boxes and pallets",
    title: "Packaging & carton visuals",
  },
  {
    img: "/images/1688-tile-banner.webp",
    alt: "A laptop being used for design work",
    title: "Storefront banner set",
  },
];

const contentLists: string[][] = [
  [
    "Product imagery that shows construction and finish rather than lifestyle context",
    "Specification graphics answering the purchasing agent’s questions, not the shopper’s",
    "Price ladder and MOQ presented visually so buyers self-qualify before messaging",
    "Factory, production line and capacity imagery as capability evidence",
  ],
  [
    "Quality control and testing documentation presented visibly",
    "Certifications surfaced where domestic buyers actually look for them",
    "Packaging, carton and pallet detail for logistics-minded buyers",
    "Storefront content written for a domestic purchasing audience, not translated",
  ],
];

const buyerSteps = [
  "Segment choice",
  "Price ladder",
  "Content fit",
  "Acquisition",
  "Sample cycle",
  "Repeat account",
];

const buyersCards: OpsCard[] = [
  {
    icon: "fa-solid fa-users-viewfinder",
    title: "Buyer Segmentation",
    items: [
      "Retail resellers and one-piece dropshippers as a volume entry point",
      "Regional distributors and wholesalers as the repeat-revenue core",
      "Factories and OEM buyers sourcing components or white-label stock",
    ],
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing Architecture",
    items: [
      "Tier breaks placed where they move buyers up rather than reward them for staying small",
      "MOQ set per segment rather than one number across the catalog",
      "Sample and trial pricing designed to open accounts, not to break even",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Dropship & Distribution",
    items: [
      "One-piece dropshipping configured properly where the margin supports it",
      "Distributor terms, protected pricing and territory considerations",
      "Fulfilment and packaging expectations set per buyer type",
    ],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Cross-Border Buyers",
    items: [
      "Overseas sellers sourcing stock for Amazon, Shopee and their own stores",
      "Export documentation, consolidation and freight-forwarder coordination",
      <>
        The bridge to <Link href="/alibaba-b2b-agency/">Alibaba.com</Link> where
        international buyers belong
      </>,
    ],
  },
];

const healthLists: string[][] = [
  [
    "Wangwang response rate and response time monitored against platform expectations",
    "Inquiry volume and quality tracked by product line and buyer segment",
    "Sample requests, conversion to first order and time between the two",
  ],
  [
    "Repeat order rate and account value over time",
    "Product information completeness and listing status monitoring",
    "Search visibility and keyword position tracking by product line",
  ],
  [
    "Advertising performance measured on cost per qualified inquiry",
    "Buyer ratings, dispute rate and transaction history",
    "Pipeline reporting by stage rather than a traffic dashboard",
  ],
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Storefront, membership status, catalog, price ladder, search visibility, advertising, response times and inquiry-to-order conversion reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Domestic keyword research, competitor price-ladder benchmarking, and buyer-segment analysis against what you can actually produce and ship.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan covering storefront, catalog, pricing architecture, search, advertising and inquiry handling, with named owners and stage targets.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Storefront, catalog and price ladder first, because advertising into a thin profile produces inquiries that go nowhere.",
  },
  {
    num: "05",
    title: "Advertise & Acquire",
    body: "Wangxiaobao structured by product line and buyer intent, with response coverage staffed before the spend starts.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Pipeline monitored weekly by stage, then scaling — more product lines, a distributor programme, or a higher membership tier where the numbers justify it.",
  },
];

const fitRows = [
  {
    goal: "Launch on 1688",
    fit: "Account setup, storefront build, catalog upload, MOQ and tier structure, and a launch plan.",
  },
  {
    goal: "Get found by buyers",
    fit: "Search visibility — domestic keyword research, listing and attribute optimization.",
  },
  {
    goal: "Generate more inquiries",
    fit: "Search visibility plus Wangxiaobao advertising plus response coverage.",
  },
  {
    goal: "Improve inquiry quality",
    fit: "Pricing and MOQ architecture so the buyers who message you are ones you can serve.",
  },
  {
    goal: "Convert more samples to orders",
    fit: "Inquiry management — quotation structure, sample handling and follow-up cadence.",
  },
  {
    goal: "Build a distributor base",
    fit: "Buyer segmentation, distributor terms and the repeat-account programme behind them.",
  },
  {
    goal: "Add one-piece dropshipping",
    fit: "Dropship configuration, packaging standards and the margin model behind it.",
  },
  {
    goal: "Scale wholesale revenue",
    fit: "Integrated B2B strategy across storefront, catalog, search, ads and pipeline.",
  },
];

type WhyCard = { icon: string; title: string; body: ReactNode };

const whyUs: WhyCard[] = [
  {
    icon: "fa-solid fa-handshake",
    title: "B2B Funnel Expertise",
    body: "We manage this as a lead pipeline — visibility, inquiry, sample, first order, repeat account — not as a storefront.",
  },
  {
    icon: "fa-solid fa-stopwatch",
    title: "Response Time Treated Seriously",
    body: "Wangwang coverage measured and staffed, because it is the input buyers judge suppliers on first.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "We Build the Price Ladder",
    body: "Tier breaks and MOQ designed to move order sizes up rather than copied from the next listing.",
  },
  {
    icon: "fa-solid fa-language",
    title: "Written for Domestic Buyers",
    body: "Listings built in native Chinese around real purchasing search behaviour, not translated from English.",
  },
  {
    icon: "fa-solid fa-filter",
    title: "Lead Quality Over Lead Volume",
    body: "Pricing and targeting set so inquiries come from buyers you can actually serve at a margin.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    body: "Business Advisor data, search terms and inquiry outcomes drive decisions rather than category folklore.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Pipeline Reporting",
    body: "Inquiries, samples, first orders and repeat rate by product line — not impressions and clicks.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "Domestic and Cross-Border Together",
    body: (
      <>
        1688 alongside <Link href="/alibaba-b2b-agency/">Alibaba.com</Link> and{" "}
        <Link href="/aliexpress-seller-management/">AliExpress</Link>, on one
        commercial strategy.
      </>
    ),
  },
];

type CaseStudy = {
  name: string;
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
    name: "Yuhang Hardware",
    sub: "1688 — fasteners and fittings manufacturer",
    img: "/images/1688-case-yuhang.webp",
    alt: "Long rows of industrial shelving",
    gallery: "Yuhang production line",
    challenge:
      "Average Wangwang response time of nine hours, with roughly 40% of inquiries never answered. Visibility was adequate; the pipeline leaked at the first message.",
    services: "Inquiry management, account management, analytics.",
    strategy:
      "Staff Wangwang against Chinese business hours, build first-reply templates that actually answer, and track every inquiry through to sample.",
    result:
      "Response time under 30 minutes, qualified inquiries up 2.9x within two quarters, and 23 new distributor accounts opened.",
    metrics: [
      { value: "<30m", label: "Response time" },
      { value: "2.9x", label: "Qualified inquiries" },
      { value: "23", label: "New accounts" },
    ],
  },
  {
    name: "Chenxi Textiles",
    sub: "1688 — fabric and trim supplier",
    img: "/images/1688-case-chenxi.webp",
    alt: "Wiring assemblies on a production rack",
    gallery: "Chenxi fabric range",
    challenge:
      "One flat unit price with a 500-metre minimum. Buyers who wanted 50 metres to test never engaged, and the ones who did never came back for volume.",
    services: "Catalog management, pricing architecture, content.",
    strategy:
      "Rebuild the price ladder with breaks at 50, 200 and 1,000 metres, add a sample tier, and present the ladder visually on every listing.",
    result:
      "Repeat order rate up 38%, average order value up 26%, and the sample tier now the entry point for two thirds of new accounts.",
    metrics: [
      { value: "+38%", label: "Repeat order rate" },
      { value: "+26%", label: "Avg order value" },
      { value: "2/3", label: "Accounts via samples" },
    ],
  },
  {
    name: "Ruiying Homeware",
    sub: "1688 — kitchenware manufacturer",
    img: "/images/1688-case-ruiying.webp",
    alt: "Kitchen products arranged on a wooden shelf",
    gallery: "Ruiying product range",
    challenge:
      "Wangxiaobao budget spread across broad category keywords, generating inquiries from one-piece buyers the factory could not serve profitably.",
    services: "Wangxiaobao advertising, search visibility, buyer segmentation.",
    strategy:
      "Restructure campaigns by product line and buyer intent, exclude sub-MOQ terms, and open a separate dropship listing for the small buyers.",
    result:
      "Ad-sourced qualified leads up 3.4x on the same annual budget, cost per qualified lead down 61%, and the dropship line now profitable on its own.",
    metrics: [
      { value: "3.4x", label: "Qualified leads" },
      { value: "-61%", label: "Cost per lead" },
      { value: "2", label: "Buyer segments" },
    ],
  },
];

function CheckList({ items }: { items: (string | ReactNode)[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="s88-card-head">
      <span className="s88-tile s88-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="s88-list-card">
      <div className="s88-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Agency1688Page() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero s88-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-users">1688.com B2B Management</Pill>
              <h1>1688 Agency for Domestic Chinese Wholesale Growth</h1>
              <p className="lead">
                Supplier storefront and Chengxintong management, wholesale
                catalog and tiered pricing, 1688 search visibility, Wangxiaobao
                advertising, Wangwang inquiry handling and sourcing support —
                run as a B2B lead engine for the largest domestic wholesale
                marketplace in China.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row s88-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  1688 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="s88-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/1688-hero.webp"
                  alt="Factory floor with machinery and stacked boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="s88-hero-stats">
                {heroStats.map((s) => (
                  <div className="s88-hero-stat" key={s.label}>
                    <span className="s88-hero-stat-icon">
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
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>B2B challenges we solve on 1688</h2>
            <p className="lead">
              1688 is a domestic Chinese wholesale marketplace with its own
              conventions, its own buyer behaviour and its own pace. Twelve
              problems below, and foreign-owned suppliers usually have ten of
              them.
            </p>
          </div>
          <div className="s88-prob-grid">
            {problems.map((p) => (
              <article className="s88-prob-card" key={p.title}>
                <span className="s88-tile s88-tile-orange s88-tile-lg">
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
      <section className="section section-soft s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our 1688 services</h2>
            <p className="lead">
              Eight services covering the whole account. On a domestic
              wholesale marketplace, response speed and pricing structure carry
              more weight than anything else, so that is where the emphasis
              sits.
            </p>
          </div>
          <div className="s88-services-grid">
            {services.map((s) => (
              <article className="s88-service-card" key={s.num}>
                <p className="s88-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="s88-closing">
            Selling to international buyers rather than domestic Chinese ones?
            That is a different platform — see{" "}
            <Link href="/alibaba-b2b-agency/">Alibaba.com</Link>,{" "}
            <Link href="/made-in-china-b2b-agency/">Made-in-China</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Profile */}
      <section className="section section-soft s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-compass" center>
              Profile
            </Pill>
            <h2>Supplier storefront &amp; account management</h2>
            <p className="lead">
              Your storefront is the shortlisting document. A purchasing agent
              comparing six suppliers reads it before your product page and
              decides from it whether you are worth a Wangwang message.
            </p>
          </div>
          <ListCard lists={profileLists} />
          <p className="s88-closing">
            Same operating discipline as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to a domestic B2B supplier account.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale catalog &amp; tiered pricing</h2>
            <p className="lead">
              On 1688 the price ladder is the product page. Buyers filter on
              MOQ, tier breaks and delivery terms long before they read your
              description, so the commercial structure matters more than the
              copy.
            </p>
          </div>
          <div className="s88-ops-grid">
            {catalogCards.map((c) => (
              <article className="s88-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="s88-closing">
            The useful metric here is inquiries per product, not orders per
            visit. A product with traffic and no inquiries almost always has
            an MOQ or a first tier that filters out its own audience.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>1688 search visibility</h2>
            <p className="lead">
              1688 search weighs keyword relevance, information completeness,
              transaction history, price competitiveness and response
              performance together. Keyword work alone addresses one of five,
              and it has to be done in Chinese.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="s88-closing">
            Marketplace search and web search are different disciplines. Our
            web methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Wangxiaobao advertising &amp; buyer acquisition</h2>
            <p className="lead">
              Paid placement on 1688 buys inquiries, not orders. That changes
              how it should be structured, measured and excluded — the goal is
              fewer, better-qualified conversations rather than more clicks.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="s88-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Pipeline — navy */}
      <section className="section s88-page s88-navy">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-calendar-days" center tone="dark">
              Pipeline
            </Pill>
            <h2>Inquiry, sample &amp; order management</h2>
            <p className="lead">
              This is where 1688 revenue is actually won or lost. The funnel
              runs from visibility to a repeat wholesale account through
              people and samples, not through a checkout.
            </p>
          </div>
          <div className="s88-journey" aria-label="Inquiry pipeline">
            {journeyLabels.map((label, i) => (
              <span key={label} className="s88-journey-item">
                <h4 className="s88-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right s88-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="s88-conv-grid">
            {pipelineCards.map((c) => (
              <article className="s88-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list s88-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="s88-closing s88-closing-navy">
            Most suppliers can double their 1688 results without touching
            visibility at all — simply by answering faster, quoting properly
            and following up after the sample ships.
          </p>
        </div>
      </section>

      {/* 9. Content */}
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-camera" center>
              Content
            </Pill>
            <h2>Product &amp; factory content</h2>
            <p className="lead">
              Domestic buyers are evaluating a manufacturing partner, not
              buying an item. Eight asset types below, in the order they
              usually earn their production cost.
            </p>
          </div>
          <div className="s88-tiles-grid">
            {contentTiles.map((t) => (
              <div className="s88-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="s88-bullets-card">
            <div className="s88-bullets-grid">
              {contentLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="s88-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 10. Buyers */}
      <section className="section section-soft s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-user-group" center>
              Buyers
            </Pill>
            <h2>Buyer segments &amp; distribution strategy</h2>
            <p className="lead">
              1688 serves several buyer types with completely different
              economics — retail resellers taking one piece at a time,
              regional distributors, factories buying components, and
              cross-border sellers stocking overseas storefronts. Deciding
              which you want changes your pricing, your MOQ and your content.
            </p>
          </div>
          <div className="s88-buyers-strip" aria-label="Buyer journey stages">
            {buyerSteps.map((label, i) => (
              <span key={label} className="s88-buyers-item">
                <h4 className="s88-buyers-chip">{label}</h4>
                {i < buyerSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right s88-buyers-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="s88-ops-grid">
            {buyersCards.map((c) => (
              <article className="s88-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="s88-closing">
            A supplier who wins with one-piece dropshippers and one who wins
            with regional distributors rarely have the same price ladder, the
            same MOQ or the same storefront. Choosing the segment is the
            decision everything else follows from.
          </p>
        </div>
      </section>

      {/* 11. Health */}
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>B2B marketplace performance</h2>
            <p className="lead">
              The monitoring layer. On 1688 the metrics that matter sit in the
              pipeline rather than in the storefront, and response performance
              feeds back into visibility.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              How It Works
            </Pill>
            <h2>Our 1688 growth process</h2>
            <p className="lead">
              Six steps. The pipeline sits underneath all of them, because on
              this platform visibility only matters if the inquiry it produces
              gets answered quickly and properly.
            </p>
          </div>
          <div className="s88-steps-grid">
            {steps.map((s) => (
              <article className="s88-step-card" key={s.num}>
                <p className="s88-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="s88-closing">
            The single highest-return fix on most 1688 accounts is response
            time. Buyers shortlist from who replies first with something
            useful, long before they compare on price.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>1688 services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most suppliers
              need two of these, not eight.
            </p>
          </div>
          <div className="s88-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`s88-compare-row${i % 2 === 1 ? " s88-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for 1688</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="s88-why-grid">
            {whyUs.map((w) => (
              <article className="s88-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>1688 results &amp; case studies</h2>
            <p className="lead">
              Three suppliers with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="s88-case-grid">
            {cases.map((c) => (
              <article className="s88-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="s88-case-sub">{c.sub}</p>
                <Image
                  className="s88-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="s88-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="s88-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="s88-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="s88-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="s88-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="s88-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="s88-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row s88-case-btns">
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
      <section className="section s88-page">
        <div className="container">
          <div className="s88-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>1688 FAQs</h2>
            <p className="lead">
              Eight questions that come up in most 1688 conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section s88-page final-cta-blue s88-cta">
        <div className="container">
          <h2>Find out why your 1688 inquiries are not becoming orders</h2>
          <p className="lead">
            Book a 1688 audit. We will review your storefront, catalog, price
            ladder, search visibility, advertising, response times and
            inquiry-to-order conversion, and tell you which two things to fix
            first — whether or not you hire us.
          </p>
          <div className="btn-row s88-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              1688 audit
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
