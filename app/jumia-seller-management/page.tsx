import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Jumia Seller Management Agency | Africa Marketplace",
  description:
    "Jumia seller management across Africa: Seller Center operations, catalog and listings, Jumia advertising, campaigns, fulfilment and regional marketplace growth.",
  alternates: { canonical: "https://dazzlecommerce.com/jumia-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/jumia-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Jumia Seller Management Agency | Africa Marketplace",
    description:
      "Jumia seller management across Africa: Seller Center operations, catalog and listings, Jumia advertising, campaigns, fulfilment and regional marketplace growth.",
    modifiedTime: "2026-09-04T08:35:54-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jumia Seller Management Agency | Africa Marketplace",
    description:
      "Jumia seller management across Africa: Seller Center operations, catalog and listings, Jumia advertising, campaigns, fulfilment and regional marketplace growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Which Jumia markets do you cover?",
    a: "Nigeria, Kenya, Egypt, Morocco, Ghana, Ivory Coast, Senegal and Uganda. The platform mechanics are broadly consistent, but currency, category demand, language and logistics reach are not, so each country gets its own plan rather than a copy of the last one.",
  },
  {
    q: "Why does Seller Score matter so much?",
    a: "Because it is not just a badge. Score components — dispatch timeliness, cancellation rate, out-of-stock rate, customer ratings — feed into how much visibility your products get and whether you are eligible for campaigns and for Jumia Express. A store with a suppressed score is paying for advertising into a throttled position, which is the most expensive way to trade on this platform.",
  },
  {
    q: "How do we reduce failed deliveries?",
    a: "Mostly through listing accuracy. A large share of doorstep refusals come from a buyer receiving something that does not match what they thought they ordered — wrong size, wrong shade, wrong quantity, unclear compatibility. Fixing specification clarity, adding the right graphics and stating delivery timing honestly cuts refusals more than any operational change. Encouraging prepayment on higher-value items helps as well.",
  },
  {
    q: "Is Jumia Express worth using?",
    a: "It depends on your margin, your category and how spiky your demand is around campaigns. Express helps with dispatch speed, buy-position and campaign eligibility, and it absorbs the Black Friday volume spike. It is not always cheaper than seller-fulfilled. We model it per SKU and per country rather than assuming it, and a split across both is often the right answer.",
  },
  {
    q: "When should Black Friday planning start?",
    a: "A full quarter ahead, at minimum. The commercial decisions that matter — what stock to hold, at what price, in which country, with what assets — all have lead times. By the time registration opens, the useful decisions have usually already been made or missed.",
  },
  {
    q: "Do you handle French and Arabic listings?",
    a: "Yes. Francophone West Africa and the North African markets need genuine local-language listings rather than machine-translated English, and the keyword research has to be done in the language buyers actually search in. We treat this as market work rather than translation work.",
  },
  {
    q: "Can you manage Jumia alongside other marketplaces?",
    a: (
      <>
        Yes. Jumia sits well alongside noon for sellers covering both Africa
        and the Gulf, and alongside your own store. Catalogs, pricing and
        campaign calendars benefit from being planned together, with the
        platform differences respected rather than flattened. See{" "}
        <Link href="/noon-seller-management/">noon</Link> or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the Seller Center account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+2.8x", label: "Black Friday GMV" },
  { icon: "fa-solid fa-gauge-high", value: "94%", label: "Seller Score" },
  { icon: "fa-solid fa-rotate-left", value: "-34%", label: "Failed deliveries" },
  { icon: "fa-solid fa-chart-line", value: "4.1x", label: "Ad ROAS" },
];

const heroChecks = [
  "Seller Score treated as a commercial metric, because it gates visibility and campaign access",
  "Cash-on-delivery rejection cost modelled into margin rather than discovered at month end",
  "Black Friday and Anniversary planned a quarter ahead, when stock decisions still change outcomes",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-arrow-trend-down",
    title: "Seller Score quietly falling",
    body: "Late dispatch, cancellations and out-of-stock items dragging the score down, which restricts visibility and campaign eligibility long before anyone notices.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Failed deliveries eating margin",
    body: "Cash-on-delivery parcels refused at the door, with the outbound and return legs both paid for and no revenue against them.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "Incomplete product attributes",
    body: "Required fields left blank at upload, so products never surface in filtered browsing where a large share of the traffic sits.",
  },
  {
    icon: "fa-solid fa-image",
    title: "Images rejected or quality-flagged",
    body: "Listings blocked or downranked for background, resolution or watermark breaches that take minutes to fix and months to notice.",
  },
  {
    icon: "fa-solid fa-calendar-xmark",
    title: "Black Friday planned in October",
    body: "The largest commercial window of the year approached without stock cover, pricing or assets ready in time.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Advertising run without structure",
    body: "One campaign, one budget, no separation by product margin or objective, so nothing can be judged or scaled.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Wrong fulfilment model",
    body: "Everything seller-fulfilled when Jumia Express would win the buy position, or everything on Express when the margin cannot carry it.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "One listing for eight countries",
    body: "English content copied into francophone and Arabic-speaking markets with no local adaptation and no local pricing.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Stock-outs during campaigns",
    body: "Selling out on day one, losing the revenue and the ranking momentum the campaign traffic was building.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Reviews and ratings unmanaged",
    body: "Negative reviews driven by delivery and expectation problems rather than by the product, left to accumulate unanswered.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "Commission, fulfilment fees, return cost and failed-delivery cost sitting outside the reporting entirely.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Managed as a side channel",
    body: "One person covering several marketplaces, so score drift and campaign deadlines are found too late to act on.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Jumia Account Management",
    href: "/ecommerce-management/",
    body: "Seller Center operations, store settings, shipping configuration and the weekly rhythm that keeps Seller Score healthy.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Product creation, attributes, variations and catalog hygiene across the SKU estate and across markets.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Jumia SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword and attribute research for Jumia search, including French and Arabic terms where the market needs them.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Jumia Advertising Management",
    href: "/ecommerce-ppc/",
    body: "Sponsored placement structured by product, margin band and objective rather than one shared budget.",
  },
  {
    num: "05",
    icon: "fa-solid fa-calendar-days",
    title: "Campaign & Promotion Management",
    body: "Black Friday, Anniversary, Tech Week and category campaigns — registration, pricing, stock and assets.",
  },
  {
    num: "06",
    icon: "fa-solid fa-camera",
    title: "Product Content & Creative",
    href: "/ecommerce-creative-content/",
    body: "Listing imagery, specification graphics, campaign banners and official store creative.",
  },
  {
    num: "07",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Listing effectiveness, pricing, delivery clarity and the trust signals that close a cash-on-delivery buyer.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Performance analysis, contribution modelling including failed-delivery cost, and multi-country expansion planning.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Keyword research per country including French and Arabic terms",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built to Jumia conventions and mobile search behaviour",
      "Key features and specifications completed in full",
      "Descriptions structured for mobile reading and objection handling",
      "Attributes completed to category requirement",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Category placement and product taxonomy",
      "Variations and SKU structure across countries",
      "Bulk upload templates and feed hygiene",
      "Image compliance with platform guidelines",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Content completeness tracked product by product",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller Center account management — users, settings and notifications",
    "Product creation, updates and resolution of rejected or quality-flagged listings",
    "Pricing, flash sales, vouchers and promotion configuration",
  ],
  [
    "Official Store setup and store page maintenance where eligible",
    "Operational monitoring — out-of-stock, inactive and pending-approval products",
    "Inventory coordination including campaign stock cover per country",
  ],
  [
    "Fulfilment management across Jumia Express and seller-fulfilled orders",
    "Performance reporting on GMV, ad spend, Seller Score and delivery metrics",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Keyword research from Jumia search behaviour per country",
    "Title optimization within character limits and for mobile truncation",
    "French and Arabic keyword coverage in the markets that need it",
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content completeness — images, specifications and description depth",
  ],
  [
    "Sales history and price competitiveness as relevance evidence",
    "Competitor visibility and price-position tracking by country",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored product placement in search and category browsing",
    "Campaign structure by product, margin band and objective rather than one budget",
    "Keyword and product targeting with negative discipline reviewed weekly",
  ],
  [
    "Bid management by placement and competitive position",
    "Budget pacing built around Black Friday, Anniversary and Tech Week windows",
    "Display and homepage placement evaluated against measured incremental return",
  ],
  [
    "Promotion and advertising interaction modelled rather than managed separately",
    "Country-level budget allocation based on contribution, not on GMV alone",
    "Performance measured against contribution after fulfilment and failed-delivery cost",
  ],
];

