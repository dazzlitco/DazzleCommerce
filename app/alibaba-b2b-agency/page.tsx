import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Alibaba.com B2B Agency | Supplier & Lead Management",
  description:
    "Alibaba.com B2B agency: supplier profile management, wholesale catalog optimization, Alibaba search visibility, advertising, RFQ handling and buyer acquisition.",
  alternates: { canonical: "https://dazzlecommerce.com/alibaba-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/alibaba-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Alibaba.com B2B Agency | Supplier & Lead Management",
    description:
      "Alibaba.com B2B agency: supplier profile management, wholesale catalog optimization, Alibaba search visibility, advertising, RFQ handling and buyer acquisition.",
    modifiedTime: "2026-09-04T08:36:18-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alibaba.com B2B Agency | Supplier & Lead Management",
    description:
      "Alibaba.com B2B agency: supplier profile management, wholesale catalog optimization, Alibaba search visibility, advertising, RFQ handling and buyer acquisition.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How is Alibaba.com different from a retail marketplace?",
    a: "The transaction is a relationship, not a click. A buyer finds you in search, sends an inquiry or posts an RFQ, you quote, you negotiate terms and samples, and eventually you win a wholesale order that may repeat for years. Everything that matters — profile credibility, response speed, quotation quality — sits in that sequence. Retail tactics like cart optimization and retention email have no equivalent here, which is why a standard eCommerce playbook produces so little on this platform.",
  },
  {
    q: "What actually drives visibility in Alibaba.com search?",
    a: "Keyword relevance and product information completeness first, then supplier credibility signals — verification status, certifications, transaction history and response performance. Paid keyword advertising sits alongside that rather than replacing it. Suppliers with thin profiles find that even good keyword work underperforms, because credibility is part of what the platform and the buyer are both assessing.",
  },
  {
    q: "How quickly do we need to respond to inquiries?",
    a: "Faster than you think. Buyers typically contact several suppliers at once and start shortlisting from whoever replies first with something useful. Hours matter, and a same-day reply with a real answer beats a next-day reply with a better price more often than most suppliers expect. We normally set up coverage against buyer time zones rather than yours.",
  },
  {
    q: "Should we chase every RFQ?",
    a: "No. Quotation opportunities are worth screening against what you can actually produce, at what quantity, for which markets. Answering everything burns the sales team’s week and lowers your quotation quality across the board. We screen first, then quote properly on the ones worth winning — with lead times, tier pricing, sample terms and capability evidence rather than a bare unit price.",
  },
  {
    q: "How should MOQ and tier pricing be set?",
    a: "From your real production economics, then used deliberately as a filter. Too low and you attract buyers who cost more to serve than they are worth; too high and you exclude the ones who would have grown into your best accounts. We model it per product line and revisit it as the mix changes, rather than setting one number across the catalog and forgetting it.",
  },
  {
    q: "Is paid advertising worth it on Alibaba.com?",
    a: "Yes, when it is structured. The failure mode is bidding on broad category terms and generating inquiries from buyers below your minimum order. Campaigns built by product line and buyer intent, with the sub-MOQ terms excluded and budget weighted toward markets you can actually serve, perform very differently from the same budget spent broadly.",
  },
  {
    q: "Do we need a paid membership tier?",
    a: "It depends on your category and how competitive the search results are for your products. The higher tiers buy showcase capacity, better listing allowances and credibility signals that matter to buyers. They also cost money that could go into advertising or content. We look at your actual search competition and pipeline before recommending an upgrade, rather than treating it as automatic.",
  },
  {
    q: "Who owns the Alibaba.com account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — profile, catalog, content, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-file-signature", value: "+3.2x", label: "Qualified inquiries" },
  { icon: "fa-solid fa-clock", value: "<2h", label: "Inquiry response" },
  { icon: "fa-solid fa-chart-column", value: "+46%", label: "RFQ win rate" },
  { icon: "fa-solid fa-gauge-high", value: "3.6x", label: "Ad-sourced leads" },
];

