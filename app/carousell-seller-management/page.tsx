import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Carousell Seller Management Agency | Resale & Marketplace Growth",
  description: "Carousell seller management for resale and retail sellers in Southeast Asia: listing content and photography, search visibility, Bump and Spotlight promotion strategy, chat response systems and seller-rating operations.",
  alternates: { canonical: "https://dazzlecommerce.com/carousell-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/carousell-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Carousell Seller Management Agency | Resale & Marketplace Growth",
    description: "Carousell seller management for resale and retail sellers in Southeast Asia: listing content and photography, search visibility, Bump and Spotlight promotion strategy, chat response systems and seller-rating operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carousell Seller Management Agency | Resale & Marketplace Growth",
    description: "Carousell seller management for resale and retail sellers in Southeast Asia: listing content and photography, search visibility, Bump and Spotlight promotion strategy, chat response systems and seller-rating operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Is Carousell only for second-hand goods?", a: "No, though peer-to-peer resale is its heritage and still its centre of gravity across Singapore, Malaysia, Hong Kong, the Philippines, Indonesia and Taiwan. Carousell also hosts new-goods sellers, small retailers and brand or certified-refurbished programmes in categories like electronics, fashion, home and cars. The selling mechanics — listings, chat, offers, meetups or delivery — differ from a checkout marketplace, and we manage to that reality." },
  { q: "How do Carousell fees work?", a: "Basic listing is generally free within category limits, and Carousell monetises through optional promotion products such as Bump and Spotlight, listing quotas or coins in some categories and markets, and transaction or protection fees where Carousell Protection or in-app payment applies. Exact mechanics vary by country and category and change over time, so we model your promotion spend against sold listings rather than quoting a headline rate." },
  { q: "What are Bump and Spotlight, and are they worth it?", a: "Bump refreshes a listing back up category and search results; Spotlight gives it premium placement for a period. Both buy temporary visibility, so they pay when the listing itself converts — good photos, honest condition grading, right price — and waste money when it does not. We time promotions to demand peaks and measure cost per sold item, not views." },
  { q: "Why are my listings getting views and chats but no sales?", a: "Usually one of four things: condition described optimistically so buyers haggle or walk away, price set against new retail instead of resale comparables, slow chat replies, or photos that hide the details buyers ask about. We diagnose which stage leaks before recommending more promotion spend." },
  { q: "How important are seller ratings and reviews?", a: "Very. Carousell is a trust marketplace: ratings, response rate and completed-deal history influence whether a buyer chats with you or the next seller. We protect ratings with accurate grading, fast replies and clean handovers, and treat every complaint as a listing-quality signal." },
  { q: "Meetup or delivery — which should we offer?", a: "It depends on category and market. High-value or inspect-before-buying items often close by meetup; smaller items convert better with delivery and, where available, Carousell Protection. We set the fulfilment mix per category and write listings that make the safe option the easy option." },
  { q: "Who owns the Carousell account and listings?", a: "You do, always. The account, listings, ratings history and buyer relationships stay under your credentials. We work as your operating partner with the access you grant, and if the relationship ends everything — content, photography, campaign history and documentation — stays with you." },
  { q: "Can you manage Carousell alongside Shopee or Lazada?", a: "Yes, and many Southeast Asian sellers run resale or clearance on Carousell alongside new-goods stores elsewhere. Assortment, pricing and promotions planned together stop channels undercutting each other. See our platforms page for the wider picture." },
];

const heroStats = [
  { icon: "fa-solid fa-tags", value: "+44%", label: "Listings sold" },
  { icon: "fa-solid fa-comments", value: "<15 min", label: "Chat response time" },
  { icon: "fa-solid fa-star", value: "4.9", label: "Seller rating held" },
  { icon: "fa-solid fa-chart-line", value: "-32%", label: "Cost per sale" },
];

