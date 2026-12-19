import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Etsy Shop Management & Marketing Agency | Dazzle Commerce",
  description:
    "Etsy shop management: Etsy SEO, listing optimization, photography and creative, shop branding, Etsy Ads and day-to-day shop operations for growing sellers.",
  alternates: { canonical: "https://dazzlecommerce.com/etsy-shop-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/etsy-shop-management/",
    siteName: "Dazzle Commerce",
    title: "Etsy Shop Management & Marketing Agency | Dazzle Commerce",
    description:
      "Etsy shop management: Etsy SEO, listing optimization, photography and creative, shop branding, Etsy Ads and day-to-day shop operations for growing sellers.",
    modifiedTime: "2026-09-04T08:34:51-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Etsy Shop Management & Marketing Agency | Dazzle Commerce",
    description:
      "Etsy shop management: Etsy SEO, listing optimization, photography and creative, shop branding, Etsy Ads and day-to-day shop operations for growing sellers.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How does Etsy SEO differ from Google SEO?",
    a: "Etsy ranks within its own marketplace using relevance from your title, tags, attributes and category, plus listing quality score, recency, customer experience, shipping price and shop location. There is no backlink component and no domain authority. It rewards specific multi-word phrases and punishes vague titles. Etsy listings can also rank in Google, which is a separate opportunity and a separate piece of work.",
  },
  {
    q: "Do all thirteen tags really matter?",
    a: "Yes, and they are the most under-used free asset on the platform. Each should be a distinct multi-word phrase a buyer might actually type, not a synonym of the last one. Filling all thirteen with genuinely different phrases is normally the fastest visibility gain available on a shop that has never done it.",
  },
  {
    q: "Should I turn on Etsy Ads?",
    a: "Only after tags, titles and photography are right, and only on listings with proven conversion. Advertising a listing that converts at 0.6% is buying traffic for a page that cannot use it. Once the free levers are working, a small, tightly targeted Etsy Ads budget is usually worth running.",
  },
  {
    q: "Can I opt out of Offsite Ads?",
    a: "If your shop has made under 10,000 US dollars in the last 365 days you can opt out and the fee is 15% on attributed orders. Once you cross that threshold participation is mandatory and the fee drops to 12%. Either way it needs to be in your pricing model, because it arrives as a percentage of the order value on sales you did not choose to pay for.",
  },
  {
    q: "How important is Star Seller?",
    a: "It affects buyer trust through the badge and it correlates with visibility. The criteria are message response time, dispatch on time with tracking, and review rating, measured over a rolling window. It is operational discipline rather than marketing, and it is achievable for most shops within two review periods once the process is fixed.",
  },
  {
    q: "Do you do the photography yourselves?",
    a: "We art-direct and produce it, either in studio or by directing your shoot with a shot list and styling brief. For handmade shops the process and maker imagery usually has to be shot where the work happens, so a hybrid is common: we shoot the hero and detail work, you capture process to our brief.",
  },
  {
    q: "Should I move off Etsy to Shopify?",
    a: (
      <>
        Not instead of — usually alongside, and usually later than people think. Etsy
        brings you buyers you would otherwise pay to acquire. A Shopify store gives
        you a customer list, brand control and better margins. The right sequence is
        normally to grow the Etsy shop until it can fund the store, then run both. See{" "}
        <Link href="/shopify-agency/">our Shopify page</Link>.
      </>
    ),
  },
  {
    q: "Who owns the shop and the accounts?",
    a: "You do, always. We work under our own access inside your shop. If the relationship ends, we remove our access and everything — listings, photography, branding files, documentation — stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-magnifying-glass", value: "+2.7x", label: "Etsy search visits" },
  { icon: "fa-solid fa-bullseye", value: "+38%", label: "Conversion rate" },
  { icon: "fa-solid fa-chart-line", value: "4.1x", label: "Etsy Ads ROAS" },
  { icon: "fa-solid fa-store", value: "Star", label: "Seller earned" },
];

