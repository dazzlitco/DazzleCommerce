import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SHOPLAZZA Agency | Cross-Border DTC Store Growth",
  description: "SHOPLAZZA agency for cross-border DTC: store management, SEO, PPC, CRO and retention, with honest app-ecosystem, payments and Shopify-comparison advice.",
  alternates: { canonical: "https://dazzlecommerce.com/shoplazza-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shoplazza-agency/",
    siteName: "Dazzle Commerce",
    title: "SHOPLAZZA Agency | Cross-Border DTC Store Growth",
    description: "SHOPLAZZA agency for cross-border DTC: store management, SEO, PPC, CRO and retention, with honest app-ecosystem, payments and Shopify-comparison advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHOPLAZZA Agency | Cross-Border DTC Store Growth",
    description: "SHOPLAZZA agency for cross-border DTC: store management, SEO, PPC, CRO and retention, with honest app-ecosystem, payments and Shopify-comparison advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "What is SHOPLAZZA?", a: "A China-based SaaS storefront built mainly for merchants — many of them in China — selling direct to consumers in overseas markets, with themes, marketing and store tools, payment and logistics connections, and support oriented to cross-border sellers. It is an owned-store platform, not a marketplace, so traffic, trust and repeat buyers are still your job." },
  { q: "SHOPLAZZA or Shopify?", a: "Usually cost and cross-border seller fit versus ecosystem. Shopify has the far larger app, theme, partner and integration ecosystem, more checkout and storefront flexibility at higher tiers, and deeper support in most destination markets. SHOPLAZZA can suit cost-conscious cross-border sellers whose needs are well covered by its built-in tools and partners. We compare your actual requirements, not the subscription alone, and we will recommend against this page when that is the honest answer." },
  { q: "How much does SHOPLAZZA cost?", a: "Generally a SaaS subscription by tier, plus apps or add-ons, payment processing and currency conversion, domain, and the cross-border costs that dwarf software — freight, duties and taxes, returns, advertising and customer service in the buyer’s language. Plans and terms change, so we scope total landed cost per market rather than quoting a headline subscription here." },
  { q: "Which payment methods can we offer?", a: "It depends on your entity, destination markets and gateway eligibility, which is often the hardest part of cross-border DTC. Card gateways, PayPal and local methods where available each carry their own onboarding, reserve and dispute rules. We check what your business can actually be approved for before designing a checkout around it, and we plan for chargebacks rather than being surprised by them." },
  { q: "What are the honest limits?", a: "A smaller app, theme and partner ecosystem than Shopify, fewer specialist developers and agencies in destination markets, checkout and customisation limits typical of hosted SaaS, reporting or B2B needs that may need workarounds, and portability questions you should settle before your catalog and customer list grow. For a focused DTC catalog those limits may be cheap; for a complex operation they compound." },
  { q: "Can you migrate us to or from SHOPLAZZA?", a: "Both directions — from a marketplace-only operation, WooCommerce or another hosted store, and off the platform if the ecosystem ceiling starts costing more than the subscription saves. Migrations are scoped with URL mapping and redirects, product and customer data checks, payment and logistics re-setup, and a rankings-protection plan agreed before anything moves." },
  { q: "Will a SHOPLAZZA store rank in Google?", a: "It can, on the same terms as any store: crawlable category and product pages, content in the buyer’s language, clean internal linking, speed, and authority earned over time. The platform neither guarantees rankings nor prevents them. What usually holds cross-border stores back is thin translated copy, duplicated marketplace listings and no reason for anyone to link to them." },
  { q: "Who owns the store, the data and the accounts?", a: "You should — the store, domain, product and customer data, ad accounts, payment accounts and email platform, subject to your platform plan. We check export and portability as part of setup, work under our own logins, and document everything so leaving us, or the platform, stays possible." },
];

const heroStats = [
  { icon: "fa-solid fa-earth-americas", value: "DTC", label: "Cross-border selling" },
  { icon: "fa-solid fa-cloud", value: "SaaS", label: "Hosted storefront" },
  { icon: "fa-solid fa-language", value: "Multi", label: "Markets & currencies" },
  { icon: "fa-solid fa-plane", value: "Export", label: "Logistics-aware" },
];

