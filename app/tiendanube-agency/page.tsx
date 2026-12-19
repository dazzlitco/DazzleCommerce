import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tiendanube & Nuvemshop Agency | LatAm Store Growth",
  description: "Tiendanube and Nuvemshop agency for Latin America: store management, SEO, PPC, CRO and retention, with local payments, shipping and honest plan advice.",
  alternates: { canonical: "https://dazzlecommerce.com/tiendanube-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tiendanube-agency/",
    siteName: "Dazzle Commerce",
    title: "Tiendanube & Nuvemshop Agency | LatAm Store Growth",
    description: "Tiendanube and Nuvemshop agency for Latin America: store management, SEO, PPC, CRO and retention, with local payments, shipping and honest plan advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiendanube & Nuvemshop Agency | LatAm Store Growth",
    description: "Tiendanube and Nuvemshop agency for Latin America: store management, SEO, PPC, CRO and retention, with local payments, shipping and honest plan advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Are Tiendanube and Nuvemshop the same platform?", a: "Yes — the same company and platform, trading as Nuvemshop in Brazil and Tiendanube in Spanish-speaking Latin America, including markets such as Argentina, Mexico, Colombia and Chile. That matters operationally: the admin and themes feel familiar across stores, but currency, tax, payments, carriers and language are country work, not a setting you copy across." },
  { q: "How much does Tiendanube or Nuvemshop cost?", a: "Generally, subscription plans from entry-level through higher-volume tiers, with a more advanced enterprise-style offering (often positioned as Nuvemshop Next in Brazil) for larger operations, plus apps, payment processing and any theme or integration work. Plan names, transaction terms and prices vary by country and change over time, so we scope the total cost in your market rather than quoting a headline figure here." },
  { q: "Tiendanube or Shopify for Latin America?", a: "Usually local depth versus global ecosystem. Tiendanube and Nuvemshop are built around regional payments, shipping, language and support; Shopify has the larger global app and partner ecosystem and more checkout and storefront flexibility at higher tiers. If you sell mainly in Latin America, local fit often wins. If Latin America is one region in a global stack, we will say so plainly." },
  { q: "Which local payment methods should we offer?", a: "It depends on the country. In Brazil that conversation usually includes Pix, cards with instalments and boleto; in Spanish-speaking markets, local cards, cuotas or meses sin intereses, bank transfer, cash-based methods and wallets or gateways such as Mercado Pago where available. The right mix balances conversion, fees, settlement time and fraud — offering everything is not automatically right." },
  { q: "What are the platform's honest limits?", a: "A smaller app ecosystem than Shopify, less checkout customisation than a custom or open-source build, theme constraints, and reporting or B2B needs that may need apps or integrations. For most regional D2C brands those limits cost less than running your own stack. For complex catalogs, unusual pricing or heavy B2B, we will flag the ceiling before you hit it." },
  { q: "Can you migrate us to or from Tiendanube?", a: "Both directions — from WooCommerce, Shopify, VTEX, a marketplace-only operation or a custom store, and off the platform if you outgrow it. Migrations are scoped with URL mapping and redirects, product and customer data checks, payment and carrier re-setup, integrations re-pointed and a rankings-protection plan agreed before anything moves." },
  { q: "Do we need a separate store for each country?", a: "Often, yes, once volume justifies it. Currency, pricing, tax and invoicing, payments, delivery promises and even Spanish vocabulary differ by market, and Brazil is Portuguese with its own payment habits. We sequence it: prove demand in one country, then open the next store properly rather than stretching one store across borders it cannot serve well." },
  { q: "Who owns the store, the data and the accounts?", a: "You do — the store, the domain, the customer and product data, the ad accounts and the email platform, subject to your platform plan. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "ES/PT", label: "Spanish & Portuguese stores" },
  { icon: "fa-solid fa-credit-card", value: "Pix", label: "Local payments first" },
  { icon: "fa-solid fa-earth-americas", value: "LatAm", label: "Brazil to Mexico" },
  { icon: "fa-solid fa-cloud", value: "SaaS", label: "Hosted, no updates" },
];

