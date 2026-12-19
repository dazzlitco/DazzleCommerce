import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Made-in-China Agency | Supplier & Lead Management",
  description:
    "Made-in-China.com agency: supplier showroom management, export catalog optimization, search visibility, advertising, RFQ handling and buyer acquisition.",
  alternates: { canonical: "https://dazzlecommerce.com/made-in-china-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/made-in-china-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Made-in-China Agency | Supplier & Lead Management",
    description:
      "Made-in-China.com agency: supplier showroom management, export catalog optimization, search visibility, advertising, RFQ handling and buyer acquisition.",
    modifiedTime: "2026-09-04T08:36:38-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Made-in-China Agency | Supplier & Lead Management",
    description:
      "Made-in-China.com agency: supplier showroom management, export catalog optimization, search visibility, advertising, RFQ handling and buyer acquisition.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How is Made-in-China different from Alibaba.com?",
    a: "Both are export B2B marketplaces aimed at international buyers, and many suppliers list on both. Made-in-China.com skews more heavily toward industrial and machinery categories and leans harder on third-party audit and verification as a trust mechanism, where Alibaba.com has broader category coverage and a larger buyer base. Practically, the disciplines are the same — showroom credibility, catalog depth, search visibility and inquiry handling — but the competitive set and the buyer mix differ, so the listings and priorities are not identical.",
  },
  {
    q: "Is Audited Supplier status worth paying for?",
    a: "In most industrial categories, yes. It is one of the few signals a buyer can check independently before contacting you, and it moves you into a shortlist you would otherwise miss. The mistake we see constantly is suppliers paying for the audit and then never surfacing it — no badge placement, no report summary, no mention in the company profile. The status only earns its cost if a buyer actually encounters it.",
  },
  {
    q: "How quickly do we need to respond to inquiries?",
    a: "Faster than feels reasonable. Buyers message several audited suppliers at once and start shortlisting from whoever answers first with something usable. A same-day reply carrying lead time and tier pricing beats a next-day reply with a lower unit price more often than suppliers expect. We staff response cover against buyer time zones, not yours.",
  },
  {
    q: "Should we chase every RFQ?",
    a: "No — screen first. Every inquiry is worth testing against what you can actually produce, at what quantity, to which market’s certification requirements. Quoting everything burns the sales week and drags quotation quality down across the board. We quote properly on the ones worth winning: lead time, tier pricing, tooling cost where it applies, and the test reports that support the number.",
  },
  {
    q: "How should MOQ and tier pricing be set?",
    a: "From your own production economics, then used as a filter. Set it too low and you attract buyers who cost more to serve than they return; too high and you screen out the accounts that would have grown. We model it per product line and revisit it as the mix and the tooling change, rather than publishing one figure across the catalog.",
  },
  {
    q: "Is paid advertising worth it here?",
    a: "Yes, when it is structured. The failure mode is bidding on broad category terms and generating inquiries from traders and sub-MOQ buyers. Campaigns built by product line and buyer intent, with those terms excluded and budget weighted toward markets you can serve, perform very differently from the same budget spent broadly.",
  },
  {
    q: "Can you manage Made-in-China alongside Alibaba.com?",
    a: (
      <>
        Yes, and most export suppliers should run at least two. The showroom
        content, catalog and quotation process benefit from being built once
        and adapted, rather than duplicated. We keep the positioning
        consistent while respecting that the competitive set and buyer mix
        differ between platforms. See{" "}
        <Link href="/alibaba-b2b-agency/">Alibaba.com</Link> or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the Made-in-China account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — showroom, catalog, content, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-file-signature", value: "+2.6x", label: "Qualified inquiries" },
  { icon: "fa-solid fa-clock", value: "<3h", label: "Inquiry response" },
  { icon: "fa-solid fa-chart-column", value: "+41%", label: "RFQ win rate" },
  { icon: "fa-solid fa-gauge-high", value: "3.1x", label: "Ad-sourced leads" },
];

const heroChecks = [
  "Measured on qualified inquiries and wholesale orders, not on showroom views",
  "Audit and certification evidence presented the way sourcing managers evaluate it",
  "Inquiry response staffed against buyer time zones, not yours",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Run like a retail catalog",
    body: "Consumer-style product pages on a marketplace where buyers are assessing factories, capacity and compliance.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Slow inquiry response",
    body: "Buyers contacting five suppliers at once and hearing back from three before you open the message.",
  },
  {
    icon: "fa-solid fa-file-circle-question",
    title: "RFQs ignored or answered badly",
    body: "Quotation requests left unanswered, or replied to with a unit price and nothing a buyer can act on.",
  },
  {
    icon: "fa-solid fa-certificate",
    title: "Audit status unused",
    body: "Audited Supplier verification paid for and then never surfaced anywhere a buyer would notice it.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Thin product specifications",
    body: "Technical fields left blank, so products never surface in the filtered search sourcing managers rely on.",
  },
  {
    icon: "fa-solid fa-image",
    title: "No factory evidence",
    body: "No production line, no quality control, no capacity imagery — nothing that proves you manufacture at all.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-minus",
    title: "Invisible in showroom search",
    body: "Keyword coverage built from your product naming rather than from how export buyers actually search.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Advertising spent broadly",
    body: "Budget on category head terms generating inquiries from traders and buyers below your minimum order.",
  },
  {
    icon: "fa-solid fa-language",
    title: "One pitch for every market",
    body: "The same listing and the same terms for buyers in Germany, Brazil, the Gulf and Southeast Asia.",
  },
  {
    icon: "fa-solid fa-scale-unbalanced",
    title: "No MOQ or pricing logic",
    body: "Minimums and price breaks set arbitrarily, filtering out exactly the buyers you wanted to reach.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No pipeline visibility",
    body: "Showroom views and clicks reported, with no view of inquiries, quotations, samples or orders won.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Owned by nobody",
    body: "The account treated as an admin task rather than a sales channel, so response times and content quality drift.",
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
    body: "Day-to-day account operations, showroom upkeep, membership status and the weekly rhythm behind them.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Export Catalog Management",
    body: "Product creation, technical specifications, MOQ and tier pricing across the full range.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Showroom Search Visibility",
    href: "/ecommerce-seo/",
    body: "Keyword research from export sourcing behaviour, plus listing and attribute optimization.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Keyword Advertising",
    href: "/ecommerce-ppc/",
    body: "Showroom and product promotion bought against sourcing keywords, weighted to the product lines you can tool and ship at volume.",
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
    title: "Product & Factory Content",
    href: "/ecommerce-creative-content/",
    body: "Product photography, technical graphics, factory imagery and certification presentation.",
  },
  {
    num: "07",
    icon: "fa-solid fa-earth-europe",
    title: "International Buyer Strategy",
    href: "/ecommerce-marketing/",
    body: "Export market selection, certification fit and localisation for the markets your capacity and test reports actually support.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & B2B Performance",
    href: "/ecommerce-marketing/",
    body: "Inquiry, quotation and order tracking by product line, with cost per qualified inquiry measured against membership and promotion spend.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Buyer Research",
    items: [
      "Export sourcing keyword research per product line",
      "Competitor supplier and price benchmarking",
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
    "Audited Supplier and verification status maintained and presented properly",
    "Certifications, test reports and compliance documentation surfaced where buyers look",
  ],
  [
    "Factory, production line and quality-control imagery kept current",
    "Showroom layout, product grouping and featured product selection",
    "Company introduction and capability content written for a sourcing audience",
  ],
  [
    "Trade capability detail — export markets, terms, lead times and annual capacity",
    "Membership tier and showcase allocation reviewed against search competition",
    "Response performance and transaction history monitored as credibility signals",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from export sourcing behaviour, not retail search behaviour",
    "Product title optimization within character limits and for scan-reading",
    "Attribute completeness, which drives the filtered search B2B buyers rely on",
  ],
  [
    "Category placement and product grouping",
    "Technical specification depth as a relevance and quality input",
    "Certification and audit signals that affect shortlisting",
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
    "Showcase and featured placement allocated to products that convert to inquiries",
    "Negative and exclusion discipline against sub-MOQ and trader-only search terms",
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
  "Sample & negotiation",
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
      "Incoterms, sample policy and packaging stated up front",
      "Certification and capability evidence attached",
    ],
  },
  {
    title: "Response & Follow-Up",
    items: [
      "First-reply coverage against buyer time zones",
      "Defined follow-up cadence rather than one message",
      "Templates that still read as written by a person",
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
    img: "/images/mic-tile-main.webp",
    alt: "Eyeglasses arranged on a lit retail display",
    title: "Main product image",
  },
  {
    img: "/images/mic-tile-drawings.webp",
    alt: "A designer reviewing work on screen",
    title: "Technical drawings",
  },
  {
    img: "/images/mic-tile-factory.webp",
    alt: "Products moving along a factory conveyor",
    title: "Factory & production imagery",
  },
  {
    img: "/images/mic-tile-quality.webp",
    alt: "Checking finished textiles before dispatch",
    title: "Quality control imagery",
  },
  {
    img: "/images/mic-tile-cert.webp",
    alt: "Preparing textiles for quality checking",
    title: "Certification presentation",
  },
  {
    img: "/images/mic-tile-custom.webp",
    alt: "A cardboard shipping box",
    title: "Customisation & OEM examples",
  },
  {
    img: "/images/mic-tile-packaging.webp",
    alt: "Rows of pallets in a distribution warehouse",
    title: "Export packaging visuals",
  },
  {
    img: "/images/mic-tile-video.webp",
    alt: "A worker on a forklift inside a warehouse",
    title: "Factory tour video still",
  },
];

const contentLists: string[][] = [
  [
    "Product imagery that shows construction and finish rather than lifestyle context",
    "Technical drawings and specification graphics that answer the engineer’s questions",
    "Factory, production line and capacity imagery as capability evidence",
    "Quality control and testing documentation presented visibly",
  ],
  [
    "Certifications and audit reports surfaced where buyers look for them",
    "OEM, ODM and customisation examples that show what you can actually do",
    "Export packaging, carton and pallet detail for logistics-minded buyers",
    "Company content written for a sourcing audience rather than a consumer one",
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
      "Export market selection by demand, competition and served capability",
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
      "Incoterms, payment terms and lead times set per market and buyer type",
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
    "Audit status, buyer feedback and transaction history",
    "Competitor supplier positioning and pricing movement",
    "Pipeline reporting by stage rather than a showroom traffic dashboard",
  ],
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Audit status and report age, showroom completeness, catalog attributes, search visibility, promotion spend, inquiry response times and inquiry-to-order conversion reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Sourcing-keyword research, benchmarking against the audited suppliers you appear beside, and market prioritisation against what you can certify and ship.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan covering audit renewal, showroom, catalog attributes, search, promotion and inquiry handling, with named owners and a target at each pipeline stage.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Showroom and catalog first, because advertising into a thin profile produces inquiries that go nowhere.",
  },
  {
    num: "05",
    title: "Advertise & Acquire",
    body: "Promotion bought against sourcing terms by product line, plus a standing routine for quoting the inquiries worth winning.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Pipeline monitored weekly by stage, then scaling — more product lines, more markets, or a higher membership tier where the numbers justify it.",
  },
];

