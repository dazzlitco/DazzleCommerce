import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Jumpseller Agency | Jumpseller Store Management & Growth",
  description: "Jumpseller agency for Latin American brands: Spanish-language stores, local payments and couriers, SEO, ads and CRO — with honest advice on ceilings versus Shopify.",
  alternates: { canonical: "https://dazzlecommerce.com/jumpseller-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/jumpseller-agency/", siteName: "Dazzle Commerce",
    title: "Jumpseller Agency | Jumpseller Store Management & Growth", description: "Jumpseller agency for Latin American brands: Spanish-language stores, local payments and couriers, SEO, ads and CRO — with honest advice on ceilings versus Shopify.",
  },
  twitter: {
    card: "summary_large_image", title: "Jumpseller Agency | Jumpseller Store Management & Growth", description: "Jumpseller agency for Latin American brands: Spanish-language stores, local payments and couriers, SEO, ads and CRO — with honest advice on ceilings versus Shopify.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Jumpseller, and who is it for?", a: "Jumpseller is a hosted eCommerce platform built for Latin American small and mid-sized businesses, with Spanish-language tooling and local payment and shipping integrations country by country. It suits brands in markets such as Chile, Mexico, Colombia, Peru and Argentina that want a real store without assembling local plumbing on a global platform." },
  { q: "How much does Jumpseller cost in general?", a: "Generally a subscription that varies by plan and country, plus payment-gateway charges, any paid apps or themes, domain, and your courier, invoicing and tax costs. Plans and included limits change, so we model total monthly cost at your order volume rather than quoting a headline price here." },
  { q: "Does Jumpseller bring me customers?", a: "No. Jumpseller is your storefront, not a marketplace. Traffic comes from Google, Instagram, TikTok, WhatsApp, email and your own reputation. That is the honest trade: you keep the customer and the margin, and you must earn the visit." },
  { q: "Which payments matter most in Latin America?", a: "It depends on the country: local cards and instalments, bank transfer, cash vouchers in some markets, and wallets where they have taken hold. We configure the methods your buyers already trust and show instalment pricing where it decides the purchase." },
  { q: "How should shipping and returns be set up?", a: "With real courier rates by zone, pickup where it helps, clear delivery promises for capital and provinces, and a returns process that respects local consumer law. Flat-rate guessing is where LatAm store margin quietly dies." },
  { q: "What about invoicing and taxes?", a: "Integrations can help issue local documents, but registration, tax treatment and records remain yours, country by country. We set the store up to match your accountant's position rather than assuming the platform has handled it." },
  { q: "Jumpseller, Tiendanube or Shopify?", a: "Jumpseller and Tiendanube are the regional specialists, strongest on local payments, couriers and support in Spanish. Shopify brings a far larger app ecosystem, deeper customisation and easier multi-country scaling, often at higher total cost and with more local assembly. We compare your country, catalogue and ceiling honestly." },
  { q: "Can I migrate later if I outgrow it?", a: "Yes, if we keep domain, product data, customer records, analytics and email list in your name from day one. Migrations hurt when data lives only inside a platform; we plan the exit before you need it." },
];

