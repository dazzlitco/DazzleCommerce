import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tray Agency | Brazilian Store Management & Growth",
  description: "Tray agency for Brazilian brands: Portuguese stores, Pix, boleto and instalments, nota fiscal integrations, frete, marketplaces and SEO — honest ceilings versus Shopify.",
  alternates: { canonical: "https://dazzlecommerce.com/tray-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/tray-agency/", siteName: "Dazzle Commerce",
    title: "Tray Agency | Brazilian Store Management & Growth", description: "Tray agency for Brazilian brands: Portuguese stores, Pix, boleto and instalments, nota fiscal integrations, frete, marketplaces and SEO — honest ceilings versus Shopify.",
  },
  twitter: {
    card: "summary_large_image", title: "Tray Agency | Brazilian Store Management & Growth", description: "Tray agency for Brazilian brands: Portuguese stores, Pix, boleto and instalments, nota fiscal integrations, frete, marketplaces and SEO — honest ceilings versus Shopify.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Tray, and who is it for?", a: "Tray is a Brazilian hosted eCommerce platform for small and mid-sized businesses, deep in local payments, frete, nota fiscal integrations and marketplace connections. It suits Brazilian brands that want local plumbing included rather than assembled app by app on a global platform." },
  { q: "How much does Tray cost in general?", a: "Generally a subscription that varies by plan, plus gateway and anti-fraud charges, ERP or invoicing tools, apps, domain and frete subsidies. Plans change, so we model total cost at your order mix — Pix share included — rather than quoting a headline price." },
  { q: "Does Tray bring me customers?", a: "No. Tray is your store; marketplaces, Google, social and WhatsApp bring discovery. The strategy is to let marketplaces introduce you and your store keep the repeat buyer." },
  { q: "Pix, card instalments or boleto?", a: "All three, priced deliberately: a Pix incentive where margin allows, instalments shown early because parcelas decide Brazilian purchases, and boleto with expiry discipline so stock is not held hostage." },
  { q: "How does nota fiscal work?", a: "Through ERP or invoicing integrations configured to your contador's position — product tax data, ICMS treatment and issuance flow set up before launch. The platform helps; compliance remains yours." },
  { q: "Can Tray sell on marketplaces too?", a: "Integrations can connect catalogue and orders to major Brazilian marketplaces, with stock discipline the hard part. We set channel roles and pricing so marketplaces feed the brand instead of eating it." },
  { q: "Tray, Loja Integrada, Nuvemshop or Shopify?", a: "Tray and Loja Integrada are Brazil specialists at different depths; Nuvemshop brings regional scale; Shopify offers the global ecosystem with more local assembly; VTEX is the enterprise step. Catalogue, ERP and ambition decide." },
  { q: "What about frete and returns?", a: "Real carrier rates by CEP, free-shipping thresholds tested against margin, and a returns process that respects consumer law and Brazil's distances. Frete is a conversion lever, not a checkout surprise." },
];