const heroChecks = [
  "Measured on qualified inquiries and wholesale orders, not on add-to-cart rate",
  "RFQ and inquiry response handled inside the window buyers actually judge you on",
  "Company profile, certifications and capability treated as ranking and trust assets",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Run like a B2C store",
    body: "Retail listing tactics applied to a marketplace where the goal is a qualified inquiry, not an impulse purchase.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Slow inquiry response",
    body: "Buyers messaging five suppliers at once and hearing back from three of them before you open the message.",
  },
  {
    icon: "fa-solid fa-file-circle-question",
    title: "RFQs ignored or answered badly",
    body: "Quotation opportunities left unquoted, or answered with a price and nothing else, so nobody replies.",
  },
  {
    icon: "fa-solid fa-id-badge",
    title: "Thin company profile",
    body: "No certifications, no factory detail, no capability evidence — so a serious buyer has no reason to shortlist you.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete product attributes",
    body: "Required and recommended fields left blank, so products never surface in the filtered search that B2B buyers actually use.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "No MOQ or tier pricing logic",
    body: "Minimum order quantities and price breaks set arbitrarily, filtering out the buyers you actually want.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-minus",
    title: "Invisible in Alibaba search",
    body: "Keyword coverage built from how you describe your product rather than how a sourcing manager searches for it.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Keyword advertising run blind",
    body: "Budget spent on broad category terms that generate inquiries from buyers you cannot profitably serve.",
  },
  {
    icon: "fa-solid fa-language",
    title: "One profile for every market",
    body: "The same English listing and the same pitch for buyers in Germany, Brazil, the Gulf and Southeast Asia.",
  },
  {
    icon: "fa-solid fa-comments",
    title: "No lead qualification",
    body: "Every inquiry treated identically, so the sales team burns its week on tyre-kickers and misses the real one.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No pipeline visibility",
    body: "Impressions and clicks reported, with no view of inquiries, quotations, negotiations or orders won.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Owned by nobody",
    body: "The account treated as an admin task rather than a sales channel, so response times and profile quality drift.",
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
    body: "Day-to-day account operations, storefront upkeep and the weekly rhythm that keeps the profile competitive.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Wholesale Catalog Management",
    body: "Product creation, attributes, MOQ and tier pricing structure across the full product range.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Alibaba Search Visibility",
    href: "/ecommerce-seo/",
    body: "Keyword research from sourcing-buyer search behaviour, plus listing and attribute optimization.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Keyword Advertising & Buyer Acquisition",
    href: "/ecommerce-ppc/",
    body: "Paid placement structured by product line, buyer intent and the markets you can actually serve.",
  },
  {
    num: "05",
    icon: "fa-solid fa-file-signature",
    title: "RFQ & Inquiry Management",
    body: "Quotation opportunity screening, response templates, follow-up cadence and pipeline tracking.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Product & Company Content",
    href: "/ecommerce-creative-content/",
    body: "Product photography, capability graphics, certification presentation and company profile content.",
  },
  {
    num: "07",
    icon: "fa-solid fa-earth-europe",
    title: "International Buyer Strategy",
    href: "/ecommerce-marketing/",
    body: "Market prioritisation, localisation and positioning against the suppliers you are actually shortlisted with.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & B2B Performance",
    href: "/ecommerce-marketing/",
    body: "Inquiry, quotation and order tracking, plus cost per qualified lead by product line and market.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Buyer Research",
    items: [
      "Sourcing keyword research per product line",
      "Competitor supplier benchmarking",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to how sourcing managers search",
      "Full technical specification tables",
      "Customisation, OEM and ODM capability stated clearly",
      "Certification and compliance detail per product",
    ],
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Commercial Structure",
    items: [
      "MOQ set from real production economics",
      "Tier pricing and price-break structure",
      "Lead times, sample policy and packaging detail",
      "Product grouping and catalog taxonomy",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Information completeness tracked product by product",
      "Search visibility by keyword and product line",
      "Inquiry rate by product rather than conversion rate",
      "Continuous updates on a documented cycle",
    ],
  },
];

