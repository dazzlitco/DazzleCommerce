import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "YouCan Agency | COD Store Management & Growth",
  description: "YouCan agency for Moroccan and MENA COD sellers: Arabic and French stores, cash-on-delivery funnels, confirmation, couriers and ads — with honest platform ceilings.",
  alternates: { canonical: "https://dazzlecommerce.com/youcan-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/youcan-agency/", siteName: "Dazzle Commerce",
    title: "YouCan Agency | COD Store Management & Growth", description: "YouCan agency for Moroccan and MENA COD sellers: Arabic and French stores, cash-on-delivery funnels, confirmation, couriers and ads — with honest platform ceilings.",
  },
  twitter: {
    card: "summary_large_image", title: "YouCan Agency | COD Store Management & Growth", description: "YouCan agency for Moroccan and MENA COD sellers: Arabic and French stores, cash-on-delivery funnels, confirmation, couriers and ads — with honest platform ceilings.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is YouCan, and who is it for?", a: "YouCan is a store and selling platform born in Morocco and used across MENA cash-on-delivery markets, built around social advertising, landing pages, COD orders and local courier workflows. It suits COD sellers and small brands whose buyers pay at the door." },
  { q: "How much does YouCan cost in general?", a: "Generally a subscription or plan-based charge that varies by tier and market, plus courier, COD collection, confirmation, ad and product costs. Fees change, and in COD the real cost is refusals and ads — we model cost per delivered order, not per order." },
  { q: "Does YouCan bring me customers?", a: "No. Your ads, content and pages bring buyers; YouCan gives them somewhere to order. Anyone promising marketplace traffic from a storefront is selling something." },
  { q: "What metrics actually run a COD business?", a: "Confirmation rate, delivery rate, refusal rate by city, product and campaign, courier remittance time, and profit per delivered order. We report those weekly and kill campaigns that produce orders nobody accepts." },
  { q: "How do you reduce refusals?", a: "Fast phone or WhatsApp confirmation, honest product pages and delivery promises, address checks, courier selection by delivery rate, and offers that do not trick people into ordering. Trust converts twice in COD: at the click and at the door." },
  { q: "Arabic, French or both?", a: "Whichever your buyers read, done properly in each. In Morocco that often means both, with dialect-aware ad copy and clean store copy — never one language machine-mirrored into the other." },
  { q: "YouCan, Wuilt, ExpandCart or Shopify?", a: "YouCan for COD funnels and social selling in its markets; Wuilt for a simple Arabic store, Egypt especially; ExpandCart for deeper MENA commerce; Shopify for the global ecosystem. We match platform to how your buyers actually pay." },
  { q: "Can a COD seller become a brand?", a: "Yes, and should: list building, repeat products, prepay incentives where trust allows, and a store that outlives any single winning product. We build that bridge before the product dies." },
];

