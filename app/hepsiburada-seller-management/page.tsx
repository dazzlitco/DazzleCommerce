import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Hepsiburada Seller Management Agency | Türkiye",
  description: "Hepsiburada seller management in Türkiye: marketplace account operations, Turkish listings, HepsiJet delivery, Hepsiburada advertising, campaign planning, pricing discipline and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/hepsiburada-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/hepsiburada-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Hepsiburada Seller Management Agency | Türkiye",
    description: "Hepsiburada seller management in Türkiye: marketplace account operations, Turkish listings, HepsiJet delivery, Hepsiburada advertising, campaign planning, pricing discipline and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hepsiburada Seller Management Agency | Türkiye",
    description: "Hepsiburada seller management in Türkiye: marketplace account operations, Turkish listings, HepsiJet delivery, Hepsiburada advertising, campaign planning, pricing discipline and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Do you manage Hepsiburada in Turkish?", a: "Yes. Listings, campaign assets and customer-facing content are written in Turkish for how shoppers in Türkiye actually search, rather than translated from English and left to underperform." },
  { q: "What is HepsiJet, and does delivery choice matter?", a: "HepsiJet is Hepsiburada's own delivery network, built around fast, tracked delivery and convenient collection and return options. Delivery speed and reliability feed directly into conversion and seller performance, so we configure and monitor it as part of the growth work, not as an afterthought." },
  { q: "How do Hepsiburada fees work?", a: "Commission varies by category, and delivery, campaign participation and advertising costs sit on top. Rather than quote a headline rate, we build a contribution model covering commission, delivery, advertising and returns, so pricing decisions rest on real margin in lira." },
  { q: "Why are our products not showing in Hepsiburada search?", a: "Usually incomplete attributes, titles that miss Turkish search terms, weak content quality, uncompetitive delivery promises, or seller performance that limits exposure. We diagnose which of those is binding before spending on advertising." },
  { q: "How do campaigns work on Hepsiburada?", a: "The calendar runs through seasonal sale periods and category campaigns, with the big November sale season carrying a large share of annual demand. Offer pricing, stock cover and advertising budgets need to be committed ahead of each window, with margin modelled after commission and delivery." },
  { q: "How do you handle pricing in a fast-moving currency?", a: "With a contribution model that is revisited regularly, not a price list set once a year. We track competitor position, campaign discount depth and cost changes, and adjust pricing in planned steps rather than panic reactions." },
  { q: "Can you manage Hepsiburada alongside Trendyol?", a: "Yes, and many sellers in Türkiye run both. Catalog, pricing and campaign calendars benefit from being planned together, with each platform's mechanics respected. See our platforms page for the wider picture." },
  { q: "Who owns the Hepsiburada seller account?", a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns and documentation — stays with you." },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+36%", label: "Campaign revenue" },
  { icon: "fa-solid fa-truck-fast", value: "HepsiJet", label: "Delivery optimised" },
  { icon: "fa-solid fa-chart-line", value: "3.2x", label: "Advertising ROAS" },
  { icon: "fa-solid fa-star", value: "Top rated", label: "Seller performance" },
];

const heroChecks = ["Turkish listings written for how shoppers in Türkiye search, not translated once", "HepsiJet delivery and returns configured and monitored as a conversion lever", "November sale season and category campaigns planned well ahead, margin first"];

