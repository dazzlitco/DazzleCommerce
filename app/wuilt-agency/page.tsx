import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wuilt Agency | Egyptian Store Management & Growth",
  description: "Wuilt agency for Egyptian and Arabic sellers: no-code Arabic stores, cash on delivery, local shipping, social selling and ads — with honest ceilings versus Shopify.",
  alternates: { canonical: "https://dazzlecommerce.com/wuilt-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/wuilt-agency/", siteName: "Dazzle Commerce",
    title: "Wuilt Agency | Egyptian Store Management & Growth", description: "Wuilt agency for Egyptian and Arabic sellers: no-code Arabic stores, cash on delivery, local shipping, social selling and ads — with honest ceilings versus Shopify.",
  },
  twitter: {
    card: "summary_large_image", title: "Wuilt Agency | Egyptian Store Management & Growth", description: "Wuilt agency for Egyptian and Arabic sellers: no-code Arabic stores, cash on delivery, local shipping, social selling and ads — with honest ceilings versus Shopify.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Wuilt, and who is it for?", a: "Wuilt is an Arabic-first, no-code store builder aimed at Egyptian and regional small businesses, especially sellers moving from Facebook and Instagram pages to a real store. It trades depth for speed and simplicity, which is exactly right for a first store and limiting for a complex one." },
  { q: "How much does Wuilt cost in general?", a: "Generally an accessible subscription that varies by plan, plus payment and courier costs, cash-on-delivery charges and losses, domain and your ad spend. The platform is rarely the expensive part; refusals and ads are. We model the whole number." },
  { q: "Does Wuilt bring me customers?", a: "No. It is your store, not a marketplace. Your pages, ads, WhatsApp and search bring the buyers. What Wuilt gives you is a catalogue and checkout worthy of the traffic you already create." },
  { q: "How do you make cash on delivery profitable?", a: "Phone or WhatsApp confirmation before dispatch, address checks, refusal tracking by city, product and campaign, blacklists handled fairly, and pricing that includes expected refusal cost. COD stays; blind COD goes." },
  { q: "Can Wuilt handle shipping across Egypt?", a: "With the right courier setup and honest promises by zone, yes — Cairo speed is not Upper Egypt speed. We set rates and delivery expectations buyers can trust, and measure courier performance, not just price." },
  { q: "What about taxes and e-invoicing in Egypt?", a: "Registration, e-invoicing and records remain yours and depend on your situation. An easy store builder does not make a business invisible; we align the store with your accountant's advice." },
  { q: "Wuilt, ExpandCart or Shopify?", a: "Wuilt for a fast Arabic start and social selling; ExpandCart for deeper MENA multi-country selling; Shopify for the largest ecosystem and customisation at higher cost and assembly. We recommend by catalogue, team and ambition — including starting simple on purpose." },
  { q: "What happens when I outgrow Wuilt?", a: "We migrate you with domain, products, customers and list intact, because we kept them in your name from day one. Outgrowing a starter platform is success, if the data can travel." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "Arabic", label: "No-code start" },
  { icon: "fa-solid fa-money-bill-wave", value: "COD", label: "Controlled" },
  { icon: "fa-solid fa-truck-fast", value: "Egypt", label: "Local shipping" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "Built for social sellers graduating from direct messages: catalogue, stock and confirmation steps that end the screenshot era",
  "Cash on delivery measured by city and campaign, because refusals — not ad costs — are the silent margin killer",
  "Honest scope: Wuilt is a fast, simple start, and we will tell you when ExpandCart or Shopify is the right next step",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Direct-message chaos", body: "Orders in chats, stock in someone's head, sizes sold twice." },
  { icon: "fa-solid fa-credit-card", title: "COD refusals unmeasured", body: "Parcels refused at the door, courier fees paid both ways." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A store launched as if Wuilt supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Ads to a thin page", body: "Paid clicks landing on three photos and no delivery promise." },
  { icon: "fa-solid fa-money-bill-wave", title: "Cairo-only thinking", body: "Shipping and promises that collapse in the governorates." },
  { icon: "fa-solid fa-file-invoice", title: "Phone confirmation skipped", body: "Fake and mistyped orders shipped at full cost." },
  { icon: "fa-solid fa-comments", title: "Arabic copy unproofed", body: "Dialect, spelling and trust signals left to chance." },
  { icon: "fa-solid fa-store", title: "Prices without margin", body: "Product plus ad plus courier plus refusals never totalled." },
  { icon: "fa-solid fa-mobile-screen", title: "No customer list", body: "Every sale rented again from the ad platforms." },
  { icon: "fa-solid fa-layer-group", title: "Returns improvised", body: "Each return negotiated from scratch in chat." },
  { icon: "fa-solid fa-chart-pie", title: "Simplicity outgrown silently", body: "Catalogue and team needs forced into a starter tool." },
  { icon: "fa-solid fa-percent", title: "Tax assumed away", body: "Registration and e-invoicing ignored because the store was easy." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Wuilt Management", href: "/ecommerce-management/", body: "Catalogue, orders, payments, shipping and support run weekly for Egyptian small businesses, social sellers and first-time store owners, documented rather than improvised." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Wuilt Marketing", href: "/ecommerce-marketing/", body: "Traffic you own: Facebook, Instagram, TikTok, WhatsApp and Google in Arabic — your pages and ads, not a marketplace, planned as one system because Wuilt brings no buyers of its own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Wuilt SEO", href: "/ecommerce-seo/", body: "Product, category and guide content in the language your buyers search in, within the platform's real SEO controls — and honest about those limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Search and social ads judged on delivered, kept orders and margin, never on clicks or order counts alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Wuilt CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment presentation, shipping clarity and checkout tested on the phones your buyers actually use." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and messaging lists you own, repeat-purchase flows and win-back, so every sale is not bought again." },
  { num: "07", icon: "fa-solid fa-code", title: "Wuilt Setup & Configuration", href: "/ecommerce-development/", body: "Theme, payments, shipping, taxes, tracking and integrations configured inside hosted limits, with Arabic-first no-code setup, Egyptian shipping and cash-on-delivery habits, and social-selling workflows for sellers coming from Facebook and Instagram pages." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, short video and copy written for Egypt and the Arabic-speaking region, not translated supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue & Merchandising", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Products, variants and stock in one truth", "Copy and images written for local buyers", "Collections and search that find things", "Prices with fees and shipping inside them"] },
  { icon: "fa-solid fa-credit-card", title: "Payments & Checkout", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Cash on delivery above all, plus cards and local methods where available, configured for how Egyptian buyers actually pay", "Checkout tested on real phones", "Failed and abandoned payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping & Support", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Egyptian courier coverage beyond Cairo and Alexandria, COD collection, phone confirmation and address quality", "Dispatch and returns documented", "Support where buyers actually message"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Traffic and conversion by channel", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Social", "Ads", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Wuilt is your store, not a marketplace, so Facebook, Instagram, TikTok, WhatsApp and Google in Arabic — your pages and ads, not a marketplace must be built deliberately — and measured to delivered orders." },
  { labels: ["Product page", "Payments", "CRO"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Local payment presentation, honest shipping and trust signals for Egypt and the Arabic-speaking region, tested rather than assumed." },
  { labels: ["Email", "Messaging", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Lists you own, repeat offers and service that earns the second order, because rented traffic only gets dearer." },
];

const buildItemsA = [
  "Wuilt setup or rebuild — plan, theme, domain, taxes and records reviewed first",
  "Payments configured for Egypt and the Arabic-speaking region: cash on delivery above all, plus cards and local methods where available, configured for how Egyptian buyers actually pay",
  "Shipping set on reality: Egyptian courier coverage beyond Cairo and Alexandria, COD collection, phone confirmation and address quality",
  "Tax and invoicing aligned to your adviser: Egyptian tax registration, e-invoicing obligations as they apply to you, and records that remain yours however simple the store feels",
  "Catalogue, variants, stock and search built for phones first",
];

const buildItemsB = [
  "Analytics, ad tracking and consent connected and tested",
  "Email, messaging and customer lists in your name from day one",
  "Returns, refunds and support processes documented",
  "Marketplace and social channels integrated with one stock discipline where they fit",
  "A step-up plan ready for the ceiling: deliberate simplicity: bounded design, apps, SEO depth and customisation versus ExpandCart, Salla or Shopify",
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
  { num: "01", title: "Audit", body: "Store, payments, shipping, taxes, traffic, margins and list. You keep the document, whether or not Wuilt is the right platform." },
  { num: "02", title: "Size the Opportunities", body: "Leaks ranked by margin per delivered order, not by fashion." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of channels and seasons, ninety days detailed." },
  { num: "04", title: "Implement", body: "Store, checkout and tracking rebuilt; we place real test orders before buyers do." },
  { num: "05", title: "Measure & Optimize", body: "Delivered orders, margin, conversion and repeat rate, monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on Wuilt — or migrate cleanly when the ceiling starts costing money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch properly in Egypt and the Arabic-speaking region", fit: "Payments, shipping, taxes and catalogue right before ad spend." },
  { goal: "Fix checkout conversion", fit: "Local methods, shipping clarity and phone testing." },
  { goal: "Escape marketplace dependence", fit: "Discovery there, margin and customers in your store." },
  { goal: "Make social selling a system", fit: "Catalogue, stock and confirmation behind the content." },
  { goal: "Know your real margin", fit: "Fees, shipping, returns and ads in one number." },
  { goal: "Build repeat buyers", fit: "Lists you own and retention flows." },
  { goal: "Prepare for peak season", fit: "Stock, promises and support sized to the peak." },
  { goal: "Decide Wuilt or the step up", fit: "Ceilings, cost and control compared honestly." },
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
  "Payments, shipping, language and tax for Egypt and the Arabic-speaking region, not a translated template.",
  "A storefront brings no buyers; we build the traffic plan with the store.",
  "Fees, shipping, returns and ads totalled per delivered order.",
  "Customers reachable without any platform's permission.",
  "Invoicing and records aligned to your adviser, never assumed handled.",
  "ExpandCart is the regional step up; Shopify is the global ceiling — and we will say when to move.",
  "One lead for store, traffic and retention.",
  "Delivered orders, margin and repeat rate monthly.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Cairo Clothing Page", sub: "Wuilt — social seller to store", img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", challenge: "Instagram orders by chat, stock chaos, COD refusals uncounted.", services: "Build, confirmation workflow and ads.", strategy: "Catalogue behind the content, phone confirmation before dispatch.", execution: "Sizes disciplined, refusal reporting and WhatsApp lists.", result: "Illustrative outcome: the page still sells; a system now fulfils.", metrics: [{"value": "Orders", "label": "Confirmed"}, {"value": "Stock", "label": "One truth"}, {"value": "COD", "label": "Measured"}] },
  { name: "Illustrative: The Alexandria Cosmetics Seller", sub: "Wuilt — Egypt direct-to-consumer", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "Ads to a thin page, no delivery promise, repeat buyers lost.", services: "Store rebuild, CRO and retention.", strategy: "Trust, zones and repeat purchase before more ad spend.", execution: "Arabic copy proofed, courier promises by governorate, email capture.", result: "Illustrative outcome: the same ads landing on a store that converts.", metrics: [{"value": "Trust", "label": "Visible"}, {"value": "Delivery", "label": "By zone"}, {"value": "Repeat", "label": "Owned"}] },
  { name: "Illustrative: The Growing Homeware Brand", sub: "Wuilt — then the step up", img: "/images/etsy-hero.webp", alt: "Hands shaping clay on a pottery wheel in a maker workshop", challenge: "Catalogue and team outgrowing a starter tool, fear of moving.", services: "Audit, data cleanup and migration plan.", strategy: "Stay until the ceiling costs money, then move once, properly.", execution: "Products, customers and domain prepared to travel.", result: "Illustrative outcome: growth planned instead of forced.", metrics: [{"value": "Ceiling", "label": "Named"}, {"value": "Data", "label": "Portable"}, {"value": "Move", "label": "Planned"}] },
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
    <div className="wui-card-head">
      <span className="wui-tile wui-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function WuiltAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wui-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Wuilt Agency</Pill>
              <h1>A Wuilt Agency for Egyptian and Arabic Sellers</h1>
              <p className="lead">Store build, management, social selling, ads and conversion work for Wuilt merchants — an Arabic, no-code route into eCommerce for Egypt and the region, with cash on delivery, local shipping and honest advice on when you will outgrow it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wui-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wuilt audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wui-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-conversion.webp"
                  alt="Two shoppers comparing a fashion product on a phone with a payment card in hand"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wui-hero-stats">
                {heroStats.map((s) => (
                  <div className="wui-hero-stat" key={s.label}>
                    <span className="wui-hero-stat-icon">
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
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Wuilt challenges we solve</h2>
            <p className="lead">Wuilt gives you the store and the local plumbing. It does not bring buyers, price your margins, confirm your orders or keep your records straight. Those are the problems we are hired for in Egypt and the Arabic-speaking region.</p>
          </div>
          <div className="wui-prob-grid">
            {problems.map((p) => (
              <article className="wui-prob-card" key={p.title}>
                <span className="wui-tile wui-tile-orange wui-tile-lg">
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
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Wuilt services</h2>
            <p className="lead">Eight services across the store. Each links to the specialist page; this page is about how they behave when local payments, shipping and language decide the sale.</p>
          </div>
          <div className="wui-services-grid">
            {services.map((s) => (
              <article className="wui-service-card" key={s.num}>
                <p className="wui-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wui-closing">Comparing routes? See <Link href="/expandcart-agency/">ExpandCart</Link>, <Link href="/youcan-agency/">YouCan</Link> or <Link href="/shopify-agency/">Shopify</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Wuilt store management</h2>
            <p className="lead">Catalogue, payments, shipping, support and reporting — documented weekly work for Egypt and the Arabic-speaking region, not improvisation in chat.</p>
          </div>
          <div className="wui-ops-grid">
            {opsCards.map((c) => (
              <article className="wui-ops-card" key={c.title}>
                <Image
                  className="wui-card-img"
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
          <p className="wui-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Wuilt marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. You must create the traffic, the store must convert it in the buyer's language and payment habits, and retention decides whether margin compounds.</p>
          </div>
          <div className="wui-lanes-grid">
            {lanes.map((lane) => (
              <article className="wui-lane-card" key={lane.title}>
                <Image
                  className="wui-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="wui-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="wui-lane-label-item">
                      <h4 className="wui-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right wui-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down wui-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="wui-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Wuilt setup &amp; configuration</h2>
            <p className="lead">Hosted software with real strengths — Arabic-first no-code setup, Egyptian shipping and cash-on-delivery habits, and social-selling workflows for sellers coming from Facebook and Instagram pages — and real limits: deliberate simplicity: bounded design, apps, SEO depth and customisation versus ExpandCart, Salla or Shopify. We configure it well and keep domain, data, list and records yours.</p>
          </div>
          <Image
            className="wui-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="wui-build-intro">Ten areas we work in on Wuilt. Payments, shipping, taxes and margin come first, because a beautiful store that loses money per parcel is not a business.</p>
          <div className="wui-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="wui-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section wui-page wui-navy">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Wuilt CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in local ways: missing payment methods, shipping surprises, unproofed language, delivery promises nobody believes. We measure delivered orders and margin, not clicks.</p>
          </div>
          <div className="wui-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wui-journey-item">
                <h4 className="wui-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right wui-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wui-conv-grid">
            {conversionCards.map((c) => (
              <article className="wui-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wui-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wui-closing wui-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Wuilt integrations &amp; tools</h2>
            <p className="lead">The platform bundles the local basics, so gateways, carriers, invoicing, lists and honest reporting are where the value is added.</p>
          </div>
          <div className="wui-stack-grid">
            {stackCards.map((c) => (
              <article className="wui-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wui-closing">Every engagement starts with an audit of payments, shipping, taxes, tracking and records — including what you could take with you if you stepped up.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Wuilt growth process</h2>
            <p className="lead">Six steps. Margin per delivered order sits at the front, because order counts that refuse, return or charge back are not growth.</p>
          </div>
          <div className="wui-steps-grid">
            {steps.map((s) => (
              <article className="wui-step-card" key={s.num}>
                <p className="wui-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wui-closing">The constraint is as often shipping, confirmation or stock as marketing. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Wuilt services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — delivered, kept, profitable orders beat busy dashboards.</p>
          </div>
          <div className="wui-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`wui-compare-row${i % 2 === 1 ? " wui-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Wuilt agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with local payments and margin.</p>
          </div>
          <div className="wui-why-grid">
            {whyUs.map((w, i) => (
              <article className="wui-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Wuilt results &amp; case studies</h2>
            <p className="lead">Three illustrative engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="wui-case-grid">
            {cases.map((c) => (
              <article className="wui-case-card" key={c.name}>
                <Image
                  className="wui-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="wui-case-sub">{c.sub}</p>
                <div>
                  <p className="wui-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wui-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wui-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wui-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="wui-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wui-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wui-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wui-case-btns">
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
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Wuilt FAQs</h2>
            <p className="lead">Eight questions that come up in most Wuilt conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section wui-page final-cta-blue wui-cta">
        <div className="container">
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a Wuilt audit. We will review traffic, payments, shipping, taxes, margins and your list, and tell you which two things to fix first — whether or not you hire us, and whether or not Wuilt is still the right platform.</p>
          <div className="btn-row wui-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wuilt audit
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
