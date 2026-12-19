import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eMAG Seller Management Agency | Romania, Hungary & Bulgaria",
  description: "eMAG seller management across Romania, Hungary and Bulgaria: marketplace account operations, listings in Romanian, Hungarian and Bulgarian, Fulfilment by eMAG, easybox delivery, eMAG advertising, Black Friday planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/emag-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/emag-seller-management/",
    siteName: "Dazzle Commerce",
    title: "eMAG Seller Management Agency | Romania, Hungary & Bulgaria",
    description: "eMAG seller management across Romania, Hungary and Bulgaria: marketplace account operations, listings in Romanian, Hungarian and Bulgarian, Fulfilment by eMAG, easybox delivery, eMAG advertising, Black Friday planning and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eMAG Seller Management Agency | Romania, Hungary & Bulgaria",
    description: "eMAG seller management across Romania, Hungary and Bulgaria: marketplace account operations, listings in Romanian, Hungarian and Bulgarian, Fulfilment by eMAG, easybox delivery, eMAG advertising, Black Friday planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Which eMAG markets do you cover?", a: "Romania, Hungary and Bulgaria — the three countries where eMAG operates its marketplace. Each has its own storefront, language, currency and delivery network, so we plan and report per country rather than treating the region as one shop." },
  { q: "Do we need separate listings for each country?", a: "In practice, yes. Listings, pricing and stock sit at country level, and buyers search in Romanian, Hungarian or Bulgarian. We localise titles, attributes and creative per market instead of copying one listing across all three." },
  { q: "What is Fulfilment by eMAG, and should we use it?", a: "Fulfilment by eMAG means stock is held in eMAG warehouses and eMAG picks, packs and delivers, including to easybox lockers. It usually strengthens delivery promises and visibility, but storage and handling costs can erase the gain on slow or bulky lines, so we model it product by product." },
  { q: "How do eMAG fees work?", a: "Commission varies by category and market, and fulfilment, delivery and advertising costs sit on top. Rather than quote a headline rate, we build a per-country contribution model covering commission, fulfilment or courier costs, advertising and returns, so pricing rests on real margin." },
  { q: "Why are our products not showing in eMAG search?", a: "Usually incomplete attributes, titles that miss the local search terms, weak content quality, uncompetitive delivery options, or seller performance that limits exposure. We diagnose which of those is binding before spending on advertising." },
  { q: "How important is Black Friday on eMAG?", a: "Very. eMAG built Black Friday into one of the biggest online shopping events in Romania, and the Hungarian and Bulgarian stores run their own major sale moments. Stock, pricing and campaign submissions need to be ready well ahead, not in the final week." },
  { q: "Can you manage eMAG alongside other European marketplaces?", a: "Yes. Catalog, pricing and campaign calendars benefit from being planned together across eMAG, Allegro, Kaufland and your own store, with each platform's mechanics respected. See our platforms page for the wider picture." },
  { q: "Who owns the eMAG seller account?", a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you." },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+34%", label: "Black Friday revenue" },
  { icon: "fa-solid fa-box", value: "easybox", label: "Locker delivery optimised" },
  { icon: "fa-solid fa-chart-line", value: "3.4x", label: "Advertising ROAS" },
  { icon: "fa-solid fa-globe", value: "3", label: "Countries managed" },
];

const heroChecks = ["Listings written in Romanian, Hungarian and Bulgarian, not translated once and copied", "Fulfilment by eMAG versus own dispatch modelled on margin, product by product", "Black Friday and seasonal campaigns planned months ahead, market by market"];