const fitRows = [
  {
    goal: "Launch on Made-in-China",
    fit: "Account setup, showroom build, audit preparation, catalog upload with full attribute coverage, MOQ and tier pricing, and a launch plan.",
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
    fit: "Attribute, MOQ and tier-pricing work so the buyers who reach you are ones you can serve profitably.",
  },
  {
    goal: "Win more RFQs",
    fit: "RFQ management — opportunity screening, quotation structure and follow-up cadence.",
  },
  {
    goal: "Strengthen supplier credibility",
    fit: "Showroom, audit status, certifications and capability content.",
  },
  {
    goal: "Enter new export markets",
    fit: "International buyer strategy — market prioritisation, localisation and positioning.",
  },
  {
    goal: "Scale wholesale revenue",
    fit: "Integrated B2B strategy across showroom, catalog, search, ads and pipeline.",
  },
];

type WhyCard = { icon: string; title: string; body: ReactNode };

const whyUs: WhyCard[] = [
  {
    icon: "fa-solid fa-handshake",
    title: "B2B Funnel Expertise",
    body: "We run it as a lead pipeline — showroom visibility, inquiry, quotation, negotiation, order — not as a storefront.",
  },
  {
    icon: "fa-solid fa-stopwatch",
    title: "Response Time Treated Seriously",
    body: "Inquiry and RFQ response measured and staffed, because it is the input buyers judge suppliers on first.",
  },
  {
    icon: "fa-solid fa-certificate",
    title: "Audit Evidence Presented Properly",
    body: "Verification, certifications and factory detail surfaced the way a sourcing manager evaluates them.",
  },
  {
    icon: "fa-solid fa-filter",
    title: "Lead Quality Over Lead Volume",
    body: "MOQ, tier pricing and market targeting set so inquiries arrive from buyers you can serve at a margin.",
  },
  {
    icon: "fa-solid fa-earth-europe",
    title: "International Market Awareness",
    body: "Market-by-market planning: which certifications to lead with, how to position against the suppliers beside you, and what to localise for each destination.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Data-Driven Optimization",
    body: "Decisions come from sourcing search terms, inquiry sources and quotation outcomes — not from category habit.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Pipeline Reporting",
    body: "Pipeline reporting by product line and destination market: inquiries in, quotations out, negotiations open, orders closed.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Multi-Marketplace Capability",
    body: (
      <>
        Made-in-China alongside{" "}
        <Link href="/alibaba-b2b-agency/">Alibaba.com</Link> and{" "}
        <Link href="/1688-b2b-agency/">1688</Link>, on one commercial
        strategy.
      </>
    ),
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
    name: "Weiland Machinery",
    sub: "Made-in-China — industrial equipment manufacturer",
    img: "/images/mic-case-weiland.webp",
    alt: "A team working on a factory floor",
    gallery: "Weiland factory capability",
    challenge:
      "Average inquiry response time of 21 hours, with roughly a third never answered. Audited Supplier status held for two years and shown nowhere.",
    services: "RFQ and inquiry management, showroom management, analytics.",
    strategy:
      "Staff the inbox against buyer time zones, rebuild the showroom around audit and capacity evidence, and track every inquiry to quotation.",
    result:
      "Response time under three hours, qualified inquiries up 2.6x within two quarters, and nine new export accounts opened.",
    metrics: [
      { value: "<3h", label: "Response time" },
      { value: "2.6x", label: "Qualified inquiries" },
      { value: "9", label: "New accounts" },
    ],
  },
  {
    name: "Nordray Plastics",
    sub: "Made-in-China — injection moulding supplier",
    img: "/images/mic-case-nordray.webp",
    alt: "Operators running heavy machinery in a factory",
    gallery: "Nordray technical drawings",
    challenge:
      "Quotations sent as a unit price with no tooling cost, no lead time and no tolerance detail, so technical buyers stopped replying after the first exchange.",
    services: "RFQ management, catalog management, product and company content.",
    strategy:
      "Rebuild the quotation format around tooling, tiers, tolerances and lead times, and add technical drawings to every listing.",
    result:
      "RFQ win rate up 41%, average order value up 28%, and the sales team spending its week on fewer, better-qualified conversations.",
    metrics: [
      { value: "+41%", label: "RFQ win rate" },
      { value: "+28%", label: "Avg order value" },
      { value: "-35%", label: "Unqualified leads" },
    ],
  },
  {
    name: "Kaisen Electronics",
    sub: "Made-in-China — components manufacturer",
    img: "/images/mic-case-kaisen.webp",
    alt: "Workers operating a large industrial machine",
    gallery: "Kaisen component range",
    challenge:
      "Keyword advertising spending most of its budget on broad category terms, generating inquiries from traders and from buyers below the minimum production run.",
    services: "Keyword advertising, search visibility, international buyer strategy.",
    strategy:
      "Restructure campaigns by product line and buyer intent, exclude trader-only terms, and prioritise five export markets over thirty.",
    result:
      "Ad-sourced qualified leads up 3.1x on the same annual budget, with cost per qualified lead down 54%.",
    metrics: [
      { value: "3.1x", label: "Qualified leads" },
      { value: "-54%", label: "Cost per lead" },
      { value: "5", label: "Priority markets" },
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
    <div className="mic-card-head">
      <span className="mic-tile mic-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mic-list-card">
      <div className="mic-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MadeInChinaB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mic-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Made-in-China.com B2B Management</Pill>
              <h1>
                Made-in-China Agency for Export Manufacturer Growth
              </h1>
              <p className="lead">
                Supplier showroom and Audited Supplier management, export
                catalog optimization, search visibility, keyword advertising,
                RFQ and inquiry handling, and international buyer strategy —
                run as a B2B lead engine for manufacturers selling into export
                markets.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mic-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Made-in-China audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mic-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/mic-hero.webp"
                  alt="Industrial textile factory with machinery and pipes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mic-hero-stats">
                {heroStats.map((s) => (
                  <div className="mic-hero-stat" key={s.label}>
                    <span className="mic-hero-stat-icon">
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
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>B2B challenges we solve on Made-in-China</h2>
            <p className="lead">
              Made-in-China.com is an export marketplace built around
              manufacturing credibility. Twelve problems below, and most
              suppliers we audit are losing on at least six of them.
            </p>
          </div>
          <div className="mic-prob-grid">
            {problems.map((p) => (
              <article className="mic-prob-card" key={p.title}>
                <span className="mic-tile mic-tile-orange mic-tile-lg">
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
      <section className="section section-soft mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Made-in-China services</h2>
            <p className="lead">
              Eight services covering the whole account. On Made-in-China.com
              the audit report is the credibility document buyers read first,
              so showroom evidence and inquiry handling carry more weight than
              listing volume.
            </p>
          </div>
          <div className="mic-services-grid">
            {services.map((s) => (
              <article className="mic-service-card" key={s.num}>
                <p className="mic-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mic-closing">
            Also listed on other B2B marketplaces? See{" "}
            <Link href="/alibaba-b2b-agency/">Alibaba.com</Link>,{" "}
            <Link href="/1688-b2b-agency/">1688</Link>,{" "}
            <Link href="/dhgate-b2b-agency/">DHgate</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Profile */}
      <section className="section section-soft mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-compass" center>
              Profile
            </Pill>
            <h2>Supplier showroom &amp; profile management</h2>
            <p className="lead">
              Your showroom is the shortlisting document. A sourcing manager
              comparing five factories reads it before your product page and
              decides from it whether you are worth an inquiry.
            </p>
          </div>
          <ListCard lists={profileLists} />
          <p className="mic-closing">
            Same operating discipline as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to a B2B export supplier account.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Export product catalog optimization</h2>
            <p className="lead">
              A Made-in-China.com catalog is read as a capability document.
              Buyers filter on specification, certification, MOQ and
              customisation, and the attribute fields decide whether you
              appear in that filtered view at all.
            </p>
          </div>
          <div className="mic-ops-grid">
            {catalogCards.map((c) => (
              <article className="mic-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mic-closing">
            The metric that matters is inquiries per product, not orders per
            visit. A product with showroom traffic and no inquiries is usually
            missing specification depth, or carries an MOQ that screens out
            the buyers who found it.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Made-in-China search visibility</h2>
            <p className="lead">
              Made-in-China.com search weighs keyword relevance, information
              completeness, audit and membership status, and response
              performance together. Keyword work alone moves one of the four.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mic-closing">
            Marketplace search and web search are different disciplines. Our
            web methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Advertising &amp; buyer acquisition</h2>
            <p className="lead">
              Paid placement here buys inquiries, not orders. That changes how
              it should be structured, measured and excluded — the goal is
              fewer, better-qualified conversations rather than more clicks.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mic-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Pipeline — navy */}
      <section className="section mic-page mic-navy">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-map-location-dot" center tone="dark">
              Pipeline
            </Pill>
            <h2>RFQ &amp; lead opportunity management</h2>
            <p className="lead">
              This is where Made-in-China.com revenue is won or lost. The
              funnel runs from showroom visibility to a wholesale order
              through quotations and people, not through a checkout.
            </p>
          </div>
          <div className="mic-journey" aria-label="Lead pipeline">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mic-journey-item">
                <h4 className="mic-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mic-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mic-conv-grid">
            {pipelineCards.map((c) => (
              <article className="mic-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mic-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mic-closing mic-closing-navy">
            Most suppliers can double results here before touching visibility
            — by replying inside the buyer’s working day, quoting with lead
            times and tier pricing, and following up more than once.
          </p>
        </div>
      </section>

      {/* 9. Content */}
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-camera" center>
              Content
            </Pill>
            <h2>Product &amp; company content</h2>
            <p className="lead">
              Export buyers are picking a manufacturing partner, not an item.
              What persuades them is evidence: audit findings, certification
              scans, production line photography and tolerance detail. Eight
              asset types below, in the order they earn their production cost.
            </p>
          </div>
          <div className="mic-tiles-grid">
            {contentTiles.map((t) => (
              <div className="mic-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mic-bullets-card">
            <div className="mic-bullets-grid">
              {contentLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mic-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 10. Markets */}
      <section className="section section-soft mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-globe" center>
              Markets
            </Pill>
            <h2>International buyer &amp; market strategy</h2>
            <p className="lead">
              Deciding which export markets you are actually trying to win
              changes your keywords, your certifications, your pricing and
              your quotation format. Most suppliers skip this and market to
              everyone equally, which means marketing to nobody in particular.
            </p>
          </div>
          <div className="mic-timeline" aria-label="Market strategy steps">
            {marketSteps.map((label, i) => (
              <span key={label} className="mic-timeline-item">
                <h4 className="mic-timeline-chip">{label}</h4>
                {i < marketSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mic-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mic-ops-grid">
            {marketCards.map((c) => (
              <article className="mic-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mic-closing">
            Certification is the dividing line. A supplier cleared for the EU
            and one selling into Latin America rarely hold the same marks,
            quote on the same terms or present the same test reports. Deciding
            which markets you are actually chasing sets everything downstream.
          </p>
        </div>
      </section>

      {/* 11. Health */}
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>B2B marketplace performance</h2>
            <p className="lead">
              The monitoring layer. Here the metrics that matter sit in the
              pipeline rather than in the showroom, and response performance
              feeds back into visibility.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Made-in-China growth process</h2>
            <p className="lead">
              Six steps. The pipeline sits underneath all of them, because
              visibility only matters if the inquiry it produces gets answered
              properly.
            </p>
          </div>
          <div className="mic-steps-grid">
            {steps.map((s) => (
              <article className="mic-step-card" key={s.num}>
                <p className="mic-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mic-closing">
            The single highest-return fix on most accounts here is response
            time. Buyers shortlist from who replies first with something
            useful, long before they compare on price.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Fit
            </Pill>
            <h2>Made-in-China services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most suppliers
              need two of these, not eight.
            </p>
          </div>
          <div className="mic-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`mic-compare-row${i % 2 === 1 ? " mic-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Made-in-China</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="mic-why-grid">
            {whyUs.map((w) => (
              <article className="mic-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Made-in-China results &amp; case studies</h2>
            <p className="lead">
              Three suppliers with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="mic-case-grid">
            {cases.map((c) => (
              <article className="mic-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="mic-case-sub">{c.sub}</p>
                <Image
                  className="mic-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="mic-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mic-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mic-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mic-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mic-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mic-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mic-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mic-case-btns">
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
      <section className="section mic-page">
        <div className="container">
          <div className="mic-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Made-in-China FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Made-in-China
              conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mic-page final-cta-blue mic-cta">
        <div className="container">
          <h2>Find out why your Made-in-China inquiries are not becoming orders</h2>
          <p className="lead">
            Book a Made-in-China.com audit. We will review audit status,
            showroom completeness, catalog attributes, search visibility,
            promotion spend, RFQ activity and inquiry-to-order conversion,
            then name the two fixes that matter most — whether or not you hire
            us.
          </p>
          <div className="btn-row mic-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              Made-in-China audit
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