const heroChecks = [
  "Thirteen tags treated as a research exercise, not an afterthought at upload",
  "Listing photography and shop branding handled as the conversion lever they are",
  "Star Seller and Offsite Ads economics modelled rather than assumed",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-tags",
    title: "Tags used as an afterthought",
    body: "Thirteen tag slots filled with single words and near-duplicates at upload time, which is most of the free relevance signal thrown away.",
  },
  {
    icon: "fa-solid fa-camera-retro",
    title: "Photography that undersells the work",
    body: "A well-made product photographed on a kitchen table in daylight, competing against shops with a lightbox and a styling budget.",
  },
  {
    icon: "fa-solid fa-heading",
    title: "Titles written for humans only",
    body: "A charming title with no searchable phrase in the first forty characters, which is the part Etsy weighs most.",
  },
  {
    icon: "fa-solid fa-clock-rotate-left",
    title: "Stale listings nobody refreshes",
    body: "Listings that auto-renew for years with no title, tag or photo change and a quietly declining conversion rate.",
  },
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "Etsy Ads set and forgotten",
    body: "A daily budget set at signup, spread across every listing including the ones that never convert, reviewed never.",
  },
  {
    icon: "fa-solid fa-money-bill-transfer",
    title: "Offsite Ads misunderstood",
    body: "A 12% or 15% fee arriving on orders nobody expected, with no view of whether the channel is profitable at that rate.",
  },
  {
    icon: "fa-solid fa-star",
    title: "Star Seller status missed",
    body: "Message response time, dispatch and reviews just under threshold, losing the badge and the visibility that comes with it.",
  },
  {
    icon: "fa-solid fa-palette",
    title: "Shop branding that stops at the logo",
    body: "No banner, thin About section, no cohesive photography style, so the shop reads as a hobby rather than a business.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Shipping profiles costing margin",
    body: "Free shipping offered without pricing it in, or shipping so high it loses the sale at the last step.",
  },
  {
    icon: "fa-solid fa-comment-dots",
    title: "Reviews left to chance",
    body: "No post-purchase follow-up, no insert, no photo request — in a marketplace where review volume is a ranking and trust input.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Variations and personalization chaos",
    body: "Options set up inconsistently, so buyers order the wrong thing and the shop absorbs the return.",
  },
  {
    icon: "fa-solid fa-user-clock",
    title: "The maker doing everything",
    body: "Production, listings, marketing, packing and customer service in one pair of hands, so marketing is whatever is left over.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: ReactNode };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Etsy Shop Management",
    href: "/ecommerce-management/",
    body: "Day-to-day shop operations, listing maintenance, policies and the weekly rhythm that keeps things moving.",
  },
  {
    num: "02",
    icon: "fa-solid fa-boxes-stacked",
    title: "Listing & Catalog Management",
    body: "Listings, variations, personalization options and sections kept accurate and navigable.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Etsy SEO & Listing Optimization",
    href: "/ecommerce-seo/",
    body: (
      <>
        Tag, title, attribute and category research built around how Etsy search
        actually ranks. Our Etsy SEO services start from Search Analytics rather than
        a tag generator, because Etsy does not publish search volume and nobody
        selling you a number can confirm it. The method is set out in full in our{" "}
        <Link href="/guides/etsy-seo/">complete guide to Etsy SEO</Link>.
      </>
    ),
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Etsy Ads & Offsite Ads Strategy",
    href: "/ecommerce-ppc/",
    body: "Budget allocation, listing selection and the honest maths on Offsite Ads fees.",
  },
  {
    num: "05",
    icon: "fa-solid fa-camera",
    title: "Photography & Listing Creative",
    href: "/ecommerce-creative-content/",
    body: "Product, lifestyle and process photography, plus the video that Etsy now surfaces prominently.",
  },
  {
    num: "06",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    body: "Photography order, pricing, shipping presentation and the levers that move Etsy conversion rate.",
  },
  {
    num: "07",
    icon: "fa-solid fa-palette",
    title: "Shop Branding & Storefront",
    body: "Banner, logo, About section, sections and a coherent photography style across the shop.",
  },
  {
    num: "08",
    icon: "fa-solid fa-chart-column",
    title: "Analytics & Growth Strategy",
    href: "/ecommerce-marketing/",
    body: "Etsy Stats analysis, profitability after fees, and the decision about when to build off-Etsy.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    items: [
      "Etsy search-term research and long-tail discovery",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping",
    ],
  },
  {
    icon: "fa-solid fa-align-left",
    title: "Listing Content",
    items: [
      "Titles with the searchable phrase in the first forty characters",
      "All thirteen tags used as distinct multi-word phrases",
      "Attributes and categories completed properly",
      "Descriptions that answer questions before they become messages",
    ],
  },
  {
    icon: "fa-solid fa-sitemap",
    title: "Structure",
    items: [
      "Shop sections that match how buyers browse",
      "Variations and personalization set up so buyers cannot order wrong",
      "Digital and physical listing handling",
      "Renewal and refresh cycles on ageing listings",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Visits and favourites tracked listing by listing",
      "Search-term performance from Etsy Stats",
      "Conversion rate by listing and traffic source",
      "Continuous refresh rather than a one-off rewrite",
    ],
  },
];

