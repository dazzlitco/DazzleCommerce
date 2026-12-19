import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mercari Seller Management Agency | Resale & Secondhand",
  description: "Mercari seller management for resale and secondhand brands: listing volume and quality, pricing and offers, shipping economics, ratings, promotions and honest guidance on peer-to-peer limits.",
  alternates: { canonical: "https://dazzlecommerce.com/mercari-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mercari-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mercari Seller Management Agency | Resale & Secondhand",
    description: "Mercari seller management for resale and secondhand brands: listing volume and quality, pricing and offers, shipping economics, ratings, promotions and honest guidance on peer-to-peer limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mercari Seller Management Agency | Resale & Secondhand",
    description: "Mercari seller management for resale and secondhand brands: listing volume and quality, pricing and offers, shipping economics, ratings, promotions and honest guidance on peer-to-peer limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Is Mercari right for brands and professional sellers?", a: "Often, only partly. Mercari is a peer-to-peer marketplace designed around individual sellers and one-off items. There is no true brand storefront, catalog or wholesale programme comparable to Amazon or eBay Shops, and policies restrict some commercial behaviours. It can work well for resale, returns, overstock, vintage and collectible inventory. For a primary brand channel, we will usually recommend eBay or your own store first \u2014 and say so in the audit." },
  { q: "How do Mercari fees work?", a: "Mercari charges a selling fee on completed sales, and buyers or sellers may also bear payment, service or shipping costs depending on the market and current policy \u2014 the structure has changed over time and differs between the US and Japan. Rather than quote a headline rate that may date, we build a per-item contribution model with current fees, shipping and packaging, so pricing and offer decisions rest on real margin." },
  { q: "Why are our listings not selling?", a: "Usually presentation and timing: weak first photo, titles missing the brand, size or condition terms buyers search, pricing anchored to retail instead of resale comparables, or listings left stale while Mercari rewards freshness. We diagnose which is binding before recommending price cuts." },
  { q: "How do offers and price drops work strategically?", a: "Mercari buyers expect offers, and the platform nudges price drops and promotions to likers. We set floor prices per item, use offer-to-likers deliberately rather than reflexively, and time drops around paydays and weekends when resale demand peaks." },
  { q: "Who handles shipping, and what does it cost?", a: "Sellers ship items themselves or use Mercari\u2019s prepaid label options where available, with cost depending on weight, size and who pays. For low-value items shipping can erase margin, so we model label choice, packaging and bundle incentives per category." },
  { q: "How much do ratings matter?", a: "A great deal. Ratings and reviews are the trust system of a peer-to-peer marketplace, and they influence buyer confidence and repeat purchases. Accurate condition descriptions, fast dispatch and honest photos protect them \u2014 and are part of our weekly monitoring." },
  { q: "Who owns the Mercari account?", a: "You do, always. The account, listings, ratings history and buyer relationships stay with you under your credentials. We work with the access you grant, and if the relationship ends everything \u2014 listings, creative, pricing history and documentation \u2014 stays with you." },
  { q: "Can you manage Mercari alongside eBay and Poshmark?", a: "Yes, and resale inventory usually should be multi-homed with care: the same unique item listed in two places needs a delisting discipline so it never sells twice. See our platforms page for the wider picture." },
];

const heroStats = [
  { icon: "fa-solid fa-tag", value: "+52%", label: "Sell-through rate" },
  { icon: "fa-solid fa-clock", value: "6 days", label: "Median time to sell" },
  { icon: "fa-solid fa-star", value: "4.9", label: "Seller rating held" },
  { icon: "fa-solid fa-chart-line", value: "+37%", label: "Revenue per listing" },
];

