import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shopier Agency | Turkish Social Selling & Growth",
  description: "Shopier agency for Turkish social sellers: link-in-bio shops, card payments, cargo, KDV and invoicing honesty, Instagram selling — and when to step up to a full store.",
  alternates: { canonical: "https://dazzlecommerce.com/shopier-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/shopier-agency/", siteName: "Dazzle Commerce",
    title: "Shopier Agency | Turkish Social Selling & Growth", description: "Shopier agency for Turkish social sellers: link-in-bio shops, card payments, cargo, KDV and invoicing honesty, Instagram selling — and when to step up to a full store.",
  },
  twitter: {
    card: "summary_large_image", title: "Shopier Agency | Turkish Social Selling & Growth", description: "Shopier agency for Turkish social sellers: link-in-bio shops, card payments, cargo, KDV and invoicing honesty, Instagram selling — and when to step up to a full store.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Shopier, and who is it for?", a: "Shopier is a Turkish social-selling platform that gives Instagram sellers, boutiques and makers a link-in-bio shop with card payments and instalments, without building a full store or contracting your own gateway. It is a checkout for demand you already create, not a marketplace." },
  { q: "How much does Shopier cost in general?", a: "Generally commission-based on sales rather than a heavy subscription, with payment, cargo and tax costs on top; rates and terms change, so we check current conditions and price products on net payout, not sticker price." },
  { q: "Does Shopier bring me customers?", a: "No. Your Instagram, TikTok and reputation bring buyers; Shopier lets them pay by card instead of bank-transfer screenshots. Traffic remains your job, which is why content and ads sit inside our work." },
  { q: "Do I need a company, KDV and invoices?", a: "Your obligations depend on your situation, but selling regularly is a business in Turkey: registration, KDV and invoicing need your accountant's position. We set the shop up to match it and never advise invisibility." },
  { q: "How do cargo and returns work?", a: "With Turkish cargo options, shipping charges shown before checkout, dispatch times you can keep, and a returns process that respects consumer law. Clear kargo pricing converts better than surprises." },
  { q: "Shopier or a marketplace like Trendyol?", a: "Different games: marketplaces bring traffic and take fees, rules and the customer; Shopier keeps your following yours and brings no traffic. Many sellers run both, with prices and catalogue set deliberately per channel." },
  { q: "When should I move to a full store?", a: "When catalogue, SEO, data, team or brand control start costing money — to WooCommerce, Shopify or a Turkish platform. We keep products, customers and list portable so the move is a graduation, not a restart." },
  { q: "Can ads work with a Shopier link?", a: "Yes, within tracking limits: strong creative, tight audiences and a tidy shop convert; deep attribution and retargeting are where a full store earns its keep. We spend accordingly and say where the ceiling is." },
];

const heroStats = [
  { icon: "fa-solid fa-link", value: "Link in bio", label: "Card checkout" },
  { icon: "fa-solid fa-credit-card", value: "Taksit", label: "Instalments" },
  { icon: "fa-solid fa-truck-fast", value: "Kargo", label: "Clear charges" },
  { icon: "fa-solid fa-store", value: "Your following", label: "Your traffic" },
];

