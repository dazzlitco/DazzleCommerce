import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Meesho Seller Management Agency | India Value Commerce",
  description: "Meesho seller management for India value commerce: catalog and pricing for price-sensitive shoppers, dispatch and RTO control, Meesho ads, sale-event planning and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/meesho-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/meesho-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Meesho Seller Management Agency | India Value Commerce",
    description: "Meesho seller management for India value commerce: catalog and pricing for price-sensitive shoppers, dispatch and RTO control, Meesho ads, sale-event planning and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meesho Seller Management Agency | India Value Commerce",
    description: "Meesho seller management for India value commerce: catalog and pricing for price-sensitive shoppers, dispatch and RTO control, Meesho ads, sale-event planning and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "What is Meesho, and who shops there?", a: "Meesho is an Indian value-commerce marketplace built around affordable, unbranded and regional ranges, with a large shopper base beyond the metros. It grew through social sharing and resellers, and today suits sellers whose products win on price, range and reliability rather than brand premium." },
  { q: "How do Meesho seller fees work?", a: "Meesho is positioned as a commission-light marketplace, so the costs that usually decide margin are shipping, returns and RTO (return to origin), packaging, taxes and any advertising you buy. Exact charges vary by category and current platform terms, so we model contribution per SKU including failed deliveries." },
  { q: "Why is RTO such a problem on Meesho?", a: "Cash-on-delivery orders, address quality and impulse buying at low price points all push return-to-origin rates up, and every failed delivery still costs shipping. Reducing RTO through dispatch speed, packaging, confirmation and honest listings is often worth more than extra traffic." },
  { q: "Why are our products not showing in Meesho search?", a: "Usually titles miss the terms value shoppers type, attributes and images are thin, prices are uncompetitive for the category, or seller ratings and dispatch performance are dragging visibility down. We diagnose which factor is binding before increasing ad spend." },
  { q: "Does advertising work at Meesho price points?", a: "It can, but only with tight margin maths. At low average order values, advertising has to be structured by SKU contribution and switched off quickly where RTO eats the return. We pace budgets around sale events rather than spending flat all year." },
  { q: "How important are festive and sale events?", a: "Very. Festive demand and platform sale events concentrate orders, and stock, pricing and dispatch capacity need to be ready before the spike. Sellers who prepare late pay more for traffic and still miss deliveries." },
  { q: "Can you manage Meesho alongside Flipkart and Amazon India?", a: "Yes, and many Indian sellers run all three. Catalog, pricing and campaign calendars benefit from being planned together, with each platform’s price expectations respected. See our Flipkart and platforms pages for the wider picture." },
  { q: "Who owns the Meesho seller account?", a: "You do, always. We work under agreed permissions inside your account. If the relationship ends, we remove our access and the listings, creative, campaigns and documentation stay with you." },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+36%", label: "Sale-event revenue" },
  { icon: "fa-solid fa-truck-fast", value: "On time", label: "Dispatch protected" },
  { icon: "fa-solid fa-chart-line", value: "3.0x", label: "Meesho Ads ROAS" },
  { icon: "fa-solid fa-rotate-left", value: "-17%", label: "RTO rate reduced" },
];

