import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Loja Integrada Agency | Brazilian Store Growth",
  description: "Loja Integrada agency for Brazilian SMBs: Portuguese stores, Pix and instalments, nota fiscal integrations, frete, marketplaces and SEO — with honest platform ceilings.",
  alternates: { canonical: "https://dazzlecommerce.com/loja-integrada-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/loja-integrada-agency/", siteName: "Dazzle Commerce",
    title: "Loja Integrada Agency | Brazilian Store Growth", description: "Loja Integrada agency for Brazilian SMBs: Portuguese stores, Pix and instalments, nota fiscal integrations, frete, marketplaces and SEO — with honest platform ceilings.",
  },
  twitter: {
    card: "summary_large_image", title: "Loja Integrada Agency | Brazilian Store Growth", description: "Loja Integrada agency for Brazilian SMBs: Portuguese stores, Pix and instalments, nota fiscal integrations, frete, marketplaces and SEO — with honest platform ceilings.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Loja Integrada, and who is it for?", a: "Loja Integrada is a Brazilian hosted store builder aimed at micro and small businesses, with Portuguese tooling, local payments, frete and integrations at accessible cost. It suits a first real store for social and marketplace sellers; complex catalogues will feel its limits." },
  { q: "How much does Loja Integrada cost in general?", a: "Generally entry plans at low or no subscription with paid tiers as you grow, plus gateway fees, apps, domain, invoicing tools and frete costs. Cheap platform, real business costs — we model the total, and check current plans before recommending." },
  { q: "Does Loja Integrada bring me customers?", a: "No. Your Instagram, TikTok, WhatsApp, marketplaces and Google presence bring buyers. The store's job is to convert them and keep the customer relationship." },
  { q: "Which payments should a Brazilian SMB offer?", a: "Pix prominently, cards in instalments with parcelas shown on the product page, and boleto only with expiry discipline. Gateway fees compared, not assumed." },
  { q: "How do nota fiscal and taxes work?", a: "Depending on your registration — MEI or company — invoicing runs through integrations or your contador's process. We configure product and tax data properly and never pretend a store builder made you compliant." },
  { q: "Can I keep selling on marketplaces?", a: "Yes, and most SMBs should: marketplaces for discovery, your store for margin, bundles and repeat buyers, with one stock discipline across both." },
  { q: "Loja Integrada, Tray, Nuvemshop or Shopify?", a: "Loja Integrada to start accessibly in Brazil; Tray or Nuvemshop for deeper local operations; Shopify for the global ecosystem at higher cost and assembly. Starting simple on purpose is a strategy, if data stays portable." },
  { q: "What happens when I outgrow it?", a: "We migrate domain, products, customers and list to the next platform once, properly, with redirects where possible. Outgrowing a starter store is the plan working." },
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
  { icon: "fa-solid fa-language", title: "Free start, unfinished store", body: "A store opened in an afternoon and left half-configured for a year." },
  { icon: "fa-solid fa-credit-card", title: "Pix without strategy", body: "No incentive, no reconciliation, instalments eating margin." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A store launched as if Loja Integrada supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Frete guessed", body: "Shipping that loses money to the North and sales in the South-East." },
  { icon: "fa-solid fa-money-bill-wave", title: "Nota fiscal postponed", body: "Invoicing sorted only when a customer or accountant insists." },
  { icon: "fa-solid fa-file-invoice", title: "Supplier copy everywhere", body: "Identical product text, invisible on Google, unconvincing to humans." },
  { icon: "fa-solid fa-comments", title: "Marketplace dependence", body: "Fees rising, customer owned by someone else." },
  { icon: "fa-solid fa-store", title: "WhatsApp chaos", body: "Orders in chat beside a store nobody updates." },
  { icon: "fa-solid fa-mobile-screen", title: "Stock in a notebook", body: "Sizes sold on Instagram still live on the store." },
  { icon: "fa-solid fa-layer-group", title: "Themes left default", body: "A store that looks like every competitor's first afternoon." },
  { icon: "fa-solid fa-chart-pie", title: "No list, no repeat", body: "Every sale bought again from ads and marketplaces." },
  { icon: "fa-solid fa-percent", title: "Ceiling hit silently", body: "Team and catalogue needs forced into a starter tool." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Loja Integrada Management", href: "/ecommerce-management/", body: "Catalogue, orders, payments, shipping and support run weekly for Brazilian micro and small businesses, social and marketplace sellers opening a first real store, documented rather than improvised." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Loja Integrada Marketing", href: "/ecommerce-marketing/", body: "Traffic you own: Instagram, TikTok, WhatsApp, Google in Portuguese and marketplaces — traffic you create, because a store is not a marketplace, planned as one system because Loja Integrada brings no buyers of its own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Loja Integrada SEO", href: "/ecommerce-seo/", body: "Product, category and guide content in the language your buyers search in, within the platform's real SEO controls — and honest about those limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Search and social ads judged on delivered, kept orders and margin, never on clicks or order counts alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Loja Integrada CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment presentation, shipping clarity and checkout tested on the phones your buyers actually use." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and messaging lists you own, repeat-purchase flows and win-back, so every sale is not bought again." },
  { num: "07", icon: "fa-solid fa-code", title: "Loja Integrada Setup & Configuration", href: "/ecommerce-development/", body: "Theme, payments, shipping, taxes, tracking and integrations configured inside hosted limits, with Portuguese no-code selling, Pix, boleto and instalments through Brazilian gateways, frete options, nota fiscal and marketplace integrations at SMB scale." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, short video and copy written for Brazil, not translated supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue & Merchandising", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Products, variants and stock in one truth", "Copy and images written for local buyers", "Collections and search that find things", "Prices with fees and shipping inside them"] },
  { icon: "fa-solid fa-credit-card", title: "Payments & Checkout", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Pix first, card instalments shown early, boleto with discipline, and local gateways whose fees you have actually compared", "Checkout tested on real phones", "Failed and abandoned payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping & Support", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Correios and carrier options, frete by CEP, pickup where it helps, and promises a small team can keep", "Dispatch and returns documented", "Support where buyers actually message"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ret-report.webp", alt: "Laptop showing a cohort retention dashboard with repeat purchase data", items: ["Margin per delivered order", "Traffic and conversion by channel", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Social", "Ads", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Loja Integrada is your store, not a marketplace, so Instagram, TikTok, WhatsApp, Google in Portuguese and marketplaces — traffic you create, because a store is not a marketplace must be built deliberately — and measured to delivered orders." },
  { labels: ["Product page", "Payments", "CRO"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Local payment presentation, honest shipping and trust signals for Brazil, tested rather than assumed." },
  { labels: ["Email", "Messaging", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Lists you own, repeat offers and service that earns the second order, because rented traffic only gets dearer." },
];

const buildItemsA = [
  "Loja Integrada setup or rebuild — plan, theme, domain, taxes and records reviewed first",
  "Payments configured for Brazil: Pix first, card instalments shown early, boleto with discipline, and local gateways whose fees you have actually compared",
  "Shipping set on reality: Correios and carrier options, frete by CEP, pickup where it helps, and promises a small team can keep",
  "Tax and invoicing aligned to your adviser: MEI or company registration as it applies, nota fiscal through the right integration, and records your contador approves",
  "Catalogue, variants, stock and search built for phones first",
];

const buildItemsB = [
  "Analytics, ad tracking and consent connected and tested",
  "Email, messaging and customer lists in your name from day one",
  "Returns, refunds and support processes documented",
  "Marketplace and social channels integrated with one stock discipline where they fit",
  "A step-up plan ready for the ceiling: deliberate accessibility: bounded design, apps, automation and customisation versus Tray, Nuvemshop or Shopify as catalogue and team grow",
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
  { num: "01", title: "Audit", body: "Store, payments, shipping, taxes, traffic, margins and list. You keep the document, whether or not Loja Integrada is the right platform." },
  { num: "02", title: "Size the Opportunities", body: "Leaks ranked by margin per delivered order, not by fashion." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of channels and seasons, ninety days detailed." },
  { num: "04", title: "Implement", body: "Store, checkout and tracking rebuilt; we place real test orders before buyers do." },
  { num: "05", title: "Measure & Optimize", body: "Delivered orders, margin, conversion and repeat rate, monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on Loja Integrada — or migrate cleanly when the ceiling starts costing money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch properly in Brazil", fit: "Payments, shipping, taxes and catalogue right before ad spend." },
  { goal: "Fix checkout conversion", fit: "Local methods, shipping clarity and phone testing." },
  { goal: "Escape marketplace dependence", fit: "Discovery there, margin and customers in your store." },
  { goal: "Make social selling a system", fit: "Catalogue, stock and confirmation behind the content." },
  { goal: "Know your real margin", fit: "Fees, shipping, returns and ads in one number." },
  { goal: "Build repeat buyers", fit: "Lists you own and retention flows." },
  { goal: "Prepare for peak season", fit: "Stock, promises and support sized to the peak." },
  { goal: "Decide Loja Integrada or the step up", fit: "Ceilings, cost and control compared honestly." },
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
  "Tray and Nuvemshop are the natural steps up; Shopify is the global ceiling — and we will say when to move.",
  "One lead for store, traffic and retention.",
  "Delivered orders, margin and repeat rate monthly.",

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
            <p className="lead">Loja Integrada gives you the store and the local plumbing. It does not bring buyers, price your margins, confirm your orders or keep your records straight. Those are the problems we are hired for in Brazil.</p>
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
            <p className="lead">Eight services across the store. Each links to the specialist page; this page is about how they behave when local payments, shipping and language decide the sale.</p>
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
            <p className="lead">Catalogue, payments, shipping, support and reporting — documented weekly work for Brazil, not improvisation in chat.</p>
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
            <p className="lead">Three lanes, three outcomes. You must create the traffic, the store must convert it in the buyer's language and payment habits, and retention decides whether margin compounds.</p>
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
            <p className="lead">Hosted software with real strengths — Portuguese no-code selling, Pix, boleto and instalments through Brazilian gateways, frete options, nota fiscal and marketplace integrations at SMB scale — and real limits: deliberate accessibility: bounded design, apps, automation and customisation versus Tray, Nuvemshop or Shopify as catalogue and team grow. We configure it well and keep domain, data, list and records yours.</p>
          </div>
          <Image
            className="loi-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="loi-build-intro">Ten areas we work in on Loja Integrada. Payments, shipping, taxes and margin come first, because a beautiful store that loses money per parcel is not a business.</p>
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
            <p className="lead">Every step leaks in local ways: missing payment methods, shipping surprises, unproofed language, delivery promises nobody believes. We measure delivered orders and margin, not clicks.</p>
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
            <p className="lead">The platform bundles the local basics, so gateways, carriers, invoicing, lists and honest reporting are where the value is added.</p>
          </div>
          <div className="loi-stack-grid">
            {stackCards.map((c) => (
              <article className="loi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="loi-closing">Every engagement starts with an audit of payments, shipping, taxes, tracking and records — including what you could take with you if you stepped up.</p>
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
            <p className="lead">Six steps. Margin per delivered order sits at the front, because order counts that refuse, return or charge back are not growth.</p>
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
          <p className="loi-closing">The constraint is as often shipping, confirmation or stock as marketing. The audit treats them as one system.</p>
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
            <p className="lead">Start from the outcome you need this quarter — delivered, kept, profitable orders beat busy dashboards.</p>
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
            <p className="lead">Eight reasons you can check rather than take on trust, starting with local payments and margin.</p>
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
            <p className="lead">Three illustrative engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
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
            <p className="lead">Eight questions that come up in most Loja Integrada conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section loi-page final-cta-blue loi-cta">
        <div className="container">
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a Loja Integrada audit. We will review traffic, payments, shipping, taxes, margins and your list, and tell you which two things to fix first — whether or not you hire us, and whether or not Loja Integrada is still the right platform.</p>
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