const heroChecks = [
  "Honest model first: Carousell is a peer resale and listings marketplace — chat, offers and trust close the sale, not a checkout funnel",
  "Listing photography and condition grading built to survive buyer scrutiny",
  "Bump and Spotlight spend timed and measured against sold items, not views",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-cart-xmark", title: "Treating it like Shopee", body: "Expecting checkout conversion from a chat-led resale marketplace, then misjudging every metric that matters." },
  { icon: "fa-solid fa-image", title: "Photos that hide flaws", body: "Stock images or flattering angles that collapse trust the moment a buyer asks for real photos." },
  { icon: "fa-solid fa-tags", title: "Priced against new retail", body: "Resale items priced near new, sitting unsold while correctly priced comparables move." },
  { icon: "fa-solid fa-comments", title: "Slow chat replies", body: "Buyers messaging three sellers and buying from whoever answers first with the detail they asked for." },
  { icon: "fa-solid fa-rocket", title: "Bumping weak listings", body: "Promotion spend refreshing listings whose photos, grading or price cannot convert the traffic." },
  { icon: "fa-solid fa-magnifying-glass", title: "Titles buyers never search", body: "Brand-internal names instead of the model, size and condition terms buyers type." },
  { icon: "fa-solid fa-star-half-stroke", title: "Ratings drifting", body: "Cancelled deals, optimistic grading and slow handovers quietly eroding seller trust." },
  { icon: "fa-solid fa-box-open", title: "Condition grading vague", body: "'Like new' used for everything, so serious buyers discount every listing you post." },
  { icon: "fa-solid fa-handshake", title: "Meetup friction", body: "No clear location, timing or delivery option, so agreed deals die before handover." },
  { icon: "fa-solid fa-calendar-xmark", title: "Seasonal demand missed", body: "Back-to-school, festive and payday peaks passing with stale listings and no promotion plan." },
  { icon: "fa-solid fa-chart-pie", title: "No sell-through view", body: "Views and likes reported with no view of days-to-sell or cost per sold item." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side task", body: "Listings refreshed and chats answered whenever someone remembers, so momentum never builds." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Carousell Account Management", href: "/ecommerce-management/", body: "Seller profile, listing quotas, ratings and the weekly rhythm that keeps inventory moving." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Listing & Catalog Management", body: "Titles, condition grading, attributes and pricing built for resale search behaviour." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Carousell SEO & Visibility", href: "/ecommerce-seo/", body: "Keyword and category research for how buyers search in each market." },
  { num: "04", icon: "fa-solid fa-rocket", title: "Bump & Spotlight Promotion Management", href: "/ecommerce-ppc/", body: "Promotion timing and budgets structured by margin and sell-through, not views." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Seasonal & Campaign Management", body: "Festive, payday and category peaks planned with fresh inventory and promotion cover." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Photography", href: "/ecommerce-creative-content/", body: "Honest, well-lit listing photography and brand assets for retail sellers." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion & Chat Optimization", href: "/conversion-rate-optimization/", body: "Response templates, offer handling and handover systems that close deals." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "Sell-through rate, days-to-sell and channel planning across Southeast Asian marketplaces." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research from buyer search behaviour", "Sold-listing price comparable analysis", "Category and attribute requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles with brand, model, size and condition clear", "Honest condition grading with flaws stated", "Measurements, defects and inclusions in full", "Copy written for chat-led buyers, not browsers"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Listing creation and inventory hygiene", "Sold and stale listings cleaned up", "Photo compliance with Carousell guidelines", "New inventory launch readiness by category"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Views, chats and sales tracked by listing", "Listings with chats but no sales reworked", "Price competitiveness reviewed against sold comparables", "Continuous refresh on a documented cycle"] },
];

const operationsLists: string[][] = [["Account management — profile, quotas and settings", "Listing publication, refresh and issue resolution", "Pricing monitoring against sold comparables"], ["Seller rating and review management", "Chat inbox triage with response-time tracking", "Meetup and delivery option management by category"], ["Offer and negotiation handling within agreed guardrails", "Performance reporting on views, chats, sales and days-to-sell", "Ongoing optimization queued weekly, prioritised by sell-through impact"]];

const organicLists: string[][] = [["Keyword research from real buyer search behaviour", "Title optimization with model, size and condition up front", "Attribute completeness, which feeds relevance and filtering"], ["Category placement and browse structure", "Photo quality and listing freshness as visibility inputs", "Seller rating and response rate as ranking factors"], ["Price position against sold comparables", "Listing refresh cadence and quota management", "Competitor visibility tracking by keyword and category"]];

const paidLists: string[][] = [["Bump timing structured by category demand peaks", "Spotlight selection for high-margin, high-intent listings", "Promotion budgets by listing age and sell-through probability"], ["Budget pacing built around payday and festive cycles", "Promotion performance reviewed weekly by sold items", "New inventory launch support separated from clearance spend"], ["Promotion and price-drop interaction modelled together", "Budget split across Carousell, Shopee and Lazada", "Spend measured against cost per sold item, not views"]];