const heroChecks = [
  "Catalog and pricing built for value-first shoppers across Tier 2, Tier 3 and beyond",
  "Dispatch discipline, packaging and address quality managed to cut returns and RTO",
  "Festive and sale-event planning with stock, pricing and advertising locked early"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-tags", title: "Pricing without a contribution model", body: "Prices copied from other marketplaces without shipping, returns, RTO and taxes in the maths." },
  { icon: "fa-solid fa-rotate-left", title: "RTO eating the margin", body: "Failed cash-on-delivery orders and weak address quality turning profitable SKUs into losses." },
  { icon: "fa-solid fa-list-check", title: "Thin catalog data", body: "Titles, attributes and images too weak for shoppers comparing near-identical value products." },
  { icon: "fa-solid fa-camera", title: "Images that oversell", body: "Photos promising more than the product delivers, driving returns and poor ratings." },
  { icon: "fa-solid fa-truck", title: "Dispatch slipping", body: "Late handovers and packaging failures damaging seller ratings and visibility." },
  { icon: "fa-solid fa-star-half-stroke", title: "Ratings drifting down", body: "Unanswered complaints and repeat quality issues suppressing conversion." },
  { icon: "fa-solid fa-rectangle-ad", title: "Ads on a flat budget", body: "The same daily spend in a quiet week and during a festive sale, which is exactly backwards." },
  { icon: "fa-solid fa-calendar-xmark", title: "Festive events missed", body: "Sale-event offers prepared too late to secure stock cover, dispatch capacity or budget." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock-outs on winners", body: "Best sellers running dry mid-campaign while slow stock ties up working capital." },
  { icon: "fa-solid fa-language", title: "Copy that misses the shopper", body: "Titles written for metro English search instead of how value shoppers actually type." },
  { icon: "fa-solid fa-chart-pie", title: "No view of true profitability", body: "Shipping, RTO, advertising and returns living outside the reporting, per SKU." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person handling the account alongside another job, so dispatch and claims slip." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Meesho Account Management", href: "/ecommerce-management/", body: "Account operations, store settings, dispatch configuration and the weekly rhythm that keeps the account healthy." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Listing Management", body: "Listing creation, attributes, variations and catalog hygiene for value-first comparison shopping." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Meesho Search & Listing Optimization", href: "/ecommerce-seo/", body: "Keyword and attribute research for Meesho search, in the language shoppers actually use." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Meesho Advertising Management", href: "/ecommerce-ppc/", body: "Ad structure, targeting and budgets paced around festive and sale-event demand." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Campaign & Promotion Management", body: "Festive and sale-event planning, pricing and post-campaign analysis." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Honest listing imagery, clear copy, storefront creative and campaign assets." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion Optimization", href: "/conversion-rate-optimization/", body: "Listing quality, price presentation, ratings and delivery reliability." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "Per-SKU contribution analysis including RTO, and India expansion planning." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research from value-shopper search behaviour", "Competitor listing and price-position analysis", "Category and attribute requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around the terms shoppers type", "Descriptions setting honest size, material and quantity expectations", "Attributes completed to category requirement", "Copy kept clear for first-time online shoppers"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Listing creation and quality management", "Category placement and variation structure", "Image compliance with platform guidelines", "Duplicate and cannibalising listings cleaned up"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Search visibility by keyword and product", "Conversion rate by product and traffic source", "Rating and return-rate tracking by SKU", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Account management — users, settings and notifications", "Listing publication, quality monitoring and issue resolution", "Pricing, offers and competitor position monitoring"],
  ["Storefront presentation and range assets maintained", "Operational monitoring — paused, out-of-stock and restricted listings", "Inventory coordination including festive stock planning"],
  ["Dispatch, packaging and handover performance management", "Performance reporting on sales, ad spend, ratings and RTO", "Ongoing optimization queued weekly and prioritised by likely revenue impact"],
];

const organicLists: string[][] = [
  ["Keyword research from value-shopper search behaviour", "Title optimization within limits and for mobile truncation", "Attribute completeness, which feeds relevance and filtered browsing"],
  ["Category placement and catalog structure", "Content quality — honest imagery, specifications and depth", "Seller rating and dispatch performance as visibility signals"],
  ["Price position effects on placement in value categories", "Sales history and campaign participation effects", "Competitor visibility tracking by keyword and category"],
];

const paidLists: string[][] = [
  ["Ad campaign structure by SKU contribution, not just sales", "Keyword and audience targeting per category", "Budget management by placement and competitive position"],
  ["Budget pacing built around festive and sale-event demand", "Search-term and placement analysis reviewed weekly", "Campaign-window budget scaling rather than flat annual spend"],
  ["Discount depth and advertising modelled together", "RTO-adjusted return measured per advertised SKU", "Advertising measured against contribution after all costs"],
];

const healthLists: string[][] = [
  ["Seller rating and performance monitoring against thresholds", "Listing status — paused, restricted and quality-flagged items", "Dispatch time and courier handover performance"],
  ["Return, RTO and refund tracking with cause analysis", "Inventory and availability monitoring, including festive cover", "Pricing and offer monitoring across competing sellers"],
  ["Category, labelling and tax compliance maintenance", "Customer complaint and claim handling quality", "Operational reporting with an exception list rather than a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/ind-ind-fashion.webp", alt: "Rails of colourful clothing in a bright fashion store", title: "Fashion range imagery" },
  { img: "/images/ind-ind-beauty.webp", alt: "Beauty products arranged on wooden retail shelves", title: "Beauty listing imagery" },
  { img: "/images/ind-ind-home.webp", alt: "Bright living room with sofa, plants and wooden furniture", title: "Home & kitchen imagery" },
  { img: "/images/ind-ind-electronics.webp", alt: "Headphones and speakers displayed on a retail wall", title: "Electronics imagery" },
  { img: "/images/ind-acq-photo.webp", alt: "Photographer shooting products under studio lights", title: "Catalogue photography" },
  { img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", title: "Packing & dispatch" },
  { img: "/images/ind-journey-discover.webp", alt: "Shopper browsing products on a laptop from a sofa", title: "Discovery content" },
  { img: "/images/ind-insight-festive.webp", alt: "Team reviewing performance charts in a meeting", title: "Sale-event planning" },
];

const creativeLists: string[][] = [
  ["Product imagery meeting Meesho size and background guidelines", "Honest size, material and quantity graphics that prevent returns", "Clear copy for first-time and value-first shoppers", "Lifestyle imagery establishing context and use case"],
  ["Colour and variation imagery matched to what actually ships", "Festive and sale-event creative produced ahead of deadlines", "Storefront creative maintained across peak windows", "Short product video where the category supports it"],
];

const journeyLabels = [
  "Discovery",
  "Listing & price",
  "Order placed",
  "Delivered, not returned"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price competitiveness in value categories", "Titles and attributes aligned to shopper intent", "Pack-size, combo and variation presentation"] },
  { title: "Presentation", items: ["Image sequence and thumbnail legibility", "Honest specification and expectation setting", "Delivery estimate and charge presentation"] },
  { title: "Trust", items: ["Seller rating and review quality", "Accurate photos matched to shipped product", "Returns assurances in clear language"] },
  { title: "Delivery", items: ["Dispatch speed and packaging quality", "Address and confirmation quality to cut RTO", "Return-cause reduction by SKU"] },
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Festive sale",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "India Retail Calendar", items: ["Festive and sale-event planning per category", "Regional demand and language considerations", "Stock and dispatch-capacity planning against forecast peaks"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Offer and deal participation with modelled pricing", "Combo, pack-size and bundle construction", "Price-competitiveness monitoring during events"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Advertising budget scaling for peak windows", "Campaign and category placement where available", "Storefront and campaign asset refresh"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution analysis after discount, shipping, RTO and returns", "Stock reconciliation and clearance planning", "Learnings fed into the next event cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Account health, ratings, listing quality, search visibility, advertising, dispatch and RTO economics. You keep the document either way." },
  { num: "02", title: "Research", body: "Keyword research, competitor and price-position analysis, plus a per-SKU contribution model with shipping, RTO and returns in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan built around festive and sale-event demand, with named owners, target metrics and stock planning." },
  { num: "04", title: "Optimize & Implement", body: "Fix attributes, rebuild honest listings and tighten dispatch before spending on traffic." },
  { num: "05", title: "Advertise & Grow", body: "Advertising structured by contribution and paced to the calendar, scaled into peaks and pulled back between them." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, RTO and contribution monitored weekly, then scaling — more SKUs, wider range, or a second Indian marketplace." },
];

const fitRows = [
  { goal: "Launch on Meesho", fit: "Account setup, catalog creation, dispatch configuration and an India launch plan." },
  { goal: "Fix invisible listings", fit: "Listing management — attribute completion, shopper-language titles and quality work." },
  { goal: "Improve product visibility", fit: "Meesho search optimization — keyword research and content quality work." },
  { goal: "Increase sales", fit: "Listing optimization plus advertising plus sale-event participation, in that order." },
  { goal: "Cut returns and RTO", fit: "Operations work — honest listings, packaging, dispatch discipline and cause analysis." },
  { goal: "Protect seller ratings", fit: "Dispatch, complaint-handling and rating monitoring on a weekly rhythm." },
  { goal: "Improve ad efficiency", fit: "Advertising restructure — contribution-based targeting, budgets and pacing." },
  { goal: "Expand across India", fit: "Multi-marketplace strategy across Meesho, Flipkart and Amazon India on one catalog plan." },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  { icon: "fa-solid fa-tags", title: "Value Pricing Discipline", items: [] },
  { icon: "fa-solid fa-rotate-left", title: "We Attack RTO", items: [] },
  { icon: "fa-solid fa-truck-fast", title: "Dispatch Protected", items: [] },
  { icon: "fa-solid fa-calendar-days", title: "Festive Calendar Discipline", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = [
  "Meesho behaves differently from premium marketplaces, and we work to how value shoppers actually buy.",
  "Pricing modelled on contribution after shipping, RTO and returns, not copied from other channels.",
  "Failed deliveries tracked by cause and reduced weekly, because RTO decides margin at these price points.",
  "Packaging, cut-off and handover discipline that keeps ratings and visibility intact.",
  "Festive and sale-event peaks planned well ahead rather than reactively.",
  "Search terms, listing quality and per-SKU conversion drive decisions rather than category folklore.",
  "Contribution after shipping, advertising, returns and RTO — less flattering, more useful.",
  "Meesho alongside Flipkart, Amazon India and your own store, on one catalog strategy."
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
  { name: "Kitchenary", href: "/kitchenary-home-kitchen-shopify-usa/", sub: "Meesho — home & kitchen", img: "/images/ind-case-kitchenary.webp", alt: "Kitchen with red cookware, open shelves and white tiles", gallery: "Kitchenary listing imagery", challenge: "Listings copied from a premium marketplace, priced without shipping and RTO in the maths and sitting low in search.", services: "Catalog management, account management and pricing.", strategy: "Rebuild titles around value-shopper terms, reprice on per-SKU contribution, and tighten packaging and dispatch.", result: "Search visibility and conversion up across the core range, with sale-event revenue up strongly.", metrics: [{"value": "+36%", "label": "Sale revenue"}, {"value": "+20%", "label": "Conversion"}, {"value": "-15%", "label": "RTO rate"}] },
  { name: "Nutriblend", href: "/nutriblend-supplements-retention-uk/", sub: "Meesho — wellness", img: "/images/ind-case-nutriblend.webp", alt: "Customer paying at a wellness store counter with shelves of supplements", gallery: "Nutriblend listing graphics", challenge: "Expectations set by overselling imagery, with returns and complaints rising on the best-selling SKUs.", services: "Conversion optimization, listing management and operations.", strategy: "Rebuild honest specification graphics, clarify pack sizes and quantities, and fix complaint handling.", result: "Return rate down, rating recovered, and margin per order improved on the same range.", metrics: [{"value": "-21%", "label": "Return rate"}, {"value": "+13%", "label": "Margin/order"}, {"value": "4.3", "label": "Seller rating"}] },
  { name: "Aurelia Studio", sub: "Meesho — fashion accessories", img: "/images/ind-ind-jewelry.webp", alt: "Gold jewellery and gemstone pieces in a glass display case", gallery: "Aurelia campaign creative", challenge: "Advertising running a flat budget all year, so festive peaks were under-funded and quiet weeks over-funded.", services: "Meesho Ads, campaign management and analytics.", strategy: "Make the budget breathe with the festive calendar and restructure campaigns by contribution band, RTO included.", result: "Advertising return up on similar annual spend, with most of it now deployed inside peak windows.", metrics: [{"value": "3.0x", "label": "Ads ROAS"}, {"value": "62%", "label": "Spend in peaks"}, {"value": "+25%", "label": "Ad revenue"}] },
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
    <div className="mee-card-head">
      <span className="mee-tile mee-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mee-list-card">
      <div className="mee-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MeeshoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mee-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Meesho Seller Management</Pill>
              <h1>Meesho Seller Management for India Value Commerce</h1>
              <p className="lead">Catalog and pricing for price-sensitive shoppers, dispatch and RTO control, Meesho advertising and festive campaign planning — managed as one value-commerce channel in India.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mee-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Meesho audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mee-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-hero.webp"
                  alt="Colourful Indian market street with stalls and shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mee-hero-stats">
                {heroStats.map((s) => (
                  <div className="mee-hero-stat" key={s.label}>
                    <span className="mee-hero-stat-icon">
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
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Meesho seller challenges we solve</h2>
            <p className="lead">Meesho rewards honest listings, sharp value pricing and reliable dispatch. Most struggling sellers are stuck on RTO, catalog quality or pricing maths before advertising is even relevant.</p>
          </div>
          <div className="mee-prob-grid">
            {problems.map((p) => (
              <article className="mee-prob-card" key={p.title}>
                <span className="mee-tile mee-tile-orange mee-tile-lg">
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
      <section className="section section-soft mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Meesho services</h2>
            <p className="lead">Eight services covering the whole account. On Meesho, listing quality and dispatch performance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mee-services-grid">
            {services.map((s) => (
              <article className="mee-service-card" key={s.num}>
                <p className="mee-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mee-closing">Selling on Flipkart too? Most Indian sellers do. See <Link href="/flipkart-seller-management/">Flipkart</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work behind the account. Dispatch performance and RTO are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mee-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Meesho.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how value shoppers search.</p>
          </div>
          <div className="mee-ops-grid">
            {catalogCards.map((c) => (
              <article className="mee-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mee-closing">On the last few Meesho accounts we took on, a large share of listings had thin attributes and overselling images. Fixing both is usually free visibility and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Meesho search &amp; organic visibility</h2>
            <p className="lead">Meesho search weighs relevance, listing quality, price competitiveness, seller rating and dispatch performance. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mee-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Meesho advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with festive and sale-event demand. A flat annual budget under-funds the peaks that matter and over-funds the weeks that do not.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mee-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Honest by default, and campaign-heavy around the peaks. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mee-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mee-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mee-bullets-card">
            <div className="mee-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mee-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mee-page mee-navy">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Meesho the price, the rating and honest imagery do much of the selling.</p>
          </div>
          <div className="mee-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mee-journey-item">
                <h4 className="mee-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mee-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mee-conv-grid">
            {conversionCards.map((c) => (
              <article className="mee-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mee-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mee-closing mee-closing-navy">Overselling imagery quietly caps profit through returns and RTO no matter how good the traffic is. Honest listings are often worth more than extra ads.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller ratings and dispatch performance affect placement and campaign access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; festive peaks</h2>
            <p className="lead">Indian festive demand and platform sale events concentrate orders into short windows. Those peaks decide a large share of the year, and planning starts well before each one.</p>
          </div>
          <div className="mee-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mee-timeline-item">
                <h4 className="mee-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mee-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mee-ops-grid">
            {campaignCards.map((c) => (
              <article className="mee-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mee-closing">Festive peaks are won on stock, pricing and dispatch preparation, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Meesho growth process</h2>
            <p className="lead">Six steps. Listing quality and dispatch sit at the front, because nothing else can start until the products are complete, honest and reliably shipped.</p>
          </div>
          <div className="mee-steps-grid">
            {steps.map((s) => (
              <article className="mee-step-card" key={s.num}>
                <p className="mee-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mee-closing">Advertising listings with thin attributes and high RTO is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Meesho services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="mee-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`mee-compare-row${i % 2 === 1 ? " mee-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Meesho</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mee-why-grid">
            {whyUs.map((w, i) => (
              <article className="mee-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Meesho results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mee-case-grid">
            {cases.map((c) => (
              <article className="mee-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="mee-case-sub">{c.sub}</p>
                <Image
                  className="mee-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="mee-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mee-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mee-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mee-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mee-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mee-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mee-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mee-case-btns">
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
      <section className="section mee-page">
        <div className="container">
          <div className="mee-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Meesho FAQs</h2>
            <p className="lead">Eight questions that come up in most Meesho conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mee-page final-cta-blue mee-cta">
        <div className="container">
          <h2>Find out what your Meesho account is actually capable of</h2>
          <p className="lead">Book a Meesho audit. We will review account health, ratings, listing quality, advertising, dispatch and RTO economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mee-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Meesho audit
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