const heroChecks = [
  "Honest model first: Mercari is peer-to-peer resale \u2014 brand and professional selling is limited, and high-volume retail models often belong elsewhere",
  "Listing quality and refresh discipline, because unique items sell on presentation and timing",
  "Pricing, offers and shipping economics modelled per item, not guessed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-store-slash", title: "Expecting a brand storefront", body: "Planning Mercari like Amazon, then discovering it is peer-to-peer with no real brand shop or catalog." },
  { icon: "fa-solid fa-camera", title: "Weak first photo", body: "Dark, cluttered cover images on unique items that get one chance to stop a scrolling buyer." },
  { icon: "fa-solid fa-magnifying-glass", title: "Titles missing search terms", body: "No brand, size, model or condition keywords, so listings stay invisible in Mercari search." },
  { icon: "fa-solid fa-tags", title: "Retail-anchored pricing", body: "Prices set from original retail instead of resale comparables, so items sit while similar ones sell." },
  { icon: "fa-solid fa-hourglass-half", title: "Stale listings left to rot", body: "No refresh, relist or price-drop discipline, while Mercari rewards fresh and active listings." },
  { icon: "fa-solid fa-handshake", title: "Offers handled emotionally", body: "Accepting lowballs in a panic or rejecting fair offers, with no floor price per item." },
  { icon: "fa-solid fa-truck", title: "Shipping eating the margin", body: "Label and packaging costs ignored until low-value items sell at a loss." },
  { icon: "fa-solid fa-file-lines", title: "Condition described loosely", body: "Vague or optimistic condition notes driving returns, disputes and rating damage." },
  { icon: "fa-solid fa-boxes-stacked", title: "Inventory chaos", body: "Unique items listed across platforms with no delisting discipline, risking double sales." },
  { icon: "fa-solid fa-star-half-stroke", title: "Ratings slipping", body: "Slow dispatch and poor communication pulling the seller rating down and trust with it." },
  { icon: "fa-solid fa-chart-pie", title: "No sell-through view", body: "Listing counts reported with no view of time-to-sell, offer rate or revenue per listing." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person listing between other jobs, so volume, offers and dispatch deadlines slip." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Mercari Account Management", href: "/ecommerce-management/", body: "Account operations, listing workflow and the weekly rhythm that keeps inventory moving." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Listing Creation & Management", body: "High-quality unique-item listings at volume: photos, titles, condition and attributes." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Mercari SEO & Listing Optimization", href: "/ecommerce-seo/", body: "Keyword research for how resale buyers search by brand, size and condition." },
  { num: "04", icon: "fa-solid fa-tags", title: "Pricing & Offer Strategy", href: "/ecommerce-ppc/", body: "Comparable-based pricing, floor prices, offer-to-likers and timed price drops." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Promotion & Refresh Management", body: "Relist, refresh and promotion cadence built around resale demand peaks." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Photography standards, condition close-ups and measurement imagery that build trust." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion Optimization", href: "/conversion-rate-optimization/", body: "Presentation, pricing and ratings work that turns views and likes into sales." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "Sell-through, time-to-sell and contribution reporting by category." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research by brand, model and size", "Sold-listing comparable price analysis", "Category and condition-grading standards"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles with brand, item, size and condition clear", "Measurements and materials stated in full", "Flaws disclosed with close-up photography", "Copy written for resale buyers, not retail"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Unique-item listing creation at volume", "Category placement and attribute completeness", "Cross-platform inventory and delisting discipline", "Image standards applied consistently"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Views, likes and offer rate tracked by listing", "Stale listings refreshed or relisted on cadence", "Price-drop timing tested against sell-through", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Account management \u2014 users, settings and notifications", "Listing publication, quality monitoring and issue resolution", "Offer inbox triage with floor-price rules"],
  ["Seller profile and rating management", "Operational monitoring \u2014 stale, flagged or restricted listings", "Inventory coordination across resale platforms"],
  ["Dispatch and shipping-label management", "Performance reporting on sell-through, offers and ratings", "Ongoing optimization queued weekly and prioritised by likely revenue impact"],
];

const organicLists: string[][] = [
  ["Keyword research from resale buyer search behaviour", "Title optimization with brand and size up front", "Attribute completeness, which feeds relevance and filtering"],
  ["Category placement and condition accuracy", "Photo quality and cover-image legibility", "Listing freshness and activity as visibility inputs"],
  ["Price position against sold comparables", "Seller rating and dispatch speed as trust factors", "Competitor visibility tracking by brand and category"],
];

const paidLists: string[][] = [
  ["Promotion and price-drop strategy by item age", "Offer-to-likers used deliberately, not reflexively", "Bundle incentives to lift basket and shipping economics"],
  ["Timing built around weekends, paydays and seasons", "Like-to-offer conversion reviewed weekly", "Refresh and relist cadence instead of ad spend"],
  ["Fee and shipping interaction modelled per item", "Cross-platform budget split across resale channels", "Performance measured against contribution after all costs"],
];

