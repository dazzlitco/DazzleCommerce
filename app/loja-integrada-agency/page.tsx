import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Loja Integrada Agency | Brazilian Small Store Growth",
  description: "Loja Integrada agency for Brazilian MEI and small brands: Pix, frete, WhatsApp demand and honest ceilings. Launch properly, graduate when ready.",
  alternates: { canonical: "https://dazzlecommerce.com/loja-integrada-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/loja-integrada-agency/", siteName: "Dazzle Commerce",
    title: "Loja Integrada Agency | Brazilian Small Store Growth", description: "Loja Integrada agency for Brazilian MEI and small brands: Pix, frete, WhatsApp demand and honest ceilings. Launch properly, graduate when ready.",
  },
  twitter: {
    card: "summary_large_image", title: "Loja Integrada Agency | Brazilian Small Store Growth", description: "Loja Integrada agency for Brazilian MEI and small brands: Pix, frete, WhatsApp demand and honest ceilings. Launch properly, graduate when ready.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "How to start a Loja Integrada store?", a: "Create the store, choose a theme, connect domain, payments and frete, load products in Portuguese and test a real Pix order. How to open a store on Loja Integrada is deliberately no-code; selling beyond friends and Instagram is the next skill." },
  { q: "What are Loja Integrada seller fees?", a: "Loja Integrada seller fees depend on plan — entry tiers are accessible — plus gateway charges, apps, domain, nota fiscal tools and freight. Verify current plans and limits; cheap software with expensive ads is not a cheap store." },
  { q: "Who can sell on Loja Integrada — what is the eligibility?", a: "Brazilian micro and small businesses, often MEI or Simples Nacional, with CNPJ and tax setup their activity requires. Regulated products need licences, and plan limits on products or visits matter as you grow." },
  { q: "When do we outgrow it?", a: "When catalogue size, ERP needs, checkout control or marketplace sync start costing orders. Tray, Nuvemshop, Shopify or eventually VTEX are the usual steps; we plan the exit before it hurts." },
  { q: "Free or cheap plan — what is the catch?", a: "Limits and presentation: domain, features, support and room to grow. We choose the smallest plan that looks like a business and takes Pix properly." },
  { q: "Can I sell from Instagram and WhatsApp too?", a: "Yes, and most beginners should — social for demand, store for payment, stock and nota fiscal. The link in bio finally leads somewhere trustworthy." },
  { q: "How do Pix, parcelas and boleto work here?", a: "Through Brazilian gateways you configure, with fees and payout timing by provider. Show parcelas early, incentivise Pix carefully, and expire boletos before stock sleeps." },
  { q: "Do I need a contador from day one?", a: "For MEI limits, nota fiscal and ICMS questions, yes — a short conversation beats a year of wrong invoices. We configure tools to their guidance." },
];

