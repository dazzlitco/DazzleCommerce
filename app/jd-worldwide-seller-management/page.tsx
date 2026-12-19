import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "JD Worldwide Seller Management Agency | China Cross-Border",
  description: "JD Worldwide seller management for China cross-border sales: flagship store operations, Chinese listings, bonded-warehouse and JD Logistics fulfilment, JD advertising, 618 and Double 11 campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/jd-worldwide-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/jd-worldwide-seller-management/",
    siteName: "Dazzle Commerce",
    title: "JD Worldwide Seller Management Agency | China Cross-Border",
    description: "JD Worldwide seller management for China cross-border sales: flagship store operations, Chinese listings, bonded-warehouse and JD Logistics fulfilment, JD advertising, 618 and Double 11 campaigns.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "JD Worldwide Seller Management Agency | China Cross-Border",
    description: "JD Worldwide seller management for China cross-border sales: flagship store operations, Chinese listings, bonded-warehouse and JD Logistics fulfilment, JD advertising, 618 and Double 11 campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "What is JD Worldwide, and who is it for?", a: "JD Worldwide is JD.com’s cross-border route for international brands and merchants selling to consumers in China without first building a full domestic operation. It suits brands whose products benefit from JD’s reputation for authenticity and fast delivery, and who can support Chinese-language service and cross-border logistics." },
  { q: "Do we need a Chinese company to sell on JD Worldwide?", a: "Cross-border models are designed so overseas brands can sell into China through the platform’s import routes, but eligibility, category rules, trademark and documentation requirements vary. We check your category and brand paperwork first, before any store build, so there are no surprises mid-launch." },
  { q: "How do JD Worldwide fees work?", a: "Costs generally combine category-based platform charges, fulfilment and warehousing, cross-border shipping and duties or import tax treatment, plus advertising. The mix depends on your category and whether stock sits in a bonded warehouse or ships per order, so we build a landed contribution model rather than quoting a headline rate." },
  { q: "Bonded warehouse or direct shipping — which is better?", a: "Bonded-warehouse stock usually delivers faster inside China and converts better, but ties up cash and needs accurate forecasting. Direct shipping keeps inventory flexible at the cost of longer delivery promises. We model both per SKU; most stores end up with best sellers bonded and the long tail shipped direct." },
  { q: "Why are our products not showing in JD search?", a: "Common causes are thin Chinese keyword coverage, incomplete attributes, weak detail-page quality, uncompetitive delivery promises, or pricing that ignores how the category actually trades during promotions. We diagnose which factor is binding before increasing ad spend." },
  { q: "How important are 618 and Double 11?", a: "Very. JD’s 618 anniversary sale and Double 11 concentrate a large share of annual demand, and placement, pricing and stock are negotiated well in advance. Stores that treat them as ordinary sale weeks usually pay more for traffic and still miss the volume." },
  { q: "Can you run JD Worldwide alongside Tmall Global?", a: "Yes. Many cross-border brands run both, with assortment, pricing and campaign calendars planned together so the two flagships support rather than undercut each other. See our Tmall Global and platforms pages for the wider picture." },
  { q: "Who owns the JD Worldwide store?", a: "You do, always. We work under agreed permissions inside your store. If the relationship ends, we remove our access and the listings, creative, campaigns and documentation stay with you." },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+34%", label: "618 campaign revenue" },
  { icon: "fa-solid fa-warehouse", value: "Bonded", label: "Warehouse modelled" },
  { icon: "fa-solid fa-chart-line", value: "3.4x", label: "JD Ads ROAS" },
  { icon: "fa-solid fa-shield-halved", value: "Authentic", label: "Brand trust protected" },
];