const heroStats = [
  { icon: "fa-solid fa-earth-americas", value: "LatAm", label: "Local by design" },
  { icon: "fa-solid fa-credit-card", value: "Payments", label: "Country gateways" },
  { icon: "fa-solid fa-truck-fast", value: "Couriers", label: "Local shipping" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "Country first: gateways, instalments, couriers and invoicing configured for the market you sell in, not a translated US store",
  "Your own traffic treated as the job, because Jumpseller is a storefront, not a marketplace with buyers waiting",
  "Honest ceiling advice versus Tiendanube and Shopify before you build a business on the wrong platform",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "A US store, translated", body: "Spanish copy pasted over foreign payment, shipping and returns assumptions." },
  { icon: "fa-solid fa-credit-card", title: "Instalments missing", body: "Shoppers who expect cuotas find a checkout that only takes full payment." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A store launched as if Jumpseller supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Courier rates guessed", body: "Flat shipping that loses money outside the capital and kills conversion inside it." },
  { icon: "fa-solid fa-money-bill-wave", title: "Cash and transfer ignored", body: "Local payment habits treated as friction instead of revenue." },
  { icon: "fa-solid fa-file-invoice", title: "Invoicing an afterthought", body: "Boleta, factura and tax records sorted only when the accountant asks." },
  { icon: "fa-solid fa-comments", title: "WhatsApp disconnected", body: "The channel buyers actually message on left outside the store." },
  { icon: "fa-solid fa-store", title: "Marketplace cannibalisation", body: "Mercado Libre gets the catalogue, the store gets the leftovers." },
  { icon: "fa-solid fa-mobile-screen", title: "Mobile checkout untested", body: "Most LatAm traffic is on phones the owner never tested on." },
  { icon: "fa-solid fa-layer-group", title: "Themes pushed past limits", body: "Custom wishes forced into a hosted template until it breaks." },
  { icon: "fa-solid fa-chart-pie", title: "Cross-border assumed easy", body: "A second country treated as a currency toggle, not a new operation." },
  { icon: "fa-solid fa-percent", title: "Margins never totalled", body: "Subscription, gateway, courier and returns costs never in one number." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Jumpseller Management", href: "/ecommerce-management/", body: "Catalogue, orders, payments, shipping and support run weekly for Chilean, Mexican, Colombian, Peruvian and Argentine SMB brands, documented rather than improvised." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Jumpseller Marketing", href: "/ecommerce-marketing/", body: "Traffic you own: Google in Spanish, Instagram, TikTok, WhatsApp and the marketplaces your buyers already trust, planned as one system because Jumpseller brings no buyers of its own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Jumpseller SEO", href: "/ecommerce-seo/", body: "Product, category and guide content in the language your buyers search in, within the platform's real SEO controls — and honest about those limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Search and social ads judged on delivered, kept orders and margin, never on clicks or order counts alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Jumpseller CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment presentation, shipping clarity and checkout tested on the phones your buyers actually use." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and messaging lists you own, repeat-purchase flows and win-back, so every sale is not bought again." },
  { num: "07", icon: "fa-solid fa-code", title: "Jumpseller Setup & Configuration", href: "/ecommerce-development/", body: "Theme, payments, shipping, taxes, tracking and integrations configured inside hosted limits, with Spanish-language admin and storefront, country-by-country payment gateways, local courier options and invoicing habits that a global platform often treats as an afterthought." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, short video and copy written for Latin America, not translated supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue & Merchandising", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Products, variants and stock in one truth", "Copy and images written for local buyers", "Collections and search that find things", "Prices with fees and shipping inside them"] },
  { icon: "fa-solid fa-credit-card", title: "Payments & Checkout", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Local cards, bank transfer, cash vouchers where your country still uses them, and instalments shoppers actually expect", "Checkout tested on real phones", "Failed and abandoned payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping & Support", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Local courier rates, pickup points, cash-on-delivery where offered, and delivery promises that survive a capital-city address and a provincial one", "Dispatch and returns documented", "Support where buyers actually message"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Traffic and conversion by channel", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Social", "Ads", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Jumpseller is your store, not a marketplace, so Google in Spanish, Instagram, TikTok, WhatsApp and the marketplaces your buyers already trust must be built deliberately — and measured to delivered orders." },
  { labels: ["Product page", "Payments", "CRO"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Local payment presentation, honest shipping and trust signals for Latin America, tested rather than assumed." },
  { labels: ["Email", "Messaging", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Lists you own, repeat offers and service that earns the second order, because rented traffic only gets dearer." },
];

const buildItemsA = [
  "Jumpseller setup or rebuild — plan, theme, domain, taxes and records reviewed first",
  "Payments configured for Latin America: local cards, bank transfer, cash vouchers where your country still uses them, and instalments shoppers actually expect",
  "Shipping set on reality: local courier rates, pickup points, cash-on-delivery where offered, and delivery promises that survive a capital-city address and a provincial one",
  "Tax and invoicing aligned to your adviser: local invoicing, boleta or factura habits, tax registration and records, which remain yours even when an integration issues the document",
  "Catalogue, variants, stock and search built for phones first",
];

const buildItemsB = [
  "Analytics, ad tracking and consent connected and tested",
  "Email, messaging and customer lists in your name from day one",
  "Returns, refunds and support processes documented",
  "Marketplace and social channels integrated with one stock discipline where they fit",
  "A step-up plan ready for the ceiling: a thinner app and theme ecosystem, bounded checkout and less custom development headroom than Shopify or WooCommerce",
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
  { num: "01", title: "Audit", body: "Store, payments, shipping, taxes, traffic, margins and list. You keep the document, whether or not Jumpseller is the right platform." },
  { num: "02", title: "Size the Opportunities", body: "Leaks ranked by margin per delivered order, not by fashion." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of channels and seasons, ninety days detailed." },
  { num: "04", title: "Implement", body: "Store, checkout and tracking rebuilt; we place real test orders before buyers do." },
  { num: "05", title: "Measure & Optimize", body: "Delivered orders, margin, conversion and repeat rate, monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on Jumpseller — or migrate cleanly when the ceiling starts costing money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch properly in Latin America", fit: "Payments, shipping, taxes and catalogue right before ad spend." },
  { goal: "Fix checkout conversion", fit: "Local methods, shipping clarity and phone testing." },
  { goal: "Escape marketplace dependence", fit: "Discovery there, margin and customers in your store." },
  { goal: "Make social selling a system", fit: "Catalogue, stock and confirmation behind the content." },
  { goal: "Know your real margin", fit: "Fees, shipping, returns and ads in one number." },
  { goal: "Build repeat buyers", fit: "Lists you own and retention flows." },
  { goal: "Prepare for peak season", fit: "Stock, promises and support sized to the peak." },
  { goal: "Decide Jumpseller or the step up", fit: "Ceilings, cost and control compared honestly." },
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
  "Payments, shipping, language and tax for Latin America, not a translated template.",
  "A storefront brings no buyers; we build the traffic plan with the store.",
  "Fees, shipping, returns and ads totalled per delivered order.",
  "Customers reachable without any platform's permission.",
  "Invoicing and records aligned to your adviser, never assumed handled.",
  "Tiendanube is the closest regional rival; Shopify is the global ceiling — and we will say when to move.",
  "One lead for store, traffic and retention.",
  "Delivered orders, margin and repeat rate monthly.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Santiago Skincare Brand", sub: "Jumpseller — Chile direct-to-consumer", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "A translated template, no instalment messaging, courier rates losing money outside the capital.", services: "Store rebuild, payments, shipping and SEO.", strategy: "Chile-first checkout and Spanish search content.", execution: "Zoned courier rates, local gateways and mobile testing on real phones.", result: "Illustrative outcome: a store that feels local because it is.", metrics: [{"value": "Payments", "label": "Local first"}, {"value": "Shipping", "label": "By zone"}, {"value": "Mobile", "label": "Tested"}] },
  { name: "Illustrative: The Mexican Homeware Seller", sub: "Jumpseller — marketplace plus store", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "Marketplaces owned every customer; the store was a neglected catalogue.", services: "Channel strategy, WhatsApp and retention.", strategy: "Marketplace for discovery, store for margin and repeat orders.", execution: "Email and WhatsApp capture, store-only bundles, honest price architecture.", result: "Illustrative outcome: repeat buyers finally belonging to the brand.", metrics: [{"value": "Channels", "label": "Split cleanly"}, {"value": "Repeat", "label": "Owned"}, {"value": "Margin", "label": "Known"}] },
  { name: "Illustrative: The Colombian Fashion Label", sub: "Jumpseller — social to store", img: "/images/fsh-merchandising.webp", alt: "Folded shirt, wallet, glasses and accessories arranged as a flat lay", challenge: "Instagram sales by direct message, stock chaos, cash and transfer handled by screenshot.", services: "Build, inventory and paid social.", strategy: "A real catalogue behind the content that already worked.", execution: "Sizes and stock discipline, local payments and a returns process.", result: "Illustrative outcome: social demand landing on a store that can fulfil it.", metrics: [{"value": "Stock", "label": "One truth"}, {"value": "Checkout", "label": "Real"}, {"value": "Returns", "label": "Documented"}] },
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
    <div className="jmp-card-head">
      <span className="jmp-tile jmp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function JumpsellerAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jmp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Jumpseller Agency</Pill>
              <h1>A Jumpseller Agency for Latin American Brands</h1>
              <p className="lead">Store build, management, SEO, paid media and conversion work for Jumpseller merchants across Latin America — local payments, couriers and Spanish-language selling done properly, with honest advice on where the platform ends and Shopify or Tiendanube begins.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jmp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jumpseller audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jmp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mobile.webp"
                  alt="Smartphone used for mobile shopping"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jmp-hero-stats">
                {heroStats.map((s) => (
                  <div className="jmp-hero-stat" key={s.label}>
                    <span className="jmp-hero-stat-icon">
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
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Jumpseller challenges we solve</h2>
            <p className="lead">Jumpseller gives you the store and the local plumbing. It does not bring buyers, price your margins, confirm your orders or keep your records straight. Those are the problems we are hired for in Latin America.</p>
          </div>
          <div className="jmp-prob-grid">
            {problems.map((p) => (
              <article className="jmp-prob-card" key={p.title}>
                <span className="jmp-tile jmp-tile-orange jmp-tile-lg">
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
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Jumpseller services</h2>
            <p className="lead">Eight services across the store. Each links to the specialist page; this page is about how they behave when local payments, shipping and language decide the sale.</p>
          </div>
          <div className="jmp-services-grid">
            {services.map((s) => (
              <article className="jmp-service-card" key={s.num}>
                <p className="jmp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jmp-closing">Comparing routes? See <Link href="/tiendanube-agency/">Tiendanube</Link>, <Link href="/shopify-agency/">Shopify</Link> or <Link href="/woocommerce-agency/">WooCommerce</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Jumpseller store management</h2>
            <p className="lead">Catalogue, payments, shipping, support and reporting — documented weekly work for Latin America, not improvisation in chat.</p>
          </div>
          <div className="jmp-ops-grid">
            {opsCards.map((c) => (
              <article className="jmp-ops-card" key={c.title}>
                <Image
                  className="jmp-card-img"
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
          <p className="jmp-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Jumpseller marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. You must create the traffic, the store must convert it in the buyer's language and payment habits, and retention decides whether margin compounds.</p>
          </div>
          <div className="jmp-lanes-grid">
            {lanes.map((lane) => (
              <article className="jmp-lane-card" key={lane.title}>
                <Image
                  className="jmp-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="jmp-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="jmp-lane-label-item">
                      <h4 className="jmp-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right jmp-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down jmp-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="jmp-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Jumpseller setup &amp; configuration</h2>
            <p className="lead">Hosted software with real strengths — Spanish-language admin and storefront, country-by-country payment gateways, local courier options and invoicing habits that a global platform often treats as an afterthought — and real limits: a thinner app and theme ecosystem, bounded checkout and less custom development headroom than Shopify or WooCommerce. We configure it well and keep domain, data, list and records yours.</p>
          </div>
          <Image
            className="jmp-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="jmp-build-intro">Ten areas we work in on Jumpseller. Payments, shipping, taxes and margin come first, because a beautiful store that loses money per parcel is not a business.</p>
          <div className="jmp-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="jmp-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section jmp-page jmp-navy">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Jumpseller CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in local ways: missing payment methods, shipping surprises, unproofed language, delivery promises nobody believes. We measure delivered orders and margin, not clicks.</p>
          </div>
          <div className="jmp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jmp-journey-item">
                <h4 className="jmp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right jmp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jmp-conv-grid">
            {conversionCards.map((c) => (
              <article className="jmp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jmp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jmp-closing jmp-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Jumpseller integrations &amp; tools</h2>
            <p className="lead">The platform bundles the local basics, so gateways, carriers, invoicing, lists and honest reporting are where the value is added.</p>
          </div>
          <div className="jmp-stack-grid">
            {stackCards.map((c) => (
              <article className="jmp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jmp-closing">Every engagement starts with an audit of payments, shipping, taxes, tracking and records — including what you could take with you if you stepped up.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Jumpseller growth process</h2>
            <p className="lead">Six steps. Margin per delivered order sits at the front, because order counts that refuse, return or charge back are not growth.</p>
          </div>
          <div className="jmp-steps-grid">
            {steps.map((s) => (
              <article className="jmp-step-card" key={s.num}>
                <p className="jmp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jmp-closing">The constraint is as often shipping, confirmation or stock as marketing. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Jumpseller services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — delivered, kept, profitable orders beat busy dashboards.</p>
          </div>
          <div className="jmp-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`jmp-compare-row${i % 2 === 1 ? " jmp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Jumpseller agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with local payments and margin.</p>
          </div>
          <div className="jmp-why-grid">
            {whyUs.map((w, i) => (
              <article className="jmp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Jumpseller results &amp; case studies</h2>
            <p className="lead">Three illustrative engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="jmp-case-grid">
            {cases.map((c) => (
              <article className="jmp-case-card" key={c.name}>
                <Image
                  className="jmp-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="jmp-case-sub">{c.sub}</p>
                <div>
                  <p className="jmp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jmp-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jmp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jmp-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="jmp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jmp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jmp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jmp-case-btns">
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
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Jumpseller FAQs</h2>
            <p className="lead">Eight questions that come up in most Jumpseller conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section jmp-page final-cta-blue jmp-cta">
        <div className="container">
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a Jumpseller audit. We will review traffic, payments, shipping, taxes, margins and your list, and tell you which two things to fix first — whether or not you hire us, and whether or not Jumpseller is still the right platform.</p>
          <div className="btn-row jmp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jumpseller audit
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