const heroStats = [
  { icon: "fa-solid fa-bolt", value: "Pix", label: "First choice" },
  { icon: "fa-solid fa-credit-card", value: "Parcelas", label: "Shown early" },
  { icon: "fa-solid fa-truck-fast", value: "Frete", label: "By CEP" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "A first store built properly: payments, frete, nota fiscal and stock right before ad money is spent",
  "Social and marketplace demand given a home you own, with WhatsApp and email lists from day one",
  "Honest ceiling advice, with data kept portable for the Tray, Nuvemshop or Shopify move when growth earns it",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "A store opened in an afternoon and left half-configured for a year." },
  { icon: "fa-solid fa-credit-card", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "No incentive, no reconciliation, instalments eating margin." },
  { icon: "fa-solid fa-bullhorn", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "A store launched as if Loja Integrada supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Shipping that loses money to the North and sales in the South-East." },
  { icon: "fa-solid fa-money-bill-wave", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Invoicing sorted only when a customer or accountant insists." },
  { icon: "fa-solid fa-file-invoice", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Identical product text, invisible on Google, unconvincing to humans." },
  { icon: "fa-solid fa-comments", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Fees rising, customer owned by someone else." },
  { icon: "fa-solid fa-store", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Orders in chat beside a store nobody updates." },
  { icon: "fa-solid fa-mobile-screen", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Sizes sold on Instagram still live on the store." },
  { icon: "fa-solid fa-layer-group", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "A store that looks like every competitor's first afternoon." },
  { icon: "fa-solid fa-chart-pie", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Every sale bought again from ads and marketplaces." },
  { icon: "fa-solid fa-percent", title: "Loja Integrada Agency | Brazilian Small Store Growth", body: "Team and catalogue needs forced into a starter tool." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Loja Integrada Setup", href: "/ecommerce-management/", body: "Plan, theme, domain, payments and frete launched without code or chaos." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "First Traffic", href: "/ecommerce-marketing/", body: "Instagram, TikTok, WhatsApp and local Google before expensive ads." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Portuguese SEO Basics", href: "/ecommerce-seo/", body: "Product names and categories shoppers type, within platform limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Small-Budget Ads", href: "/ecommerce-ppc/", body: "Tests judged on orders, killed quickly when they fail." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Mobile CRO", href: "/conversion-rate-optimization/", body: "Pix, parcelas and frete clarity on the phones your buyers own." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "WhatsApp Retention", href: "/email-retention-marketing/", body: "Broadcasts with consent, reorder and abandoned-cart recovery." },
  { num: "07", icon: "fa-solid fa-code", title: "Apps and Integrations", href: "/ecommerce-development/", body: "Nota fiscal, carriers and tracking added only when needed." },
  { num: "08", icon: "fa-solid fa-camera", title: "Phone-First Creative", href: "/ecommerce-creative-content/", body: "Honest product photos and short video you can sustain." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Simple Catalogue", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Products and variants named clearly", "Photos that show scale and colour", "Categories a neighbour understands", "Prices with fees already inside"] },
  { icon: "fa-solid fa-credit-card", title: "Getting Paid", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Pix, cards in parcelas, boleto through local gateways", "Test orders before launch", "Failed payments chased kindly"] },
  { icon: "fa-solid fa-truck-fast", title: "Sending Parcels", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Correios and carrier options by CEP, local pickup", "Packing and dispatch days stated", "Tracking sent on WhatsApp"] },
  { icon: "fa-solid fa-chart-column", title: "Knowing Numbers", img: "/images/ret-report.webp", alt: "Laptop showing a cohort retention dashboard with repeat purchase data", items: ["Profit per order in reais", "Where buyers came from", "Repeat names, not just totals"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Instagram", "TikTok", "WhatsApp", "Google"], title: "First Buyers", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Social and local search bring people; the store makes payment and stock respectable." },
  { labels: ["Product page", "Pix", "Frete"], title: "Trust", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Clear prices, delivery and a real CNPJ for shoppers who do not know you yet." },
  { labels: ["WhatsApp", "Email", "Repeat"], title: "Regulars", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Small lists, personal service and reasons to return." },
];

const buildItemsA = [
  "Plan limits checked against catalogue and ambition",
  "Theme and domain that look like a business",
  "Gateway, Pix, parcelas and boleto tested",
  "Frete by CEP and local pickup configured",
  "Products written in shoppers' Portuguese",
];

const buildItemsB = [
  "Nota fiscal tool aligned to MEI or Simples reality",
  "Analytics and pixels installed correctly",
  "WhatsApp catalogue and store in agreement",
  "Returns policy in plain language",
  "Migration path kept open from day one",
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
  { title: "Being Found", items: ["Social profiles pointing home", "Local search basics", "Marketplaces only where margin survives"] },
  { title: "Being Trusted", items: ["CNPJ, address and reviews visible", "Real photos, real sizes", "Frete before checkout"] },
  { title: "Being Paid", items: ["Pix without friction", "Parcelas displayed early", "Boleto expiry clear"] },
  { title: "Being Remembered", items: ["Tracking and thanks on WhatsApp", "Easy exchanges", "Next purchase suggested"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Payments", items: ["Local gateway", "Pix and parcelas", "Payout calendar"] },
  { icon: "fa-solid fa-truck-fast", title: "Delivery", items: ["Correios and carriers", "Pickup and motoboy locally", "Tracking messages"] },
  { icon: "fa-solid fa-file-invoice", title: "Paperwork", items: ["Nota fiscal tool", "Contador access", "Simple stock control"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["WhatsApp and email", "Social pixels", "Reviews"] },
  { icon: "fa-solid fa-chart-simple", title: "Numbers", items: ["Profit per order", "Best sellers", "Plan-limit watch"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Reality Check", body: "Product, margin, plan limits and time you actually have." },
  { num: "02", title: "Launch Small", body: "Store, payments and frete live with test orders." },
  { num: "03", title: "First Demand", body: "Social, WhatsApp and local search before big ads." },
  { num: "04", title: "Fix the Leaks", body: "Photos, frete and checkout from real buyer questions." },
  { num: "05", title: "Count Reais", body: "Profit per kept order, weekly at first." },
  { num: "06", title: "Grow or Graduate", body: "Bigger plan here, or Tray and beyond when ready." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Start selling properly", fit: "Store beyond the Instagram bio link." },
  { goal: "Look trustworthy", fit: "Domain, CNPJ, reviews and clear frete." },
  { goal: "Take Pix and parcelas", fit: "Gateway configured and tested." },
  { goal: "Stop manual chaos", fit: "Stock, nota fiscal and tracking in order." },
  { goal: "Get first traffic", fit: "Social and local search on a small budget." },
  { goal: "Keep regulars", fit: "WhatsApp service that feels personal." },
  { goal: "Avoid plan-limit surprises", fit: "Growth watched before ceilings hit." },
  { goal: "Graduate cleanly", fit: "Catalogue and customers ready to move." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Beginner Honesty", items: [] },
  { icon: "fa-solid fa-store", title: "Small Budgets Respected", items: [] },
  { icon: "fa-solid fa-percent", title: "No-Code, Not No-Strategy", items: [] },
  { icon: "fa-solid fa-envelope", title: "MEI and Simples Aware", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "WhatsApp Native", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Ceilings Named Early", items: [] },
  { icon: "fa-solid fa-people-group", title: "Teaching Included", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Reais Counted", items: [] },
];

const whyUsBodies = [
  "We will not sell enterprise process to a first store.",
  "Ads tested small and stopped when they do not pay.",
  "Easy software still needs pricing, frete and demand.",
  "Tax tools configured with your contador's guidance.",
  "Your buyers live there; your systems should meet them.",
  "Tray, Nuvemshop or Shopify when limits cost orders.",
  "You learn to run the store, not depend on us.",
  "Profit per kept order, in plain Portuguese numbers.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Curitiba Craft Seller", sub: "Loja Integrada — first real store", img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", challenge: "Instagram sales, notebook stock, Pix by screenshot.", services: "Build, payments and frete.", strategy: "A catalogue behind the content, stock in one place.", execution: "Parcelas shown early, WhatsApp capture and Portuguese product copy.", result: "Illustrative outcome: a hobby's demand with a business's system.", metrics: [{"value": "Stock", "label": "One truth"}, {"value": "Pix", "label": "Proper"}, {"value": "Copy", "label": "Original"}] },
  { name: "Illustrative: The Marketplace Beauty Seller", sub: "Loja Integrada — store beside marketplaces", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "Rising fees, no customer list, repeat buyers rented back.", services: "Store, channel pricing and retention.", strategy: "Marketplaces introduce, the store keeps.", execution: "Bundles, email capture and frete thresholds tested.", result: "Illustrative outcome: margin recovering order by order.", metrics: [{"value": "Channels", "label": "Priced"}, {"value": "List", "label": "Owned"}, {"value": "Margin", "label": "Known"}] },
  { name: "Illustrative: The Growing Fashion Label", sub: "Loja Integrada — then the step up", img: "/images/ecommerce-creative-content-product-images.webp", alt: "Studio product photography setup with white background for Amazon main image", challenge: "Catalogue and team pressing on starter limits.", services: "Audit, data cleanup and migration plan.", strategy: "Squeeze the current store, move when the ceiling costs money.", execution: "Products, customers and domain prepared to travel.", result: "Illustrative outcome: growth chosen, not forced.", metrics: [{"value": "Ceiling", "label": "Named"}, {"value": "Data", "label": "Portable"}, {"value": "Move", "label": "Planned"}] },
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
    <div className="loi-card-head">
      <span className="loi-tile loi-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function LojaIntegradaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero loi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Loja Integrada Agency</Pill>
              <h1>A Loja Integrada Agency for Brazilian SMBs</h1>
              <p className="lead">Store build, management, SEO, ads and conversion work for Loja Integrada merchants — an accessible Brazilian start with Pix, instalments, frete and nota fiscal integrations, and honest advice on when Tray, Nuvemshop or Shopify is the step up.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row loi-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Loja Integrada audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="loi-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-category-template.webp"
                  alt="Laptop showing an online store category page with product cards"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="loi-hero-stats">
                {heroStats.map((s) => (
                  <div className="loi-hero-stat" key={s.label}>
                    <span className="loi-hero-stat-icon">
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
      <section className="section loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Loja Integrada challenges we solve</h2>
            <p className="lead">Loja Integrada is Brazil's accessible front door: no code, local payments, a real store for MEI and small brands. It brings no traffic, and its ceilings arrive sooner than founders expect.</p>
          </div>
          <div className="loi-prob-grid">
            {problems.map((p) => (
              <article className="loi-prob-card" key={p.title}>
                <span className="loi-tile loi-tile-orange loi-tile-lg">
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
      <section className="section section-soft loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Loja Integrada services</h2>
            <p className="lead">Eight services sized for a first or small store — launch, trust, first buyers, then graduation when earned.</p>
          </div>
          <div className="loi-services-grid">
            {services.map((s) => (
              <article className="loi-service-card" key={s.num}>
                <p className="loi-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="loi-closing">Comparing routes? See <Link href="/tray-agency/">Tray</Link>, <Link href="/tiendanube-agency/">Tiendanube (Nuvemshop)</Link> or <Link href="/woocommerce-agency/">WooCommerce</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Loja Integrada store management</h2>
            <p className="lead">Catalogue, parcels, WhatsApp and simple numbers, run without enterprise theatre.</p>
          </div>
          <div className="loi-ops-grid">
            {opsCards.map((c) => (
              <article className="loi-ops-card" key={c.title}>
                <Image
                  className="loi-card-img"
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
          <p className="loi-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Loja Integrada marketing &amp; growth</h2>
            <p className="lead">Social creates demand, the store takes Pix and keeps stock honest, regulars return on WhatsApp.</p>
          </div>
          <div className="loi-lanes-grid">
            {lanes.map((lane) => (
              <article className="loi-lane-card" key={lane.title}>
                <Image
                  className="loi-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="loi-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="loi-lane-label-item">
                      <h4 className="loi-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right loi-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down loi-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="loi-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Loja Integrada setup &amp; configuration</h2>
            <p className="lead">No-code Portuguese selling with Pix, boleto, parcelas, frete and nota fiscal options — and real limits on customisation, integrations and scale that we name before you hit them.</p>
          </div>
          <Image
            className="loi-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="loi-build-intro">How to start a Loja Integrada store is an afternoon; Loja Integrada seller fees are modest. Demand, frete and trust are the actual project.</p>
          <div className="loi-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="loi-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section loi-page loi-navy">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Loja Integrada CRO &amp; customer experience</h2>
            <p className="lead">Unknown shops leak trust: no CNPJ visible, frete surprises, blurry photos. We fix belief before ads.</p>
          </div>
          <div className="loi-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="loi-journey-item">
                <h4 className="loi-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right loi-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="loi-conv-grid">
            {conversionCards.map((c) => (
              <article className="loi-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list loi-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="loi-closing loi-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Loja Integrada integrations &amp; tools</h2>
            <p className="lead">A gateway, carrier, invoice tool and list — small stack, correctly wired.</p>
          </div>
          <div className="loi-stack-grid">
            {stackCards.map((c) => (
              <article className="loi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="loi-closing">We audit plan limits, payments, tax tools and what you can take when you graduate.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Loja Integrada growth process</h2>
            <p className="lead">Six stages from reality check to graduation, at small-business speed.</p>
          </div>
          <div className="loi-steps-grid">
            {steps.map((s) => (
              <article className="loi-step-card" key={s.num}>
                <p className="loi-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="loi-closing">Often the constraint is time and photos, not software.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Loja Integrada services by business goal</h2>
            <p className="lead">Launch, trust, first traffic or graduation — pick this quarter's job.</p>
          </div>
          <div className="loi-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`loi-compare-row${i % 2 === 1 ? " loi-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Loja Integrada agency</h2>
            <p className="lead">Eight claims, including teaching you to run it yourself.</p>
          </div>
          <div className="loi-why-grid">
            {whyUs.map((w, i) => (
              <article className="loi-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Loja Integrada results &amp; case studies</h2>
            <p className="lead">Three illustrative small-business patterns, directional only. Full write-ups on the case studies page.</p>
          </div>
          <div className="loi-case-grid">
            {cases.map((c) => (
              <article className="loi-case-card" key={c.name}>
                <Image
                  className="loi-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="loi-case-sub">{c.sub}</p>
                <div>
                  <p className="loi-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="loi-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="loi-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="loi-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="loi-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="loi-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="loi-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row loi-case-btns">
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
      <section className="section loi-page">
        <div className="container">
          <div className="loi-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Loja Integrada FAQs</h2>
            <p className="lead">Plans, MEI, Pix and ceilings, answered. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section loi-page final-cta-blue loi-cta">
        <div className="container">
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a Loja Integrada audit. We will check plan limits, payments, frete, nota fiscal, traffic and profit per order, and tell you whether to grow here or graduate — whether or not you hire us.</p>
          <div className="btn-row loi-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Loja Integrada audit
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