const profileLists: string[][] = [
  [
    "Company profile build-out — capability, scale, history and specialisation",
    "Verification and assessment status maintained and presented properly",
    "Certifications, test reports and compliance documentation surfaced where buyers look",
  ],
  [
    "Factory, production line and quality-control imagery kept current",
    "Storefront layout, product grouping and featured product selection",
    "Company introduction and capability content written for a sourcing audience",
  ],
  [
    "Trade capability detail — export markets, terms, lead times and capacity",
    "Membership tier and showcase allocation reviewed against search competition",
    "Response performance and transaction history monitored as credibility signals",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from sourcing-buyer search behaviour, not retail search behaviour",
    "Product title optimization within character limits and for scan-reading",
    "Attribute completeness, which drives the filtered search B2B buyers rely on",
  ],
  [
    "Category placement and product grouping",
    "Technical specification depth as a relevance and quality input",
    "Certification and capability signals that affect shortlisting",
  ],
  [
    "Supplier credibility inputs — verification, history and response rate",
    "Competitor supplier visibility and positioning analysis",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Keyword advertising structured by product line and buyer intent",
    "Showcase and featured placement allocated to the products that convert to inquiries",
    "Negative and exclusion discipline against sub-MOQ and out-of-scope search terms",
  ],
  [
    "Bid management by keyword competitiveness and lead value",
    "Budget weighted toward the export markets you can actually serve profitably",
    "Landing product selection so the ad and the specification match buyer intent",
  ],
  [
    "Search-term analysis reviewed weekly against inquiry quality, not click volume",
    "Advertising measured on cost per qualified inquiry and cost per won order",
    "Interaction between paid placement and organic visibility managed deliberately",
  ],
];

const journeyLabels = [
  "Visibility",
  "Buyer inquiry / RFQ",
  "Qualified lead",
  "Negotiation",
  "Wholesale order",
];

type PipelineCard = { title: string; items: string[] };

const pipelineCards: PipelineCard[] = [
  {
    title: "Opportunity Screening",
    items: [
      "RFQ monitoring across your product categories",
      "Screening against capacity, MOQ and target markets",
      "Prioritisation by order value and win probability",
    ],
  },
  {
    title: "Quotation Quality",
    items: [
      "Structured quotations with tier pricing and lead times",
      "Sample policy, packaging and shipping terms stated",
      "Certification and capability evidence attached",
    ],
  },
  {
    title: "Response & Follow-Up",
    items: [
      "First-reply coverage against buyer time zones",
      "Defined follow-up cadence rather than one message",
      "Message templates that still read as written by a person",
    ],
  },
  {
    title: "Pipeline Management",
    items: [
      "Every inquiry tracked through to quotation and outcome",
      "Lead qualification so sales time goes to real buyers",
      "Win and loss reasons recorded and fed back into listings",
    ],
  },
];

type ContentTile = { img: string; alt: string; title: string };

const contentTiles: ContentTile[] = [
  {
    img: "/images/alibaba-tile-main.webp",
    alt: "A cream jar photographed on a tiered display",
    title: "Main product image",
  },
  {
    img: "/images/alibaba-tile-spec.webp",
    alt: "A designer working with a drawing tablet and colour swatches",
    title: "Specification graphics",
  },
  {
    img: "/images/alibaba-tile-factory.webp",
    alt: "A team working on a factory floor",
    title: "Factory & production imagery",
  },
  {
    img: "/images/alibaba-tile-quality.webp",
    alt: "An inspector checking stock with a clipboard",
    title: "Quality control imagery",
  },
  {
    img: "/images/alibaba-tile-cert.webp",
    alt: "Recording inspection notes on site",
    title: "Certification presentation",
  },
  {
    img: "/images/alibaba-tile-custom.webp",
    alt: "A labelled shipping box",
    title: "Customisation & OEM examples",
  },
  {
    img: "/images/alibaba-tile-packaging.webp",
    alt: "A large warehouse filled with cartons",
    title: "Packaging & shipping visuals",
  },
  {
    img: "/images/alibaba-tile-video.webp",
    alt: "Operators running heavy machinery in a factory",
    title: "Company profile video still",
  },
];