const heroStats = [
  { icon: "fa-solid fa-bolt", value: "Pix", label: "Priced to win" },
  { icon: "fa-solid fa-credit-card", value: "Parcelas", label: "Instalments" },
  { icon: "fa-solid fa-file-invoice", value: "Nota fiscal", label: "Integrated" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "Pix discount, instalments and boleto priced as one payment strategy, with fraud and chargeback costs in the maths",
  "Nota fiscal, ERP and frete wired before launch, because Brazilian back office is where stores actually break",
  "Marketplaces for discovery, Tray for margin and the customer list — channels with jobs, not duplicates",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Pix offered, not sold", body: "No discount logic, so buyers default to expensive instalments." },
  { icon: "fa-solid fa-credit-card", title: "Boleto limbo", body: "Unpaid boletos holding stock nobody releases." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A store launched as if Tray supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Nota fiscal by hand", body: "Invoices typed at midnight until the first audit or error." },
  { icon: "fa-solid fa-money-bill-wave", title: "Frete killing conversion", body: "Shipping revealed late, priced without CEP reality." },
  { icon: "fa-solid fa-file-invoice", title: "Marketplace dependence", body: "Mercado Livre and Shopee own the customer and the margin." },
  { icon: "fa-solid fa-comments", title: "Instalments hidden", body: "Parcelas buried where Brazilian shoppers never see them." },
  { icon: "fa-solid fa-store", title: "WhatsApp disconnected", body: "Sales conversations outside stock and order systems." },
  { icon: "fa-solid fa-mobile-screen", title: "Fraud and chargebacks", body: "Anti-fraud treated as optional until the first big loss." },
  { icon: "fa-solid fa-layer-group", title: "Portuguese SEO neglected", body: "Product copy copied from suppliers, invisible on Google." },
  { icon: "fa-solid fa-chart-pie", title: "Black Friday unplanned", body: "Brazil's peak met with ordinary stock and support." },
  { icon: "fa-solid fa-percent", title: "Margins never totalled", body: "Platform, gateway, frete subsidy and returns never in one number." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Tray Management", href: "/ecommerce-management/", body: "Catalogue, orders, payments, shipping and support run weekly for Brazilian small and mid-sized brands, marketplace sellers building a store, and regional retailers, documented rather than improvised." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Tray Marketing", href: "/ecommerce-marketing/", body: "Traffic you own: Google in Portuguese, Instagram, TikTok, WhatsApp, email and the marketplaces that discover you first, planned as one system because Tray brings no buyers of its own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Tray SEO", href: "/ecommerce-seo/", body: "Product, category and guide content in the language your buyers search in, within the platform's real SEO controls — and honest about those limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Search and social ads judged on delivered, kept orders and margin, never on clicks or order counts alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Tray CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment presentation, shipping clarity and checkout tested on the phones your buyers actually use." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and messaging lists you own, repeat-purchase flows and win-back, so every sale is not bought again." },
  { num: "07", icon: "fa-solid fa-code", title: "Tray Setup & Configuration", href: "/ecommerce-development/", body: "Theme, payments, shipping, taxes, tracking and integrations configured inside hosted limits, with Portuguese admin and storefront, Pix, boleto and card instalments, Brazilian gateways, frete calculation, nota fiscal integrations and marketplace connections." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, short video and copy written for Brazil, not translated supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue & Merchandising", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Products, variants and stock in one truth", "Copy and images written for local buyers", "Collections and search that find things", "Prices with fees and shipping inside them"] },
  { icon: "fa-solid fa-credit-card", title: "Payments & Checkout", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Pix with a reason to choose it, cards in instalments shoppers expect, boleto where it still earns its place, and local gateways and anti-fraud", "Checkout tested on real phones", "Failed and abandoned payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping & Support", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Correios and private carriers, frete by CEP, pickup and same-day where viable, and delivery promises that respect Brazil's size", "Dispatch and returns documented", "Support where buyers actually message"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Traffic and conversion by channel", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Social", "Ads", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Tray is your store, not a marketplace, so Google in Portuguese, Instagram, TikTok, WhatsApp, email and the marketplaces that discover you first must be built deliberately — and measured to delivered orders." },
  { labels: ["Product page", "Payments", "CRO"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Local payment presentation, honest shipping and trust signals for Brazil, tested rather than assumed." },
  { labels: ["Email", "Messaging", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Lists you own, repeat offers and service that earns the second order, because rented traffic only gets dearer." },
];

const buildItemsA = [
  "Tray setup or rebuild — plan, theme, domain, taxes and records reviewed first",
  "Payments configured for Brazil: Pix with a reason to choose it, cards in instalments shoppers expect, boleto where it still earns its place, and local gateways and anti-fraud",
  "Shipping set on reality: Correios and private carriers, frete by CEP, pickup and same-day where viable, and delivery promises that respect Brazil's size",
  "Tax and invoicing aligned to your adviser: nota fiscal issuance through the right ERP or integration, ICMS and state complexity, and records your contador actually signs off",
  "Catalogue, variants, stock and search built for phones first",
];

const buildItemsB = [
  "Analytics, ad tracking and consent connected and tested",
  "Email, messaging and customer lists in your name from day one",
  "Returns, refunds and support processes documented",
  "Marketplace and social channels integrated with one stock discipline where they fit",
  "A step-up plan ready for the ceiling: a Brazil-deep but globally bounded ecosystem: fewer apps, themes and custom-development options than Shopify, and VTEX above it for enterprise scale",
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
  { num: "01", title: "Audit", body: "Store, payments, shipping, taxes, traffic, margins and list. You keep the document, whether or not Tray is the right platform." },
  { num: "02", title: "Size the Opportunities", body: "Leaks ranked by margin per delivered order, not by fashion." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of channels and seasons, ninety days detailed." },
  { num: "04", title: "Implement", body: "Store, checkout and tracking rebuilt; we place real test orders before buyers do." },
  { num: "05", title: "Measure & Optimize", body: "Delivered orders, margin, conversion and repeat rate, monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on Tray — or migrate cleanly when the ceiling starts costing money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch properly in Brazil", fit: "Payments, shipping, taxes and catalogue right before ad spend." },
  { goal: "Fix checkout conversion", fit: "Local methods, shipping clarity and phone testing." },
  { goal: "Escape marketplace dependence", fit: "Discovery there, margin and customers in your store." },
  { goal: "Make social selling a system", fit: "Catalogue, stock and confirmation behind the content." },
  { goal: "Know your real margin", fit: "Fees, shipping, returns and ads in one number." },
  { goal: "Build repeat buyers", fit: "Lists you own and retention flows." },
  { goal: "Prepare for peak season", fit: "Stock, promises and support sized to the peak." },
  { goal: "Decide Tray or the step up", fit: "Ceilings, cost and control compared honestly." },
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
  "Payments, shipping, language and tax for Brazil, not a translated template.",
  "A storefront brings no buyers; we build the traffic plan with the store.",
  "Fees, shipping, returns and ads totalled per delivered order.",
  "Customers reachable without any platform's permission.",
  "Invoicing and records aligned to your adviser, never assumed handled.",
  "Loja Integrada and Nuvemshop are the close local rivals; Shopify and VTEX sit above — and we will say when to move.",
  "One lead for store, traffic and retention.",
  "Delivered orders, margin and repeat rate monthly.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Sao Paulo Skincare Brand", sub: "Tray — Brazil direct-to-consumer", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "Marketplace sales, neglected store, nota fiscal by hand.", services: "Rebuild, ERP integration and payment strategy.", strategy: "Pix priced to win, invoices automatic, store for repeat buyers.", execution: "Instalments shown early, frete thresholds tested, WhatsApp capture.", result: "Illustrative outcome: margin and customers coming home.", metrics: [{"value": "Pix", "label": "Incentivised"}, {"value": "Nota fiscal", "label": "Automatic"}, {"value": "Repeat", "label": "Owned"}] },
  { name: "Illustrative: The Fashion Retailer in Minas", sub: "Tray — store plus marketplaces", img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", challenge: "Stock sold twice across channels, boleto limbo, returns improvised.", services: "Channel integration, stock and CRO.", strategy: "One stock truth, channel roles and expiry discipline.", execution: "Marketplace pricing architecture and Portuguese SEO.", result: "Illustrative outcome: channels cooperating instead of colliding.", metrics: [{"value": "Stock", "label": "One truth"}, {"value": "Boleto", "label": "Disciplined"}, {"value": "Channels", "label": "Priced"}] },
  { name: "Illustrative: The Homeware Brand Before Black Friday", sub: "Tray — peak readiness", img: "/images/fsh-returns.webp", alt: "Folded clothing packed into a box ready for delivery or return", challenge: "Peak demand, ordinary stock, support and frete unplanned.", services: "Peak planning, ads and retention.", strategy: "Stock, promises and support sized to November, not July.", execution: "Pix campaigns, carrier cut-offs and list building first.", result: "Illustrative outcome: Black Friday as a plan, not a fire.", metrics: [{"value": "Peak", "label": "Planned"}, {"value": "Frete", "label": "Promised honestly"}, {"value": "List", "label": "Built first"}] },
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
    <div className="tra-card-head">
      <span className="tra-tile tra-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function TrayAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tra-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tray Agency</Pill>
              <h1>A Tray Agency for Brazilian Brands</h1>
              <p className="lead">Store build, management, SEO, marketplaces and conversion work for Tray merchants in Brazil — Pix, boleto, instalments, nota fiscal, frete and Portuguese selling handled as the local system they are, not a translated global store.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tra-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tray audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tra-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-latam.webp"
                  alt="Sao Paulo skyline and cable-stayed bridge lit up at night"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tra-hero-stats">
                {heroStats.map((s) => (
                  <div className="tra-hero-stat" key={s.label}>
                    <span className="tra-hero-stat-icon">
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
      <section className="section tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tray challenges we solve</h2>
            <p className="lead">Tray gives you the store and the local plumbing. It does not bring buyers, price your margins, confirm your orders or keep your records straight. Those are the problems we are hired for in Brazil.</p>
          </div>
          <div className="tra-prob-grid">
            {problems.map((p) => (
              <article className="tra-prob-card" key={p.title}>
                <span className="tra-tile tra-tile-orange tra-tile-lg">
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
      <section className="section section-soft tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tray services</h2>
            <p className="lead">Eight services across the store. Each links to the specialist page; this page is about how they behave when local payments, shipping and language decide the sale.</p>
          </div>
          <div className="tra-services-grid">
            {services.map((s) => (
              <article className="tra-service-card" key={s.num}>
                <p className="tra-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tra-closing">Comparing routes? See <Link href="/loja-integrada-agency/">Loja Integrada</Link>, <Link href="/tiendanube-agency/">Tiendanube (Nuvemshop)</Link> or <Link href="/shopify-agency/">Shopify</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Tray store management</h2>
            <p className="lead">Catalogue, payments, shipping, support and reporting — documented weekly work for Brazil, not improvisation in chat.</p>
          </div>
          <div className="tra-ops-grid">
            {opsCards.map((c) => (
              <article className="tra-ops-card" key={c.title}>
                <Image
                  className="tra-card-img"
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
          <p className="tra-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Tray marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. You must create the traffic, the store must convert it in the buyer's language and payment habits, and retention decides whether margin compounds.</p>
          </div>
          <div className="tra-lanes-grid">
            {lanes.map((lane) => (
              <article className="tra-lane-card" key={lane.title}>
                <Image
                  className="tra-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="tra-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="tra-lane-label-item">
                      <h4 className="tra-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right tra-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down tra-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="tra-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Tray setup &amp; configuration</h2>
            <p className="lead">Hosted software with real strengths — Portuguese admin and storefront, Pix, boleto and card instalments, Brazilian gateways, frete calculation, nota fiscal integrations and marketplace connections — and real limits: a Brazil-deep but globally bounded ecosystem: fewer apps, themes and custom-development options than Shopify, and VTEX above it for enterprise scale. We configure it well and keep domain, data, list and records yours.</p>
          </div>
          <Image
            className="tra-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="tra-build-intro">Ten areas we work in on Tray. Payments, shipping, taxes and margin come first, because a beautiful store that loses money per parcel is not a business.</p>
          <div className="tra-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="tra-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section tra-page tra-navy">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Tray CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in local ways: missing payment methods, shipping surprises, unproofed language, delivery promises nobody believes. We measure delivered orders and margin, not clicks.</p>
          </div>
          <div className="tra-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tra-journey-item">
                <h4 className="tra-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tra-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tra-conv-grid">
            {conversionCards.map((c) => (
              <article className="tra-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tra-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tra-closing tra-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Tray integrations &amp; tools</h2>
            <p className="lead">The platform bundles the local basics, so gateways, carriers, invoicing, lists and honest reporting are where the value is added.</p>
          </div>
          <div className="tra-stack-grid">
            {stackCards.map((c) => (
              <article className="tra-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tra-closing">Every engagement starts with an audit of payments, shipping, taxes, tracking and records — including what you could take with you if you stepped up.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tray growth process</h2>
            <p className="lead">Six steps. Margin per delivered order sits at the front, because order counts that refuse, return or charge back are not growth.</p>
          </div>
          <div className="tra-steps-grid">
            {steps.map((s) => (
              <article className="tra-step-card" key={s.num}>
                <p className="tra-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tra-closing">The constraint is as often shipping, confirmation or stock as marketing. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Tray services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — delivered, kept, profitable orders beat busy dashboards.</p>
          </div>
          <div className="tra-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tra-compare-row${i % 2 === 1 ? " tra-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Tray agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with local payments and margin.</p>
          </div>
          <div className="tra-why-grid">
            {whyUs.map((w, i) => (
              <article className="tra-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tray results &amp; case studies</h2>
            <p className="lead">Three illustrative engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="tra-case-grid">
            {cases.map((c) => (
              <article className="tra-case-card" key={c.name}>
                <Image
                  className="tra-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="tra-case-sub">{c.sub}</p>
                <div>
                  <p className="tra-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tra-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tra-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tra-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="tra-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tra-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tra-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tra-case-btns">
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
      <section className="section tra-page">
        <div className="container">
          <div className="tra-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tray FAQs</h2>
            <p className="lead">Eight questions that come up in most Tray conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section tra-page final-cta-blue tra-cta">
        <div className="container">
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a Tray audit. We will review traffic, payments, shipping, taxes, margins and your list, and tell you which two things to fix first — whether or not you hire us, and whether or not Tray is still the right platform.</p>
          <div className="btn-row tra-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tray audit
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