const healthLists: string[][] = [
  ["Seller rating and review monitoring against thresholds", "Listing status \u2014 flagged, restricted and stale items", "Dispatch time and tracking-upload performance"],
  ["Return, dispute and cancellation tracking with cause analysis", "Inventory accuracy across platforms, including double-sale risk", "Pricing and comparable-position monitoring"],
  ["Prohibited-item and authenticity compliance maintenance", "Policy-change awareness for commercial selling limits", "Operational reporting with an exception list, not a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/ebay-tile-main.webp", alt: "An oil product displayed with its ingredients", title: "Main product image" },
  { img: "/images/ebay-tile-detail.webp", alt: "A cylindrical product on a plain white surface", title: "Condition close-ups" },
  { img: "/images/ebay-tile-lifestyle.webp", alt: "Haircare bottles styled on a book", title: "Lifestyle images" },
  { img: "/images/ebay-tile-scale.webp", alt: "Measuring tapes for sizing reference", title: "Measurements & scale" },
  { img: "/images/ebay-tile-swatches.webp", alt: "Coloured textile samples laid side by side", title: "Colour & material" },
  { img: "/images/ebay-tile-infographic.webp", alt: "Two people reviewing a design on a desktop screen", title: "Listing graphics" },
  { img: "/images/ebay-tile-branding.webp", alt: "A designer working with a drawing tablet and colour swatches", title: "Seller profile creative" },
  { img: "/images/ebay-tile-promo.webp", alt: "Design books open beside a tablet and stylus", title: "Promotion creative" },
];

const creativeLists: string[][] = [
  ["Cover photography that stops the scroll on unique items", "Condition close-ups that prevent disputes and returns", "Measurement imagery for apparel, footwear and accessories", "Authenticity details \u2014 tags, labels, serials \u2014 where relevant"],
  ["Consistent backgrounds and lighting across high listing volume", "Seasonal and payday promotion creative prepared ahead", "Seller profile creative that builds peer-to-peer trust", "Short item video where the category supports it"],
];

const journeyLabels = ["Visibility", "Listing", "Offer or buy", "Rated & repeat"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price competitiveness against sold comparables", "Titles aligned to brand and size intent", "Bundle presentation for low-value items"] },
  { title: "Presentation", items: ["Cover image and photo sequence quality", "Condition and measurement clarity", "Shipping cost and speed presentation"] },
  { title: "Trust", items: ["Seller rating and review history", "Honest flaw disclosure with close-ups", "Fast, friendly buyer communication"] },
  { title: "Timing", items: ["Freshness and relist cadence", "Offer-to-likers at the right moment", "Price drops timed to demand peaks"] },
];

const campaignTimeline = ["List", "Price check", "Refresh", "Offer push", "Peak weekend", "Relist or clear"];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Resale Calendar", items: ["Weekend, payday and seasonal demand planning", "Category moments \u2014 back to school, holidays, spring clear-out", "Listing volume planned against forecast demand"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Price drops and offer-to-likers with modelled floors", "Bundle construction to protect shipping economics", "Comparable-price monitoring during pushes"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Refresh and relist cadence for stale inventory", "Profile and listing creative refresh", "Cross-platform timing so channels do not collide"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution after fees, shipping and packaging", "Sell-through and time-to-sell by category", "Learnings fed into the next listing cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Account health, ratings, listing quality, pricing against comparables, offer history and shipping economics. You keep the document either way \u2014 including if Mercari is the wrong channel." },
  { num: "02", title: "Research", body: "Brand and keyword research, sold-comparable analysis, plus a contribution model with fees and shipping in it." },
  { num: "03", title: "Build the Strategy", body: "A listing and pricing plan around your inventory flow and resale seasons, with named owners and target sell-through." },
  { num: "04", title: "Optimize & Implement", body: "Fix photography, titles and condition standards before chasing volume." },
  { num: "05", title: "List & Promote", body: "Listings published at cadence, offers managed to floor prices, refreshes timed to demand." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, sell-through and contribution monitored weekly, then scaling \u2014 more categories, or adjacent resale platforms." },
];