const healthLists: string[][] = [["Seller rating, reviews and response-rate monitoring", "Listing status — removed, flagged or quota-blocked items", "Chat response time and deal-completion tracking"], ["Cancellation and complaint tracking with cause analysis", "Inventory freshness and stale-listing monitoring", "Pricing monitoring against sold comparables"], ["Prohibited-item and category policy compliance", "Scam and off-platform payment risk awareness", "Operational reporting with an exception list, not a data dump"]];

const creativeLists: string[][] = [["Honest, well-lit photography showing real condition", "Flaw and wear close-ups that build buyer trust", "Size, scale and measurement references", "Lifestyle imagery in real Southeast Asian home contexts"], ["Authenticity detail shots for branded goods", "Festive campaign creative produced ahead of peaks", "Seller profile and shop creative maintained", "Short listing video where the category supports it"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/daraz-tile-main.webp", alt: "Eyeglasses arranged on a lit retail display", title: "Main listing photo" },
  { img: "/images/shopee-tile-spec.webp", alt: "Desk with colour swatches, laptop and drawing tablet", title: "Condition & detail shots" },
  { img: "/images/shopee-tile-lifestyle.webp", alt: "Skincare bottles styled with books and dried branches", title: "Lifestyle images" },
  { img: "/images/daraz-tile-scale.webp", alt: "An assortment of tape measures", title: "Size & scale reference" },
  { img: "/images/shopee-tile-variation.webp", alt: "Circular colour wheel showing a full shade range", title: "Colour variants" },
  { img: "/images/shopee-tile-campaign.webp", alt: "Illustrator drawing on a tablet at a wooden desk", title: "Campaign creative" },
  { img: "/images/lazada-tile-lifestyle.webp", alt: "Woman reading a magazine on a sofa with a drink", title: "In-context imagery" },
  { img: "/images/daraz-tile-video.webp", alt: "A smartphone set up to film", title: "Listing video" },
];

const journeyLabels = ["Found in search", "Chat & offer", "Deal agreed", "Rated & repeat"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price set against sold comparables, not asking prices", "Titles aligned to model and condition searches", "Bundle and multi-buy presentation"] },
  { title: "Presentation", items: ["Photo sequence and thumbnail clarity", "Condition grading buyers can trust", "Delivery and meetup options stated up front"] },
  { title: "Trust", items: ["Seller rating and completed-deal history", "Authenticity proof for branded items", "Consistent grading across every listing"] },
  { title: "Response", items: ["Chat replies in minutes, with the detail asked for", "Offer handling within clear guardrails", "Smooth handover that earns the five-star rating"] },
];

const campaignTimeline = ["Plan", "Price & photograph", "Listings live", "Promotion push", "Peak demand", "Post-campaign"];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Retail Calendar", items: ["Festive, payday and back-to-school peaks planned ahead", "Category demand cycles by market", "Fresh inventory timed to peak search volume"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Bump and Spotlight scheduling with modelled cost per sale", "Price-drop timing for ageing inventory", "Bundle offers that lift basket size"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Promotion budget scaling for peak windows", "Seller profile and campaign asset refresh", "New inventory launch support inside peak traffic"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Sell-through and days-to-sell after all spend", "Rating quality from campaign buyers", "Learnings fed into the next peak cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Seller profile, listing quality, search visibility, chat response times, ratings and promotion spend. You keep the document either way." },
  { num: "02", title: "Research", body: "Buyer keyword research, sold-comparable price analysis, plus a sell-through model with promotion costs in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan around category demand peaks, with named owners and target sell-through metrics." },
  { num: "04", title: "Optimize & Implement", body: "Fix photography, grading and pricing before spending on promotion." },
  { num: "05", title: "Promote & Grow", body: "Bump and Spotlight timed to demand, scaled into peaks and pulled back between them." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, response times and days-to-sell monitored weekly, then scaling — more categories, more markets, or adjacent platforms." },
];

