import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tray Agency | Brazilian Store Management and Growth",
  description: "Tray agency for established Brazilian brands: ERP, nota fiscal, Pix, marketplaces and delivered margin. Audit the plumbing before Black Friday.",
  alternates: { canonical: "https://dazzlecommerce.com/tray-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/tray-agency/", siteName: "Dazzle Commerce",
    title: "Tray Agency | Brazilian Store Management and Growth", description: "Tray agency for established Brazilian brands: ERP, nota fiscal, Pix, marketplaces and delivered margin. Audit the plumbing before Black Friday.",
  },
  twitter: {
    card: "summary_large_image", title: "Tray Agency | Brazilian Store Management and Growth", description: "Tray agency for established Brazilian brands: ERP, nota fiscal, Pix, marketplaces and delivered margin. Audit the plumbing before Black Friday.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "How to start a Tray store in Brazil?", a: "Choose a plan, connect CNPJ, domain, gateway, ERP, nota fiscal and frete, then load Portuguese catalogue data and place test orders. How to open a store on Tray is straightforward; making Pix, stock and invoices agree is the launch." },
  { q: "What are Tray seller fees and total costs?", a: "Tray seller fees are mainly subscription by plan plus gateway and anti-fraud charges, ERP, apps, domain and freight subsidies. Check current plans; we model Pix share, instalment cost and chargebacks per delivered order." },
  { q: "Who can sell on Tray — what is the eligibility?", a: "Brazilian businesses, from MEI upward where their activity and tax regime allow, with CNPJ, nota fiscal capability and licences for regulated goods. Your contador confirms regime and ICMS treatment before launch." },
  { q: "Tray, Loja Integrada, Nuvemshop or Shopify?", a: "Tray suits established Brazilian SMBs wanting local integrations and marketplace connections; Loja Integrada is the accessible start; Nuvemshop brings regional scale; Shopify global apps with more local assembly; VTEX sits enterprise-side." },
  { q: "Pix discount or parcelas?", a: "Both, priced: Pix incentive where margin allows, instalments displayed early because parcelas decide Brazilian purchases, boleto with expiry discipline so stock returns to sale." },
  { q: "How does nota fiscal flow?", a: "Through ERP integrations configured to your contador's position — product tax data, ICMS and issuance automated. Tray connects the pipes; compliance remains your CNPJ's." },
  { q: "Can Tray run marketplaces too?", a: "Integrations can sync catalogue and orders with major Brazilian marketplaces. Stock discipline and channel pricing decide whether that is growth or self-competition." },
  { q: "What breaks first at Black Friday?", a: "Stock sync, carrier cut-offs, support and fraud review — rarely the storefront. We size all four in winter, not November." },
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
  { icon: "fa-solid fa-language", title: "Tray Agency | Brazilian Store Management and Growth", body: "No discount logic, so buyers default to expensive instalments." },
  { icon: "fa-solid fa-credit-card", title: "Tray Agency | Brazilian Store Management and Growth", body: "Unpaid boletos holding stock nobody releases." },
  { icon: "fa-solid fa-bullhorn", title: "Tray Agency | Brazilian Store Management and Growth", body: "A store launched as if Tray supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Tray Agency | Brazilian Store Management and Growth", body: "Invoices typed at midnight until the first audit or error." },
  { icon: "fa-solid fa-money-bill-wave", title: "Tray Agency | Brazilian Store Management and Growth", body: "Shipping revealed late, priced without CEP reality." },
  { icon: "fa-solid fa-file-invoice", title: "Tray Agency | Brazilian Store Management and Growth", body: "Mercado Livre and Shopee own the customer and the margin." },
  { icon: "fa-solid fa-comments", title: "Tray Agency | Brazilian Store Management and Growth", body: "Parcelas buried where Brazilian shoppers never see them." },
  { icon: "fa-solid fa-store", title: "Tray Agency | Brazilian Store Management and Growth", body: "Sales conversations outside stock and order systems." },
  { icon: "fa-solid fa-mobile-screen", title: "Tray Agency | Brazilian Store Management and Growth", body: "Anti-fraud treated as optional until the first big loss." },
  { icon: "fa-solid fa-layer-group", title: "Tray Agency | Brazilian Store Management and Growth", body: "Product copy copied from suppliers, invisible on Google." },
  { icon: "fa-solid fa-chart-pie", title: "Tray Agency | Brazilian Store Management and Growth", body: "Brazil's peak met with ordinary stock and support." },
  { icon: "fa-solid fa-percent", title: "Tray Agency | Brazilian Store Management and Growth", body: "Platform, gateway, frete subsidy and returns never in one number." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Tray Store Management", href: "/ecommerce-management/", body: "Catalogue, orders, ERP and marketplace sync run weekly for established Brazilian brands." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Tray Marketing", href: "/ecommerce-marketing/", body: "Google in Portuguese, Instagram, TikTok, WhatsApp and marketplaces with distinct jobs." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Tray SEO", href: "/ecommerce-seo/", body: "Category, product and guide content within Tray's real controls, limits stated." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Paid Media", href: "/ecommerce-ppc/", body: "Search and social judged on delivered, kept orders after chargebacks." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Tray CRO", href: "/conversion-rate-optimization/", body: "Pix and parcelas presentation, frete clarity and mobile checkout testing." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email and WhatsApp Retention", href: "/email-retention-marketing/", body: "Lists you own, replenishment and win-back in Portuguese." },
  { num: "07", icon: "fa-solid fa-code", title: "Tray Configuration and Integrations", href: "/ecommerce-development/", body: "Gateways, ERP, nota fiscal, carriers, tracking and marketplaces wired properly." },
  { num: "08", icon: "fa-solid fa-camera", title: "Brazilian Creative", href: "/ecommerce-creative-content/", body: "Photography, short video and copy written here, not supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue and ERP", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Products, variants and stock in one truth", "Tax data ready for nota fiscal", "Collections shoppers recognise", "Prices with gateway and frete inside"] },
  { icon: "fa-solid fa-credit-card", title: "Payments", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Pix incentive, parcelas, boleto expiry, anti-fraud", "Checkout tested on mid-range phones", "Abandoned Pix and boleto followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Frete and Support", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Correios and private carriers by CEP, pickup where viable", "Dispatch and returns documented", "WhatsApp support with order context"] },
  { icon: "fa-solid fa-chart-column", title: "Ledger", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Channel profit, marketplace included", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Google", "Social", "Marketplaces", "WhatsApp"], title: "Demand", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Tray brings no buyers, so Portuguese search, feeds and marketplaces introduce you while the store keeps margin." },
  { labels: ["Product page", "Pix", "Parcelas"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Payment presentation and frete honesty for shoppers comparing on phones." },
  { labels: ["Email", "WhatsApp", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Owned lists and service that earns order two without renting it." },
];

const buildItemsA = [
  "Plan, theme, domain and tax regime reviewed first",
  "Gateway, Pix, parcelas, boleto and anti-fraud configured",
  "Frete by CEP with Correios and private carriers",
  "ERP and nota fiscal aligned to your contador",
  "Catalogue and variants built mobile-first",
];

const buildItemsB = [
  "Analytics, pixels and consent tested with real orders",
  "Email and WhatsApp lists in your name",
  "Returns and chargeback routines documented",
  "Marketplace sync with stock discipline",
  "Step-up plan for Shopify or VTEX ceilings",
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
  { title: "Discovery", items: ["Portuguese search and social", "Marketplaces used, not obeyed", "List built from day one"] },
  { title: "Product Page", items: ["Pix price and parcelas early", "Frete estimate before cart", "Reviews and warranty clear"] },
  { title: "Checkout", items: ["Methods Brazilians actually use", "Boleto expiry explained", "Phones tested, data plans respected"] },
  { title: "After Sale", items: ["Tracking in WhatsApp", "Returns without a fight", "Repeat purchase invited"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Payments", items: ["Gateways and anti-fraud", "Chargeback discipline", "Payout reconciliation"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping", items: ["Carrier tables by CEP", "Labels and dispatch", "Returns tracking"] },
  { icon: "fa-solid fa-file-invoice", title: "Back Office", items: ["ERP and nota fiscal", "ICMS with your contador", "Stock across channels"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email and WhatsApp", "Ads and tracking", "Reviews and loyalty"] },
  { icon: "fa-solid fa-chart-simple", title: "Data", items: ["Delivered margin", "Cohorts by channel", "Backups you own"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, ERP, payments, frete, tax and margins together." },
  { num: "02", title: "Rank Leaks", body: "By reais per delivered order, not fashion." },
  { num: "03", title: "Brazilian Year", body: "Carnival, Dia das Mães, Dia dos Namorados, Black Friday mapped." },
  { num: "04", title: "Rebuild", body: "Checkout, sync and tracking tested with real orders." },
  { num: "05", title: "Measure", body: "Kept orders, margin and repeat rate monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on Tray or migrate when ceilings cost money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Leave marketplace dependence", fit: "Discovery there, margin and list at home." },
  { goal: "Automate nota fiscal", fit: "ERP flow your contador signs off." },
  { goal: "Fix Pix and parcelas", fit: "Payment strategy, not payment options." },
  { goal: "Survive Black Friday", fit: "Stock, fraud, carriers and support sized." },
  { goal: "Sell beyond the Southeast", fit: "Frete and prazo honest by CEP." },
  { goal: "Know real margin", fit: "Fees, freight, returns and ads together." },
  { goal: "Build repeat buyers", fit: "WhatsApp and email you own." },
  { goal: "Decide Tray or step up", fit: "Ceilings compared with Shopify and VTEX." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Brazilian Plumbing Fluency", items: [] },
  { icon: "fa-solid fa-store", title: "ERP Before Ads", items: [] },
  { icon: "fa-solid fa-percent", title: "Pix Economics", items: [] },
  { icon: "fa-solid fa-envelope", title: "Marketplace Discipline", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Contador Friendly", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Ceilings", items: [] },
  { icon: "fa-solid fa-people-group", title: "One Owner", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Delivered Reporting", items: [] },
];

const whyUsBodies = [
  "Gateways, frete, nota fiscal and ICMS are our home ground.",
  "A broken sync wastes media faster than bad creative.",
  "Discount, instalments and fraud modelled as one decision.",
  "Channels get jobs and prices, not identical catalogues.",
  "Tax setup done with your adviser, never around them.",
  "Loja Integrada, Nuvemshop, Shopify and VTEX compared openly.",
  "Store, traffic and retention under one lead.",
  "Kept orders and reais, monthly.",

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
            <p className="lead">Tray suits Brazilian brands past the first store: ERP, marketplaces, nota fiscal and real order volume. It still brings no buyers and forgives no stock sync errors.</p>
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
            <p className="lead">Eight services for an established operation — integrations and margin first, decoration later.</p>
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
            <p className="lead">Catalogue, ERP, marketplaces, support and ledger, documented weekly.</p>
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
            <p className="lead">Marketplaces introduce, Tray converts and keeps. That division of labour is the strategy.</p>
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
            <p className="lead">Hosted and Brazil-deep: Portuguese admin, Pix, boleto, parcelas, frete, nota fiscal integrations and marketplace connections — bounded globally, with fewer apps and custom options than Shopify.</p>
          </div>
          <Image
            className="tra-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="tra-build-intro">How to start a Tray store properly is back-office work. Tray seller fees are visible; manual invoices and stock errors are the expensive subscription.</p>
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
            <p className="lead">Leaks are local: frete surprises, hidden parcelas, boleto limbo, fraud review. We measure kept orders.</p>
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
            <p className="lead">Gateways, ERP, carriers and lists are where Tray engagements earn their fee.</p>
          </div>
          <div className="tra-stack-grid">
            {stackCards.map((c) => (
              <article className="tra-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tra-closing">We audit sync, tax, tracking and records, including what migrates if you step up.</p>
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
            <p className="lead">Six stages with delivered margin at the front.</p>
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
          <p className="tra-closing">The constraint is often ERP or freight, not traffic.</p>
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
            <p className="lead">Marketplace escape, automation, Black Friday or margin — choose the constraint.</p>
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
            <p className="lead">Eight claims testable in one payout cycle.</p>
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
            <p className="lead">Three illustrative Brazilian patterns, directional only, no invented statistics. Full write-ups on the case studies page.</p>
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
            <p className="lead">Plans, CNPJ, nota fiscal and Pix, answered. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section tra-page final-cta-blue tra-cta">
        <div className="container">
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a Tray audit. We will review ERP sync, payments, frete, tax, marketplaces and delivered margin, and say what to fix first — or whether Shopify or VTEX is now the honest answer.</p>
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