const healthLists: string[][] = [
  [
    "Seller Score monitoring against thresholds, component by component",
    "Dispatch and drop-off timeliness tracked per country",
    "Cancellation and out-of-stock rate management",
  ],
  [
    "Listing status — rejected, inactive, deboosted and out-of-stock items",
    "Inventory and availability monitoring, including campaign stock cover",
    "Returns, refusals and failed-delivery analysis by product and by reason",
  ],
  [
    "Reviews and ratings monitored and responded to on a defined cadence",
    "Pricing and price-competitiveness monitoring by country",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/jumia-tile-main.webp",
    alt: "A labelled bottle photographed against a plain backdrop",
    title: "Main product image",
  },
  {
    img: "/images/jumia-tile-thumbs.webp",
    alt: "A tablet showing a rising performance graph",
    title: "Mobile-legible thumbnails",
  },
  {
    img: "/images/jumia-tile-spec.webp",
    alt: "A designer working with a drawing tablet and colour swatches",
    title: "Specification graphics",
  },
  {
    img: "/images/jumia-tile-lifestyle.webp",
    alt: "An armchair beside a styled shelf unit",
    title: "Lifestyle images",
  },
  {
    img: "/images/jumia-tile-variation.webp",
    alt: "Red, yellow and green colour samples",
    title: "Variation imagery",
  },
  {
    img: "/images/jumia-tile-store.webp",
    alt: "Design books open beside a tablet and stylus",
    title: "Official Store banners",
  },
  {
    img: "/images/jumia-tile-campaign.webp",
    alt: "An artist working on a digital tablet in a studio",
    title: "Campaign & deal tiles",
  },
  {
    img: "/images/jumia-tile-size.webp",
    alt: "A tape measure wrapped around a hand for scale",
    title: "Size & fit guides",
  },
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Jumia guidelines and legible at feed thumbnail size",
    "Image weight kept sensible, because much of the audience browses on mobile data",
    "Specification graphics answering the questions that cause refusals at the door",
    "Lifestyle imagery establishing context and use case for the local market",
  ],
  [
    "Variation imagery so options are chosen correctly the first time",
    "Official Store creative kept current where store status is held",
    "Campaign and deal tiles prepared ahead of registration deadlines",
    "Size, fit and compatibility guides for the categories where returns cluster",
  ],
];