const heroChecks = [
  "Commission, payout timing, cargo and KDV in the price before the first story sells anything",
  "Instagram demand given a real checkout: stock, sizes and dispatch discipline instead of direct-message chaos",
  "Honest scope: Shopier is a brilliant link and a bounded store, with the step-up plan ready when brand demands it",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Direct-message selling", body: "Prices by chat, IBAN screenshots, stock in someone's head." },
  { icon: "fa-solid fa-credit-card", title: "Commission unpriced", body: "Platform and payment costs discovered in the payout." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A shop link launched as if Shopier supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Cargo charges as surprise", body: "Shipping revealed late, orders abandoned or refused." },
  { icon: "fa-solid fa-money-bill-wave", title: "KDV and invoices ignored", body: "Income treated as invisible until it very much is not." },
  { icon: "fa-solid fa-file-invoice", title: "Sizes sold twice", body: "Stories selling stock the link already sold." },
  { icon: "fa-solid fa-comments", title: "No customer list", body: "Followers rented from Instagram, buyers recorded nowhere." },
  { icon: "fa-solid fa-store", title: "Returns improvised", body: "Consumer rights negotiated angrily in direct messages." },
  { icon: "fa-solid fa-mobile-screen", title: "Catalogue as camera roll", body: "Products without sizes, materials or delivery promises." },
  { icon: "fa-solid fa-layer-group", title: "Instalments unexplained", body: "Taksit available, never mentioned where it would convert." },
  { icon: "fa-solid fa-chart-pie", title: "Brand trapped in a link", body: "No SEO, no domain, no store to grow into." },
  { icon: "fa-solid fa-percent", title: "Payout timing unplanned", body: "Stock bought before the money actually arrives." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Shopier Management", href: "/ecommerce-management/", body: "Catalogue, orders, payments, shipping and support run weekly for Turkish Instagram sellers, boutiques, makers and small brands selling through social media, documented rather than improvised." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Shopier Marketing", href: "/ecommerce-marketing/", body: "Traffic you own: Instagram above all, plus TikTok, WhatsApp and your own following, because Shopier is a checkout, not a marketplace, planned as one system because Shopier brings no buyers of its own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Shopier SEO", href: "/ecommerce-seo/", body: "Product, category and guide content in the language your buyers search in, within the platform's real SEO controls — and honest about those limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Search and social ads judged on delivered, kept orders and margin, never on clicks or order counts alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Shopier CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment presentation, shipping clarity and checkout tested on the phones your buyers actually use." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and messaging lists you own, repeat-purchase flows and win-back, so every sale is not bought again." },
  { num: "07", icon: "fa-solid fa-code", title: "Shopier Setup & Configuration", href: "/ecommerce-development/", body: "Theme, payments, shipping, taxes, tracking and integrations configured inside hosted limits, with Turkish-language link-in-bio selling, card payments and instalments without your own gateway, cargo options, and workflows built for Instagram demand." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, short video and copy written for Turkey, not translated supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue & Merchandising", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Products, variants and stock in one truth", "Copy and images written for local buyers", "Collections and search that find things", "Prices with fees and shipping inside them"] },
  { icon: "fa-solid fa-credit-card", title: "Payments & Checkout", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Cards and instalments through Shopier's payment system, with commission and payout timing understood before pricing", "Checkout tested on real phones", "Failed and abandoned payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping & Support", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Turkish cargo companies, shipping charges buyers see clearly, dispatch discipline and returns that respect consumer law", "Dispatch and returns documented", "Support where buyers actually message"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Traffic and conversion by channel", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Social", "Ads", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Shopier is your shop, not a marketplace, so Instagram above all, plus TikTok, WhatsApp and your own following, because Shopier is a checkout, not a marketplace must be built deliberately — and measured to delivered orders." },
  { labels: ["Product page", "Payments", "CRO"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Local payment presentation, honest shipping and trust signals for Turkey, tested rather than assumed." },
  { labels: ["Email", "Messaging", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Lists you own, repeat offers and service that earns the second order, because rented traffic only gets dearer." },
];

const buildItemsA = [
  "Shopier setup or rebuild — plan, theme, domain, taxes and records reviewed first",
  "Payments configured for Turkey: cards and instalments through Shopier's payment system, with commission and payout timing understood before pricing",
  "Shipping set on reality: Turkish cargo companies, shipping charges buyers see clearly, dispatch discipline and returns that respect consumer law",
  "Tax and invoicing aligned to your adviser: KDV, invoicing and business registration as they apply to you — a payment link does not make income invisible",
  "Catalogue, variants, stock and search built for phones first",
];

const buildItemsB = [
  "Analytics, ad tracking and consent connected and tested",
  "Email, messaging and customer lists in your name from day one",
  "Returns, refunds and support processes documented",
  "Marketplace and social channels integrated with one stock discipline where they fit",
  "A step-up plan ready for the ceiling: a selling link, not a full store: bounded catalogue, SEO, design, apps, data and brand control versus ikas-style local platforms, WooCommerce or Shopify",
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
  { num: "01", title: "Audit", body: "Store, payments, shipping, taxes, traffic, margins and list. You keep the document, whether or not Shopier is the right platform." },
  { num: "02", title: "Size the Opportunities", body: "Leaks ranked by margin per delivered order, not by fashion." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of channels and seasons, ninety days detailed." },
  { num: "04", title: "Implement", body: "Store, checkout and tracking rebuilt; we place real test orders before buyers do." },
  { num: "05", title: "Measure & Optimize", body: "Delivered orders, margin, conversion and repeat rate, monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on Shopier — or migrate cleanly when the ceiling starts costing money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch properly in Turkey", fit: "Payments, shipping, taxes and catalogue right before ad spend." },
  { goal: "Fix checkout conversion", fit: "Local methods, shipping clarity and phone testing." },
  { goal: "Escape marketplace dependence", fit: "Discovery there, margin and customers in your store." },
  { goal: "Make social selling a system", fit: "Catalogue, stock and confirmation behind the content." },
  { goal: "Know your real margin", fit: "Fees, shipping, returns and ads in one number." },
  { goal: "Build repeat buyers", fit: "Lists you own and retention flows." },
  { goal: "Prepare for peak season", fit: "Stock, promises and support sized to the peak." },
  { goal: "Decide Shopier or the step up", fit: "Ceilings, cost and control compared honestly." },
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
  "Payments, shipping, language and tax for Turkey, not a translated template.",
  "A storefront brings no buyers; we build the traffic plan with the store.",
  "Fees, shipping, returns and ads totalled per delivered order.",
  "Customers reachable without any platform's permission.",
  "Invoicing and records aligned to your adviser, never assumed handled.",
  "WooCommerce and Shopify are the full-store steps; marketplaces are a different game entirely — and we will say when to move.",
  "One lead for store, traffic and retention.",
  "Delivered orders, margin and repeat rate monthly.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Istanbul Boutique", sub: "Shopier — Instagram to checkout", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "Direct-message orders, IBAN screenshots, sizes sold twice.", services: "Shop setup, stock and content.", strategy: "A real link behind stories that already sold.", execution: "Taksit mentioned, kargo clear, dispatch discipline.", result: "Illustrative outcome: the following finally meeting a checkout.", metrics: [{"value": "Checkout", "label": "Real"}, {"value": "Stock", "label": "One truth"}, {"value": "Kargo", "label": "Clear"}] },
  { name: "Illustrative: The Anatolian Maker", sub: "Shopier — handmade social selling", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "Beautiful products, commission unpriced, KDV unconsidered.", services: "Pricing, invoicing setup and ads.", strategy: "Net-payout pricing and an accountant-approved structure.", execution: "Catalogue copy with materials and delivery promises.", result: "Illustrative outcome: craft priced like a business.", metrics: [{"value": "Pricing", "label": "Net first"}, {"value": "KDV", "label": "Handled"}, {"value": "Catalogue", "label": "Clear"}] },
  { name: "Illustrative: The Label Outgrowing Its Link", sub: "Shopier — then the full store", img: "/images/fsh-merchandising.webp", alt: "Folded shirt, wallet, glasses and accessories arranged as a flat lay", challenge: "Brand demand, no SEO, no domain, data trapped.", services: "Audit, list building and migration plan.", strategy: "Keep the link selling while the store is built properly.", execution: "Customers and products prepared to travel.", result: "Illustrative outcome: graduation without losing the following.", metrics: [{"value": "List", "label": "Owned"}, {"value": "Store", "label": "Planned"}, {"value": "Move", "label": "Clean"}] },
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
    <div className="sop-card-head">
      <span className="sop-tile sop-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ShopierAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sop-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shopier Agency</Pill>
              <h1>A Shopier Agency for Turkish Social Sellers</h1>
              <p className="lead">Shop setup, social selling, ads and conversion work for Shopier sellers in Turkey — link-in-bio card payments for Instagram demand, cargo and KDV handled honestly, and a clear plan for the full store when you outgrow a link.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sop-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopier audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sop-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-acquisition.webp"
                  alt="Creator filming a fashion video on a camera"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sop-hero-stats">
                {heroStats.map((s) => (
                  <div className="sop-hero-stat" key={s.label}>
                    <span className="sop-hero-stat-icon">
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
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Shopier challenges we solve</h2>
            <p className="lead">Shopier gives you the shop and the local plumbing. It does not bring buyers, price your margins, confirm your orders or keep your records straight. Those are the problems we are hired for in Turkey.</p>
          </div>
          <div className="sop-prob-grid">
            {problems.map((p) => (
              <article className="sop-prob-card" key={p.title}>
                <span className="sop-tile sop-tile-orange sop-tile-lg">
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
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Shopier services</h2>
            <p className="lead">Eight services across the shop. Each links to the specialist page; this page is about how they behave when local payments, shipping and language decide the sale.</p>
          </div>
          <div className="sop-services-grid">
            {services.map((s) => (
              <article className="sop-service-card" key={s.num}>
                <p className="sop-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sop-closing">Comparing routes? See <Link href="/shopify-agency/">Shopify</Link>, <Link href="/woocommerce-agency/">WooCommerce</Link> or <Link href="/ecwid-agency/">Ecwid</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Shopier store management</h2>
            <p className="lead">Catalogue, payments, shipping, support and reporting — documented weekly work for Turkey, not improvisation in chat.</p>
          </div>
          <div className="sop-ops-grid">
            {opsCards.map((c) => (
              <article className="sop-ops-card" key={c.title}>
                <Image
                  className="sop-card-img"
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
          <p className="sop-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Shopier marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. You must create the traffic, the shop must convert it in the buyer's language and payment habits, and retention decides whether margin compounds.</p>
          </div>
          <div className="sop-lanes-grid">
            {lanes.map((lane) => (
              <article className="sop-lane-card" key={lane.title}>
                <Image
                  className="sop-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="sop-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sop-lane-label-item">
                      <h4 className="sop-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sop-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sop-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sop-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Shopier setup &amp; configuration</h2>
            <p className="lead">Hosted software with real strengths — Turkish-language link-in-bio selling, card payments and instalments without your own gateway, cargo options, and workflows built for Instagram demand — and real limits: a selling link, not a full store: bounded catalogue, SEO, design, apps, data and brand control versus ikas-style local platforms, WooCommerce or Shopify. We configure it well and keep domain, data, list and records yours.</p>
          </div>
          <Image
            className="sop-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="sop-build-intro">Ten areas we work in on Shopier. Payments, shipping, taxes and margin come first, because a beautiful shop that loses money per parcel is not a business.</p>
          <div className="sop-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sop-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sop-page sop-navy">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Shopier CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in local ways: missing payment methods, shipping surprises, unproofed language, delivery promises nobody believes. We measure delivered orders and margin, not clicks.</p>
          </div>
          <div className="sop-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sop-journey-item">
                <h4 className="sop-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sop-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sop-conv-grid">
            {conversionCards.map((c) => (
              <article className="sop-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sop-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sop-closing sop-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Shopier integrations &amp; tools</h2>
            <p className="lead">The platform bundles the local basics, so gateways, carriers, invoicing, lists and honest reporting are where the value is added.</p>
          </div>
          <div className="sop-stack-grid">
            {stackCards.map((c) => (
              <article className="sop-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sop-closing">Every engagement starts with an audit of payments, shipping, taxes, tracking and records — including what you could take with you if you stepped up.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Shopier growth process</h2>
            <p className="lead">Six steps. Margin per delivered order sits at the front, because order counts that refuse, return or charge back are not growth.</p>
          </div>
          <div className="sop-steps-grid">
            {steps.map((s) => (
              <article className="sop-step-card" key={s.num}>
                <p className="sop-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sop-closing">The constraint is as often shipping, confirmation or stock as marketing. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Shopier services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — delivered, kept, profitable orders beat busy dashboards.</p>
          </div>
          <div className="sop-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sop-compare-row${i % 2 === 1 ? " sop-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Shopier agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with local payments and margin.</p>
          </div>
          <div className="sop-why-grid">
            {whyUs.map((w, i) => (
              <article className="sop-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Shopier results &amp; case studies</h2>
            <p className="lead">Three illustrative engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="sop-case-grid">
            {cases.map((c) => (
              <article className="sop-case-card" key={c.name}>
                <Image
                  className="sop-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="sop-case-sub">{c.sub}</p>
                <div>
                  <p className="sop-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sop-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sop-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sop-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sop-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sop-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sop-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sop-case-btns">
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
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Shopier FAQs</h2>
            <p className="lead">Eight questions that come up in most Shopier conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sop-page final-cta-blue sop-cta">
        <div className="container">
          <h2>Find out what your shop is really keeping</h2>
          <p className="lead">Book a Shopier audit. We will review traffic, payments, shipping, taxes, margins and your list, and tell you which two things to fix first — whether or not you hire us, and whether or not Shopier is still the right platform.</p>
          <div className="btn-row sop-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopier audit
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