const heroChecks = [
  "Country-by-country setup — currency, tax, invoicing, payments and carriers configured for how each market actually buys",
  "Pix, boleto, cuotas and local gateways presented clearly before checkout, where the buying decision is really made",
  "Reporting by country, payment method and margin, so regional expansion rests on numbers rather than enthusiasm",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Card-only checkout", body: "No Pix in Brazil, no cuotas or local methods elsewhere — shoppers who wanted to buy, filtered out at payment." },
  { icon: "fa-solid fa-language", title: "Translated, not localised", body: "US copy run through a translator, with prices, sizing, delivery promises and vocabulary that read as foreign." },
  { icon: "fa-solid fa-truck-fast", title: "Delivery cost shock", body: "Flat or unclear shipping across huge geographies, discovered at checkout and paid for in abandonment." },
  { icon: "fa-solid fa-store", title: "Marketplace dependence", body: "All demand rented from marketplaces, while the own store has no traffic, no list and no repeat buyers." },
  { icon: "fa-solid fa-puzzle-piece", title: "App sprawl", body: "Overlapping apps for reviews, pop-ups and discounts, slowing mobile pages and adding monthly cost." },
  { icon: "fa-solid fa-file-invoice", title: "Tax and invoicing friction", body: "Nota fiscal, factura and local tax setup treated as an afterthought until finance cannot reconcile orders." },
  { icon: "fa-solid fa-mobile-screen", title: "Mobile store, desktop thinking", body: "Heavy banners and slow themes for an audience that shops mainly on phones, often on uneven connections." },
  { icon: "fa-solid fa-magnifying-glass", title: "Invisible in local search", body: "Category pages with no Spanish or Portuguese content, so marketplaces and local rivals take the intent." },
  { icon: "fa-solid fa-tags", title: "Instalments hidden", body: "Cuotas, Pix discounts and final price buried in checkout instead of shown on the product page." },
  { icon: "fa-solid fa-rotate-right", title: "One-and-done customers", body: "Campaign spikes around sale dates, then silence. No lifecycle marketing in the customer's language." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock that disagrees", body: "Store, marketplaces, physical shop and ERP drifting apart, so overselling and cancellations follow." },
  { icon: "fa-solid fa-users-slash", title: "Split vendors", body: "A local freelancer, a media buyer and an internal team each owning a slice and nobody owning the outcome." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Tiendanube Management", href: "/ecommerce-management/", body: "Day-to-day store, catalog, merchandising and campaign management on a documented weekly rhythm, per country." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Tiendanube Marketing", href: "/ecommerce-marketing/", body: "Acquisition and growth across search, paid, social, email and content, planned per market and language." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Tiendanube & Nuvemshop SEO", href: "/ecommerce-seo/", body: "Technical, category and product optimization in the Spanish or Portuguese your shoppers actually search in." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Google, Meta and TikTok campaigns running off localised product feeds, structured around sale calendars." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Tiendanube CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment messaging, cart and checkout-path optimization, tested rather than assumed." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Lifecycle email, SMS and WhatsApp-aware retention by country and language, so the second order is cheaper." },
  { num: "07", icon: "fa-solid fa-code", title: "Tiendanube Development", href: "/ecommerce-development/", body: "Theme work, apps, API integrations and performance within honest SaaS limits — no custom code for its own sake." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product, campaign and social content made for the market, not translated at the last minute." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Catalog", img: "/images/fsh-merchandising.webp", alt: "Folded shirt, wallet, glasses and accessories arranged as a flat lay", items: ["Product, variant and price updates per country store", "Categories, attributes and filters kept to a defined taxonomy", "Merchandising — kits, bundles, cross-sells and sale collections", "Media management and image quality checks"] },
  { icon: "fa-solid fa-sliders", title: "Store Operations", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", items: ["Payment methods, instalment and Pix-discount configuration", "Coupons, free-shipping thresholds and campaign rules", "Pages, banners and navigation in Spanish or Portuguese"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Fulfilment", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Order, payment and invoicing status monitored daily", "Carrier, pickup and delivery-promise configuration by zone", "Returns, exchanges and exception handling reviewed"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Sales by country, category, product and payment method", "Store performance — conversion rate, AOV, sessions and repeat rate", "Growth opportunities sized by likely impact and effort"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Google Ads", "Meta Ads", "Content"], title: "Traffic", img: "/images/ecommerce-creative-content-buying-guides.webp", alt: "Desktop monitor showing mobile content layouts in a bright office", body: "Qualified sessions in each country and language you sell in, with category content and campaigns written for that audience and its sale calendar." },
  { labels: ["CRO", "UX", "Product pages"], title: "Conversion", img: "/images/ecommerce-development-luxury-comforts-desktop.webp", alt: "Desktop monitor showing a furniture store product page with fabric options", body: "More of that traffic buying, from clear instalment and Pix pricing, honest delivery estimates and product pages that answer local questions early." },
  { labels: ["Email", "SMS", "Retention"], title: "Repeat Revenue", img: "/images/ecommerce-audit-seo.webp", alt: "Laptop showing search results for a gardening guide on a wooden desk", body: "Second and third orders won by country and language, without paying marketplace commission or the click again — which is what makes an own store pay." },
];

const buildItemsA = [
  "New Tiendanube or Nuvemshop store setup — plan choice, domain, tax, payments, shipping and launch checklist",
  "Theme selection and customization with mobile performance budgets",
  "Country stores for Brazil, Mexico, Argentina, Colombia, Chile and beyond, sequenced by demand",
  "Migrations from WooCommerce, Shopify, VTEX, custom stores and marketplace-only operations",
  "Plan and enterprise-tier assessment, including Nuvemshop Next-style needs, against real volume",
];

const buildItemsB = [
  "Payment and carrier integration — local gateways, Pix, instalments, labels and tracking",
  "API and system integrations — ERP, invoicing, WMS, POS, CRM and marketplaces",
  "App selection and configuration where the platform genuinely needs help",
  "Performance optimization for mobile shoppers and real regional connections",
  "Tracking, feeds and analytics setup, monitored through sale-date peaks",
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Navigation and category structure in local language", "Search and filtering that stays fast on mobile", "Category layout, content and sort logic"] },
  { title: "Product", items: ["Price, cuotas or Pix discount shown up front", "Variant, stock and delivery-estimate messaging", "Trust elements — reviews, exchanges, returns promise"] },
  { title: "Mobile & Cart", items: ["Mobile UX, tap targets and sticky add-to-cart", "Free-shipping thresholds and bundle behaviour", "Cross-sells that do not interrupt the flow"] },
  { title: "Checkout & Testing", items: ["Local payment options and delivery clarity per country", "A/B testing with a stated hypothesis and a stop rule", "Rollout per store, monitoring and documentation"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email, SMS & messaging", "Reviews and UGC", "Loyalty, referrals and affiliates"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Tracking and server-side events", "Reporting and dashboards", "Attribution and post-purchase surveys"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Inventory and order management", "Carriers, rates and labels", "Fulfilment and marketplace connections"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Site search and personalization", "Recommendations and merchandising", "Support, helpdesk and returns"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["CRM", "ERP and invoicing", "Accounting and reconciliation"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, catalog, SEO, paid media, CRO and retention, plus payments, shipping, apps and plan fit. You keep the document either way." },
  { num: "02", title: "Identify Growth Opportunities", body: "Everything the audit found, sized by likely revenue impact and effort per country, so sequencing is argued on evidence." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan with a detailed first ninety days, sale-calendar dates, named owners and the numbers we expect to move." },
  { num: "04", title: "Implement", body: "Weekly delivery against a shared board, with theme and configuration changes checked before they touch the live store." },
  { num: "05", title: "Measure & Optimize", body: "Monthly reporting on revenue, conversion rate, AOV and repeat rate by country and payment method, plus what changes next." },
  { num: "06", title: "Scale", body: "Budget into what proved out, cut what did not, and open the next country store once the operation can carry it." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch in Latin America", fit: "Store setup — plan, payments, tax, carriers, localised catalog and launch checklist for your first country." },
  { goal: "Sell in a new country", fit: "A proper country store — currency, language, payments and delivery configured locally, with SEO from day one." },
  { goal: "Grow organic sales", fit: "Tiendanube and Nuvemshop SEO — technical foundation, category and product content in Spanish or Portuguese." },
  { goal: "Generate sales quickly", fit: "PPC and social — localised feeds first, then campaigns structured for margin and the regional sale calendar." },
  { goal: "Improve conversion rate", fit: "CRO — payment and delivery messaging, product pages, cart and the path into the hosted checkout." },
  { goal: "Increase repeat purchases", fit: "Email and retention — lifecycle flows and segmentation by country, language and buying habit." },
  { goal: "Escape marketplace dependence", fit: "Own-store growth — traffic, list building and repeat revenue so commission stops setting your margin." },
  { goal: "Scale an established operation", fit: "Integrated growth strategy — every lane and country running on one plan, one forecast and one owner." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First Expertise", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Management + Marketing + Technology", items: [] },
  { icon: "fa-solid fa-earth-americas", title: "Local Detail, Not Translation", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Revenue-Focused Optimization", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Decisions", items: [] },
  { icon: "fa-solid fa-people-group", title: "Integrated Specialist Team", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Platform Advice", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On a regional store these three are inseparable. Here they sit in one team, so the payment fix and the campaign change happen in the same week.",
  "Pix discounts, cuotas, nota fiscal, delivery zones, local vocabulary — the details a translated store misses are the work, not a footnote.",
  "We report contribution after ad spend, fees and COGS, by country — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, the store and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "If Shopify, VTEX or a custom build fits your catalog better, we will say so instead of selling the platform this page is about.",
  "You own the store and the data. Reporting shows what we did, what it cost and what moved — including failures.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Beleza Paulista",
    sub: "Nuvemshop — beauty, Brazil",
    img: "/images/international-ecommerce-expansion-marketplace-sao-paulo-avenue.webp",
    alt: "Pedestrians and traffic on Avenida Paulista in Sao Paulo",
    challenge: "Strong marketplace sales, but an own store with card-first pricing, no clear Pix offer and category pages invisible in Portuguese search.",
    services: "Nuvemshop management, SEO and CRO.",
    strategy: "Make the own store worth choosing — Pix pricing up front, Portuguese category content and retention the marketplaces cannot copy.",
    execution: "Payment and shipping reconfiguration, category rewrite, product-page trust work and lifecycle flows in Portuguese.",
    result: "Own-store share of revenue grew steadily across two sale cycles, with repeat orders moving off the marketplaces.",
    metrics: [
      { value: "Pix", label: "Priced up front" },
      { value: "PT", label: "Local SEO" },
      { value: "D2C", label: "Repeat revenue" },
    ],
  },
  {
    name: "Casa Andina",
    sub: "Tiendanube — home goods, Argentina and Chile",
    img: "/images/aus-ind-home.webp",
    alt: "Bright living room with a grey sofa and floor-to-ceiling windows",
    challenge: "One store stretched across two countries, with the wrong currency, delivery promises and payment habits for the second market.",
    services: "Country-store build, integrations and management.",
    strategy: "Treat each country as its own store — local pricing, cuotas, carriers and Spanish that sounds like the market it serves.",
    execution: "Second store launch, ERP and stock integration, local payment setup and feed reconciliation per country.",
    result: "The second market began converting like a local store rather than a cross-border afterthought.",
    metrics: [
      { value: "2", label: "Country stores" },
      { value: "Cuotas", label: "Local payments" },
      { value: "ERP", label: "Stock synced" },
    ],
  },
  {
    name: "Atelier Roma",
    sub: "Tiendanube — fashion, Mexico",
    img: "/images/case-studies-lumen-atelier.webp",
    alt: "Rail of neutral-toned garments in a bright clothing studio",
    challenge: "Overlapping discount and pop-up apps, slow mobile pages and instalment pricing hidden until checkout.",
    services: "Development, CRO and email & retention.",
    strategy: "Simplify the app stack, surface meses sin intereses on the product page, then build repeat revenue between sale dates.",
    execution: "App audit and removal, theme performance work, product-page redesign and lifecycle flows by segment.",
    result: "Faster mobile store, clearer pricing and a repeat-buyer base that no longer depends on campaign weekends.",
    metrics: [
      { value: "MSI", label: "Shown early" },
      { value: "Apps", label: "Consolidated" },
      { value: "Mobile", label: "Faster store" },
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
    <div className="tdn-card-head">
      <span className="tdn-tile tdn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function TiendanubeAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tdn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tiendanube / Nuvemshop Agency</Pill>
              <h1>A Tiendanube &amp; Nuvemshop Agency for Brands Selling Across Latin America</h1>
              <p className="lead">Management, marketing, development and creative for Latin America&rsquo;s leading SaaS storefront — Tiendanube in Spanish-speaking markets, Nuvemshop in Brazil — with the local payments, shipping, language and merchandising that decide whether a regional store actually converts.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tdn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tiendanube audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tdn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-latam.webp"
                  alt="Sao Paulo skyline and cable-stayed bridge lit up at night"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tdn-hero-stats">
                {heroStats.map((s) => (
                  <div className="tdn-hero-stat" key={s.label}>
                    <span className="tdn-hero-stat-icon">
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
      <section className="section tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop challenges we solve</h2>
            <p className="lead">A SaaS storefront removes hosting and updates, but Latin America adds its own work: Pix and boleto in Brazil, cuotas and local cards elsewhere, uneven delivery coverage, and shoppers who expect Spanish or Portuguese that sounds local. Most problems we inherit are those details left at their defaults.</p>
          </div>
          <div className="tdn-prob-grid">
            {problems.map((p) => (
              <article className="tdn-prob-card" key={p.title}>
                <span className="tdn-tile tdn-tile-orange tdn-tile-lg">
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
      <section className="section section-soft tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tiendanube &amp; Nuvemshop services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave in Brazil, Mexico, Argentina, Colombia, Chile and the rest of the region.</p>
          </div>
          <div className="tdn-services-grid">
            {services.map((s) => (
              <article className="tdn-service-card" key={s.num}>
                <p className="tdn-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tdn-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Tiendanube audit</Link> covers all eight plus payments, shipping rules, apps and plan fit.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop store management</h2>
            <p className="lead">Everything that has to happen every week, in every country store and language, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="tdn-ops-grid">
            {opsCards.map((c) => (
              <article className="tdn-ops-card" key={c.title}>
                <Image
                  className="tdn-card-img"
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
          <p className="tdn-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Tiendanube and Nuvemshop stores, local payment methods and regional fulfilment actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. In Latin America the head start many brands waste is intent already expressed in Spanish and Portuguese — search and social demand that rewards properly localised category content, not a translated US store.</p>
          </div>
          <div className="tdn-lanes-grid">
            {lanes.map((lane) => (
              <article className="tdn-lane-card" key={lane.title}>
                <Image
                  className="tdn-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="tdn-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="tdn-lane-label-item">
                      <h4 className="tdn-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right tdn-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down tdn-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="tdn-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop development &amp; technology</h2>
            <p className="lead">This is a hosted SaaS platform, so the work is theme, apps, integrations and configuration within clear platform limits — planned around the operation the business has to run, not around custom code the checkout will not allow.</p>
          </div>
          <Image
            className="tdn-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="tdn-build-intro">Ten areas we work in on Tiendanube and Nuvemshop. Payments, shipping and the app stack are where most engagements start, because that is where checkout cost and abandonment quietly accumulate.</p>
          <div className="tdn-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="tdn-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section tdn-page tdn-navy">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and across Latin America it leaks for different reasons in each country — instalments in one, delivery cost in another. We measure which step and which market leaks most before changing anything.</p>
          </div>
          <div className="tdn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tdn-journey-item">
                <h4 className="tdn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tdn-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tdn-conv-grid">
            {conversionCards.map((c) => (
              <article className="tdn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tdn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tdn-closing tdn-closing-navy">
            The hosted checkout limits what can be customised, which makes price, instalment, Pix-discount and delivery messaging before checkout matter more. We change those against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The regional app ecosystem is smaller than Shopify&rsquo;s, so each app has to earn its place — and some gaps are better solved with an integration than another subscription.</p>
          </div>
          <div className="tdn-stack-grid">
            {stackCards.map((c) => (
              <article className="tdn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdn-closing">Every engagement starts with an app and integration audit: payments, carriers, ERP, marketplaces, reviews and marketing tools checked for overlap, cost and what happens when one of them fails during a campaign.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tiendanube &amp; Nuvemshop growth process</h2>
            <p className="lead">Six steps. Here the audit has to cover payments, shipping, tax and invoicing setup as well as marketing, because a missing local payment method can cap a whole country&rsquo;s conversion rate.</p>
          </div>
          <div className="tdn-steps-grid">
            {steps.map((s) => (
              <article className="tdn-step-card" key={s.num}>
                <p className="tdn-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tdn-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. In this region the constraint is as often payment and delivery as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one country done properly usually beats five launched thinly.</p>
          </div>
          <div className="tdn-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tdn-compare-row${i % 2 === 1 ? " tdn-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Tiendanube &amp; Nuvemshop agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tdn-why-grid">
            {whyUs.map((w, i) => (
              <article className="tdn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop results &amp; case studies</h2>
            <p className="lead">Three regional engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tdn-case-grid">
            {cases.map((c) => (
              <article className="tdn-case-card" key={c.name}>
                <Image
                  className="tdn-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="tdn-case-sub">{c.sub}</p>
                <div>
                  <p className="tdn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tdn-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tdn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tdn-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="tdn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tdn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tdn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tdn-case-btns">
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
      <section className="section tdn-page">
        <div className="container">
          <div className="tdn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tiendanube &amp; Nuvemshop FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Tiendanube and Nuvemshop conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section tdn-page final-cta-blue tdn-cta">
        <div className="container">
          <h2>Find out what your Latin American store is costing you</h2>
          <p className="lead">Book a Tiendanube or Nuvemshop audit. We will review the store, payments, shipping, apps, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tdn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tiendanube audit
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