const operationsLists: string[][] = [
  [
    "Shop settings, policies, About section and announcement maintenance",
    "Listing creation, renewal decisions and bulk edits",
    "Pricing, sales, coupons and Etsy promotion participation",
  ],
  [
    "Shop sections and storefront organization",
    "Shipping profiles, processing times and free-shipping economics",
    "Message handling standards and response-time protection",
  ],
  [
    "Reviews — post-purchase follow-up and response to critical reviews",
    "Performance reporting on visits, conversion, revenue and fees",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact",
  ],
];

const organicLists: string[][] = [
  [
    "Etsy search-term research including long-tail and seasonal phrases",
    "Title optimization with the priority phrase placed in the first forty characters",
    "All thirteen tags used as distinct multi-word phrases, not synonyms",
  ],
  [
    "Attributes and category placement, which feed both relevance and filters",
    "Listing quality score — the click and conversion history Etsy learns from",
    "Recency handling through deliberate renewal and refresh cycles",
  ],
  [
    "Shipping price and free-shipping guarantee effects on placement",
    "Competitor visibility and search-position tracking over time",
    "Ongoing optimization cycles rather than a one-off listing rewrite",
  ],
];

const paidLists: string[][] = [
  [
    "Etsy Ads budget set against what the shop can actually absorb, not the default",
    "Listing selection — advertising the listings that convert, not the whole shop",
    "Bid and budget pacing reviewed weekly rather than left running",
  ],
  [
    "Search-term analysis from Etsy Ads reporting and negative signal handling",
    "Offsite Ads fee modelling at 12% and 15% against real contribution margin",
    "Pricing strategy that absorbs Offsite Ads fees where the channel is mandatory",
  ],
  [
    "Seasonal budget planning around Etsy’s own traffic peaks",
    "External traffic strategy — social, email and Pinterest into Etsy listings",
    "Advertising performance measured against total shop contribution",
  ],
];

const healthLists: string[][] = [
  [
    "Star Seller criteria — message response, dispatch on time and review rating",
    "Message response time protected with templates and a defined handling window",
    "Dispatch and processing times set honestly and then met",
  ],
  [
    "Review rating monitoring and structured response to critical reviews",
    "Listing status — expired, deactivated and sold-out handling",
    "Inventory and made-to-order capacity coordination",
  ],
  [
    "Shop policy, returns and personalization terms kept current",
    "Fee tracking — listing, transaction, payment processing and Offsite Ads",
    "Operational reporting with an exception list rather than a data dump",
  ],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    img: "/images/etsy-tile-hero.webp",
    alt: "Hands shaping the rim of a ceramic bowl",
    title: "Hero product shot",
  },
  {
    img: "/images/etsy-tile-lifestyle.webp",
    alt: "A handmade pot taking shape on the wheel",
    title: "Lifestyle / in-situ",
  },
  {
    img: "/images/etsy-tile-scale.webp",
    alt: "A tape measure on a white background",
    title: "Scale reference",
  },
  {
    img: "/images/etsy-tile-detail.webp",
    alt: "Hand-forming pottery in a workshop",
    title: "Detail & texture",
  },
  {
    img: "/images/etsy-tile-process.webp",
    alt: "A maker throwing a clay vase",
    title: "Process / maker shots",
  },
  {
    img: "/images/etsy-tile-variation.webp",
    alt: "Holding a printed colour reference sheet",
    title: "Variation grid",
  },
  {
    img: "/images/etsy-tile-video.webp",
    alt: "A compact action camera",
    title: "Listing video",
  },
  {
    img: "/images/etsy-tile-banner.webp",
    alt: "A craftsperson finishing a handmade bowl",
    title: "Shop banner & branding",
  },
];

const creativeLists: string[][] = [
  [
    "Hero photography with consistent lighting and background across the shop",
    "Lifestyle and in-situ shots that show the piece in a real room or on a real person",
    "Scale references, because size confusion is the leading cause of Etsy returns",
    "Detail and texture shots that justify a handmade price point",
  ],
  [
    "Process and maker imagery, which is the reason buyers choose Etsy over Amazon",
    "Variation imagery so options are chosen correctly the first time",
    "Short listing video, which Etsy surfaces prominently in search and on the listing",
    "Shop banner, logo, About section imagery and a coherent visual identity",
  ],
];