const journeyLabels = ["Visibility", "Listing", "Order placed", "Parcel accepted"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price position against local competing offers",
      "Titles and attributes aligned to buying intent",
      "Variation and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Image sequence legible on a small screen",
      "Specification clarity and expectation setting",
      "Delivery time and cost stated without ambiguity",
    ],
  },
  {
    title: "Trust",
    items: [
      "Seller rating, reviews and store credibility signals",
      "Official Store badging where eligible",
      "Return and warranty terms stated clearly",
    ],
  },
  {
    title: "Acceptance",
    items: [
      "Expectation accuracy to reduce door-step refusals",
      "Address quality and delivery-window communication",
      "JumiaPay adoption where it improves acceptance",
    ],
  },
];

const regionalTimeline = [
  "Market selection",
  "Catalog & pricing",
  "Stock placement",
  "Logistics route",
  "Delivery & payment",
  "Reconciliation",
];

const regionalCards: OpsCard[] = [
  {
    icon: "fa-solid fa-map-location-dot",
    title: "Market Strategy",
    items: [
      "Country selection by category demand rather than population size",
      "Local pricing set against landed cost, duty and local competition",
      "Language coverage — English, French and Arabic where the market requires it",
    ],
  },
  {
    icon: "fa-solid fa-boxes-packing",
    title: "Fulfilment Model",
    items: [
      "Jumia Express versus seller-fulfilled modelled per SKU and per country",
      "Drop-off station and pickup scheduling built into the dispatch routine",
      "Stock placement close to the demand rather than in one warehouse",
    ],
  },
  {
    icon: "fa-solid fa-money-bill-wave",
    title: "Payments & COD",
    items: [
      "Cash on delivery share tracked per country and per category",
      "JumiaPay adoption encouraged where it improves acceptance rates",
      "Failed-delivery and rejection cost modelled into product margin",
    ],
  },
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Commercial Control",
    items: [
      "Commission, fulfilment fee and return cost reconciled per order",
      "Payout cycles tracked and matched against expected settlement",
      "Currency movement factored into pricing reviews rather than absorbed",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Seller Score, catalog, content completeness, search visibility, advertising, campaign history and delivery economics reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and price-position research per country, plus a contribution model with commission, fulfilment, returns and failed deliveries in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan built around Black Friday, Anniversary and category campaigns, with named owners, target metrics and stock planning per market.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Seller Score and catalog first, so campaigns and advertising land on a healthy store rather than amplifying a broken one.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Sponsored placement structured and paced to the calendar, with country budgets allocated on contribution.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Score, delivery metrics and contribution monitored weekly, then scaling — more SKUs, Jumia Express, Official Store, or additional countries.",
  },
];