type ProblemCard = { icon: string; title: string; body: string };
const problems = [
  { icon: "fa-solid fa-language", title: "Titles buyers never search for", body: "Translated titles that miss the Turkish terms shoppers actually type, so products stay invisible in organic results." },
  { icon: "fa-solid fa-list-check", title: "Incomplete attributes", body: "Required and recommended fields left blank, so products miss filtered browsing and category placement." },
  { icon: "fa-solid fa-truck", title: "Delivery treated as an afterthought", body: "HepsiJet options left unconfigured and dispatch discipline loose, so delivery promises lose to faster competitors." },
  { icon: "fa-solid fa-tags", title: "Pricing without a fee model", body: "Prices set from another market's margins without category commission, delivery costs and returns in the maths." },
  { icon: "fa-solid fa-arrow-trend-down", title: "Prices left to drift", body: "Lira price lists set once and forgotten while costs and competitor prices move around them." },
  { icon: "fa-solid fa-calendar-xmark", title: "Sale season prepared too late", body: "November offers, stock cover and campaign submissions rushed in the final weeks, missing the biggest demand window." },
  { icon: "fa-solid fa-rectangle-ad", title: "Advertising on a flat budget", body: "The same daily spend in a quiet week and during a major campaign, which is exactly backwards." },
  { icon: "fa-solid fa-star-half-stroke", title: "Seller performance slipping", body: "Late dispatch, cancellations and unresolved questions pulling ratings and visibility down together." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock-outs in peak windows", body: "Best sellers running dry mid-campaign because cover was planned on average weeks, not peak demand." },
  { icon: "fa-solid fa-rotate-left", title: "Returns treated as bad luck", body: "Return reasons never analysed, so the same sizing, compatibility or expectation issues repeat." },
  { icon: "fa-solid fa-chart-pie", title: "No view of true profitability", body: "Commission, delivery subsidies, advertising and returns living outside the reporting." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person running the store alongside another job, so campaign deadlines and account warnings get noticed too late." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services = [
  { num: "01", icon: "fa-solid fa-gears", title: "Hepsiburada Account Management", href: "/ecommerce-management/", body: "Seller account operations, store settings, delivery configuration and the weekly rhythm that keeps the store healthy." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Listing Management", body: "Product listing creation, attributes, variations and catalog hygiene in Turkish." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Hepsiburada SEO & Listing Optimization", href: "/ecommerce-seo/", body: "Keyword and attribute research for Hepsiburada search in Turkish." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Hepsiburada Advertising Management", href: "/ecommerce-ppc/", body: "Sponsored product advertising structure, targeting and budgets paced around the campaign calendar." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Campaign & Promotion Management", body: "November sale season, seasonal campaigns and category event planning, pricing and post-campaign analysis." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Listing imagery, Turkish copy, storefront creative and campaign assets." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion Optimization", href: "/conversion-rate-optimization/", body: "Listing quality, delivery promise, price presentation and seller-rating trust." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "Performance analysis, contribution modelling in lira and growth planning for the Turkish market." },
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research from Turkish search behaviour", "Competitor listing and price-position analysis", "Category and attribute requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around Turkish search terms", "Descriptions and specifications completed in full", "Attributes completed to category requirement", "Copy written in Turkish, not machine-translated"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Listing creation and content-quality management", "Category placement and duplicate-listing control", "Variations and listing structure", "Image compliance with platform guidelines"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Listing quality and exposure tracking", "Search visibility by keyword and product", "Conversion rate by product and traffic source", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Seller account management — users, settings and notifications", "Listing publication, quality monitoring and issue resolution", "Pricing, offers and competitor position monitoring"],
  ["Brand and storefront presence management where eligible", "Operational monitoring — inactive, out-of-stock and rejected listings", "Inventory coordination including sale-season stock planning"],
  ["Delivery management across HepsiJet and alternative carriers", "Performance reporting on sales, ad spend, ratings and returns", "Ongoing optimization queued weekly and prioritised by likely revenue impact"],
];

const organicLists: string[][] = [
  ["Keyword research from Turkish search behaviour", "Title optimization within character limits and for mobile truncation", "Attribute completeness, which feeds relevance and filtered browsing"],
  ["Category placement and catalog accuracy", "Content quality — images, specifications and description depth", "Listing quality improvement as a ranking input"],
  ["Price position and delivery-promise effects on placement", "Seller ratings and service levels as visibility factors", "Competitor visibility tracking by keyword and category"],
];

const paidLists: string[][] = [
  ["Sponsored product campaign structure by product, margin and intent", "Keyword and placement targeting in Turkish", "Budget management by placement and competitive position"],
  ["Budget pacing built around the November sale season", "Search-term and placement analysis reviewed weekly", "Campaign-window budget scaling rather than flat annual spend"],
  ["Offer and discount interaction with advertising modelled together", "Budget split across categories and campaign windows", "Advertising performance measured against contribution after all costs"],
];

const healthLists: string[][] = [
  ["Seller performance and rating monitoring against thresholds", "Listing status — inactive, rejected and quality-flagged items", "Dispatch time and HepsiJet handover performance"],
  ["Cancellation, question and return tracking with cause analysis", "Inventory and availability monitoring through peak windows", "Pricing and offer monitoring across competing sellers"],
  ["Brand, category and product-safety compliance maintenance", "Turkish tax, invoicing and consumer-rights awareness", "Operational reporting with an exception list rather than a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles = [
  { img: "/images/ebay-tile-main.webp", alt: "An amber dropper bottle beside a smear of golden oil and two eggs on a white tray", title: "Main product image" },
  { img: "/images/ebay-tile-infographic.webp", alt: "Two designers working at monitors showing layout designs in an office", title: "Specification graphics" },
  { img: "/images/ebay-tile-promo.webp", alt: "A hand drawing botanical artwork on a tablet with a stylus", title: "Campaign creative" },
  { img: "/images/ebay-tile-lifestyle.webp", alt: "Two white pump bottles on stacked books beside a vase of blossom", title: "Lifestyle images" },
  { img: "/images/ebay-tile-scale.webp", alt: "A yellow tape measure and metal rulers laid out on a white surface", title: "Size & scale reference" },
  { img: "/images/ebay-tile-detail.webp", alt: "A plain white cylindrical bottle photographed on a pale background", title: "Detail close-ups" },
  { img: "/images/ebay-tile-swatches.webp", alt: "Fans of green, blue, purple and red colour swatches", title: "Colour & variation" },
  { img: "/images/ebay-tile-branding.webp", alt: "A desk with a laptop, colour swatches and a drawing tablet seen from above", title: "Storefront content" },
];

const creativeLists: string[][] = [
  ["Product imagery meeting Hepsiburada size and background guidelines", "Specification graphics that answer the questions causing returns", "Turkish versions of every graphic, written locally", "Lifestyle imagery establishing context and use case"],
  ["Size and scale references, a leading cause of returns in homeware and apparel", "Sale-season creative produced ahead of campaign deadlines", "Storefront creative maintained across peak windows", "Short product video where the category supports it"],
];

const journeyLabels = ["Visibility", "Listing", "Order placed", "Delivered fast"];

type ConversionCard = { title: string; items: string[] };
const conversionCards = [
  { title: "Positioning", items: ["Price competitiveness against competing offers", "Titles and attributes aligned to Turkish buying intent", "Variation and bundle presentation"] },
  { title: "Presentation", items: ["Image sequence and thumbnail legibility", "Specification clarity and expectation setting", "Delivery promise shown clearly on the listing"] },
  { title: "Trust", items: ["Seller rating and service performance", "Brand presentation and warranty information", "Returns assurances in Turkish"] },
  { title: "Delivery", items: ["Dispatch speed and handover reliability", "HepsiJet coverage and speed where available", "Question and return cause reduction"] },
];

const campaignTimeline = ["Plan", "Price & stock", "Assets due", "Traffic push", "Sale season", "Post-campaign"];

const campaignCards = [
  { icon: "fa-solid fa-calendar-days", title: "Campaign Calendar", items: ["November sale season and seasonal campaign planning", "Category and thematic campaign participation", "Stock and cash-flow planning against forecast peak volume"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Campaign offer participation with modelled pricing", "Seller-funded discounts, coupons and bundle construction", "Price-competitiveness monitoring during events"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Advertising budget scaling for peak windows", "Campaign and category placement where available", "Storefront and campaign asset refresh in Turkish"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution analysis after discount, commission, delivery and returns", "Stock reconciliation and clearance planning", "Learnings fed into the next campaign cycle"] },
];

type Step = { num: string; title: string; body: string };
const steps = [
  { num: "01", title: "Audit", body: "Account health, ratings, listing quality, search visibility, advertising, campaign history and delivery economics. You keep the document either way." },
  { num: "02", title: "Research", body: "Turkish keyword research, competitor and price-position analysis, plus a contribution model with commission, delivery and returns in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan built around the campaign calendar, with named owners, target metrics and stock planning." },
  { num: "04", title: "Optimize & Implement", body: "Fix attributes, rebuild content in Turkish and set delivery options properly before spending on traffic." },
  { num: "05", title: "Advertise & Grow", body: "Advertising structured and paced to the calendar, scaled hard into the sale season and pulled back between peaks." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, returns and contribution monitored weekly, then scaling — more SKUs, wider range, deeper campaign participation." },
];

const fitRows = [
  { goal: "Launch on Hepsiburada", fit: "Account setup, catalog creation, delivery configuration and a Turkish-market launch plan." },
  { goal: "Fix invisible listings", fit: "Listing management — attribute completion, Turkish titles and content-quality work." },
  { goal: "Improve product visibility", fit: "Hepsiburada SEO — Turkish keyword research and content quality work." },
  { goal: "Increase sales", fit: "Listing optimization plus advertising plus campaign participation, in that order." },
  { goal: "Win the sale season", fit: "Campaign management — November planning, pricing, stock cover and assets, started months ahead." },
  { goal: "Protect seller ratings", fit: "Operations work — dispatch discipline, question handling and service-level monitoring." },
  { goal: "Improve ad efficiency", fit: "Advertising restructure — targeting, budgets and calendar-aware pacing." },
  { goal: "Price with confidence", fit: "Contribution modelling in lira, revisited as costs and competitor prices move." },
];

const whyUs = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  { icon: "fa-solid fa-language", title: "Turkish Content as Standard", items: [] },
  { icon: "fa-solid fa-truck-fast", title: "Delivery-Led Conversion", items: [] },
  { icon: "fa-solid fa-tags", title: "Pricing Discipline in Lira", items: [] },
  { icon: "fa-solid fa-calendar-days", title: "Sale-Season Planning", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = ["Hepsiburada behaves differently from European marketplaces, and we work to how it actually ranks and sells in Türkiye.", "Turkish copy written for local search behaviour rather than translated, because that is how buyers find products.", "HepsiJet delivery is configured and monitored as a conversion lever, not left as an afterthought.", "Contribution models revisited as costs move, so prices are planned rather than panicked.", "The November sale season and category campaigns planned well ahead rather than reactively.", "Search terms, listing quality and product-level conversion drive decisions rather than category folklore.", "Contribution after commission, delivery, advertising and returns — less flattering, more useful.", "Hepsiburada alongside Trendyol, your own store and other marketplaces, on one catalog strategy."];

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
    name: "Kitchenware brand",
    sub: "Hepsiburada Türkiye — cookware",
    img: "/images/ebay-case-kitchenary.webp",
    alt: "Stainless steel lidded pots arranged on a tray in a dark kitchen",
    gallery: "Cookware listing imagery",
    challenge: "Listings translated from English with incomplete attributes, sitting low in search despite competitive pricing.",
    services: "Catalog management, account management and content.",
    strategy: "Rebuild titles and attributes around Turkish search terms, complete the catalog data, then tighten delivery options.",
    result: "Search visibility and conversion up across the core range, with campaign revenue up strongly in the sale season.",
    metrics: [{ value: "+36%", label: "Campaign revenue" }, { value: "+21%", label: "Conversion" }, { value: "Top rated", label: "Seller rating" }],
  },
  {
    name: "Personal care brand",
    sub: "Hepsiburada Türkiye — grooming",
    img: "/images/ebay-case-grooming.webp",
    alt: "An amber dropper bottle and black balm tin on a wooden surface",
    gallery: "Turkish specification graphics",
    challenge: "Returns rising because usage expectations were set by copy written for another market.",
    services: "Conversion optimization, listing management and operations.",
    strategy: "Rewrite the range in Turkish, rebuild specification graphics, and tighten dispatch and question handling.",
    result: "Return rate down, ratings recovered, and margin per order improved on the same range.",
    metrics: [{ value: "-18%", label: "Return rate" }, { value: "+14%", label: "Margin/order" }, { value: "Top rated", label: "Seller rating" }],
  },
  {
    name: "Beauty retailer",
    sub: "Hepsiburada Türkiye — skincare",
    img: "/images/ebay-case-vac.webp",
    alt: "A white cream jar stacked on flat stones beside a small branch",
    gallery: "Sale-season campaign creative",
    challenge: "Advertising running a flat budget all year, so the November sale season was under-funded and quiet weeks over-funded.",
    services: "Advertising, campaign management and analytics.",
    strategy: "Make the budget breathe with the campaign calendar and restructure campaigns by margin band.",
    result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.",
    metrics: [{ value: "3.2x", label: "Ads ROAS" }, { value: "60%", label: "Spend in peaks" }, { value: "+25%", label: "Ad revenue" }],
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
    <div className="hep-card-head">
      <span className="hep-tile hep-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hep-list-card">
      <div className="hep-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HepsiburadaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hep-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Hepsiburada Seller Management</Pill>
              <h1>Hepsiburada Seller Management for Türkiye</h1>
              <p className="lead">Account operations, listing quality in Turkish, Hepsiburada advertising, campaign planning and HepsiJet delivery strategy — managed as one channel for the Turkish market.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hep-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Hepsiburada audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hep-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/platforms-hero.webp" alt="A team reviewing code and analytics together around a table in a wood-panelled office" width={1920} height={1280} priority />
              </div>
              <div className="hep-hero-stats">
                {heroStats.map((s) => (
                  <div className="hep-hero-stat" key={s.label}>
                    <span className="hep-hero-stat-icon">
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
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Hepsiburada seller challenges we solve</h2>
            <p className="lead">Hepsiburada rewards Turkish listings, complete catalog data and fast, reliable delivery. Most struggling sellers are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="hep-prob-grid">
            {problems.map((p) => (
              <article className="hep-prob-card" key={p.title}>
                <span className="hep-tile hep-tile-orange hep-tile-lg">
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
      <section className="section section-soft hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Hepsiburada services</h2>
            <p className="lead">Eight services covering the whole store. On Hepsiburada, listing quality and delivery performance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hep-services-grid">
            {services.map((s) => (
              <article className="hep-service-card" key={s.num}>
                <p className="hep-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="hep-closing">Selling on Trendyol too? Most of our clients in Türkiye do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Listing quality and delivery performance are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hep-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Hepsiburada.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how Turkish buyers search.</p>
          </div>
          <div className="hep-ops-grid">
            {catalogCards.map((c) => (
              <article className="hep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hep-closing">On the last few Hepsiburada accounts we took on, a large share of listings had incomplete attributes. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Hepsiburada search &amp; organic visibility</h2>
            <p className="lead">Hepsiburada search weighs relevance, listing quality, price competitiveness, delivery promise and seller performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hep-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Hepsiburada advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the campaign calendar. A flat annual budget under-funds the sale season and over-funds the weeks that do not matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hep-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Written in Turkish by default, and campaign-heavy around the sale season. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="hep-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hep-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hep-bullets-card">
            <div className="hep-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hep-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hep-page hep-navy">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Hepsiburada the delivery promise and your rating do much of the selling.</p>
          </div>
          <div className="hep-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hep-journey-item">
                <h4 className="hep-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hep-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hep-conv-grid">
            {conversionCards.map((c) => (
              <article className="hep-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hep-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hep-closing hep-closing-navy">A weak delivery promise quietly caps conversion no matter how good the listing is. Fixing dispatch is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller ratings and delivery reliability affect placement and campaign access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; the sale season</h2>
            <p className="lead">The Turkish retail calendar concentrates around the November sale season and a run of seasonal campaigns. They decide a large share of the year, and planning starts months before each one.</p>
          </div>
          <div className="hep-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hep-timeline-item">
                <h4 className="hep-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hep-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hep-ops-grid">
            {campaignCards.map((c) => (
              <article className="hep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hep-closing">Peak campaigns are won on stock and pricing preparation, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Hepsiburada growth process</h2>
            <p className="lead">Six steps. Listing quality and delivery sit at the front, because nothing else can start until the products are complete, localised and quick to arrive.</p>
          </div>
          <div className="hep-steps-grid">
            {steps.map((s) => (
              <article className="hep-step-card" key={s.num}>
                <p className="hep-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="hep-closing">Advertising listings with incomplete attributes and a slipping rating is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Hepsiburada services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="hep-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hep-compare-row${i % 2 === 1 ? " hep-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Hepsiburada</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hep-why-grid">
            {whyUs.map((w, i) => (
              <article className="hep-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Hepsiburada results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="hep-case-grid">
            {cases.map((c) => (
              <article className="hep-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hep-case-sub">{c.sub}</p>
                <Image className="hep-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hep-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hep-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hep-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hep-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hep-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hep-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hep-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hep-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section hep-page">
        <div className="container">
          <div className="hep-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Hepsiburada FAQs</h2>
            <p className="lead">Eight questions that come up in most Hepsiburada conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hep-page final-cta-blue hep-cta">
        <div className="container">
          <h2>Find out what your Hepsiburada store is actually capable of</h2>
          <p className="lead">Book a Hepsiburada audit. We will review account health, ratings, Turkish listing quality, advertising, campaign history and delivery economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hep-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Hepsiburada audit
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