const journeyLabels = ["Search", "Listing", "Favourites & carts", "Purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    title: "Positioning",
    items: [
      "Price position against comparable handmade listings",
      "Title and tags aligned to buying intent",
      "Personalization and made-to-order expectations set clearly",
    ],
  },
  {
    title: "Presentation",
    items: [
      "Photo order — hero, scale, detail, process, in that sequence",
      "Description structure and the questions it pre-empts",
      "Shipping cost, processing time and delivery estimate clarity",
    ],
  },
  {
    title: "Trust",
    items: [
      "Reviews, review photos and response to critical reviews",
      "About section and maker story as trust evidence",
      "Shop policies, returns and message response time",
    ],
  },
  {
    title: "Alignment",
    items: [
      "Etsy Ads spend aligned to listings that convert",
      "Listing refresh cycles on ageing items",
      "Conversion rate tracked by listing and traffic source",
    ],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Shop, listings, tags, photography, branding, Etsy Ads, fees and Star Seller status reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Research",
    body: "Etsy search-term research, competitor and price-position analysis, plus a profitability model with listing, transaction, payment and Offsite Ads fees in it.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with a detailed first ninety days, named owners, target metrics and the sequence work will run in.",
  },
  {
    num: "04",
    title: "Optimize & Implement",
    body: "Tags, titles and photography first, because those are free levers and they compound before any ad spend does.",
  },
  {
    num: "05",
    title: "Advertise & Grow",
    body: "Etsy Ads restructured onto converting listings, plus external traffic from social and email where it is worth building.",
  },
  {
    num: "06",
    title: "Monitor & Scale",
    body: "Star Seller and conversion monitoring, then scaling — more listings, new categories, or a Shopify store alongside the shop.",
  },
];

const fitRows = [
  {
    goal: "Launch or relaunch an Etsy shop",
    fit: "Shop setup, branding, policies, listing creation, tags and a launch plan.",
  },
  {
    goal: "Get found in Etsy search",
    fit: "Etsy SEO — tag and title research, attributes, categories and refresh cycles.",
  },
  {
    goal: "Increase sales",
    fit: "Listing optimization plus photography plus Etsy Ads, in that order.",
  },
  {
    goal: "Improve conversion",
    fit: "Photography, listing sequence, description structure and shipping presentation.",
  },
  {
    goal: "Reduce ad waste",
    fit: "Etsy Ads restructure — listing selection, budget pacing and Offsite Ads modelling.",
  },
  {
    goal: "Look like a real brand",
    fit: "Shop branding — banner, logo, About section, sections and a coherent photography style.",
  },
  {
    goal: "Earn Star Seller status",
    fit: "Operations — message response, dispatch times and review rating brought to threshold.",
  },
  {
    goal: "Build beyond Etsy",
    fit: "A Shopify store alongside the shop, with the catalog, brand and email list you own.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  {
    icon: "fa-solid fa-layer-group",
    title: "Management + Marketing Under One Team",
    items: [],
  },
  {
    icon: "fa-solid fa-camera-retro",
    title: "Photography Treated as Strategy",
    items: [],
  },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-calculator", title: "Honest Fee Maths", items: [] },
  {
    icon: "fa-solid fa-hand-holding-heart",
    title: "We Work With Makers",
    items: [],
  },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-globe", title: "A Route Off Etsy When You Want One", items: [] },
];