const fitRows = [
  {
    goal: "Launch on Jumia",
    fit: "Account setup, catalog upload, category approval, shipping configuration and a launch plan per country.",
  },
  {
    goal: "Improve product visibility",
    fit: "Jumia SEO — keyword research, attribute completion and content completeness work.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus sponsored placement plus campaign participation, in that order.",
  },
  {
    goal: "Recover Seller Score",
    fit: "Operations — dispatch, cancellation and stock discipline brought back above threshold.",
  },
  {
    goal: "Win Black Friday",
    fit: "Campaign management — registration, pricing, stock cover, assets and traffic scaling.",
  },
  {
    goal: "Cut failed deliveries",
    fit: "Listing accuracy, expectation setting, address quality and payment-method work.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "Advertising restructure — separation by product, margin band and objective, then pacing.",
  },
  {
    goal: "Expand across countries",
    fit: "Multi-market strategy across Nigeria, Kenya, Egypt, Morocco and West Africa on one catalog plan.",
  },
];

const whyUs: OpsCard[] = [
  {
    icon: "fa-solid fa-store",
    title: "Marketplace-Focused Expertise",
    items: [],
  },
  {
    icon: "fa-solid fa-gauge-high",
    title: "Seller Score Treated Commercially",
    items: [],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Delivery Economics Modelled",
    items: [],
  },
  {
    icon: "fa-solid fa-calendar-check",
    title: "Campaign Planning as a Discipline",
    items: [],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Multi-Country Awareness",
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
  "Jumia behaves differently from Western marketplaces, and we work to how it actually ranks, sells and delivers.",
  "Score components monitored weekly because they gate visibility, campaigns and Express eligibility.",
  "Failed deliveries and returns priced into product margin rather than discovered in the payout statement.",
  "Black Friday and Anniversary planned a quarter ahead, when stock and pricing decisions still change the outcome.",
  "Eight markets with different currency, language, category demand and logistics reach, planned separately.",
  "Search terms, product-level conversion and delivery data drive decisions rather than category folklore.",
  "Contribution after commission, fulfilment, returns and failed deliveries — less flattering, more useful.",
  "Jumia alongside noon, Amazon and your own store, on one catalog strategy and one forecast.",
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
    name: "Kanto Home",
    sub: "Jumia Nigeria & Ghana — home and kitchen",
    img: "/images/jumia-case-kanto.webp",
    alt: "Three stainless steel pans on white tiles",
    gallery: "Kanto Home listing imagery",
    challenge:
      "Seller Score at 71 after a quarter of late dispatch and stock-outs, with visibility suppressed across the whole catalog.",
    services: "Account management, catalog management and analytics.",
    strategy:
      "Rebuild the dispatch routine around drop-off windows, cut the SKU count to what could be held reliably, and clear the inactive listings.",
    result:
      "Seller Score to 94 within one quarter, organic impressions up 2.4x, and campaign eligibility restored in time for Black Friday.",
    metrics: [
      { value: "94", label: "Seller Score" },
      { value: "2.4x", label: "Impressions" },
      { value: "+58%", label: "GMV" },
    ],
  },
  {
    name: "Lumea Beauty",
    sub: "Jumia Kenya & Egypt — beauty",
    img: "/images/jumia-case-lumea.webp",
    alt: "A fan of colour swatches on a surface",
    gallery: "Lumea specification graphics",
    challenge:
      "A third of cash-on-delivery parcels refused at the door, with both shipping legs paid and the return stock arriving damaged.",
    services: "Listing optimization, creative, conversion optimization.",
    strategy:
      "Rewrite listings to set accurate expectations on size, shade and quantity, add specification graphics, and push JumiaPay adoption on the highest-value SKUs.",
    result:
      "Failed deliveries down 34%, contribution up 27% on flat GMV, and returns-related negative reviews down by more than half.",
    metrics: [
      { value: "-34%", label: "Failed deliveries" },
      { value: "+27%", label: "Contribution" },
      { value: "4.6", label: "Avg rating" },
    ],
  },
  {
    name: "Voltway",
    sub: "Jumia Nigeria — consumer electronics",
    img: "/images/jumia-case-voltway.webp",
    alt: "A laptop being used for design work",
    gallery: "Voltway campaign creative",
    challenge:
      "One advertising campaign carrying 900 SKUs on a single budget, so nothing could be judged, paused or scaled on its own performance.",
    services: "Advertising management, campaign management, analytics.",
    strategy:
      "Split campaigns by margin band and objective, pace budget into the Black Friday and Tech Week windows, and allocate by contribution rather than GMV.",
    result:
      "ROAS from 1.7x to 4.1x on the same annual spend, and Black Friday GMV up 2.8x year on year.",
    metrics: [
      { value: "4.1x", label: "ROAS" },
      { value: "2.8x", label: "BF GMV" },
      { value: "+41%", label: "Ad revenue" },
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
    <div className="jum-card-head">
      <span className="jum-tile jum-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jum-list-card">
      <div className="jum-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JumiaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jum-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Jumia Seller Management</Pill>
              <h1>
                Jumia Seller Management for African Marketplace Growth
              </h1>
              <p className="lead">
                Seller Center operations, catalog and listing quality, Jumia
                advertising, campaign and promotion planning, fulfilment
                strategy and creative — managed as one channel across Nigeria,
                Kenya, Egypt, Morocco, Ghana, Ivory Coast, Senegal and Uganda.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jum-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Jumia audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jum-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jumia-hero.webp"
                  alt="Trader standing at a produce stall in an African market"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jum-hero-stats">
                {heroStats.map((s) => (
                  <div className="jum-hero-stat" key={s.label}>
                    <span className="jum-hero-stat-icon">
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
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Jumia seller challenges we solve</h2>
            <p className="lead">
              Jumia rewards catalog quality, operational reliability and
              campaign discipline. Most struggling stores are losing on Seller
              Score and on delivery economics at the same time, and usually
              cannot see either clearly.
            </p>
          </div>
          <div className="jum-prob-grid">
            {problems.map((p) => (
              <article className="jum-prob-card" key={p.title}>
                <span className="jum-tile jum-tile-orange jum-tile-lg">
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
      <section className="section section-soft jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Jumia services</h2>
            <p className="lead">
              Eight services covering the whole store. On Jumia, operations
              and catalog quality carry disproportionate weight, so that is
              where the emphasis sits.
            </p>
          </div>
          <div className="jum-services-grid">
            {services.map((s) => (
              <article className="jum-service-card" key={s.num}>
                <p className="jum-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jum-closing">
            Also selling on Noon or Daraz? See{" "}
            <Link href="/noon-seller-management/">noon</Link>,{" "}
            <Link href="/daraz-seller-management/">Daraz</Link>, or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">
              The weekly operational work. On Jumia, dispatch performance and
              Seller Score suppress visibility directly, which makes
              operations commercial work rather than admin.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jum-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, applied to Jumia Seller Center.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              Catalog completeness drives search relevance, filtered browsing
              and campaign eligibility on Jumia. It is the input most sellers
              leave half finished at upload and never revisit.
            </p>
          </div>
          <div className="jum-ops-grid">
            {catalogCards.map((c) => (
              <article className="jum-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jum-closing">
            On a marketplace where a large share of orders are paid at the
            door, a listing that sets the wrong expectation does not just fail
            to convert — it generates a refused parcel you pay to ship twice.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Jumia search &amp; organic visibility</h2>
            <p className="lead">
              Jumia search weighs relevance, content completeness, sales
              history, price competitiveness and seller performance together.
              Keywords alone address one of five.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jum-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Jumia advertising &amp; paid growth</h2>
            <p className="lead">
              Sponsored placement on Jumia works when it is structured. One
              campaign carrying the whole catalog on a single budget is the
              most common structural mistake we inherit.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jum-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content, imagery &amp; store creative</h2>
            <p className="lead">
              Jumia buyers browse on mobile, often on constrained connections,
              and often pay at the door. Eight asset types below, in the order
              they usually earn their production cost.
            </p>
          </div>
          <div className="jum-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jum-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jum-bullets-card">
            <div className="jum-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jum-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jum-page jum-navy">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything
              upstream. On a cash-on-delivery marketplace, the conversion that
              matters is the parcel that gets accepted.
            </p>
          </div>
          <div className="jum-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jum-journey-item">
                <h4 className="jum-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right jum-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jum-conv-grid">
            {conversionCards.map((c) => (
              <article className="jum-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jum-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jum-closing jum-closing-navy">
            Most Jumia sellers optimise the click and ignore the doorstep. The
            second one is where the money actually leaks, and listing content
            is the main lever on it.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">
              The monitoring layer. On Jumia, Seller Score and delivery metrics
              restrict visibility and campaign eligibility directly, so this
              is watched weekly rather than quarterly.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Regional */}
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-earth-africa" center>
              Regional
            </Pill>
            <h2>Regional execution across African markets</h2>
            <p className="lead">
              Jumia is not one marketplace. Nigeria, Kenya, Egypt, Morocco,
              Ghana, Ivory Coast, Senegal and Uganda differ on currency,
              category demand, logistics reach and payment behaviour.
              Execution is regional or it is guesswork.
            </p>
          </div>
          <div className="jum-timeline" aria-label="Regional workflow">
            {regionalTimeline.map((label, i) => (
              <span key={label} className="jum-timeline-item">
                <h4 className="jum-timeline-chip">{label}</h4>
                {i < regionalTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right jum-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jum-ops-grid">
            {regionalCards.map((c) => (
              <article className="jum-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jum-closing">
            On a cash-on-delivery marketplace, a parcel that is refused at the
            door still costs you the outbound and return leg. That number
            belongs in your product margin model, not in a surprise line at
            month end.
          </p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Jumia growth process</h2>
            <p className="lead">
              Six steps. The campaign calendar sits underneath all of them,
              because the registration dates are fixed and stock decisions have
              to be made long before them.
            </p>
          </div>
          <div className="jum-steps-grid">
            {steps.map((s) => (
              <article className="jum-step-card" key={s.num}>
                <p className="jum-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jum-closing">
            Fixing Seller Score before increasing ad spend is the cheapest
            sequencing decision available on this platform. Paid traffic to a
            suppressed store buys you clicks and not much else.
          </p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Jumia services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="jum-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`jum-compare-row${i % 2 === 1 ? " jum-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Jumia</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="jum-why-grid">
            {whyUs.map((w, i) => (
              <article className="jum-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Jumia results &amp; case studies</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="jum-case-grid">
            {cases.map((c) => (
              <article className="jum-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="jum-case-sub">{c.sub}</p>
                <Image
                  className="jum-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="jum-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jum-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jum-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jum-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jum-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jum-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jum-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jum-case-btns">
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
      <section className="section jum-page">
        <div className="container">
          <div className="jum-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Jumia FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Jumia conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jum-page final-cta-blue jum-cta">
        <div className="container">
          <h2>Find out whether your Jumia store is actually profitable</h2>
          <p className="lead">
            Book a Jumia audit. We will review Seller Score, catalog, content
            completeness, advertising, campaign history and your real delivery
            economics, and tell you which two things to fix first — whether or
            not you hire us.
          </p>
          <div className="btn-row jum-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              Jumia audit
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