const fitRows = [
  { goal: "Launch on Mercari", fit: "Account setup, listing standards, pricing rules and a launch plan matched to inventory." },
  { goal: "Fix listings that do not sell", fit: "Listing management \u2014 photography, titles, condition and freshness work." },
  { goal: "Improve product visibility", fit: "Mercari SEO \u2014 brand, size and condition keyword research." },
  { goal: "Increase sell-through", fit: "Listing optimization plus pricing plus refresh cadence, in that order." },
  { goal: "Clear returns or overstock", fit: "Resale operations \u2014 grading, listing volume and offer discipline." },
  { goal: "Protect seller rating", fit: "Dispatch discipline, honest condition notes and buyer communication." },
  { goal: "Improve offer conversion", fit: "Pricing strategy \u2014 floor prices, offer timing and price-drop cadence." },
  { goal: "Expand across resale", fit: "Multi-platform strategy across Mercari, eBay and Poshmark on one inventory system." },
];

const whyUs = [
  { icon: "fa-solid fa-shirt", title: "Resale-Focused Expertise", body: "Mercari behaves differently from retail marketplaces, and we work to how unique items actually sell." },
  { icon: "fa-solid fa-handshake", title: "Honest About the Limits", body: "Peer-to-peer constraints and brand limits stated up front, including when eBay fits better." },
  { icon: "fa-solid fa-star", title: "We Protect Ratings", body: "Ratings monitored and defended weekly, because trust is the whole currency here." },
  { icon: "fa-solid fa-tags", title: "Pricing From Comparables", body: "Sold-listing evidence and floor prices, not retail anchors or guesswork." },
  { icon: "fa-solid fa-calendar-days", title: "Refresh Discipline", body: "Relist and price-drop cadence timed to demand rather than done in a panic." },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", body: "Views, likes, offer rate and time-to-sell drive decisions by category." },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", body: "Contribution after fees, shipping and packaging \u2014 less flattering, more useful." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Platform Capability", body: "Mercari alongside eBay, Poshmark and your own store, on one inventory discipline." },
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
    name: "Ridgeline Resale",
    sub: "Mercari \u2014 outdoor apparel",
    img: "/images/dhg-case-vantail.webp",
    alt: "Leather boots photographed as a product pair",
    gallery: "Ridgeline listing photography",
    challenge: "Good inventory, weak presentation: dark cover photos and titles missing brand and size terms.",
    services: "Listing management, Mercari SEO and content.",
    strategy: "Photography standards, keyword-led titles and measurement imagery across the range.",
    result: "Sell-through up strongly and median time-to-sell cut to six days.",
    metrics: [{ value: "+52%", label: "Sell-through" }, { value: "6 days", label: "Median time to sell" }, { value: "4.9", label: "Seller rating" }],
  },
  {
    name: "Aurelia Vintage",
    sub: "Mercari \u2014 vintage & collectibles",
    img: "/images/etsy-case-aurelia.webp",
    alt: "Shaping clay on a potter\u2019s wheel",
    gallery: "Aurelia condition close-ups",
    challenge: "Retail-anchored pricing and emotional offer handling, leaving margin on the table both ways.",
    services: "Pricing strategy, offers and analytics.",
    strategy: "Sold-comparable pricing, floor prices per item, and offer-to-likers timed to weekends.",
    result: "Revenue per listing up by over a third on similar inventory.",
    metrics: [{ value: "+37%", label: "Revenue/listing" }, { value: "+29%", label: "Offer conversion" }, { value: "-18%", label: "Stale listings" }],
  },
  {
    name: "Kitchenary Outlet",
    sub: "Mercari \u2014 returns & overstock",
    img: "/images/ebay-case-kitchenary.webp",
    alt: "Steel cooking pots on a serving tray",
    gallery: "Kitchenary grading and packaging",
    challenge: "Returns and overstock piling up, with shipping costs quietly erasing margin on low-value items.",
    services: "Resale operations, shipping economics and account management.",
    strategy: "Grading standards, bundle construction and label choice modelled per category.",
    result: "Outlet inventory clearing profitably, with contribution tracked per item.",
    metrics: [{ value: "+44%", label: "Units cleared" }, { value: "+21%", label: "Margin/item" }, { value: "98%", label: "On-time dispatch" }],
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
    <div className="mer-card-head">
      <span className="mer-tile mer-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mer-list-card">
      <div className="mer-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MercariSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mer-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mercari Seller Management</Pill>
              <h1>Mercari Seller Management for Resale Brands</h1>
              <p className="lead">Mercari is a peer-to-peer resale marketplace, built for individual sellers and unique items — not a brand storefront platform. Where it fits, we run it properly: listing velocity, pricing, offers, shipping and ratings.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mer-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mercari audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mer-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of assorted clothing in a resale store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mer-hero-stats">
                {heroStats.map((s) => (
                  <div className="mer-hero-stat" key={s.label}>
                    <span className="mer-hero-stat-icon">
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
      <section className="section mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mercari seller challenges we solve</h2>
            <p className="lead">Mercari rewards presentation, honest condition grading and timing. Most struggling sellers are stuck on one of those three before pricing is even relevant.</p>
          </div>
          <div className="mer-prob-grid">
            {problems.map((pr) => (
              <article className="mer-prob-card" key={pr.title}>
                <span className="mer-tile mer-tile-orange mer-tile-lg">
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
      <section className="section section-soft mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mercari services</h2>
            <p className="lead">Eight services covering the whole resale operation. On Mercari, listing quality and freshness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mer-services-grid">
            {services.map((sv) => (
              <article className="mer-service-card" key={sv.num}>
                <p className="mer-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mer-closing">Selling on eBay too? Most resale operations do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Listing freshness and offer response time are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mer-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mercari.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">There is no catalog of identical products here — every item is unique, so listing standards have to carry the quality at volume.</p>
          </div>
          <div className="mer-ops-grid">
            {catalogCards.map((c) => (
              <article className="mer-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mer-closing">On the last few Mercari accounts we took on, most listings lacked measurements or condition close-ups. Completing them is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mercari search &amp; organic visibility</h2>
            <p className="lead">Mercari search weighs relevance, photo quality, price competitiveness, freshness and seller rating. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mer-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mercari advertising &amp; paid growth</h2>
            <p className="lead">Mercari has no conventional ad auction for most sellers, so paid growth means promotions, price drops and offer strategy — timed, not sprayed.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mer-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Trust-heavy by default: condition, measurements and authenticity detail. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mer-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mer-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mer-bullets-card">
            <div className="mer-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mer-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mer-page mer-navy">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Mercari, presentation and timing do much of the selling.</p>
          </div>
          <div className="mer-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mer-journey-item">
                <h4 className="mer-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mer-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mer-conv-grid">
            {conversionCards.map((c) => (
              <article className="mer-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mer-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mer-closing mer-closing-navy">A stale listing quietly caps conversion no matter how good the item is. Fixing refresh discipline is often worth more than a price cut.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Rating, dispatch speed and inventory accuracy affect trust and placement directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Resale demand concentrates around weekends, paydays and seasonal clear-outs. Timing listings, refreshes and offers to those peaks decides a large share of sell-through.</p>
          </div>
          <div className="mer-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mer-timeline-item">
                <h4 className="mer-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mer-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mer-ops-grid">
            {campaignCards.map((c) => (
              <article className="mer-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mer-closing">Peak weekends are won on listing and pricing preparation, not last-minute panic drops. Planning them as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mercari growth process</h2>
            <p className="lead">Six steps. Listing quality and pricing evidence sit at the front, because nothing else can start until items are presentable and priced to sell.</p>
          </div>
          <div className="mer-steps-grid">
            {steps.map((st) => (
              <article className="mer-step-card" key={st.num}>
                <p className="mer-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mer-closing">Listing more volume with weak photos and retail-anchored prices is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mercari services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="mer-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mer-compare-row${i % 2 === 1 ? " mer-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mercari</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mer-why-grid">
            {whyUs.map((w) => (
              <article className="mer-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mercari results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mer-case-grid">
            {cases.map((c) => (
              <article className="mer-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mer-case-sub">{c.sub}</p>
                <Image className="mer-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mer-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mer-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mer-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mer-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mer-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mer-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mer-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mer-case-btns">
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
      <section className="section mer-page">
        <div className="container">
          <div className="mer-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mercari FAQs</h2>
            <p className="lead">Eight questions that come up in most Mercari conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mer-page final-cta-blue mer-cta">
        <div className="container">
          <h2>Find out what your Mercari presence is actually capable of</h2>
          <p className="lead">Book a Mercari audit. We will review account health, ratings, listing quality, pricing against comparables, offer handling and shipping economics — and tell you honestly if Mercari is the right channel, and which two things to fix first.</p>
          <div className="btn-row mer-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mercari audit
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