const fitRows = [
  { goal: "Launch or relaunch on Carousell", fit: "Profile setup, listing creation and a category plan matched to your inventory." },
  { goal: "Fix listings that do not sell", fit: "Listing management — photography, grading, titles and pricing." },
  { goal: "Improve search visibility", fit: "Carousell SEO — buyer keyword research and listing freshness." },
  { goal: "Sell faster", fit: "Pricing against sold comparables plus promotion timing, in that order." },
  { goal: "Stop wasting Bump spend", fit: "Promotion strategy — timing, selection and cost-per-sale tracking." },
  { goal: "Protect seller ratings", fit: "Chat, grading and handover systems that earn five-star reviews." },
  { goal: "Clear ageing inventory", fit: "Price-drop and bundle mechanics with modelled recovery value." },
  { goal: "Expand across Southeast Asia", fit: "Multi-market strategy across Carousell, Shopee and Lazada on one pricing plan." },
];

const whyUs = [
  { icon: "fa-solid fa-recycle", title: "Resale-Marketplace Focus", body: "Chat, offers and trust close Carousell sales, and we manage listings and response systems accordingly." },
  { icon: "fa-solid fa-handshake", title: "Honest About the Model", body: "No guaranteed sales and no checkout promises. Promotion buys visibility; listing quality does the selling." },
  { icon: "fa-solid fa-comments", title: "Chat Discipline", body: "Templates and rotas so buyers get answers in minutes while competitors take hours." },
  { icon: "fa-solid fa-star", title: "We Protect Ratings", body: "Grading, handovers and reviews monitored weekly, because trust gates every deal." },
  { icon: "fa-solid fa-tags", title: "Priced on Sold Comparables", body: "Asking prices lie; sold prices decide. We price and promote against what actually moved." },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", body: "Sell-through, days-to-sell and cost per sale drive decisions, not views and likes." },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", body: "Recovery value after promotion spend and fees — less flattering, more useful." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Channel Capability", body: "Carousell alongside Shopee, Lazada and your own store, with pricing kept in harmony." },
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
    name: "Aurelia Fashion Resale",
    sub: "Carousell — pre-loved fashion",
    img: "/images/shopee-case-aurelia.webp",
    alt: "Model in a silver strapless dress against a plain backdrop",
    gallery: "Aurelia listing photography",
    challenge: "Good inventory, weak listings: stock photos, vague grading and prices set against new retail, so chats rarely became sales.",
    services: "Listing management, photography and pricing.",
    strategy: "Reshoot with honest condition close-ups, grade consistently, and price against sold comparables by brand and size.",
    result: "Sell-through up strongly with ratings held at 4.9 across the range.",
    metrics: [{ value: "+44%", label: "Listings sold" }, { value: "-35%", label: "Days to sell" }, { value: "4.9", label: "Seller rating" }],
  },
  {
    name: "Kitchenary Home",
    sub: "Carousell — home & kitchen",
    img: "/images/shopee-case-kitchenary.webp",
    alt: "Kitchen wall with hanging pans, plants and cookware",
    gallery: "Kitchenary bundle listing creative",
    challenge: "Ageing inventory bumped repeatedly at full price, burning promotion budget without a single sale.",
    services: "Promotion management, pricing and analytics.",
    strategy: "Stop bumping stale listings, introduce timed price drops and bundles, and reserve Spotlight for fresh high-demand stock.",
    result: "Ageing inventory cleared at healthy recovery value, with cost per sale down by a third.",
    metrics: [{ value: "-32%", label: "Cost per sale" }, { value: "78%", label: "Clearance rate" }, { value: "+19%", label: "Recovery value" }],
  },
  {
    name: "Nutriblend Wellness",
    sub: "Carousell — health & beauty retail",
    img: "/images/lazada-case-nutriblend.webp",
    alt: "A supplement bottle with a blank label",
    gallery: "Nutriblend seller profile creative",
    challenge: "A retail seller treating Carousell like a checkout store, with slow chat replies losing buyers to faster sellers.",
    services: "Account management, chat systems and promotions.",
    strategy: "Response templates with real product detail, a fifteen-minute reply rota, and promotion timed to payday peaks.",
    result: "Chat-to-sale conversion up across the core range on similar promotion spend.",
    metrics: [{ value: "<15 min", label: "Chat response" }, { value: "+27%", label: "Chat-to-sale" }, { value: "2.6x", label: "Payday sales" }],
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
    <div className="car-card-head">
      <span className="car-tile car-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="car-list-card">
      <div className="car-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CarousellSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero car-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Carousell Seller Management</Pill>
              <h1>Carousell Seller Management for Resale & Retail Sellers</h1>
              <p className="lead">Carousell is Southeast Asia’s peer resale marketplace: listings, chat and seller trust close the sale, whether you move pre-loved fashion, refurbished electronics or new retail stock. We manage that whole funnel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row car-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Carousell audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="car-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of assorted clothing in a resale store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="car-hero-stats">
                {heroStats.map((s) => (
                  <div className="car-hero-stat" key={s.label}>
                    <span className="car-hero-stat-icon">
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
      <section className="section car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Carousell seller challenges we solve</h2>
            <p className="lead">Carousell rewards honest photography, accurate condition grading and fast chat replies. Most struggling sellers are stuck on one of those three before promotion spend is even relevant.</p>
          </div>
          <div className="car-prob-grid">
            {problems.map((pr) => (
              <article className="car-prob-card" key={pr.title}>
                <span className="car-tile car-tile-orange car-tile-lg">
                  <i className={pr.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Carousell services</h2>
            <p className="lead">Eight services covering the whole seller operation. On Carousell, listing quality and response speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="car-services-grid">
            {services.map((sv) => (
              <article className="car-service-card" key={sv.num}>
                <p className="car-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="car-closing">Selling on Shopee or Lazada too? Most Southeast Asian sellers do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Listing freshness and chat response time are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="car-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Carousell.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because nothing sells until photography, grading and pricing match what buyers expect from resale.</p>
          </div>
          <div className="car-ops-grid">
            {catalogCards.map((c) => (
              <article className="car-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="car-closing">On the last few Carousell accounts we took on, most listings hid condition flaws buyers asked about anyway. Showing them is usually free trust.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Carousell search &amp; organic visibility</h2>
            <p className="lead">Carousell search weighs relevance, listing freshness, photo quality, price against comparables and seller rating. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="car-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Carousell advertising &amp; paid growth</h2>
            <p className="lead">Paid visibility on Carousell means Bump and Spotlight, not ad auctions. Spend should follow sell-through probability and demand peaks.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="car-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Honesty-first by default: buyers want real condition, real scale and real flaws. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="car-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="car-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="car-bullets-card">
            <div className="car-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="car-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section car-page car-navy">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is no checkout to optimize, so conversion means everything from search result to rated handover — and chat speed does much of the selling.</p>
          </div>
          <div className="car-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="car-journey-item">
                <h4 className="car-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right car-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="car-conv-grid">
            {conversionCards.map((c) => (
              <article className="car-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list car-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="car-closing car-closing-navy">A slow chat reply quietly caps sales no matter how good the listing is. Fixing response discipline is often worth more than extra promotion.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Seller rating, response rate and listing compliance affect visibility and buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Resale demand peaks around festive seasons, paydays and category moments. Planning inventory, pricing and promotion ahead decides a large share of the year.</p>
          </div>
          <div className="car-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="car-timeline-item">
                <h4 className="car-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right car-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="car-ops-grid">
            {campaignCards.map((c) => (
              <article className="car-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="car-closing">Peak demand is won on fresh inventory and pricing preparation, not last-minute bumping. Planning peaks as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Carousell growth process</h2>
            <p className="lead">Six steps. Photography, grading and pricing sit at the front, because nothing else can start until buyers trust the listing.</p>
          </div>
          <div className="car-steps-grid">
            {steps.map((st) => (
              <article className="car-step-card" key={st.num}>
                <p className="car-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="car-closing">Bumping weak listings is the most common wasted spend on this platform. Listing quality comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Carousell services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="car-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`car-compare-row${i % 2 === 1 ? " car-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Carousell</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="car-why-grid">
            {whyUs.map((w) => (
              <article className="car-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Carousell results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="car-case-grid">
            {cases.map((c) => (
              <article className="car-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="car-case-sub">{c.sub}</p>
                <Image className="car-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="car-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="car-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="car-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="car-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="car-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="car-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="car-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row car-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section car-page">
        <div className="container">
          <div className="car-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Carousell FAQs</h2>
            <p className="lead">Eight questions that come up in most Carousell conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section car-page final-cta-blue car-cta">
        <div className="container">
          <h2>Find out what your Carousell presence is actually capable of</h2>
          <p className="lead">Book a Carousell audit. We will review seller profile, listing quality, search visibility, chat response times, ratings and promotion spend, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row car-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Carousell audit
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