const contentLists: string[][] = [
  [
    "Product imagery that shows construction and finish rather than lifestyle context",
    "Technical specification graphics that answer the engineer’s questions, not the shopper’s",
    "Factory, production line and capacity imagery as capability evidence",
    "Quality control and testing documentation presented visibly",
  ],
  [
    "Certifications and compliance reports surfaced where buyers actually look for them",
    "OEM, ODM and customisation examples that show what you can actually do",
    "Export packaging, carton and pallet detail for logistics-minded buyers",
    "Company profile content written for a sourcing audience rather than a consumer one",
  ],
];

const marketSteps = [
  "Market selection",
  "Positioning",
  "Compliance",
  "Pricing & terms",
  "Buyer outreach",
  "Account growth",
];

const marketCards: OpsCard[] = [
  {
    icon: "fa-solid fa-earth-europe",
    title: "Market Prioritisation",
    items: [
      "Export market selection by demand, competition and your served capability",
      "Buyer-type profiling — distributor, brand, retailer or fellow manufacturer",
      "Regional certification and compliance requirements mapped before you pitch",
    ],
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Positioning",
    items: [
      "Differentiation against the suppliers you are actually shortlisted alongside",
      "Capability messaging matched to what each market’s buyers care about",
      "Language and terminology adapted per market rather than translated once",
    ],
  },
  {
    icon: "fa-solid fa-file-contract",
    title: "Commercial Terms",
    items: [
      "Incoterms, payment terms and lead times set per market and per buyer type",
      "Tier pricing structured for the order sizes each market actually places",
      "Sample and trial-order policy designed to open accounts, not to break even",
    ],
  },
  {
    icon: "fa-solid fa-arrows-rotate",
    title: "Account Development",
    items: [
      "First-order to repeat-order follow-through as a defined process",
      "Existing-buyer expansion across your product range",
      "Off-platform relationship continuity once the account is established",
    ],
  },
];

const healthLists: string[][] = [
  [
    "Response rate and response time monitored against platform expectations",
    "Inquiry volume and quality tracked by product line and by market",
    "Quotation volume, win rate and loss reasons recorded systematically",
  ],
  [
    "Product information completeness and listing status monitoring",
    "Search visibility and keyword position tracking by product line",
    "Advertising performance measured on cost per qualified inquiry",
  ],
  [
    "Buyer feedback, transaction history and credibility signals",
    "Competitor supplier positioning and pricing movement",
    "Pipeline reporting by stage rather than a traffic and impressions dashboard",
  ],
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Profile completeness, catalog, search visibility, advertising, RFQ activity, response times and inquiry-to-order conversion reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword research from sourcing-buyer behaviour, competitor supplier benchmarking, and market prioritisation against what you can actually manufacture and ship.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan covering profile, catalog, search, advertising and inquiry handling, with named owners and target metrics at each pipeline stage.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Company profile and catalog first, because advertising into a thin profile produces inquiries that go nowhere.",
  },
  {
    num: "05",
    title: "Advertise & Acquire",
    body: "Keyword advertising structured by product line and buyer intent, plus systematic RFQ participation with proper quotations.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Pipeline monitored weekly by stage, then scaling — more product lines, more markets, or a higher-tier membership where the numbers justify it.",
  },
];

const fitRows = [
  {
    goal: "Launch on Alibaba.com",
    fit: "Account setup, company profile build, catalog upload, MOQ and pricing structure, and a launch plan.",
  },
  {
    goal: "Get found by buyers",
    fit: "Search visibility — sourcing keyword research, listing and attribute optimization.",
  },
  {
    goal: "Generate more inquiries",
    fit: "Search visibility plus keyword advertising plus systematic RFQ participation.",
  },
  {
    goal: "Improve inquiry quality",
    fit: "Listing, MOQ and pricing work so the buyers who contact you are ones you can serve profitably.",
  },
  {
    goal: "Win more RFQs",
    fit: "RFQ management — opportunity screening, quotation structure and follow-up cadence.",
  },
  {
    goal: "Strengthen supplier credibility",
    fit: "Company profile, certifications, capability content and storefront presentation.",
  },
  {
    goal: "Enter new export markets",
    fit: "International buyer strategy — market prioritisation, localisation and positioning.",
  },
  {
    goal: "Scale wholesale revenue",
    fit: "Integrated B2B marketplace strategy across profile, catalog, search, ads and pipeline.",
  },
];