const whyUsBodies = [
  "Etsy search is not Google and not Amazon. We work to how it actually ranks rather than importing a playbook.",
  "Listings, photography, branding and ads in one place, so the fix and the campaign change land in the same week.",
  "On Etsy the photography is the product page. We resource it accordingly rather than treating it as a nice-to-have.",
  "Etsy Stats search terms, listing-level conversion and favourite rates drive decisions rather than category folklore.",
  "Listing, transaction, payment processing and Offsite Ads fees appear in the reporting, so you know what the shop actually earns.",
  "Small teams and single makers, with an engagement sized so it does not consume the margin it is meant to grow.",
  "Contribution after all Etsy fees, materials and ad spend — less flattering, more useful.",
  "We will tell you honestly when a Shopify store is worth building, and we can build it. Not every shop needs one.",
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
    name: "Aurelia Studio",
    sub: "Etsy — handmade jewellery, 140 listings",
    img: "/images/etsy-case-aurelia.webp",
    alt: "Shaping clay on a potter’s wheel",
    gallery: "Aurelia listing photography",
    challenge:
      "Beautiful work, single-word tags and titles written for people rather than search. Etsy search visits were a fraction of the category norm.",
    services: "Etsy SEO, listing management and shop branding.",
    strategy:
      "Use the free levers first — thirteen distinct multi-word tags, restructured titles and completed attributes across the catalog.",
    result:
      "Etsy search visits up 2.7x over six months with no increase in ad spend, and favourites up 3.1x.",
    metrics: [
      { value: "2.7x", label: "Search visits" },
      { value: "3.1x", label: "Favourites" },
      { value: "+44%", label: "Revenue" },
    ],
  },
  {
    name: "Harvest Table",
    sub: "Etsy — food gifts & hampers",
    img: "/images/etsy-case-harvest.webp",
    alt: "A monochrome product box on fabric",
    gallery: "Harvest Table listing shots",
    challenge:
      "Products photographed on a kitchen worktop in daylight. Traffic was healthy, conversion rate was well under category average.",
    services: "Photography and listing creative, conversion optimization.",
    strategy:
      "Rebuild the listing image sequence around the questions buyers were asking in messages.",
    result:
      "Conversion rate up 38%, message volume down by a third, and returns for size confusion effectively eliminated.",
    metrics: [
      { value: "+38%", label: "Conv. rate" },
      { value: "-33%", label: "Messages" },
      { value: "+29%", label: "Revenue" },
    ],
  },
  {
    name: "Men’s grooming brand",
    sub: "Etsy — grooming & gift sets",
    img: "/images/etsy-case-grooming.webp",
    alt: "A beard balm bottle in a bathroom setting",
    gallery: "Gift set creative for a men’s grooming brand",
    challenge:
      "Etsy Ads running a flat daily budget across every listing, including seasonal items that had not sold in a year.",
    services: "Etsy Ads strategy, analytics and shop management.",
    strategy:
      "Advertise only listings with proven conversion, and model Offsite Ads fees into pricing rather than absorbing them silently.",
    result:
      "Etsy Ads ROAS from 1.7x to 4.1x on a slightly smaller budget, and Star Seller earned within two review periods.",
    metrics: [
      { value: "4.1x", label: "Ads ROAS" },
      { value: "Star", label: "Seller earned" },
      { value: "+21%", label: "Contribution" },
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
    <div className="ets-card-head">
      <span className="ets-tile ets-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ets-list-card">
      <div className="ets-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EtsyShopManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ets-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Etsy Shop Management</Pill>
              <h1>
                Etsy Shop Management for Makers Who Would Rather Be Making
              </h1>
              <p className="lead">
                Etsy SEO, listing photography and copy, shop branding, Etsy Ads and the
                day-to-day shop operations — managed by a team that understands Etsy
                search is not Google and does not pretend otherwise.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ets-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
                  Etsy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ets-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping clay on a pottery wheel in a maker workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ets-hero-stats">
                {heroStats.map((s) => (
                  <div className="ets-hero-stat" key={s.label}>
                    <span className="ets-hero-stat-icon">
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
      <section className="section ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Etsy seller challenges we solve</h2>
            <p className="lead">
              Etsy rewards relevance, listing quality and customer experience in ways
              that reward small sellers who do the basics properly. Most shops are
              losing on one of those three, and the diagnosis is usually quicker than
              sellers expect — impressions, visits and orders per listing tell you
              which of the three it is.
            </p>
          </div>
          <div className="ets-prob-grid">
            {problems.map((p) => (
              <article className="ets-prob-card" key={p.title}>
                <span className="ets-tile ets-tile-orange">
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
      <section className="section section-soft ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Etsy services</h2>
            <p className="lead">
              Eight services covering the whole shop. On Etsy, search relevance and
              listing presentation carry most of the weight, so most of the effort goes
              there.
            </p>
          </div>
          <div className="ets-services-grid">
            {services.map((s) => (
              <article className="ets-service-card" key={s.num}>
                <p className="ets-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ets-closing">
            Thinking about a Shopify store alongside the shop? That is a conversation
            worth having. See{" "}
            <Link href="/shopify-agency/">our Shopify page</Link> or{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Shop management &amp; daily operations</h2>
            <p className="lead">
              Lighter than a large marketplace, but it still has to happen every week.
              Documented, scheduled and visible to you.
            </p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ets-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service,
            scaled down to what an Etsy shop actually needs.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, variations &amp; shop structure</h2>
            <p className="lead">
              Etsy catalogs are smaller than marketplace catalogs and every listing
              matters more. The work is depth per listing rather than bulk operations.
            </p>
          </div>
          <div className="ets-ops-grid">
            {catalogCards.map((c) => (
              <article className="ets-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ets-closing">
            Thirteen tags is the most under-used free asset on Etsy. Using them as
            thirteen distinct multi-word phrases is usually the fastest visibility gain
            available.
          </p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Etsy SEO &amp; organic visibility</h2>
            <p className="lead">
              Etsy search weighs relevance, listing quality score, recency, customer
              experience, shipping price and shop location together. Tags alone address
              one of six.
            </p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ets-closing">
            Etsy search and Google search are different systems with different inputs.
            Our Google methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>, and Etsy listings
            can rank there too.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Etsy Ads &amp; Offsite Ads strategy</h2>
            <p className="lead">
              Etsy Ads is a small, simple system that punishes inattention. Offsite Ads
              is a fee structure that needs modelling rather than an opinion.
            </p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ets-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography, listing creative &amp; shop branding</h2>
            <p className="lead">
              On Etsy the photography is the product page. Eight asset types below, in
              roughly the order they move conversion for a handmade shop.
            </p>
          </div>
          <div className="ets-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ets-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ets-bullets-card">
            <div className="ets-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ets-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ets-page ets-navy">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; shop performance optimization</h2>
            <p className="lead">
              You do not control checkout, so optimization means everything upstream.
              On Etsy, photography and shipping presentation carry most of the
              conversion weight.
            </p>
          </div>
          <div className="ets-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ets-journey-item">
                <h4 className="ets-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ets-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ets-conv-grid">
            {conversionCards.map((c) => (
              <article className="ets-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ets-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ets-callout-plain">
            Size and scale confusion is the most common cause of Etsy returns and
            critical reviews. One scale-reference photo per listing fixes more than
            most copy changes.
          </p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Shop performance &amp; Star Seller standards</h2>
            <p className="lead">
              Lighter than a large marketplace, but Star Seller status affects
              visibility and buyer trust, so the metrics behind it are worth managing
              deliberately.
            </p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. How It Works — Process */}
      <section className="section section-soft ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Etsy growth process</h2>
            <p className="lead">
              Six steps. On Etsy the audit is quick and the optimization work is deep,
              because there are fewer listings and each one carries more weight.
            </p>
          </div>
          <div className="ets-steps-grid">
            {steps.map((s) => (
              <article className="ets-step-card" key={s.num}>
                <p className="ets-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ets-closing">
            Turning on Etsy Ads before fixing tags and photography is the most common
            expensive mistake on this platform. The free levers move first.
          </p>
        </div>
      </section>

      {/* 12. Fit — Services by Business Goal */}
      <section className="section ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Etsy services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most shops need two of
              these, not eight.
            </p>
          </div>
          <div className="ets-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ets-compare-row${i % 2 === 1 ? " ets-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section section-soft ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Etsy</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="ets-why-grid">
            {whyUs.map((w, i) => (
              <article className="ets-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Proof — Results / Case Studies */}
      <section className="section ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Etsy results &amp; case studies</h2>
            <p className="lead">
              Three shops with the baseline, the work and the outcome. Full write-ups
              on the case studies page.
            </p>
          </div>
          <div className="ets-case-grid">
            {cases.map((c) => (
              <article className="ets-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="ets-case-sub">{c.sub}</p>
                <Image
                  className="ets-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ets-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ets-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ets-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ets-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ets-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ets-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ets-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ets-case-btns">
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
      <section className="section ets-page">
        <div className="container">
          <div className="ets-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Etsy FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Etsy conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 16. Final CTA */}
      <section className="section ets-page final-cta-blue ets-cta">
        <div className="container">
          <h2>Find out what your Etsy shop is leaving on the table</h2>
          <p className="lead">
            Book an Etsy audit. We will review your tags, titles, photography,
            branding, ads, fees and Star Seller status, and tell you which two things
            to fix first — whether or not you hire us.
          </p>
          <div className="btn-row ets-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an
              Etsy audit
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