const heroChecks = [
  "Payments, duties, delivery times and returns settled before launch, in the language of the buyer rather than the seller",
  "Advertising and product pages built for the destination market, not translated from a domestic listing",
  "An honest platform comparison up front — including when Shopify’s ecosystem is worth more than a lower subscription",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Payments assumed, not approved", body: "A store designed around gateways the entity cannot actually open, or reserves nobody budgeted for." },
  { icon: "fa-solid fa-language", title: "Translated, not localised", body: "Domestic listing copy run through a translator, with sizing, claims and tone that read as foreign." },
  { icon: "fa-solid fa-plane", title: "Delivery time shock", body: "Long or vague shipping discovered after payment, paid for in refunds, disputes and reviews." },
  { icon: "fa-solid fa-file-invoice", title: "Duties left to the buyer", body: "Taxes and customs charges appearing at the door of a customer who thought they had already paid." },
  { icon: "fa-solid fa-store", title: "Marketplace habits", body: "A DTC store run like a listing — no brand, no list, no repeat buyers, all demand bought by the click." },
  { icon: "fa-solid fa-puzzle-piece", title: "Ecosystem gaps found late", body: "The app, integration or developer you need does not exist here, discovered mid-project." },
  { icon: "fa-solid fa-rectangle-ad", title: "Ads before unit economics", body: "Meta and Google spend scaled on revenue while freight, returns and fees quietly eat the margin." },
  { icon: "fa-solid fa-rotate-left", title: "Returns with no address", body: "No local returns route, so every size or quality problem becomes a refund and a lost customer." },
  { icon: "fa-solid fa-magnifying-glass", title: "Invisible in search", body: "Thin translated categories and duplicated listings, so paid media carries the whole business." },
  { icon: "fa-solid fa-mobile-screen", title: "Slow store, far from the buyer", body: "Heavy themes and media served to shoppers on phones in another hemisphere." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock that disagrees", body: "Store, marketplaces, factory and overseas warehouse drifting into overselling and cancellations." },
  { icon: "fa-solid fa-users-slash", title: "Split vendors", body: "A store builder, a media buyer and a freight forwarder each owning a slice and nobody the outcome." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "SHOPLAZZA Management", href: "/ecommerce-management/", body: "Day-to-day store, catalog, merchandising and campaign management on a documented weekly rhythm, per market." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "SHOPLAZZA Marketing", href: "/ecommerce-marketing/", body: "Acquisition and growth across search, paid, social, email and content, planned in the buyer’s language." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "SHOPLAZZA SEO", href: "/ecommerce-seo/", body: "Technical, category and product optimization for the markets and search engines your buyers actually use." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Google, Meta and TikTok campaigns run off clean product feeds and landed-cost margins, not revenue alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "SHOPLAZZA CRO", href: "/conversion-rate-optimization/", body: "Product pages, delivery and duties messaging, cart and checkout-path optimization, tested rather than assumed." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Lifecycle email and SMS by market and language, so the second order is not bought at full ad price again." },
  { num: "07", icon: "fa-solid fa-code", title: "SHOPLAZZA Development", href: "/ecommerce-development/", body: "Theme work, apps, integrations and performance within honest SaaS limits — and a clear view of the ceiling." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product, campaign and social content made for the destination market, not translated at the last minute." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Catalog", img: "/images/dub-exp-outbound.webp", alt: "Cranes at a seaport handling export cargo", items: ["Product, variant and price updates per market and currency", "Categories, attributes and filters kept to a defined taxonomy", "Bundles, kits and campaign collections merchandised", "Media management and image quality checks"] },
  { icon: "fa-solid fa-sliders", title: "Store Operations", img: "/images/ecommerce-development-kitchenary-desktop.webp", alt: "Laptop on a kitchen counter showing a bright cookware eCommerce store", items: ["Payment methods, currencies and tax or duties settings", "Coupons, free-shipping thresholds and campaign rules", "Pages, banners and navigation in each market’s language"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Logistics", img: "/images/dub-channel-market.webp", alt: "Warehouse worker organising marketplace stock on shelves", items: ["Order, payment and dispatch status monitored daily", "Carrier, warehouse and delivery-promise configuration by zone", "Returns, refunds, disputes and exceptions reviewed"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ecommerce-ppc-hero.webp", alt: "Advertising performance dashboard on a laptop", items: ["Sales by market, category, product and payment method", "Conversion, average order value, returns and repeat rate", "Contribution after freight, duties, fees and ad spend"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Google Ads", "Meta Ads", "Content"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Qualified sessions in each destination market and language, from category content and campaigns written for that buyer — not a translated listing." },
  { labels: ["CRO", "UX", "Product pages"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop open on a wooden desk in a workspace", body: "More of that traffic buying, from honest delivery times, duties clarity, local sizing and product pages that earn trust across a border." },
  { labels: ["Email", "SMS", "Retention"], title: "Repeat Revenue", img: "/images/dub-conv-retention.webp", alt: "Phone showing unread email notifications", body: "Second and third orders won by market and language, which is what makes an owned cross-border store pay against marketplace commission." },
];

const buildItemsA = [
  "New SHOPLAZZA store setup — plan choice, domain, markets, currencies, tax and duties approach, launch checklist",
  "Theme selection and customization with mobile performance budgets for distant shoppers",
  "Payment eligibility check and gateway setup for your entity and destination markets",
  "Migrations from marketplace-only operations, WooCommerce and other hosted stores — and off again if you outgrow it",
  "Platform and ecosystem assessment against Shopify and alternatives, before you commit",
];

const buildItemsB = [
  "Logistics integration — overseas warehouses, carriers, tracking and local returns routes",
  "API and system integrations — ERP, warehouse, CRM, email and marketplace order sync",
  "App selection where the platform genuinely needs help, with gaps named rather than papered over",
  "Performance optimization for buyers far from your servers and your warehouse",
  "Tracking, product feeds and analytics setup, monitored through campaign peaks",
];

const journeyLabels = ["Ad / Search", "Category", "Product", "Cart", "Checkout", "Delivery"];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Navigation and categories in the buyer’s language", "Search and filtering that stays fast on mobile", "Category content that answers local questions"] },
  { title: "Product", items: ["Local sizing, specifications and honest claims", "Delivery time, duties and returns shown up front", "Trust elements — reviews, guarantees, contact routes"] },
  { title: "Mobile & Cart", items: ["Mobile UX, tap targets and sticky add-to-cart", "Free-shipping thresholds and bundle behaviour", "Cross-sells that do not interrupt the flow"] },
  { title: "Checkout & Testing", items: ["Payment methods your entity can actually offer", "A/B testing with a stated hypothesis and a stop rule", "Rollout per market, monitoring and documentation"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email and SMS", "Reviews and UGC", "Loyalty, referrals and affiliates"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Tracking and server-side events", "Reporting and dashboards", "Attribution and post-purchase surveys"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Inventory and order management", "Overseas warehouses and carriers", "Returns and marketplace connections"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Site search and personalization", "Recommendations and merchandising", "Support in the buyer’s language"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["CRM", "ERP and factory or supplier sync", "Accounting and currency reconciliation"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, catalog, payments, logistics, SEO, paid media, CRO and platform fit. You keep the document either way." },
  { num: "02", title: "Identify Growth Opportunities", body: "Everything the audit found, sized by likely contribution and effort per market." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan with a detailed first ninety days, campaign dates, named owners and landed-cost targets." },
  { num: "04", title: "Implement", body: "Weekly delivery against a shared board, with changes checked before they touch the live store." },
  { num: "05", title: "Measure & Optimize", body: "Monthly reporting on contribution, conversion, returns and repeat rate by market, plus what changes next." },
  { num: "06", title: "Scale", body: "Budget into what proved out, cut what did not, and add markets or warehouses once operations can carry them." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch a DTC store overseas", fit: "Setup done in the right order — payments, duties, logistics and returns first, then the storefront." },
  { goal: "Escape marketplace dependence", fit: "Owned-store growth — traffic, list building and repeat revenue so commission stops setting your margin." },
  { goal: "Grow organic sales", fit: "SHOPLAZZA SEO — technical foundation and category content in the buyer’s language." },
  { goal: "Generate sales quickly", fit: "PPC and social — clean feeds first, then campaigns structured around landed-cost margin." },
  { goal: "Improve conversion rate", fit: "CRO — delivery and duties messaging, product pages, cart and the path into checkout." },
  { goal: "Increase repeat purchases", fit: "Email and retention — lifecycle flows by market, language and buying habit." },
  { goal: "Fix cross-border operations", fit: "Warehouses, carriers, tracking and local returns configured as one promise to the buyer." },
  { goal: "Decide whether to stay", fit: "An honest platform review — stay, or migrate before the ecosystem ceiling gets expensive." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First Expertise", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Management + Marketing + Technology", items: [] },
  { icon: "fa-solid fa-earth-americas", title: "Buyer-Side Detail", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Revenue-Focused Optimization", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Decisions", items: [] },
  { icon: "fa-solid fa-people-group", title: "Integrated Specialist Team", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Platform Advice", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "Cross-border, these three and logistics are inseparable. Here they sit in one team, so the shipping fix and the campaign change happen together.",
  "Duties, delivery promises, sizing, claims rules and returns in the destination market — the details a translated listing misses are the work.",
  "Contribution after freight, duties, returns, fees and ad spend, by market — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, the store and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "If Shopify’s ecosystem fits your catalog better, we will say so instead of selling the platform this page is about.",
  "You own the store and the data, with portability checked. Reporting shows what moved — including failures.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Consumer Electronics Seller",
    sub: "SHOPLAZZA — electronics, cross-border",
    img: "/images/aus-ind-electronics.webp",
    alt: "A retail display of headphones, audio devices and a speaker",
    challenge: "Strong marketplace volume, but a DTC store with translated listings, vague delivery times and ads scaled on revenue.",
    services: "Store management, CRO and paid media.",
    strategy: "Earn trust across the border — honest delivery and warranty messaging, localised product pages, margins by market.",
    execution: "Catalog and product-page rewrite, warehouse and carrier configuration, feed cleanup and campaign restructure.",
    result: "Owned-store orders grew with fewer delivery disputes, and ad spend followed contribution rather than clicks.",
    metrics: [
      { value: "DTC", label: "Owned store" },
      { value: "Delivery", label: "Promised honestly" },
      { value: "Margin", label: "By market" },
    ],
  },
  {
    name: "Jewellery Label",
    sub: "SHOPLAZZA — jewellery, cross-border",
    img: "/images/aus-ind-jewelry.webp",
    alt: "A jewellery display case filled with rings and necklaces",
    challenge: "Beautiful products, thin category pages, and every order bought through paid social at full price.",
    services: "SEO, content and retention.",
    strategy: "Build the assets paid media cannot — category content, reviews and a list that buys again.",
    execution: "Category and guide content in the buyer’s language, review collection, lifecycle email by occasion.",
    result: "Organic and repeat revenue began carrying a share of the month that ads used to carry alone.",
    metrics: [
      { value: "SEO", label: "Category content" },
      { value: "Reviews", label: "Trust" },
      { value: "Email", label: "Repeat buyers" },
    ],
  },
  {
    name: "Kitchenware Brand",
    sub: "SHOPLAZZA — home, cross-border",
    img: "/images/case-kitchenary.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    challenge: "Returns with no local address, duties surprising buyers, and an app gap discovered mid-project.",
    services: "Operations, integrations and platform review.",
    strategy: "Fix the promise to the buyer first, then decide honestly what the platform can and cannot do.",
    execution: "Local returns route, duties and tax settings, ERP and warehouse sync, documented ecosystem workarounds.",
    result: "Fewer refunds and disputes, and a clear-eyed plan for what would trigger a future migration.",
    metrics: [
      { value: "Returns", label: "Local route" },
      { value: "Duties", label: "Up front" },
      { value: "ERP", label: "Stock synced" },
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
    <div className="plz-card-head">
      <span className="plz-tile plz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ShoplazzaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero plz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">SHOPLAZZA Agency</Pill>
              <h1>A SHOPLAZZA Agency for Cross-Border Brands Building Their Own DTC Store</h1>
              <p className="lead">Management, marketing, development and creative for SHOPLAZZA, the China-based SaaS storefront aimed at merchants selling direct to consumers overseas. We make the store, payments, logistics and advertising work as one cross-border operation — and we are plain about where a smaller app ecosystem costs you more than it saves.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row plz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SHOPLAZZA audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="plz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-hero.webp"
                  alt="Container port at sunrise representing cross-border eCommerce trade"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="plz-hero-stats">
                {heroStats.map((s) => (
                  <div className="plz-hero-stat" key={s.label}>
                    <span className="plz-hero-stat-icon">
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
      <section className="section plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SHOPLAZZA challenges we solve</h2>
            <p className="lead">Hosted software is the easy part of cross-border DTC. Payment eligibility, duties, delivery times, returns and trust in a market you do not live in are the project — and most problems we inherit are those left at their defaults.</p>
          </div>
          <div className="plz-prob-grid">
            {problems.map((p) => (
              <article className="plz-prob-card" key={p.title}>
                <span className="plz-tile plz-tile-orange plz-tile-lg">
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
      <section className="section section-soft plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SHOPLAZZA services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave for a cross-border seller on SHOPLAZZA.</p>
          </div>
          <div className="plz-services-grid">
            {services.map((s) => (
              <article className="plz-service-card" key={s.num}>
                <p className="plz-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="plz-closing">
            Not sure where the money is leaking, or whether this platform still fits? Start with a{" "}
            <Link href="/contact/">SHOPLAZZA audit</Link>. Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>SHOPLAZZA store management</h2>
            <p className="lead">Everything that has to happen every week, in every market and language you sell in. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="plz-ops-grid">
            {opsCards.map((c) => (
              <article className="plz-ops-card" key={c.title}>
                <Image
                  className="plz-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="plz-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way SHOPLAZZA stores, cross-border payments and overseas fulfilment actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>SHOPLAZZA marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. An owned store only beats a marketplace when traffic, conversion and repeat revenue are run together — otherwise it is a listing with a domain name.</p>
          </div>
          <div className="plz-lanes-grid">
            {lanes.map((lane) => (
              <article className="plz-lane-card" key={lane.title}>
                <Image
                  className="plz-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="plz-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="plz-lane-label-item">
                      <h4 className="plz-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right plz-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down plz-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="plz-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>SHOPLAZZA development &amp; technology</h2>
            <p className="lead">This is hosted SaaS with a smaller ecosystem than the global leaders, so the work is theme, apps, integrations and configuration within clear limits — with the ceiling named before you hit it.</p>
          </div>
          <Image
            className="plz-build-img"
            src="/images/ecommerce-web-design-wireframes.webp"
            alt="Wooden desk with a monitor and keyboard in a design workspace"
            width={1920}
            height={960}
          />
          <p className="plz-build-intro">Ten areas we work in on SHOPLAZZA. Payments, logistics and the app stack are where most engagements start, because that is where cost and abandonment quietly accumulate.</p>
          <div className="plz-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="plz-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section plz-page plz-navy">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>SHOPLAZZA CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and cross-border it leaks for trust reasons: delivery time, duties, sizing and whether anyone will answer. We measure which step leaks most first.</p>
          </div>
          <div className="plz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="plz-journey-item">
                <h4 className="plz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right plz-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="plz-conv-grid">
            {conversionCards.map((c) => (
              <article className="plz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list plz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="plz-closing plz-closing-navy">
            The hosted checkout limits what can be customised, which makes delivery, duties and returns messaging before checkout matter more. We change those against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>SHOPLAZZA apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. Where SHOPLAZZA’s app ecosystem is thin, each tool has to earn its place — and some gaps are better solved with an integration, or admitted plainly.</p>
          </div>
          <div className="plz-stack-grid">
            {stackCards.map((c) => (
              <article className="plz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="plz-closing">Every engagement starts with an app and integration audit: payments, warehouses, carriers, ERP, marketplaces and marketing tools checked for overlap, gaps, cost and what happens when one of them fails during a campaign.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SHOPLAZZA growth process</h2>
            <p className="lead">Six steps. Here the audit has to cover payments, logistics and platform fit as well as marketing, because a missing gateway or returns route can cap a whole market.</p>
          </div>
          <div className="plz-steps-grid">
            {steps.map((s) => (
              <article className="plz-step-card" key={s.num}>
                <p className="plz-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="plz-closing">The audit covers store, channels, paid media, CRO, retention and technology together, because on SHOPLAZZA the constraint is as often operational as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>SHOPLAZZA services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one market done properly usually beats five launched thinly.</p>
          </div>
          <div className="plz-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`plz-compare-row${i % 2 === 1 ? " plz-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your SHOPLAZZA agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="plz-why-grid">
            {whyUs.map((w, i) => (
              <article className="plz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SHOPLAZZA results &amp; case studies</h2>
            <p className="lead">Three engagement patterns from cross-border DTC, with the baseline, the work and the outcome stated qualitatively. Full write-ups on the case studies page.</p>
          </div>
          <div className="plz-case-grid">
            {cases.map((c) => (
              <article className="plz-case-card" key={c.name}>
                <Image
                  className="plz-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="plz-case-sub">{c.sub}</p>
                <div>
                  <p className="plz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="plz-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="plz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="plz-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="plz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="plz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="plz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row plz-case-btns">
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

      {/* 13. FAQs */}
      <section className="section plz-page">
        <div className="container">
          <div className="plz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SHOPLAZZA FAQs</h2>
            <p className="lead">
              Eight questions that come up in most SHOPLAZZA conversations, including whether Shopify would serve you better. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section plz-page final-cta-blue plz-cta">
        <div className="container">
          <h2>Find out what your cross-border store is costing you</h2>
          <p className="lead">Book a SHOPLAZZA audit. We will review the store, payments, logistics, apps, integrations, SEO, paid media, conversion, retention and platform fit, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row plz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SHOPLAZZA audit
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
