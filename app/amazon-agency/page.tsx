import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Full Service Amazon Agency | Dazzle Commerce",
  description:
    "Full service Amazon agency for account management, catalog, listing optimization, Amazon SEO, advertising and A+ content. One team, one number.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-agency/",
    siteName: "Dazzle Commerce",
    title: "Full Service Amazon Agency | Dazzle Commerce",
    description:
      "Full service Amazon agency for account management, catalog, listing optimization, Amazon SEO, advertising and A+ content. One team, one number.",
    modifiedTime: "2026-09-04T08:34:15-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Service Amazon Agency | Dazzle Commerce",
    description:
      "Full service Amazon agency for account management, catalog, listing optimization, Amazon SEO, advertising and A+ content. One team, one number.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Are you an Amazon PPC agency, or do you run the whole account?",
    a: "The whole account. Hiring us purely as an Amazon PPC agency is available, but we will tell you honestly if the advertising is not the constraint. On most accounts we audit, ad efficiency is limited by listing quality and catalog hygiene, and fixing those first makes the same budget work harder than any bid change would.",
  },
  {
    q: "What is the difference between ACOS and TACOS, and why do you report both?",
    a: "ACOS is ad spend divided by ad-attributed sales. TACOS is ad spend divided by total sales, organic included. ACOS can look excellent while the business gets worse, because it says nothing about whether organic rank is carrying its share. TACOS is the number that tells you whether advertising is buying growth or just buying back ground you lost.",
  },
  {
    q: "Can you help with a suspended account or listing?",
    a: "We can help with listing suppressions, catalog issues and policy remediation, and we will build the monitoring that stops them recurring. For account suspensions and appeals involving legal or IP matters, we work alongside a specialist and will say so up front rather than pretending otherwise.",
  },
  {
    q: "Do you write listings or do we supply them?",
    a: "Either. Most clients have us do it, because the keyword research and the copy need to be the same piece of work. If you have a brand team writing copy, we will supply the keyword and structure brief and review the result against category conventions.",
  },
  {
    q: "How do you handle reviews?",
    a: "Strictly within Amazon policy: the Request a Review flow, Vine where eligible, packaging and insert design that complies with the rules, and product-issue feedback loops so recurring complaints reach the product team. Anyone offering review manipulation is selling you a suspension.",
  },
  {
    q: "Do you work with Vendor Central as well as Seller Central?",
    a: "Yes, and hybrid accounts running both. The advertising and content work is broadly similar; the catalog, pricing and operational mechanics are not, and the reporting has to be built differently. Tell us which you are on and we will scope accordingly.",
  },
  {
    q: "Can you manage other marketplaces at the same time?",
    a: (
      <>
        Yes. Walmart, eBay, Etsy, TikTok Shop and the regional marketplaces are all in
        scope, on one catalog strategy and one forecast. See{" "}
        <Link href="/platforms/">platforms we support</Link> for the full list.
      </>
    ),
  },
  {
    q: "Who owns the Seller Central account and the ad account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything \u2014 listings, creative, campaigns, documentation \u2014 stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-bullseye", value: "-34%", label: "TACOS" },
  { icon: "fa-solid fa-seedling", value: "+2.9x", label: "Organic sessions" },
  { icon: "fa-solid fa-chart-line", value: "+41%", label: "Marketplace revenue" },
  { icon: "fa-solid fa-magnifying-glass", value: "4.2x", label: "Advertising ROAS" },
];