const heroChecks = [
  "Chinese listings and detail pages written for how shoppers in China actually search",
  "Bonded-warehouse stock versus direct shipping modelled on margin and delivery promise",
  "618 and Double 11 planned months ahead, with stock, pricing and advertising locked early"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Listings translated, not localised", body: "English copy run through translation, missing the Chinese search terms, units and use cases shoppers actually type." },
  { icon: "fa-solid fa-list-check", title: "Incomplete attributes", body: "Required fields and specifications left blank, so products miss filtered browsing and category placement." },
  { icon: "fa-solid fa-warehouse", title: "Fulfilment chosen on instinct", body: "Bonded stock or direct shipping picked without modelling storage, tax treatment and the delivery-promise effect." },
  { icon: "fa-solid fa-shield-halved", title: "Authenticity left unproven", body: "Brand story, origin and authorisation buried, on a platform where shoppers pay a premium for trust." },
  { icon: "fa-solid fa-calendar-xmark", title: "618 and Double 11 missed", body: "Peak offers prepared too late to secure placement, bonded stock cover or advertising budget." },
  { icon: "fa-solid fa-rectangle-ad", title: "JD Ads on a flat budget", body: "The same daily spend in a quiet week and during 618, which is exactly backwards." },
  { icon: "fa-solid fa-tags", title: "Pricing without a landed model", body: "Prices set from home-market margins without platform charges, logistics, duties and promotion depth in the maths." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock in the wrong place", body: "Inventory shipped direct while demand needs bonded speed, or bonded stock expiring in slow categories." },
  { icon: "fa-solid fa-comments", title: "Chinese service gaps", body: "Slow or machine-translated customer service answers damaging conversion and store ratings." },
  { icon: "fa-solid fa-rotate-left", title: "Returns treated as bad luck", body: "Return reasons never analysed, so sizing, shade or expectation issues repeat every campaign." },
  { icon: "fa-solid fa-chart-pie", title: "No view of true profitability", body: "Platform charges, warehousing, advertising and returns living outside the reporting, per SKU." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person handling the flagship alongside another job, so deadlines and service queues slip." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "JD Worldwide Store Management", href: "/ecommerce-management/", body: "Flagship store operations, settings, fulfilment configuration and the weekly rhythm that keeps the store healthy." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Listing Management", body: "Listing creation, attributes, variations and catalog hygiene in Chinese, per category requirement." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "JD Search & Listing Optimization", href: "/ecommerce-seo/", body: "Keyword and attribute research for JD search, written around Chinese buying language." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "JD Advertising Management", href: "/ecommerce-ppc/", body: "JD Ads structure, targeting and budgets paced around 618, Double 11 and category events." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Campaign & Promotion Management", body: "618, Double 11 and category promotion planning, pricing and post-campaign analysis." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Detail-page imagery, Chinese copy, flagship storefront creative and campaign assets." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion Optimization", href: "/conversion-rate-optimization/", body: "Detail-page quality, delivery promise, price presentation and authenticity-driven trust." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "Performance analysis, landed contribution modelling and China expansion planning." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research in Chinese, per category", "Competitor flagship and price-position analysis", "Category, attribute and compliance requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around Chinese search terms", "Detail pages answering authenticity and origin questions", "Attributes and specifications completed in full", "Copy written locally, not machine-translated"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Listing creation and quality management", "Category placement and variation structure", "Image compliance with platform guidelines", "Brand and trademark documentation kept current"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Search visibility by keyword and product", "Conversion rate by product and traffic source", "Detail-page quality tracking", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Flagship store management — users, settings and notifications", "Listing publication, quality monitoring and issue resolution", "Pricing, offers and competitor position monitoring"],
  ["Brand presentation and authorisation assets maintained", "Operational monitoring — delisted, out-of-stock and restricted items", "Inventory coordination including bonded-warehouse replenishment"],
  ["Fulfilment management across bonded and direct-shipping routes", "Performance reporting on sales, ad spend, service and returns", "Ongoing optimization queued weekly and prioritised by likely revenue impact"],
];

const organicLists: string[][] = [
  ["Keyword research from Chinese search behaviour, per category", "Title optimization within limits and for mobile truncation", "Attribute completeness, which feeds relevance and filtered browsing"],
  ["Category placement and catalog structure", "Detail-page quality — imagery, specifications and depth", "Store and product rating signals as ranking inputs"],
  ["Price position and delivery-promise effects on placement", "Sales history and campaign participation effects", "Competitor visibility tracking by keyword and category"],
];

const paidLists: string[][] = [
  ["JD Ads campaign structure by product, margin and intent", "Keyword and audience targeting in Chinese", "Budget management by placement and competitive position"],
  ["Budget pacing built around 618 and Double 11", "Search-term and placement analysis reviewed weekly", "Campaign-window budget scaling rather than flat annual spend"],
  ["Promotion depth and advertising modelled together", "Bonded versus direct-shipping SKUs advertised differently", "Advertising measured against landed contribution after all costs"],
];

const healthLists: string[][] = [
  ["Store rating and service-level monitoring against thresholds", "Listing status — delisted, restricted and quality-flagged items", "Dispatch and bonded-warehouse handover performance"],
  ["Return and refund tracking with cause analysis", "Inventory and availability monitoring, including bonded cover", "Pricing and promotion monitoring across competing flagships"],
  ["Brand, category and import compliance maintenance", "Chinese customer-service quality and response times", "Operational reporting with an exception list rather than a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/alibaba-tile-main.webp", alt: "White cosmetic jar presented on a tiered podium", title: "Main product image" },
  { img: "/images/aliexpress-tile-main.webp", alt: "Skincare detail sheet showing texture, ingredients and benefits", title: "Detail-page graphics" },
  { img: "/images/aliexpress-tile-spec.webp", alt: "Designer reviewing brand artwork on a desktop screen", title: "Specification graphics" },
  { img: "/images/aliexpress-tile-store.webp", alt: "Monitor showing a storefront interface design", title: "Flagship store design" },
  { img: "/images/aliexpress-tile-lifestyle.webp", alt: "Cosy cabin living room with armchairs and a wood stove", title: "Lifestyle imagery" },
  { img: "/images/aliexpress-tile-scale.webp", alt: "Tape measure coiled on a pink background", title: "Size & scale reference" },
  { img: "/images/aliexpress-tile-variation.webp", alt: "Fanned colour swatch cards in bright shades", title: "Variation imagery" },
  { img: "/images/1688-tile-packaging.webp", alt: "Palletised stock racked in a warehouse aisle", title: "Fulfilment-ready packaging" },
];

const creativeLists: string[][] = [
  ["Product imagery meeting JD size and background guidelines", "Detail-page graphics answering authenticity, origin and usage questions", "Chinese versions of every graphic, written locally", "Lifestyle imagery establishing context and use case"],
  ["Size, shade and scale references that prevent avoidable returns", "618 and Double 11 creative produced ahead of event deadlines", "Flagship storefront creative maintained across peak windows", "Short product video where the category supports it"],
];

const journeyLabels = [
  "Visibility",
  "Detail page",
  "Order placed",
  "Delivered fast"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price competitiveness against competing flagships", "Titles and attributes aligned to Chinese buying intent", "Variation, bundle and gift-set presentation"] },
  { title: "Presentation", items: ["Image sequence and thumbnail legibility", "Specification clarity and expectation setting", "Delivery promise and bonded-stock badge presentation"] },
  { title: "Trust", items: ["Brand authorisation and origin storytelling", "Store rating and review quality", "Warranty and returns assurances in Chinese"] },
  { title: "Delivery", items: ["Bonded-warehouse placement for faster promises", "Dispatch speed and handover reliability", "Return-cause reduction by SKU"] },
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "618 / Double 11",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "China Retail Calendar", items: ["618 and Double 11 planning months ahead", "Category and seasonal event participation", "Bonded stock and cash-flow planning against forecast peaks"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Offer and deal participation with modelled pricing", "Coupons, bundles and gift-with-purchase construction", "Price-competitiveness monitoring during events"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["JD Ads budget scaling for peak windows", "Campaign and category placement where available", "Flagship and campaign asset refresh in Chinese"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution analysis after discount, charges, logistics and returns", "Bonded stock reconciliation and clearance planning", "Learnings fed into the next event cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store health, ratings, listing quality, search visibility, advertising, campaign history and fulfilment economics. You keep the document either way." },
  { num: "02", title: "Research", body: "Chinese keyword research, competitor and price-position analysis, plus a landed contribution model with charges, logistics and returns in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan built around 618 and Double 11, with named owners, target metrics and bonded-stock planning." },
  { num: "04", title: "Optimize & Implement", body: "Fix attributes, rebuild detail pages in Chinese and prove authenticity before spending on traffic." },
  { num: "05", title: "Advertise & Grow", body: "JD Ads structured and paced to the calendar, scaled hard into peak events and pulled back between them." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, returns and contribution monitored weekly, then scaling — more SKUs, bonded stock, or a second China flagship." },
];

const fitRows = [
  { goal: "Launch on JD Worldwide", fit: "Store setup, catalog creation, fulfilment configuration and a China launch plan." },
  { goal: "Fix invisible listings", fit: "Listing management — attribute completion, Chinese titles and detail-page quality work." },
  { goal: "Improve product visibility", fit: "JD search optimization — Chinese keyword research and content quality work." },
  { goal: "Increase sales", fit: "Listing optimization plus JD Ads plus campaign participation, in that order." },
  { goal: "Win 618 and Double 11", fit: "Campaign management — planning, pricing, bonded stock and assets ahead of deadlines." },
  { goal: "Protect store ratings", fit: "Operations work — dispatch discipline, Chinese service quality and rating monitoring." },
  { goal: "Improve ad efficiency", fit: "JD Ads restructure — targeting, budgets and calendar-aware pacing." },
  { goal: "Expand across China", fit: "Cross-border strategy across JD Worldwide and Tmall Global on one catalog plan." },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  { icon: "fa-solid fa-language", title: "Chinese Content as Standard", items: [] },
  { icon: "fa-solid fa-shield-halved", title: "We Protect Brand Trust", items: [] },
  { icon: "fa-solid fa-warehouse", title: "Fulfilment Modelled, Not Assumed", items: [] },
  { icon: "fa-solid fa-calendar-days", title: "Peak Calendar Discipline", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = [
  "JD rewards authenticity, detail-page depth and delivery speed, and we work to how it actually ranks and sells.",
  "Listings and detail pages written in Chinese for local search behaviour, not translated from English.",
  "Authorisation, origin and service quality monitored weekly, because trust is the reason shoppers choose JD.",
  "Bonded warehouse versus direct shipping decided on landed contribution maths, SKU by SKU.",
  "618 and Double 11 planned months ahead rather than reactively.",
  "Search terms, detail-page quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after platform charges, logistics, advertising and returns — less flattering, more useful.",
  "JD Worldwide alongside Tmall Global, your own store and other Asian marketplaces, on one catalog strategy."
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
  { name: "Kitchenary", href: "/kitchenary-home-kitchen-shopify-usa/", sub: "JD Worldwide — kitchenware", img: "/images/1688-case-ruiying.webp", alt: "Kitchen shelves with cookware, plates and fresh bread", gallery: "Kitchenary detail-page imagery", challenge: "Listings translated from English with incomplete attributes, sitting low in JD search despite competitive pricing.", services: "Catalog management, store management and content.", strategy: "Rebuild titles and detail pages around Chinese search terms, complete the catalog data, then move best sellers into bonded stock.", result: "Search visibility and conversion up across the core range, with campaign revenue up strongly at the next 618.", metrics: [{"value": "+34%", "label": "618 revenue"}, {"value": "+22%", "label": "Conversion"}, {"value": "Bonded", "label": "Best sellers"}] },
  { name: "Nutriblend", href: "/nutriblend-supplements-retention-uk/", sub: "JD Worldwide — supplements", img: "/images/aliexpress-case-nordvelt.webp", alt: "Plain white supplement bottle on a light background", gallery: "Nutriblend Chinese graphics", challenge: "Authenticity and usage guidance buried in English, with returns rising because expectations were set in the wrong language.", services: "Conversion optimization, listing management and operations.", strategy: "Rewrite the range in Chinese, rebuild specification and origin graphics, and tighten service and return handling.", result: "Return rate down, store rating recovered, and margin per order improved on the same range.", metrics: [{"value": "-19%", "label": "Return rate"}, {"value": "+15%", "label": "Margin/order"}, {"value": "4.9", "label": "Store rating"}] },
  { name: "Aurelia Studio", sub: "JD Worldwide — apparel", img: "/images/daraz-case-aurelia.webp", alt: "Model in a white t-shirt and denim shorts in a photo studio", gallery: "Aurelia campaign creative", challenge: "JD Ads running a flat budget all year, so 618 and Double 11 were under-funded and quiet weeks over-funded.", services: "JD Ads, campaign management and analytics.", strategy: "Make the budget breathe with the China retail calendar and restructure campaigns by margin band.", result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.", metrics: [{"value": "3.4x", "label": "Ads ROAS"}, {"value": "58%", "label": "Spend in peaks"}, {"value": "+27%", "label": "Ad revenue"}] },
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
    <div className="jdw-card-head">
      <span className="jdw-tile jdw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jdw-list-card">
      <div className="jdw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JdWorldwideSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jdw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">JD Worldwide Seller Management</Pill>
              <h1>JD Worldwide Seller Management for China Cross-Border Sales</h1>
              <p className="lead">Flagship store operations, Chinese listing quality, JD advertising, campaign planning and bonded-warehouse fulfilment strategy — managed as one cross-border channel into China.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jdw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a JD Worldwide audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jdw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/1688-hero.webp"
                  alt="Automated warehouse shelving with parcels ready for cross-border fulfilment into China"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jdw-hero-stats">
                {heroStats.map((s) => (
                  <div className="jdw-hero-stat" key={s.label}>
                    <span className="jdw-hero-stat-icon">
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
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>JD Worldwide seller challenges we solve</h2>
            <p className="lead">JD shoppers pay for authenticity and speed. Most struggling cross-border stores are stuck on Chinese content, fulfilment promises or peak planning before advertising is even relevant.</p>
          </div>
          <div className="jdw-prob-grid">
            {problems.map((p) => (
              <article className="jdw-prob-card" key={p.title}>
                <span className="jdw-tile jdw-tile-orange jdw-tile-lg">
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
      <section className="section section-soft jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our JD Worldwide services</h2>
            <p className="lead">Eight services covering the whole flagship. On JD Worldwide, listing quality and trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="jdw-services-grid">
            {services.map((s) => (
              <article className="jdw-service-card" key={s.num}>
                <p className="jdw-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jdw-closing">Selling on Tmall Global too? Most cross-border brands in China do. See <Link href="/tmall-global-seller-management/">Tmall Global</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work behind the flagship. Listing quality and fulfilment performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jdw-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to JD Worldwide.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how shoppers in China search.</p>
          </div>
          <div className="jdw-ops-grid">
            {catalogCards.map((c) => (
              <article className="jdw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jdw-closing">On the last few JD Worldwide stores we took on, a large share of listings had incomplete attributes. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>JD search &amp; organic visibility</h2>
            <p className="lead">JD search weighs relevance, detail-page quality, price competitiveness, delivery promise and store ratings. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jdw-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>JD advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the China retail calendar. A flat annual budget under-funds 618 and Double 11 and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jdw-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Chinese by default, and campaign-heavy around the peaks. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="jdw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jdw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jdw-bullets-card">
            <div className="jdw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jdw-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jdw-page jdw-navy">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on JD the delivery promise and your authenticity story do much of the selling.</p>
          </div>
          <div className="jdw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jdw-journey-item">
                <h4 className="jdw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right jdw-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jdw-conv-grid">
            {conversionCards.map((c) => (
              <article className="jdw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jdw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jdw-closing jdw-closing-navy">A slow delivery promise quietly caps conversion no matter how good the detail page is. Fixing fulfilment is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Store ratings and fulfilment performance affect placement and campaign access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; China peaks</h2>
            <p className="lead">The Chinese retail calendar is concentrated around 618 and Double 11. Those events decide a large share of the year, and planning starts months before each one.</p>
          </div>
          <div className="jdw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="jdw-timeline-item">
                <h4 className="jdw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right jdw-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jdw-ops-grid">
            {campaignCards.map((c) => (
              <article className="jdw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jdw-closing">Peak events in China are won on bonded stock and pricing preparation, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our JD Worldwide growth process</h2>
            <p className="lead">Six steps. Listing quality and trust sit at the front, because nothing else can start until the products are complete, localised and credible.</p>
          </div>
          <div className="jdw-steps-grid">
            {steps.map((s) => (
              <article className="jdw-step-card" key={s.num}>
                <p className="jdw-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jdw-closing">Advertising listings with incomplete attributes and a slow delivery promise is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>JD Worldwide services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="jdw-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`jdw-compare-row${i % 2 === 1 ? " jdw-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for JD Worldwide</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="jdw-why-grid">
            {whyUs.map((w, i) => (
              <article className="jdw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>JD Worldwide results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="jdw-case-grid">
            {cases.map((c) => (
              <article className="jdw-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="jdw-case-sub">{c.sub}</p>
                <Image
                  className="jdw-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="jdw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jdw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jdw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jdw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jdw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jdw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jdw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jdw-case-btns">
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
      <section className="section jdw-page">
        <div className="container">
          <div className="jdw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>JD Worldwide FAQs</h2>
            <p className="lead">Eight questions that come up in most JD Worldwide conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jdw-page final-cta-blue jdw-cta">
        <div className="container">
          <h2>Find out what your JD Worldwide store is actually capable of</h2>
          <p className="lead">Book a JD Worldwide audit. We will review store health, ratings, Chinese listing quality, advertising, campaign history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row jdw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a JD Worldwide audit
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