const heroStats = [
  { icon: "fa-solid fa-money-bill-wave", value: "COD", label: "A system" },
  { icon: "fa-solid fa-phone-volume", value: "Confirm", label: "Before dispatch" },
  { icon: "fa-solid fa-bullhorn", value: "Social ads", label: "Funnels tested" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "Confirmation rate, delivery rate and refusal rate reported like revenue, because in COD they are revenue",
  "Landing pages and offers tested against real ad traffic in Arabic and French, not translated templates",
  "Honest scope: a COD selling machine, with a plan for the deeper store when brand and catalogue demand it",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Orders are not sales", body: "COD order counts celebrated while delivery rate quietly halves them." },
  { icon: "fa-solid fa-credit-card", title: "Confirmation skipped", body: "Parcels shipped to wrong numbers and changed minds." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A store launched as if YouCan supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Ad costs without delivery maths", body: "Cheap leads that never accept the parcel." },
  { icon: "fa-solid fa-money-bill-wave", title: "Courier choice by price", body: "The cheapest courier delivering least and remitting slowest." },
  { icon: "fa-solid fa-file-invoice", title: "Fake orders unfiltered", body: "Competitors and jokers shipped at your expense." },
  { icon: "fa-solid fa-comments", title: "One product, no brand", body: "Winning products copied weekly, no list, no repeat buyers." },
  { icon: "fa-solid fa-store", title: "Arabic and French muddled", body: "Copy that reads translated in both languages." },
  { icon: "fa-solid fa-mobile-screen", title: "Upsells that hurt trust", body: "Funnels squeezing order value while refusals climb." },
  { icon: "fa-solid fa-layer-group", title: "Stock bought on hope", body: "Inventory for orders, not for delivered sales." },
  { icon: "fa-solid fa-chart-pie", title: "Returns unexamined", body: "Refused parcels restocked without asking why." },
  { icon: "fa-solid fa-percent", title: "Tax and registration vague", body: "A COD business treated as if it were not a business." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "YouCan Management", href: "/ecommerce-management/", body: "Catalogue, orders, payments, shipping and support run weekly for Moroccan and regional cash-on-delivery sellers, social advertisers and small brands, documented rather than improvised." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "YouCan Marketing", href: "/ecommerce-marketing/", body: "Traffic you own: Facebook, Instagram, TikTok, Snapchat and Google — paid and organic traffic you create, because YouCan is not a marketplace, planned as one system because YouCan brings no buyers of its own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "YouCan SEO", href: "/ecommerce-seo/", body: "Product, category and guide content in the language your buyers search in, within the platform's real SEO controls — and honest about those limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Search and social ads judged on delivered, kept orders and margin, never on clicks or order counts alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "YouCan CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment presentation, shipping clarity and checkout tested on the phones your buyers actually use." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and messaging lists you own, repeat-purchase flows and win-back, so every sale is not bought again." },
  { num: "07", icon: "fa-solid fa-code", title: "YouCan Setup & Configuration", href: "/ecommerce-development/", body: "Theme, payments, shipping, taxes, tracking and integrations configured inside hosted limits, with Arabic and French selling, cash-on-delivery funnels, local courier and confirmation workflows, and landing-page habits built for social advertising." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, short video and copy written for Morocco and the wider MENA COD markets, not translated supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue & Merchandising", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Products, variants and stock in one truth", "Copy and images written for local buyers", "Collections and search that find things", "Prices with fees and shipping inside them"] },
  { icon: "fa-solid fa-credit-card", title: "Payments & Checkout", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Cash on delivery first and honestly, with cards and local methods added where your buyers will actually prepay", "Checkout tested on real phones", "Failed and abandoned payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping & Support", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Local couriers, COD collection and remittance, delivery by city, and refusal and return rates treated as core metrics", "Dispatch and returns documented", "Support where buyers actually message"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Traffic and conversion by channel", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Social", "Ads", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "YouCan is your store, not a marketplace, so Facebook, Instagram, TikTok, Snapchat and Google — paid and organic traffic you create, because YouCan is not a marketplace must be built deliberately — and measured to delivered orders." },
  { labels: ["Product page", "Payments", "CRO"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Local payment presentation, honest shipping and trust signals for Morocco and the wider MENA COD markets, tested rather than assumed." },
  { labels: ["Email", "Messaging", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Lists you own, repeat offers and service that earns the second order, because rented traffic only gets dearer." },
];

const buildItemsA = [
  "YouCan setup or rebuild — plan, theme, domain, taxes and records reviewed first",
  "Payments configured for Morocco and the wider MENA COD markets: cash on delivery first and honestly, with cards and local methods added where your buyers will actually prepay",
  "Shipping set on reality: local couriers, COD collection and remittance, delivery by city, and refusal and return rates treated as core metrics",
  "Tax and invoicing aligned to your adviser: local business registration, invoicing and tax records, which a COD store does not exempt you from",
  "Catalogue, variants, stock and search built for phones first",
];

const buildItemsB = [
  "Analytics, ad tracking and consent connected and tested",
  "Email, messaging and customer lists in your name from day one",
  "Returns, refunds and support processes documented",
  "Marketplace and social channels integrated with one stock discipline where they fit",
  "A step-up plan ready for the ceiling: a COD-funnel specialist rather than a deep commerce platform: bounded apps, SEO, customisation and multi-country depth versus Shopify or ExpandCart",
];

const journeyLabels = [
  "Discovery",
  "Product page",
  "Cart",
  "Local checkout",
  "Delivery",
  "Repeat order",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Search and social in the buyer's language", "Marketplaces used, not depended on", "List built alongside platforms"] },
  { title: "Product Page", items: ["Local price, payment and shipping clarity", "Real photos, sizes and promises", "Trust signals buyers recognise"] },
  { title: "Checkout", items: ["Methods your country actually uses", "No shipping surprises at the end", "Phones tested, not assumed"] },
  { title: "After the Order", items: ["Dispatch and delivery communicated", "Returns handled without a fight", "Repeat purchase invited, not hoped for"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Payments", items: ["Local gateways and methods", "Fraud and chargeback discipline", "Reconciliation that matches payouts"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping", items: ["Carrier rates and zones", "Labels and dispatch workflow", "Returns and refusal tracking"] },
  { icon: "fa-solid fa-file-invoice", title: "Back Office", items: ["Invoicing and tax integrations", "Accounting and records", "Stock across channels"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email and messaging lists", "Ads and tracking", "Reviews and loyalty where they fit"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Margin per delivered order", "Channel and cohort reporting", "Data backups you own"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, payments, shipping, taxes, traffic, margins and list. You keep the document, whether or not YouCan is the right platform." },
  { num: "02", title: "Size the Opportunities", body: "Leaks ranked by margin per delivered order, not by fashion." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of channels and seasons, ninety days detailed." },
  { num: "04", title: "Implement", body: "Store, checkout and tracking rebuilt; we place real test orders before buyers do." },
  { num: "05", title: "Measure & Optimize", body: "Delivered orders, margin, conversion and repeat rate, monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on YouCan — or migrate cleanly when the ceiling starts costing money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch properly in Morocco and the wider MENA COD markets", fit: "Payments, shipping, taxes and catalogue right before ad spend." },
  { goal: "Fix checkout conversion", fit: "Local methods, shipping clarity and phone testing." },
  { goal: "Escape marketplace dependence", fit: "Discovery there, margin and customers in your store." },
  { goal: "Make social selling a system", fit: "Catalogue, stock and confirmation behind the content." },
  { goal: "Know your real margin", fit: "Fees, shipping, returns and ads in one number." },
  { goal: "Build repeat buyers", fit: "Lists you own and retention flows." },
  { goal: "Prepare for peak season", fit: "Stock, promises and support sized to the peak." },
  { goal: "Decide YouCan or the step up", fit: "Ceilings, cost and control compared honestly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Local First", items: [] },
  { icon: "fa-solid fa-store", title: "Own-Traffic Honesty", items: [] },
  { icon: "fa-solid fa-percent", title: "Margin Maths", items: [] },
  { icon: "fa-solid fa-envelope", title: "List Ownership", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Tax-Aware", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Ceilings", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Payments, shipping, language and tax for Morocco and the wider MENA COD markets, not a translated template.",
  "A storefront brings no buyers; we build the traffic plan with the store.",
  "Fees, shipping, returns and ads totalled per delivered order.",
  "Customers reachable without any platform's permission.",
  "Invoicing and records aligned to your adviser, never assumed handled.",
  "ExpandCart is the deeper regional store; Shopify is the global ceiling — and we will say when to move.",
  "One lead for store, traffic and retention.",
  "Delivered orders, margin and repeat rate monthly.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Casablanca COD Seller", sub: "YouCan — Morocco social selling", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "Strong order counts, weak delivery rate, courier chosen on price.", services: "Confirmation workflow, courier audit and funnel tests.", strategy: "Profit per delivered order as the only headline metric.", execution: "Call scripts, city-level refusal reporting and honest pages.", result: "Illustrative outcome: fewer parcels shipped, more money kept.", metrics: [{"value": "Delivery", "label": "Measured"}, {"value": "Refusals", "label": "By city"}, {"value": "Profit", "label": "Per parcel"}] },
  { name: "Illustrative: The Beauty Offer That Copied Well", sub: "YouCan — product to brand", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "A winning product cloned weekly, no list, rising ad costs.", services: "Brand store, retention and creative.", strategy: "Own the customer before the product is commoditised.", execution: "WhatsApp and email capture, repeat offers and prepay tests.", result: "Illustrative outcome: a business that survives its first product.", metrics: [{"value": "List", "label": "Owned"}, {"value": "Repeat", "label": "Built"}, {"value": "Brand", "label": "Real"}] },
  { name: "Illustrative: The Two-Language Store", sub: "YouCan — Arabic and French", img: "/images/portfolio-hero.webp", alt: "Desk at night with a laptop and lamp overlooking city lights", challenge: "Translated copy trusted in neither language, refusals blamed on couriers.", services: "Copy, landing pages and confirmation.", strategy: "Each language written for its readers, promises kept at the door.", execution: "Dialect-aware ads, clean store copy and delivery expectations.", result: "Illustrative outcome: trust at the click and at the door.", metrics: [{"value": "Arabic", "label": "Written"}, {"value": "French", "label": "Written"}, {"value": "Trust", "label": "Kept"}] },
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
    <div className="ycn-card-head">
      <span className="ycn-tile ycn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function YouCanAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ycn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">YouCan Agency</Pill>
              <h1>A YouCan Agency for Cash-on-Delivery Sellers</h1>
              <p className="lead">Store build, COD funnel management, ads and conversion work for YouCan merchants in Morocco and across MENA — cash on delivery run as a disciplined system of confirmation, couriers and margins, not a gamble on every parcel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ycn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a YouCan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ycn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="Smartphone mounted on a tripod for filming content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ycn-hero-stats">
                {heroStats.map((s) => (
                  <div className="ycn-hero-stat" key={s.label}>
                    <span className="ycn-hero-stat-icon">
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
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>YouCan challenges we solve</h2>
            <p className="lead">YouCan gives you the store and the local plumbing. It does not bring buyers, price your margins, confirm your orders or keep your records straight. Those are the problems we are hired for in Morocco and the wider MENA COD markets.</p>
          </div>
          <div className="ycn-prob-grid">
            {problems.map((p) => (
              <article className="ycn-prob-card" key={p.title}>
                <span className="ycn-tile ycn-tile-orange ycn-tile-lg">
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
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our YouCan services</h2>
            <p className="lead">Eight services across the store. Each links to the specialist page; this page is about how they behave when local payments, shipping and language decide the sale.</p>
          </div>
          <div className="ycn-services-grid">
            {services.map((s) => (
              <article className="ycn-service-card" key={s.num}>
                <p className="ycn-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ycn-closing">Comparing routes? See <Link href="/wuilt-agency/">Wuilt</Link>, <Link href="/expandcart-agency/">ExpandCart</Link> or <Link href="/shopify-agency/">Shopify</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>YouCan store management</h2>
            <p className="lead">Catalogue, payments, shipping, support and reporting — documented weekly work for Morocco and the wider MENA COD markets, not improvisation in chat.</p>
          </div>
          <div className="ycn-ops-grid">
            {opsCards.map((c) => (
              <article className="ycn-ops-card" key={c.title}>
                <Image
                  className="ycn-card-img"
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
          <p className="ycn-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>YouCan marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. You must create the traffic, the store must convert it in the buyer's language and payment habits, and retention decides whether margin compounds.</p>
          </div>
          <div className="ycn-lanes-grid">
            {lanes.map((lane) => (
              <article className="ycn-lane-card" key={lane.title}>
                <Image
                  className="ycn-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="ycn-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="ycn-lane-label-item">
                      <h4 className="ycn-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right ycn-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down ycn-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="ycn-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>YouCan setup &amp; configuration</h2>
            <p className="lead">Hosted software with real strengths — Arabic and French selling, cash-on-delivery funnels, local courier and confirmation workflows, and landing-page habits built for social advertising — and real limits: a COD-funnel specialist rather than a deep commerce platform: bounded apps, SEO, customisation and multi-country depth versus Shopify or ExpandCart. We configure it well and keep domain, data, list and records yours.</p>
          </div>
          <Image
            className="ycn-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="ycn-build-intro">Ten areas we work in on YouCan. Payments, shipping, taxes and margin come first, because a beautiful store that loses money per parcel is not a business.</p>
          <div className="ycn-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="ycn-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section ycn-page ycn-navy">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>YouCan CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in local ways: missing payment methods, shipping surprises, unproofed language, delivery promises nobody believes. We measure delivered orders and margin, not clicks.</p>
          </div>
          <div className="ycn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ycn-journey-item">
                <h4 className="ycn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ycn-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ycn-conv-grid">
            {conversionCards.map((c) => (
              <article className="ycn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ycn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ycn-closing ycn-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>YouCan integrations &amp; tools</h2>
            <p className="lead">The platform bundles the local basics, so gateways, carriers, invoicing, lists and honest reporting are where the value is added.</p>
          </div>
          <div className="ycn-stack-grid">
            {stackCards.map((c) => (
              <article className="ycn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ycn-closing">Every engagement starts with an audit of payments, shipping, taxes, tracking and records — including what you could take with you if you stepped up.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our YouCan growth process</h2>
            <p className="lead">Six steps. Margin per delivered order sits at the front, because order counts that refuse, return or charge back are not growth.</p>
          </div>
          <div className="ycn-steps-grid">
            {steps.map((s) => (
              <article className="ycn-step-card" key={s.num}>
                <p className="ycn-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ycn-closing">The constraint is as often shipping, confirmation or stock as marketing. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>YouCan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — delivered, kept, profitable orders beat busy dashboards.</p>
          </div>
          <div className="ycn-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ycn-compare-row${i % 2 === 1 ? " ycn-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your YouCan agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with local payments and margin.</p>
          </div>
          <div className="ycn-why-grid">
            {whyUs.map((w, i) => (
              <article className="ycn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>YouCan results &amp; case studies</h2>
            <p className="lead">Three illustrative engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="ycn-case-grid">
            {cases.map((c) => (
              <article className="ycn-case-card" key={c.name}>
                <Image
                  className="ycn-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="ycn-case-sub">{c.sub}</p>
                <div>
                  <p className="ycn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ycn-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ycn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ycn-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="ycn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ycn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ycn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ycn-case-btns">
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
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>YouCan FAQs</h2>
            <p className="lead">Eight questions that come up in most YouCan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section ycn-page final-cta-blue ycn-cta">
        <div className="container">
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a YouCan audit. We will review traffic, payments, shipping, taxes, margins and your list, and tell you which two things to fix first — whether or not you hire us, and whether or not YouCan is still the right platform.</p>
          <div className="btn-row ycn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a YouCan audit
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