type WhyCard = { icon: string; title: string; body: string };

const whyUs: WhyCard[] = [
  {
    icon: "fa-solid fa-handshake",
    title: "B2B Funnel Expertise",
    body: "We manage this as a lead pipeline — visibility, inquiry, quotation, negotiation, order — not as a retail storefront.",
  },
  {
    icon: "fa-solid fa-stopwatch",
    title: "Response Time Treated Seriously",
    body: "Inquiry and RFQ response measured and staffed, because it is the input buyers judge suppliers on first.",
  },
  {
    icon: "fa-solid fa-id-card",
    title: "Profile Built for Shortlisting",
    body: "Certifications, capability evidence and factory detail presented the way a sourcing manager evaluates them.",
  },
  {
    icon: "fa-solid fa-filter",
    title: "Lead Quality Over Lead Volume",
    body: "MOQ, pricing and targeting set so inquiries come from buyers you can actually serve at a margin.",
  },
  {
    icon: "fa-solid fa-earth-europe",
    title: "International Market Awareness",
    body: "Positioning and localisation planned per export market rather than one pitch sent everywhere.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    body: "Search terms, inquiry sources and quotation outcomes drive decisions rather than category folklore.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Pipeline Reporting",
    body: "Inquiries, quotations, negotiations and orders by product line and market — not impressions and clicks.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Channel Capability",
    body: "Alibaba.com alongside your own site, AliExpress and retail marketplaces, on one commercial strategy.",
  },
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
    name: "Hanley Industrial",
    sub: "Alibaba.com — industrial components manufacturer",
    img: "/images/alibaba-case-hanley.webp",
    alt: "Workers operating a large industrial machine",
    gallery: "Hanley factory capability",
    challenge:
      "Average inquiry response time of 26 hours, with roughly a third of messages never answered at all. Visibility was fine; the pipeline leaked at the first step.",
    services: "RFQ and inquiry management, account management, analytics.",
    strategy:
      "Build a response playbook with proper first-reply templates, staff the inbox against buyer time zones, and track every inquiry through to quotation.",
    result:
      "Response time under two hours, qualified inquiries up 3.2x within two quarters, and eleven new wholesale accounts opened.",
    metrics: [
      { value: "<2h", label: "Response time" },
      { value: "3.2x", label: "Qualified inquiries" },
      { value: "11", label: "New accounts" },
    ],
  },
  {
    name: "Verdano Packaging",
    sub: "Alibaba.com — packaging supplier",
    img: "/images/alibaba-case-verdano.webp",
    alt: "An amber product tub on its box",
    gallery: "Verdano product range",
    challenge:
      "Quotations sent as a bare unit price with no lead time, no tier breaks and no capability context, so buyers stopped replying after the first message.",
    services: "RFQ management, catalog management, product and company content.",
    strategy:
      "Rebuild the quotation format around tier pricing, lead times, sample terms and certification evidence, and restructure MOQ to match real production economics.",
    result:
      "RFQ win rate up 46%, average order value up 31%, and the sales team spending its time on fewer, better-qualified conversations.",
    metrics: [
      { value: "+46%", label: "RFQ win rate" },
      { value: "+31%", label: "Avg order value" },
      { value: "-38%", label: "Unqualified leads" },
    ],
  },
  {
    name: "Solmara Textiles",
    sub: "Alibaba.com — textile manufacturer",
    img: "/images/alibaba-case-solmara.webp",
    alt: "Machinery being operated on a production line",
    gallery: "Solmara fabric catalogue",
    challenge:
      "Keyword advertising spending most of its budget on broad category terms, generating inquiries from buyers below the minimum order the factory could run.",
    services: "Keyword advertising, search visibility, international buyer strategy.",
    strategy:
      "Restructure campaigns by product line and buyer intent, exclude the terms that attract sub-MOQ buyers, and prioritise four export markets over thirty.",
    result:
      "Ad-sourced qualified leads up 3.6x on the same annual budget, with cost per qualified lead down 58%.",
    metrics: [
      { value: "3.6x", label: "Qualified leads" },
      { value: "-58%", label: "Cost per lead" },
      { value: "4", label: "Priority markets" },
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
    <div className="alb-card-head">
      <span className="alb-tile alb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="alb-list-card">
      <div className="alb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AlibabaB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero alb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-users">Alibaba.com B2B Management</Pill>
              <h1>
                Alibaba.com B2B Agency for Wholesale Buyer Acquisition
              </h1>
              <p className="lead">
                Supplier profile and storefront management, wholesale catalog
                optimization, Alibaba search visibility, Keyword Advertising,
                RFQ and inquiry handling, and international buyer strategy —
                managed as a B2B lead engine rather than a retail store.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row alb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
                  Alibaba.com audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="alb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/alibaba-hero.webp"
                  alt="Engineers working on an automotive factory production line"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="alb-hero-stats">
                {heroStats.map((s) => (
                  <div className="alb-hero-stat" key={s.label}>
                    <span className="alb-hero-stat-icon">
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
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>B2B marketplace challenges we solve</h2>
            <p className="lead">
              Alibaba.com is a lead marketplace, not a checkout marketplace.
              Most suppliers who struggle here are running it as if it were a
              retail storefront, and measuring the wrong things as a result.
            </p>
          </div>
          <div className="alb-prob-grid">
            {problems.map((p) => (
              <article className="alb-prob-card" key={p.title}>
                <span className="alb-tile alb-tile-orange alb-tile-lg">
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
      <section className="section section-soft alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Alibaba.com services</h2>
            <p className="lead">
              Eight services covering the whole account. On a B2B marketplace,
              profile credibility and inquiry handling carry more weight than
              anything else, so that is where the emphasis sits.
            </p>
          </div>
          <div className="alb-services-grid">
            {services.map((s) => (
              <article className="alb-service-card" key={s.num}>
                <p className="alb-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alb-closing">
            Selling retail rather than wholesale? That is a different platform
            and a different funnel — see{" "}
            <Link href="/aliexpress-seller-management/">AliExpress</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Profile */}
      <section className="section section-soft alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-compass" center>
              Profile
            </Pill>
            <h2>Supplier profile &amp; storefront management</h2>
            <p className="lead">
              Your company profile is the shortlisting document. A sourcing
              manager comparing five suppliers reads it before they read your
              product page, and decides from it whether you are worth an
              inquiry.
            </p>
          </div>
          <ListCard lists={profileLists} />
          <p className="alb-closing">
            Same operating discipline as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to a B2B supplier account.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale product catalog optimization</h2>
            <p className="lead">
              A wholesale catalog is not a retail catalog with bigger
              quantities. Buyers filter on specification, certification, MOQ
              and customisation capability, so the structured data matters
              more than the sales copy.
            </p>
          </div>
          <div className="alb-ops-grid">
            {catalogCards.map((c) => (
              <article className="alb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alb-closing">
            On this platform the useful conversion metric is inquiries per
            product, not orders per visit. A product with traffic and no
            inquiries is almost always missing specification detail or has an
            MOQ that filters out its own audience.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Alibaba.com search visibility</h2>
            <p className="lead">
              Alibaba search weighs keyword relevance, information
              completeness, supplier credibility and response performance
              together. Keyword work alone addresses one of four, and it has
              to be built from sourcing language rather than marketing
              language.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="alb-closing">
            Marketplace search and web search are different disciplines. Our
            web methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Advertising &amp; buyer acquisition</h2>
            <p className="lead">
              Paid placement on Alibaba.com buys inquiries, not orders. That
              changes how it should be structured, measured and excluded —
              the goal is fewer, better-qualified conversations rather than
              more clicks.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="alb-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Pipeline — navy */}
      <section className="section alb-page alb-navy">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-map-location-dot" center tone="dark">
              Pipeline
            </Pill>
            <h2>RFQ &amp; lead opportunity management</h2>
            <p className="lead">
              This is the section that has no equivalent on a retail
              marketplace, and it is where most Alibaba.com revenue is
              actually won or lost. The funnel runs from visibility to a
              wholesale order through people, not through a checkout.
            </p>
          </div>
          <div className="alb-journey" aria-label="Lead pipeline">
            {journeyLabels.map((label, i) => (
              <span key={label} className="alb-journey-item">
                <h4 className="alb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alb-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alb-conv-grid">
            {pipelineCards.map((c) => (
              <article className="alb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list alb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="alb-closing alb-closing-navy">
            Most suppliers can double their Alibaba.com results without
            touching visibility at all — simply by answering faster, quoting
            properly and following up more than once.
          </p>
        </div>
      </section>

      {/* 9. Content */}
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-camera" center>
              Content
            </Pill>
            <h2>Product &amp; company content</h2>
            <p className="lead">
              B2B buyers are evaluating a manufacturing partner, not buying an
              item. The content that wins is evidence of capability. Eight
              asset types below, in the order they usually earn their
              production cost.
            </p>
          </div>
          <div className="alb-tiles-grid">
            {contentTiles.map((t) => (
              <div className="alb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="alb-bullets-card">
            <div className="alb-bullets-grid">
              {contentLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="alb-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 10. Markets */}
      <section className="section section-soft alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-globe" center>
              Markets
            </Pill>
            <h2>International buyer &amp; market strategy</h2>
            <p className="lead">
              Deciding which export markets you are actually trying to win
              changes your keywords, your pricing, your certifications and
              your quotation format. Most suppliers skip this step and market
              to everyone equally, which means marketing to nobody in
              particular.
            </p>
          </div>
          <div className="alb-timeline" aria-label="Market strategy steps">
            {marketSteps.map((label, i) => (
              <span key={label} className="alb-timeline-item">
                <h4 className="alb-timeline-chip">{label}</h4>
                {i < marketSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right alb-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="alb-ops-grid">
            {marketCards.map((c) => (
              <article className="alb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="alb-closing">
            A supplier who wins in Germany and a supplier who wins in Brazil
            rarely have the same certifications, the same pricing structure or
            the same quotation format. Choosing where you are trying to win is
            the decision everything else follows from.
          </p>
        </div>
      </section>

      {/* 11. Health */}
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>B2B marketplace performance</h2>
            <p className="lead">
              The monitoring layer. On Alibaba.com the metrics that matter sit
              in the pipeline rather than in the storefront, and response
              performance feeds back into visibility.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              How It Works
            </Pill>
            <h2>Our Alibaba.com growth process</h2>
            <p className="lead">
              Six steps. The pipeline sits underneath all of them, because on
              this platform visibility only matters if the inquiry it produces
              gets answered properly.
            </p>
          </div>
          <div className="alb-steps-grid">
            {steps.map((s) => (
              <article className="alb-step-card" key={s.num}>
                <p className="alb-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="alb-closing">
            The single highest-return fix on most Alibaba.com accounts is
            response time. Buyers shortlist from who replies first with
            something useful, long before they compare on price.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Fit
            </Pill>
            <h2>Alibaba.com services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most suppliers
              need two of these, not eight.
            </p>
          </div>
          <div className="alb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`alb-compare-row${i % 2 === 1 ? " alb-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Alibaba.com</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="alb-why-grid">
            {whyUs.map((w) => (
              <article className="alb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Alibaba.com results &amp; case studies</h2>
            <p className="lead">
              Three suppliers with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="alb-case-grid">
            {cases.map((c) => (
              <article className="alb-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="alb-case-sub">{c.sub}</p>
                <Image
                  className="alb-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="alb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="alb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="alb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="alb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="alb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="alb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="alb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row alb-case-btns">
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
      <section className="section alb-page">
        <div className="container">
          <div className="alb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Alibaba.com FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Alibaba.com conversations.
              More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section alb-page final-cta-blue alb-cta">
        <div className="container">
          <h2>Find out why your Alibaba.com inquiries are not becoming orders</h2>
          <p className="lead">
            Book an Alibaba.com audit. We will review your company profile,
            catalog, search visibility, advertising, RFQ activity and
            inquiry-to-order conversion, and tell you which two things to fix
            first — whether or not you hire us.
          </p>
          <div className="btn-row alb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
              Alibaba.com audit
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