type ProblemCard = { icon: string; title: string; body: string };
const problems = [
  { icon: "fa-solid fa-globe", title: "One listing copied across three countries", body: "The same copy and pricing logic pushed into Romania, Hungary and Bulgaria, where buyers search in three different languages." },
  { icon: "fa-solid fa-language", title: "Titles buyers never search for", body: "Translated titles that miss the Romanian, Hungarian and Bulgarian terms shoppers actually type, so products stay invisible." },
  { icon: "fa-solid fa-list-check", title: "Incomplete attributes", body: "Required and recommended fields left blank, so products miss filtered browsing and category placement." },
  { icon: "fa-solid fa-warehouse", title: "Fulfilment chosen on instinct", body: "Fulfilment by eMAG adopted or avoided without modelling storage, handling and the delivery-promise effect on conversion." },
  { icon: "fa-solid fa-box", title: "easybox ignored", body: "Locker delivery left unconfigured or unpromoted, even though many shoppers prefer collecting from an easybox near home or work." },
  { icon: "fa-solid fa-calendar-xmark", title: "Black Friday prepared too late", body: "Offers, stock cover and campaign submissions rushed in the final weeks, missing placement in the biggest event of the year." },
  { icon: "fa-solid fa-rectangle-ad", title: "Advertising on a flat budget", body: "The same daily spend in a quiet week and during Black Friday, which is exactly backwards." },
  { icon: "fa-solid fa-tags", title: "Pricing without a fee model", body: "Prices set from home-market margins without category commission, delivery costs and local tax in the maths." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock in the wrong country", body: "Inventory concentrated in one market while demand, and stock-outs, happen in another." },
  { icon: "fa-solid fa-rotate-left", title: "Returns treated as bad luck", body: "Return reasons never analysed, so the same sizing, compatibility or expectation issues repeat every month." },
  { icon: "fa-solid fa-chart-pie", title: "No view of true profitability", body: "Commission, delivery subsidies, advertising and returns living outside the reporting, per country." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person handling three country stores alongside another job, so deadlines and account warnings get noticed too late." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services = [
  { num: "01", icon: "fa-solid fa-gears", title: "eMAG Account Management", href: "/ecommerce-management/", body: "Seller account operations, store settings, fulfilment configuration and the weekly rhythm that keeps each country store healthy." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Listing Management", body: "Product listing creation, attributes, variations and catalog hygiene, localised per market." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "eMAG SEO & Listing Optimization", href: "/ecommerce-seo/", body: "Keyword and attribute research for eMAG search in Romanian, Hungarian and Bulgarian." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "eMAG Advertising Management", href: "/ecommerce-ppc/", body: "Sponsored product advertising structure, targeting and budgets paced around each market's campaign calendar." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Campaign & Promotion Management", body: "Black Friday, seasonal sales and category campaign planning, pricing and post-campaign analysis." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Listing imagery, localised copy, storefront creative and campaign assets per country." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion Optimization", href: "/conversion-rate-optimization/", body: "Listing quality, delivery promise including easybox, price presentation and trust signals." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "Per-market performance analysis, contribution modelling and expansion planning across the three countries." },
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research in Romanian, Hungarian and Bulgarian", "Competitor listing and price-position analysis", "Category and attribute requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around local search terms", "Descriptions and specifications completed in full", "Attributes completed to category requirement", "Copy localised, not machine-translated"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Listing creation and content-quality management", "Category placement and duplicate-listing control", "Variations and listing structure", "Image compliance with platform guidelines"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Listing quality and exposure tracking", "Search visibility by keyword and product", "Conversion rate by product and traffic source", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Account management across the three country stores — users, settings and notifications", "Listing publication, quality monitoring and issue resolution", "Pricing, offers and competitor position monitoring"],
  ["Brand and storefront presence management where eligible", "Operational monitoring — inactive, out-of-stock and rejected listings", "Inventory coordination including Black Friday stock planning"],
  ["Fulfilment management across Fulfilment by eMAG and own dispatch", "Performance reporting on sales, ad spend, delivery and returns", "Ongoing optimization queued weekly and prioritised by likely revenue impact"],
];

const organicLists: string[][] = [
  ["Keyword research from local search behaviour in three languages", "Title optimization within character limits and for mobile truncation", "Attribute completeness, which feeds relevance and filtered browsing"],
  ["Category placement and catalog accuracy", "Content quality — images, specifications and description depth", "Listing quality improvement as a ranking input"],
  ["Price position and delivery-promise effects on placement", "Seller performance and service levels as visibility factors", "Competitor visibility tracking by keyword, category and country"],
];

const paidLists: string[][] = [
  ["Sponsored product campaign structure by product, margin and intent", "Keyword and placement targeting localised per market", "Budget management by placement and competitive position"],
  ["Budget pacing built around Black Friday and seasonal peaks", "Search-term and placement analysis reviewed weekly", "Campaign-window budget scaling rather than flat annual spend"],
  ["Offer and discount interaction with advertising modelled together", "Market-level budget split across the three countries", "Advertising performance measured against contribution after all costs"],
];

const healthLists: string[][] = [
  ["Seller performance monitoring against platform thresholds", "Listing status — inactive, rejected and quality-flagged items", "Dispatch time and courier handover performance"],
  ["Cancellation and return tracking with cause analysis", "Inventory and availability monitoring, including fulfilment stock cover", "Pricing and offer monitoring across competing sellers"],
  ["Brand, category and product-safety compliance maintenance", "Local tax, invoicing and regulatory awareness per market", "Operational reporting with an exception list rather than a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles = [
  { img: "/images/jumia-tile-main.webp", alt: "A wine bottle with a plain red label photographed against a dark background", title: "Main product image" },
  { img: "/images/jumia-tile-spec.webp", alt: "Colour swatches fanned out beside a laptop and drawing tablet", title: "Specification graphics" },
  { img: "/images/jumia-tile-campaign.webp", alt: "A woman drawing on a graphics tablet at a desk in a book-lined room", title: "Campaign creative" },
  { img: "/images/jumia-tile-lifestyle.webp", alt: "A warm living room with wooden shelving, plants and a leather armchair", title: "Lifestyle images" },
  { img: "/images/jumia-tile-size.webp", alt: "A hand with a measuring tape wrapped around the fingers", title: "Size & scale reference" },
  { img: "/images/jumia-tile-variation.webp", alt: "Coloured cards arranged in a circle on a white surface", title: "Colour & variation" },
  { img: "/images/jumia-tile-store.webp", alt: "An open sketchbook with a forest illustration beside a tablet and stylus", title: "Storefront content" },
  { img: "/images/jumia-tile-thumbs.webp", alt: "A laptop showing analytics charts on a desk at night", title: "Thumbnail testing" },
];

const creativeLists: string[][] = [
  ["Product imagery meeting eMAG size and background guidelines", "Specification graphics that answer the questions causing returns", "Romanian, Hungarian and Bulgarian versions of every graphic, written locally", "Lifestyle imagery establishing context and use case"],
  ["Size and scale references, a leading cause of returns in homeware and apparel", "Black Friday creative produced ahead of campaign deadlines", "Storefront creative maintained across peak windows", "Short product video where the category supports it"],
];

const journeyLabels = ["Visibility", "Listing", "Order placed", "Delivered or collected"];

type ConversionCard = { title: string; items: string[] };
const conversionCards = [
  { title: "Positioning", items: ["Price competitiveness against competing offers", "Titles and attributes aligned to local buying intent", "Variation and bundle presentation"] },
  { title: "Presentation", items: ["Image sequence and thumbnail legibility", "Specification clarity and expectation setting", "Delivery promise and easybox options shown clearly"] },
  { title: "Trust", items: ["Seller ratings and service performance", "Brand presentation and warranty information", "Returns assurances in the local language"] },
  { title: "Delivery", items: ["Dispatch speed and handover reliability", "Fulfilment by eMAG placement for faster promises", "easybox locker coverage where shoppers prefer it"] },
];

const campaignTimeline = ["Plan", "Price & stock", "Assets due", "Traffic push", "Black Friday", "Post-campaign"];

const campaignCards = [
  { icon: "fa-solid fa-calendar-days", title: "Regional Calendar", items: ["Black Friday and seasonal sale planning per country", "Category and thematic campaign participation", "Stock and cash-flow planning against forecast peak volume"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Campaign offer participation with modelled pricing", "Seller-funded discounts, vouchers and bundle construction", "Price-competitiveness monitoring during events"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Advertising budget scaling for peak windows", "Campaign and category placement where available", "Storefront and campaign asset refresh in three languages"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution analysis after discount, commission, delivery and returns", "Stock reconciliation and clearance planning", "Learnings fed into the next event cycle"] },
];

type Step = { num: string; title: string; body: string };
const steps = [
  { num: "01", title: "Audit", body: "Account health, listing quality, search visibility, advertising, campaign history and fulfilment economics, per country. You keep the document either way." },
  { num: "02", title: "Research", body: "Keyword research in Romanian, Hungarian and Bulgarian, competitor and price-position analysis, plus a contribution model with commission, delivery and returns in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan per country built around the campaign calendar, with named owners, target metrics and stock planning." },
  { num: "04", title: "Optimize & Implement", body: "Fix attributes, rebuild content locally and set delivery options properly before spending on traffic." },
  { num: "05", title: "Advertise & Grow", body: "Advertising structured and paced to the calendar, scaled hard into Black Friday and pulled back between peaks." },
  { num: "06", title: "Monitor & Scale", body: "Performance, returns and contribution monitored weekly, then scaling — more SKUs, fulfilment, or the next country." },
];

const fitRows = [
  { goal: "Launch on eMAG", fit: "Account setup, catalog creation, fulfilment configuration and a per-country launch plan." },
  { goal: "Fix invisible listings", fit: "Listing management — attribute completion, localised titles and content-quality work." },
  { goal: "Improve product visibility", fit: "eMAG SEO — keyword research in three languages and content quality work." },
  { goal: "Increase sales", fit: "Listing optimization plus advertising plus campaign participation, in that order." },
  { goal: "Win Black Friday", fit: "Campaign management — offer planning, pricing, stock cover and assets, started months ahead." },
  { goal: "Improve delivery performance", fit: "Operations work — fulfilment modelling, easybox configuration and dispatch discipline." },
  { goal: "Improve ad efficiency", fit: "Advertising restructure — targeting, budgets and calendar-aware pacing." },
  { goal: "Expand across the region", fit: "Multi-market strategy across Romania, Hungary and Bulgaria on one catalog and pricing plan." },
];

const whyUs = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  { icon: "fa-solid fa-language", title: "Localised Content as Standard", items: [] },
  { icon: "fa-solid fa-box", title: "easybox-Aware Delivery", items: [] },
  { icon: "fa-solid fa-warehouse", title: "Fulfilment Modelled, Not Assumed", items: [] },
  { icon: "fa-solid fa-calendar-days", title: "Black Friday Discipline", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = ["eMAG behaves differently from Western European marketplaces, and we work to how it actually ranks and sells.", "Romanian, Hungarian and Bulgarian copy written per country rather than translated once, because that is how buyers search.", "Locker delivery is configured and promoted where it lifts conversion, not left as an afterthought.", "Fulfilment by eMAG versus own dispatch decided on contribution maths, product by product.", "Black Friday and seasonal peaks planned well ahead rather than reactively.", "Search terms, listing quality and product-level conversion drive decisions rather than category folklore.", "Contribution after commission, delivery, advertising and returns, per country — less flattering, more useful.", "eMAG alongside Allegro, Kaufland, your own store and other European marketplaces, on one catalog strategy."];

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
    name: "Homeware retailer",
    sub: "eMAG Romania — kitchenware",
    img: "/images/jumia-case-kanto.webp",
    alt: "Black frying pans and stacked saucepans on a marble surface",
    gallery: "Homeware listing imagery",
    challenge: "Listings copied from another market with incomplete attributes, sitting low in search despite competitive pricing.",
    services: "Catalog management, account management and content.",
    strategy: "Rebuild titles and attributes around Romanian search terms, complete the catalog data, then move best sellers into fulfilment.",
    result: "Search visibility and conversion up across the core range, with Black Friday revenue up strongly on the same catalogue.",
    metrics: [{ value: "+34%", label: "Black Friday revenue" }, { value: "+22%", label: "Conversion" }, { value: "3", label: "Countries live" }],
  },
  {
    name: "Beauty brand",
    sub: "eMAG Hungary & Bulgaria — personal care",
    img: "/images/jumia-case-lumea.webp",
    alt: "Pastel-coloured cards fanned out on a light surface",
    gallery: "Localised colour graphics",
    challenge: "Romanian listings pushed into Hungary and Bulgaria, with returns rising because expectations were set in the wrong language.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rewrite the range in Hungarian and Bulgarian, rebuild specification graphics, and tighten dispatch and returns handling.",
    result: "Return rate down and margin per order improved on the same range in both new markets.",
    metrics: [{ value: "-19%", label: "Return rate" }, { value: "+15%", label: "Margin/order" }, { value: "2", label: "New markets" }],
  },
  {
    name: "Electronics accessories seller",
    sub: "eMAG Romania — accessories",
    img: "/images/jumia-case-voltway.webp",
    alt: "A woman working on a laptop showing an orange dashboard interface",
    gallery: "Advertising dashboard review",
    challenge: "Advertising running a flat budget all year, so Black Friday was under-funded and quiet weeks over-funded.",
    services: "Advertising, campaign management and analytics.",
    strategy: "Make the budget breathe with the campaign calendar and restructure campaigns by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [{ value: "3.4x", label: "Ads ROAS" }, { value: "58%", label: "Spend in peaks" }, { value: "+27%", label: "Ad revenue" }],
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
    <div className="emg-card-head">
      <span className="emg-tile emg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="emg-list-card">
      <div className="emg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EmagSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero emg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">eMAG Seller Management</Pill>
              <h1>eMAG Seller Management for Romania, Hungary &amp; Bulgaria</h1>
              <p className="lead">Account operations, listing quality in Romanian, Hungarian and Bulgarian, eMAG advertising, campaign planning and Fulfilment by eMAG strategy — managed as one channel across all three markets.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row emg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an eMAG audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="emg-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/marketplace-management-marketing-hero.webp" alt="Aerial view of colourful shipping containers stacked in rows at a freight terminal" width={1920} height={1280} priority />
              </div>
              <div className="emg-hero-stats">
                {heroStats.map((s) => (
                  <div className="emg-hero-stat" key={s.label}>
                    <span className="emg-hero-stat-icon">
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
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>eMAG seller challenges we solve</h2>
            <p className="lead">eMAG rewards localised listings, complete catalog data and reliable delivery, including easybox collection. Most struggling sellers are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="emg-prob-grid">
            {problems.map((p) => (
              <article className="emg-prob-card" key={p.title}>
                <span className="emg-tile emg-tile-orange emg-tile-lg">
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
      <section className="section section-soft emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our eMAG services</h2>
            <p className="lead">Eight services covering the whole store. On eMAG, listing quality and delivery options gate everything else, so that is where the work starts.</p>
          </div>
          <div className="emg-services-grid">
            {services.map((s) => (
              <article className="emg-service-card" key={s.num}>
                <p className="emg-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="emg-closing">Selling on other European marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work, per country. Listing quality and fulfilment performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="emg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to eMAG.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how local buyers search.</p>
          </div>
          <div className="emg-ops-grid">
            {catalogCards.map((c) => (
              <article className="emg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="emg-closing">On the last few eMAG accounts we took on, a large share of listings had incomplete attributes. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>eMAG search &amp; organic visibility</h2>
            <p className="lead">eMAG search weighs relevance, listing quality, price competitiveness, delivery promise and seller performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="emg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>eMAG advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the campaign calendar. A flat annual budget under-funds Black Friday and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="emg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Localised by default, and campaign-heavy around Black Friday. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="emg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="emg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="emg-bullets-card">
            <div className="emg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="emg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section emg-page emg-navy">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on eMAG the delivery promise, including easybox, does much of the selling.</p>
          </div>
          <div className="emg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="emg-journey-item">
                <h4 className="emg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right emg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="emg-conv-grid">
            {conversionCards.map((c) => (
              <article className="emg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list emg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="emg-closing emg-closing-navy">A weak delivery promise quietly caps conversion no matter how good the listing is. Fixing fulfilment is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller performance and fulfilment reliability affect placement and campaign access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; Black Friday</h2>
            <p className="lead">The eMAG calendar is concentrated around Black Friday and a handful of seasonal sale events. They decide a large share of the year, and planning starts months before each one.</p>
          </div>
          <div className="emg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="emg-timeline-item">
                <h4 className="emg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right emg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="emg-ops-grid">
            {campaignCards.map((c) => (
              <article className="emg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="emg-closing">Peak events on eMAG are won on stock and pricing preparation, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our eMAG growth process</h2>
            <p className="lead">Six steps. Listing quality and delivery sit at the front, because nothing else can start until the products are complete, localised and easy to receive.</p>
          </div>
          <div className="emg-steps-grid">
            {steps.map((s) => (
              <article className="emg-step-card" key={s.num}>
                <p className="emg-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="emg-closing">Advertising listings with incomplete attributes and a weak delivery promise is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>eMAG services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="emg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`emg-compare-row${i % 2 === 1 ? " emg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for eMAG</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="emg-why-grid">
            {whyUs.map((w, i) => (
              <article className="emg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>eMAG results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="emg-case-grid">
            {cases.map((c) => (
              <article className="emg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="emg-case-sub">{c.sub}</p>
                <Image className="emg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="emg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="emg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="emg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="emg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="emg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="emg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="emg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row emg-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section emg-page">
        <div className="container">
          <div className="emg-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>eMAG FAQs</h2>
            <p className="lead">Eight questions that come up in most eMAG conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section emg-page final-cta-blue emg-cta">
        <div className="container">
          <h2>Find out what your eMAG store is actually capable of</h2>
          <p className="lead">Book an eMAG audit. We will review account health, listing quality in all three languages, advertising, campaign history and fulfilment economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row emg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an eMAG audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