const heroChecks = [
  "Listings, advertising and content managed together, because on Amazon they are one system",
  "Account health, catalog issues and inventory monitored weekly rather than after a suspension",
  "Reporting on TACOS and contribution margin, not just ACOS on the campaigns that flatter us",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-chart-line",
    title: "Rising ACOS, flat revenue",
    body: "Advertising spend climbs every quarter to hold the same sales number, because organic rank has been slipping underneath it.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Poor organic visibility",
    body: "Titles and bullets written for a brand guideline rather than for how customers actually search, so paid spend is carrying everything.",
  },
  {
    icon: "fa-solid fa-images",
    title: "Listings that lose the click",
    body: "A main image that does not read at thumbnail size and a gallery that answers none of the questions in the review section.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog chaos",
    body: "Duplicate ASINs, broken variation families, missing attributes and detail pages that keep reverting to old content.",
  },
  {
    icon: "fa-solid fa-triangle-exclamation",
    title: "Account health surprises",
    body: "Policy warnings and listing suppressions discovered when sales drop, not when the notification arrived.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Stock-outs and restock limits",
    body: "Rank lost during an out-of-stock window and months spent buying it back through advertising.",
  },
  {
    icon: "fa-solid fa-user-secret",
    title: "Hijackers and Buy Box loss",
    body: "Unauthorised sellers on your ASINs and no monitoring in place until the Buy Box share has already gone.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Campaigns with no structure",
    body: "One auto campaign doing everything, no negative keywords, and search-term reports nobody has opened in a year.",
  },
  {
    icon: "fa-solid fa-star-half-stroke",
    title: "Reviews and ratings drift",
    body: "A 3.9 average nobody is addressing, and the product complaints that caused it never fed back to the listing or the product.",
  },
  {
    icon: "fa-solid fa-shop",
    title: "Brand Store left at launch state",
    body: "A Store built once, never updated, never linked from campaigns, and never measured with Store Insights.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "No view of true profitability",
    body: "ACOS reported by campaign, with referral fees, FBA fees, returns and COGS living in a spreadsheet somewhere else.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Split vendors",
    body: "A PPC freelancer, a content agency and an in-house ops person, none of whom can see the whole marketplace number.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: ReactNode };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Amazon Account Management",
    href: "/ecommerce-management/",
    body: "Ongoing marketplace and account operations, run to a documented weekly rhythm with a shared board.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Products, variations, attributes and catalog organization kept accurate at scale.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Amazon SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: "Keyword research and organic marketplace visibility across titles, bullets, backend terms and content.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Amazon PPC Agency & Sponsored Ads",
    body: "Sponsored Products, Brands and Display \u2014 campaign structure, targeting, bids and search-term discipline.",
  },
  {
    num: "05",
    icon: "fa-solid fa-camera",
    title: "Amazon Content & Creative",
    href: "/ecommerce-creative-content/",
    body: (
      <>
        <Link href="/ecommerce-product-photography/">Listing imagery</Link>, infographics,
        video, copy and A+ content produced against what the data says converts.
      </>
    ),
  },
  {
    num: "06",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Amazon Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Improving listing effectiveness and purchase conversion within what the platform actually allows.",
  },
  {
    num: "07",
    icon: "fa-solid fa-shop",
    title: "Brand & Store Management",
    body: "Brand presentation, Brand Store build and maintenance, and Brand Registry protection where applicable.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Performance analysis, profitability modelling and the scaling decisions that follow from them.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Product Discovery",
    items: [
      "Keyword research using marketplace search data",
      "Competitor research across the category and adjacent ASINs",
      "Category and browse-node analysis",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles built for search relevance and readability",
      "Features and bullets that answer real purchase objections",
      "Descriptions and A+ content",
      "Product attributes completed to category standard",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Catalog",
    items: [
      "Category and browse-node placement",
      "Variation families built and repaired",
      "Product data, flat files and feed hygiene",
      "Catalog organization across the ASIN estate",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Search visibility tracked by keyword and ASIN",
      "Content quality and compliance scoring",
      "Conversion rate by ASIN and by traffic source",
      "Continuous updates on a documented cycle",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Seller account management \u2014 users, permissions, settings and notifications",
    "Product and catalog updates across the ASIN estate",
    "Pricing and promotions \u2014 deals, coupons, vouchers and price-change monitoring",
  ],
  [
    "Storefront management \u2014 Brand Store pages, navigation and seasonal updates",
    "Operational monitoring \u2014 suppressed listings, stranded inventory, pricing errors",
    "Inventory coordination \u2014 restock planning, IPI, ageing stock and removal orders",
  ],
  [
    "Marketplace compliance monitoring \u2014 policy, listing and category requirements",
    "Performance reporting against sales, TACOS, Buy Box share and account health",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Marketplace keyword research from search-term and category data",
    "Listing keyword optimization across the whole detail page",
    "Product titles built for relevance, readability and mobile truncation",
  ],
  [
    "Search terms and backend metadata where the category supports it",
    "Category and browse-node relevance",
    "Product content depth, structure and answered objections",
  ],
  [
    "Organic ranking analysis by keyword, ASIN and position over time",
    "Competitor visibility tracking and share-of-search movement",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Sponsored Products \u2014 the core of most accounts, structured by intent and margin",
    "Sponsored Brands and Sponsored Brands Video",
    "Sponsored Display \u2014 retargeting, audiences and competitor placements",
  ],
  [
    "Campaign structure built so performance is readable, not just profitable by accident",
    "Keyword and product targeting, including defensive and conquesting placements",
    "Bid optimization by placement, match type and time of day",
  ],
  [
    "Budget management across campaigns, ASINs and seasonality",
    "Search-term analysis and negative keyword discipline, run weekly",
    "Advertising performance optimization measured against TACOS and contribution",
  ],
];

const healthLists: string[][] = [
  [
    "Account health monitoring \u2014 policy, performance and Voice of the Customer",
    "Listing status \u2014 suppressed, inactive, stranded and search-suppressed ASINs",
    "Catalog issues \u2014 detail page reversions, contributions and duplicate ASINs",
  ],
  [
    "Inventory and availability monitoring with restock lead-time planning",
    "Order performance \u2014 late shipment, cancellation and defect rates",
    "Pricing and promotions monitoring, including Buy Box share and hijacker alerts",
  ],
  [
    "Seller performance metrics tracked to target rather than to threshold",
    "Policy and compliance awareness across category and regional requirements",
    "Operational reporting with an exception list, not a data dump",
  ],
];

type CreativeTile = { title: string; img: string; alt: string };

const creativeTiles: CreativeTile[] = [
  { title: "Main product image", img: "/images/ecommerce-creative-content-product-images.webp", alt: "Studio product photography setup with white background for Amazon main image" },
  { title: "Infographics", img: "/images/ecommerce-creative-content-infographics.webp", alt: "Designer creating product infographic feature callouts" },
  { title: "Lifestyle images", img: "/images/ecommerce-creative-content-kitchenary-product.webp", alt: "Kitchenware lifestyle photography in a styled home kitchen" },
  { title: "Comparison graphics", img: "/images/ecommerce-creative-content-category-content.webp", alt: "Product comparison charts and category data graphics" },
  { title: "Listing video", img: "/images/ecommerce-creative-content-short-form-videos.webp", alt: "Short-form product demo video filmed on a phone tripod" },
  { title: "A+ / enhanced content", img: "/images/ecommerce-creative-content-marketplace-listing-images.webp", alt: "Designer building A+ enhanced marketplace listing content" },
  { title: "Brand Store creative", img: "/images/ecommerce-creative-content-landing-page-creative.webp", alt: "Brand Store storefront page design on a laptop" },
  { title: "Packaging & insert design", img: "/images/ecommerce-creative-content-harvest-table.webp", alt: "Product packaging and insert design flat lay" },
];

const creativeLists: string[][] = [
  [
    "Product imagery shot to category convention and thumbnail legibility",
    "Infographics that answer the questions the reviews keep raising",
    "Lifestyle images that establish scale, context and use case",
    "Listing copy written for search relevance and for the scroll",
  ],
  [
    "Product comparison graphics for variation and bundle decisions",
    "Video for the gallery, Sponsored Brands Video and the Brand Store",
    "Enhanced brand content built as a sequence, not a set of banners",
    "Brand storefront creative maintained seasonally rather than once at launch",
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
      "Variation and bundle presentation",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Imagery sequence and thumbnail legibility",
      "A+ content structure and scroll depth",
      "Offer presentation, badging and delivery promise",
    ],
  },
  {
    title: "Trust & Price",
    items: [
      "Pricing and promotion strategy against the Buy Box",
      "Reviews and social proof strategy within platform rules",
      "Ratings recovery and product-issue feedback loops",
    ],
  },
  {
    title: "Alignment",
    items: [
      "Advertising-to-listing alignment by keyword and ASIN",
      "Listing quality scoring and remediation",
      "Conversion rate tracked by ASIN and traffic source",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Account health, catalog, listings, SEO, advertising, content and performance reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Keyword, competitor and category research, plus a profitability model with real fees, returns and COGS in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, named owners, target metrics and the sequence work will run in.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Catalog and listing work first, content second, so advertising is spending against a page that can convert.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Campaign restructure, targeting and bid work, with search-term discipline run weekly rather than monthly.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Account health and performance monitoring, then scaling into what proved out \u2014 more ASINs, more marketplaces, or both.",
  },
];

const fitRows = [
  {
    goal: "Launch on Amazon",
    fit: "Account, catalog and listing setup \u2014 category approval, flat files, variation structure and a launch plan.",
  },
  {
    goal: "Improve product visibility",
    fit: "Amazon SEO \u2014 keyword research, listing optimization and browse-node relevance.",
  },
  {
    goal: "Increase sales",
    fit: "SEO plus PPC plus listing optimization, sequenced so advertising spends against a page that converts.",
  },
  {
    goal: "Improve ad efficiency",
    fit: "PPC optimization \u2014 campaign restructure, search-term discipline, bid and placement work.",
  },
  {
    goal: "Improve conversion",
    fit: "Listing content and creative \u2014 imagery, infographics, video and A+ content built against the objections.",
  },
  {
    goal: "Manage a large catalog",
    fit: "Catalog management \u2014 variation repair, attribute completion, flat files and ongoing hygiene.",
  },
  {
    goal: "Strengthen brand presence",
    fit: "Brand Store plus brand content, linked from campaigns and measured with Store Insights.",
  },
  {
    goal: "Scale marketplace revenue",
    fit: "Integrated marketplace strategy \u2014 every lane on one plan, one forecast and one owner.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  {
    icon: "fa-solid fa-layer-group",
    title: "Management + Marketing Under One Team",
    items: [],
  },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  {
    icon: "fa-solid fa-filter",
    title: "Full-Funnel Marketplace Strategy",
    items: [],
  },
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
  "Marketplaces are a distinct discipline with their own ranking, advertising and compliance rules. We treat them that way.",
  "Catalog, listings, content and advertising in one place, so the fix and the campaign change happen in the same week.",
  "Search-term reports, placement data and ASIN-level conversion drive the decisions, not category rules of thumb.",
  "Visibility, listing quality, conversion and repeat purchase planned as one system rather than four projects.",
  "The creative team sees the search-term data. The ads team sees the conversion data. That is the whole point.",
  "Weekly cycles on search terms, listings and account health rather than a quarterly review that finds problems late.",
  "TACOS and contribution after fees, returns and COGS \u2014 a less flattering number and a more useful one.",
  "Amazon alongside Walmart, eBay, Etsy and the regional marketplaces, on one catalog strategy and one forecast.",
];

type CaseStudy = {
  name: string;
  sub: string;
  gallery: string;
  img: string;
  alt: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Nutriblend",
    sub: "Amazon US \u2014 supplements, 140 ASINs",
    gallery: "Nutriblend listing creative",
    img: "/images/ecommerce-creative-content-nutriblend-product.webp",
    alt: "Nutriblend supplement product photography",
    challenge:
      "ACOS looked healthy at 21% while TACOS had climbed to 34%. Organic rank had been eroding for a year and advertising was covering the gap.",
    services: "Account management, Amazon SEO, PPC and content.",
    strategy:
      "Rebuild organic rank so advertising could return to a supporting role instead of carrying the category.",
    result:
      "TACOS down 34% to 22%, organic sessions up 2.9x, and total marketplace revenue up 41% on a flat advertising budget.",
    metrics: [
      { value: "-34%", label: "TACOS" },
      { value: "2.9x", label: "Organic" },
      { value: "+41%", label: "Revenue" },
    ],
  },
  {
    name: "Cadence Audio",
    sub: "Amazon US & EU \u2014 consumer electronics",
    gallery: "Cadence Audio gallery",
    img: "/images/ecommerce-creative-content-cadence-audio-product.webp",
    alt: "Cadence Audio earbuds product photography",
    challenge:
      "Broken variation families splitting reviews across ASINs, and a main image that disappeared at thumbnail size against the category.",
    services: "Catalog management, content & creative, conversion optimization.",
    strategy:
      "Repair the catalog first so reviews and traffic consolidated, then rebuild the gallery around the actual objections in the review text.",
    result:
      "Variation families repaired across 38 ASINs, conversion rate up 27%, and advertising ROAS up from 2.6x to 4.2x on unchanged targeting.",
    metrics: [
      { value: "+27%", label: "Conv. rate" },
      { value: "4.2x", label: "Ad ROAS" },
      { value: "38", label: "ASINs fixed" },
    ],
  },
  {
    name: "Kitchenary",
    sub: "Amazon UK & DE \u2014 kitchenware",
    gallery: "Kitchenary campaign creative",
    img: "/images/ecommerce-creative-content-kitchenary.webp",
    alt: "Kitchenary cookware product photography",
    challenge:
      "One auto campaign doing everything, no negatives, and 41% of spend going to search terms with no sales in twelve months.",
    services: "PPC, account management and analytics.",
    strategy:
      "Rebuild the campaign architecture so performance became readable, then cut what the search-term data had been saying for a year.",
    result:
      "Wasted spend cut by 41%, ACOS from 38% to 19%, and the freed budget redeployed into Sponsored Brands on the top ten ASINs.",
    metrics: [
      { value: "-41%", label: "Wasted spend" },
      { value: "19%", label: "ACOS" },
      { value: "+23%", label: "Ad revenue" },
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
    <div className="amz-card-head">
      <span className="amz-tile amz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="amz-list-card">
      <div className="amz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AmazonAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero amz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-brands fa-amazon">Amazon Agency</Pill>
              <h1>A Full Service Amazon Agency That Manages the Account, Not Just the Ad Spend</h1>
              <p className="lead">
                Full service means the whole account: management, catalog, listing optimization, advertising, creative and
                analytics for Amazon sellers and brands — run by one team, against one
                number.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row amz-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
                  Amazon audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="amz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/amazon-hero.webp"
                  alt="Cardboard shipping boxes stacked in a delivery van"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="amz-hero-stats">
                {heroStats.map((s) => (
                  <div className="amz-hero-stat" key={s.label}>
                    <span className="amz-hero-stat-icon">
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
      <section className="section amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              The Problem
            </Pill>
            <h2>Amazon seller challenges we solve</h2>
            <p className="lead">
              Twelve things that quietly cost marketplace sellers money. Most accounts we
              audit have three or four of them running at once.
            </p>
          </div>
          <div className="amz-prob-grid">
            {problems.map((p) => (
              <article className="amz-prob-card" key={p.title}>
                <span className="amz-tile amz-tile-orange amz-tile-lg">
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
      <section className="section section-soft amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              What We Do
            </Pill>
            <h2>Our Amazon services</h2>
            <p className="lead">
              Eight services covering the whole account. On Amazon they are unusually
              interdependent — advertising performance is downstream of listing quality,
              and listing quality is downstream of catalog hygiene.
            </p>
          </div>
          <div className="amz-services-grid">
            {services.map((s) => (
              <article className="amz-service-card" key={s.num}>
                <p className="amz-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="amz-closing">
            Not sure which two are costing you most? An{" "}
            <Link href="/contact/">Amazon audit</Link> covers account, catalog, listings,
            SEO, advertising, content and performance. Packages are on the{" "}
            <Link href="/pricing/">pricing page</Link>. Want to check the unit economics
            yourself first? Our free{" "}
            <Link href="/tools/amazon-fba-profit-calculator/">
              Amazon FBA profit calculator
            </Link>{" "}
            does it per ASIN in the browser.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Operations
            </Pill>
            <h2>What an Amazon account management agency does weekly</h2>
            <p className="lead">
              The weekly operational work that decides whether the advertising and content
              investment compounds or leaks. It is the least visible thing an Amazon account
              management agency sells and the first thing you notice when nobody is doing
              it. If you have been searching for Amazon seller account management services,
              or for an Amazon seller manager to take Seller Central off your desk, this is
              the part of the retainer you are actually buying — case queues, listing
              suppressions, inventory and performance notifications, handled daily rather
              than when something breaks.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="amz-closing">
            This is the marketplace application of the operating model on our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> page.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">
              On Amazon the catalog is the foundation of everything else. Broken variation
              families and missing attributes cap organic rank and waste ad spend before
              anyone touches a campaign.
            </p>
          </div>
          <div className="amz-ops-grid">
            {catalogCards.map((c) => (
              <article className="amz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="amz-closing">
            Catalog work is unglamorous and it is usually the highest-leverage thing we do
            in the first ninety days.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Organic
            </Pill>
            <h2>Amazon SEO &amp; organic visibility</h2>
            <p className="lead">
              Organic rank is what makes advertising affordable. When it slips, ad spend
              rises to cover the gap and TACOS quietly climbs while ACOS looks fine. Working
              as an Amazon SEO agency is mostly indexing and relevance work — keyword
              harvest fed back into the listing, backend search terms, variation structure
              — rather than content volume.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="amz-closing">
            Marketplace SEO and web SEO are different disciplines with different ranking
            inputs. Our web-search methodology sits on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Paid
            </Pill>
            <h2>What our Amazon advertising agency runs</h2>
            <p className="lead">
              Structure first, bids last. Most accounts we take on are being optimised at
              bid level when the problem is that the campaign architecture cannot express
              the strategy — which is the single most common thing we inherit from a
              previous Amazon advertising agency. Sponsored Products, Brands and Display sit
              in one plan, and where a brand has Brand Registry and the budget to justify
              it we run programmatic too, so you are not splitting one funnel between us
              and a separate Amazon DSP agency.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="amz-closing">
            A dedicated Amazon PPC page is coming as part of our{" "}
            <Link href="/ecommerce-ppc/">paid advertising</Link> service family. This page
            covers advertising as part of a managed account.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">
              On a marketplace the creative is the storefront. Eight tiles below are the
              assets that move conversion rate most, in the order we usually produce them.
            </p>
          </div>
          <div className="amz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="amz-tile-card" key={t.title}>
                <Image className="amz-tile-img" src={t.img} alt={t.alt} width={560} height={360} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="amz-bullets-card">
            <div className="amz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="amz-closing">
            Full creative process, testing approach and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section amz-page amz-navy">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">
              You do not control the checkout on Amazon, so optimization means everything
              upstream of it. Three transitions, each with its own levers.
            </p>
          </div>
          <div className="amz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="amz-journey-item">
                <h4 className="amz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right amz-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="amz-conv-grid">
            {conversionCards.map((c) => (
              <article className="amz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list amz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="amz-closing amz-closing-navy">
            We work strictly within Amazon’s policies on reviews and ratings. Anything
            that promises otherwise is a suspension risk dressed as a growth tactic.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; account performance</h2>
            <p className="lead">
              The monitoring layer. Most account disasters are preceded by a notification
              nobody read and a metric nobody was watching. This is where the unglamorous
              work sits: the inventory, shipment and storage-fee discipline an Amazon FBA
              agency owns, and the hijacker, counterfeit and listing-takeover watch an
              Amazon brand protection agency owns. Both are standing duties rather than
              projects, which is why they are in the retainer and not quoted separately.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. How It Works — Process */}
      <section className="section section-soft amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              How It Works
            </Pill>
            <h2>Our Amazon growth process</h2>
            <p className="lead">
              Six steps. Step one covers the whole account, because on Amazon the constraint
              is rarely where the last agency said it was.
            </p>
          </div>
          <div className="amz-steps-grid">
            {steps.map((s) => (
              <article className="amz-step-card" key={s.num}>
                <p className="amz-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="amz-closing">
            The audit covers account, catalog, listings, SEO, advertising, content and
            performance together. Fixing advertising on a broken catalog is the most common
            expensive mistake in this channel.
          </p>
        </div>
      </section>

      {/* 12. Fit — Services by Business Goal */}
      <section className="section amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Fit
            </Pill>
            <h2>Amazon services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most accounts need two of these,
              not eight.
            </p>
          </div>
          <div className="amz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`amz-compare-row${i % 2 === 1 ? " amz-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section section-soft amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Why Us
            </Pill>
            <h2>Why choose our Amazon marketing agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them before you appoint us or any other Amazon marketing agency.
            </p>
          </div>
          <div className="amz-why-grid">
            {whyUs.map((w, i) => (
              <article className="amz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Proof — Results / Case Studies */}
      <section className="section amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-star" center>
              Proof
            </Pill>
            <h2>Amazon results &amp; case studies</h2>
            <p className="lead">
              Three accounts with the baseline, the work and the outcome. Full write-ups on
              the case studies page.
            </p>
          </div>
          <div className="amz-case-grid">
            {cases.map((c) => (
              <article className="amz-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="amz-case-sub">{c.sub}</p>
                <Image className="amz-case-img" src={c.img} alt={c.alt} width={720} height={460} />
                <h4 className="amz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="amz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="amz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="amz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="amz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="amz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="amz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row amz-case-btns">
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
      <section className="section amz-page">
        <div className="container">
          <div className="amz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Amazon FAQs</h2>
            <p className="lead">
              Eight questions that come up in most marketplace conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft amz-page">
        <div className="container">
          <Pill icon="fa-solid fa-link" center>
            Amazon Services
          </Pill>
          <h2>Go deeper on one part of the account</h2>
          <p className="lead">This page is the hub. Each discipline inside the account has its own page, scope and process.</p>
          <div className="card-grid card-grid-4">
            <div className="card">
              <h3>
                <Link href="/amazon-seo-services/">Amazon SEO services</Link>
              </h3>
              <p>Keyword research, titles, bullets and backend search terms built for Amazon search.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/amazon-ppc-agency/">Amazon PPC agency</Link>
              </h3>
              <p>Sponsored Products, Brands and Display structured around margin and TACoS, not spend alone.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/amazon-listing-optimization/">Amazon listing optimization</Link>
              </h3>
              <p>Copy, imagery and A+ content that turn the traffic you already get into orders.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/amazon-virtual-assistant/">Amazon virtual assistant</Link>
              </h3>
              <p>Day-to-day Seller Central operations, catalog upkeep and case handling, managed and supervised.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Final CTA */}
      <section className="section amz-page final-cta-blue amz-cta">
        <div className="container">
          <h2>Find out what your Amazon account is actually losing</h2>
          <p className="lead">
            Book an Amazon audit. We will review account health, catalog, listings, organic
            visibility, advertising, content and profitability, and tell you which two
            things to fix first — whether or not you hire us.
          </p>
          <div className="btn-row amz-cta-btns">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Amazon
              audit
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
