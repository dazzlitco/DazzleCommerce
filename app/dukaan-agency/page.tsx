import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Dukaan Agency | Dukaan Store Management & Growth India",
  description: "Dukaan agency for Indian SMBs and D2C brands: store setup and management, UPI and COD optimization, WhatsApp retention, SEO and ads, with honest Shopify comparisons.",
  alternates: { canonical: "https://dazzlecommerce.com/dukaan-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/dukaan-agency/", siteName: "Dazzle Commerce",
    title: "Dukaan Agency | Dukaan Store Management & Growth India", description: "Dukaan agency for Indian SMBs and D2C brands: store setup and management, UPI and COD optimization, WhatsApp retention, SEO and ads, with honest Shopify comparisons.",
  },
  twitter: {
    card: "summary_large_image", title: "Dukaan Agency | Dukaan Store Management & Growth India", description: "Dukaan agency for Indian SMBs and D2C brands: store setup and management, UPI and COD optimization, WhatsApp retention, SEO and ads, with honest Shopify comparisons.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Dukaan, and who should use it?", a: "Dukaan is an Indian hosted eCommerce platform built for small businesses, first-time sellers and growing D2C brands that want a storefront, catalog, payments, delivery tools and WhatsApp-oriented selling without hiring developers. It is a store, not a marketplace: Dukaan does not bring you Amazon’s traffic, so the marketing still has to be done." },
  { q: "How much does Dukaan cost in general?", a: "Generally a subscription plan, plus payment gateway charges and any transaction or service fees, plugins, theme, domain, shipping and advertising that apply to your plan. Indian pricing and fee structures have changed before, so we total the current published plan, gateway, COD and shipping costs at your order volume rather than quoting a launch offer here." },
  { q: "Dukaan or Shopify for an Indian brand?", a: "Dukaan is usually simpler, India-first and easier for a small team to run from a phone, with UPI, COD and WhatsApp habits close to the surface. Shopify has a far larger app and partner ecosystem, deeper checkout and storefront control at higher tiers, better international tooling and more mature SEO and reporting options. If you are validating an Indian store, Dukaan can be rational. If you already need complex bundles, B2B, multi-country stores or heavy customization, Shopify may save a migration." },
  { q: "How do UPI, COD and RTO change the operation?", a: "UPI makes prepaid easy, but cash on delivery still wins orders in many categories and pincodes — and brings refusals, returns to origin and cash-flow delay. We work on prepaid incentives, address and phone confirmation, COD rules by pincode and order value, and courier performance, because a COD order is not revenue until it is delivered and collected." },
  { q: "What are Dukaan’s honest limits?", a: "A smaller app and developer ecosystem than Shopify, bounded theme and checkout customization, SEO and content controls that can feel light for a serious organic programme, and reporting, B2B or warehouse needs that may need plugins or external systems. For an SMB those limits are often a fair price for speed. We flag the ceiling before it starts costing growth." },
  { q: "Can you migrate us to or from Dukaan?", a: "Yes — from Instagram and WhatsApp selling, WooCommerce, Instamojo-style storefronts or a marketplace-only operation, and onward to Shopify or WooCommerce if you outgrow it. Products, customers where consent allows, URLs and redirects, GST settings, payments, shipping and tracking are planned before the move." },
  { q: "Do we need GST registration to sell?", a: "That depends on what and where you sell, your turnover and current Indian tax rules, and marketplaces and payment providers have their own documentation needs. We are not your chartered accountant: we configure the store around the GST, invoice and HSN position your adviser confirms, and we say when to take that advice." },
  { q: "Who owns the store, domain and customer data?", a: "You do, subject to your Dukaan plan. Store, domain, catalog, customer data, ad accounts and analytics stay in your name; we work under granted access and document the setup." },
];

const heroStats = [
  { icon: "fa-solid fa-mobile-screen", value: "UPI", label: "Prepaid made easy" },
  { icon: "fa-solid fa-money-bill-wave", value: "COD", label: "Managed, not feared" },
  { icon: "fa-solid fa-comments", value: "WhatsApp", label: "Where India asks" },
  { icon: "fa-solid fa-store", value: "SMB", label: "Built for small teams" },
];

const heroChecks = [
  "UPI, cards, net banking and COD configured with RTO rules by pincode and order value, not left on defaults",
  "WhatsApp, Instagram and the store run as one funnel, so enquiries become tracked orders instead of chat history",
  "Honest ceiling advice: what Dukaan does well for an Indian SMB, and when Shopify is the cheaper long-term answer",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-store", title: "Store launched, no traffic", body: "A Dukaan store is not a marketplace. Nobody arrives until search, ads and social are built." },
  { icon: "fa-solid fa-money-bill-wave", title: "COD refusals and RTO", body: "Cash orders celebrated at checkout and returned at the door, with shipping paid twice." },
  { icon: "fa-solid fa-comments", title: "Sales lost in WhatsApp", body: "Prices, addresses and promises scattered across chats no one can report on." },
  { icon: "fa-solid fa-mobile-screen", title: "Slow on real phones", body: "Heavy images and plugins for shoppers on inexpensive Android phones and uneven data." },
  { icon: "fa-solid fa-magnifying-glass", title: "No search presence", body: "Thin product pages, no category content and titles written for Instagram, not Google." },
  { icon: "fa-solid fa-truck-fast", title: "Pincode promises guessed", body: "Delivery dates and COD availability promised where the courier cannot perform." },
  { icon: "fa-solid fa-file-invoice", title: "GST and invoices improvised", body: "Tax, HSN and invoice setup left until the accountant asks." },
  { icon: "fa-solid fa-tags", title: "Discounts without margin", body: "Festive offers and free shipping stacked until the order loses money." },
  { icon: "fa-solid fa-rotate-right", title: "No second order", body: "Customers bought once from an ad, then heard nothing useful again." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock in a notebook", body: "Store, marketplaces and the godown disagreeing about what exists." },
  { icon: "fa-solid fa-puzzle-piece", title: "Plugin sprawl", body: "Overlapping pop-ups, reviews and discount tools slowing the store they were meant to help." },
  { icon: "fa-solid fa-chart-pie", title: "Profit per order unknown", body: "Ad spend, gateway, COD, RTO and shipping never shown in one number." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Dukaan Management", href: "/ecommerce-management/", body: "Catalog, orders, COD confirmation, shipping and campaigns run on a weekly rhythm a small team can sustain." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Dukaan Marketing", href: "/ecommerce-marketing/", body: "Instagram, Google, WhatsApp and content planned around Indian seasons, festivals and payday demand." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Dukaan SEO", href: "/ecommerce-seo/", body: "Category and product SEO within Dukaan’s real controls, plus content that answers Indian buying questions." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Meta and Google campaigns judged on delivered, collected orders — not checkout clicks." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Dukaan CRO", href: "/conversion-rate-optimization/", body: "Product pages, prepaid incentives, pincode checks and cart friction tested on real mobile behaviour." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "WhatsApp and email lifecycle flows for replenishment, festivals and win-back, with consent respected." },
  { num: "07", icon: "fa-solid fa-code", title: "Dukaan Development", href: "/ecommerce-development/", body: "Theme, plugins, tracking and integrations inside hosted limits, and a migration path when you outgrow them." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, Hindi-English aware copy and festive creative made for the audience." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Catalog", img: "/images/ind-ind-fashion.webp", alt: "Rails of colourful clothing in a bright fashion store", items: ["Titles, variants, sizes and GST-aware prices", "Categories shoppers recognise, not supplier codes", "Bundles, combos and festive sets", "Light images that still sell on mobile"] },
  { icon: "fa-solid fa-sliders", title: "Store Operations", img: "/images/ind-ind-beauty.webp", alt: "Beauty products arranged on wooden retail shelves", items: ["UPI, gateway and COD rules by pincode and value", "Coupons and free-shipping thresholds with margin floors", "Policies, invoices and contact details kept current"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Delivery", img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", items: ["COD confirmation and address checks before dispatch", "Courier, NDR and RTO follow-up", "Returns and exchange exceptions reviewed weekly"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ind-insight-festive.webp", alt: "Team reviewing performance charts in a meeting", items: ["Delivered and collected revenue, not gross orders", "RTO, prepaid share and repeat rate by category", "Next actions a small team can actually finish"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Meta Ads", "Google", "Reels"], title: "Traffic", img: "/images/ind-journey-discover.webp", alt: "Shopper browsing products on a laptop from a sofa", body: "Demand built deliberately, because a hosted store brings no marketplace footfall with it — search, social and WhatsApp each given a job." },
  { labels: ["CRO", "UPI", "COD"], title: "Conversion", img: "/images/ind-ind-electronics.webp", alt: "Headphones and speakers displayed on a retail wall", body: "Prepaid incentives, honest delivery dates, pincode checks and trust information that turn mobile browsing into delivered orders." },
  { labels: ["WhatsApp", "Email", "Retention"], title: "Repeat Revenue", img: "/images/ind-ind-home.webp", alt: "Bright living room with sofa, plants and wooden furniture", body: "Festival, replenishment and win-back messages to customers you own, so growth stops depending on the next ad rupee." },
];

const buildItemsA = [
  "New Dukaan store setup — plan, domain, GST settings, payments, shipping and launch checklist",
  "Theme configuration with mobile speed budgets for real Indian devices",
  "Catalog build from spreadsheets, Instagram posts or a marketplace listing file",
  "UPI, gateway, COD and prepaid-incentive configuration",
  "WhatsApp catalogue and enquiry flow connected to tracked orders",
];

const buildItemsB = [
  "Courier, label, NDR and RTO process setup",
  "Accounting, invoice, inventory and marketplace integrations where available",
  "Analytics, Meta and Google tracking tested end to end",
  "Plugin selection with a speed and cost budget",
  "A documented Shopify or WooCommerce exit path if the ceiling arrives",
];

const journeyLabels = [
  "Homepage",
  "Category",
  "Product",
  "Cart",
  "Checkout",
  "Purchase",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Categories in shopper language", "Fast mobile search and filters", "Festive and combo collections"] },
  { title: "Product", items: ["Price, delivery date and COD clarity", "Size, material and use answers up front", "Reviews, UPI trust and returns promise"] },
  { title: "Mobile & Cart", items: ["Sticky buy actions and light pages", "Prepaid discount shown before checkout", "Free-shipping threshold stated plainly"] },
  { title: "Checkout & Delivery", items: ["Pincode and phone validation", "COD confirmation without insulting the buyer", "NDR follow-up until delivered or returned"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["WhatsApp and email", "Reviews and UGC", "Referrals and coupons"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["GA4 and ad tracking", "Delivered-order reporting", "RTO by pincode"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Couriers and labels", "Inventory", "Marketplace connections"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["WhatsApp support", "Order tracking", "Returns and exchanges"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting and GST invoicing", "CRM", "POS where needed"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, catalog, payments, COD and RTO, shipping, ads and margin per delivered order. You keep the document." },
  { num: "02", title: "Size the Opportunities", body: "Findings ranked by rupees and effort, so a small team fixes RTO before redesigning banners." },
  { num: "03", title: "Build the Strategy", body: "Twelve months around festivals and seasons, with ninety days detailed and owners named." },
  { num: "04", title: "Implement", body: "Weekly delivery on a shared board, changes checked on real mobile devices." },
  { num: "05", title: "Measure & Optimize", body: "Delivered revenue, prepaid share, RTO, repeat rate and contribution, monthly." },
  { num: "06", title: "Scale or Migrate", body: "Grow what proved out — or move to Shopify before the ceiling costs more than the migration." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Start selling online", fit: "Store, catalog, UPI, COD, shipping and launch without hiring developers." },
  { goal: "Move beyond Instagram DMs", fit: "Tracked orders, payments and delivery, with WhatsApp still in the funnel." },
  { goal: "Cut COD RTO", fit: "Confirmation, pincode rules, prepaid incentives and courier follow-up." },
  { goal: "Grow organic sales", fit: "Category and product SEO within honest Dukaan controls." },
  { goal: "Make ads profitable", fit: "Campaigns judged on delivered, collected orders and margin." },
  { goal: "Win festival seasons", fit: "Combos, cut-offs, stock and campaigns ready before the rush." },
  { goal: "Increase repeat purchases", fit: "WhatsApp and email lifecycle with consent and timing." },
  { goal: "Decide Dukaan or Shopify", fit: "A plain ceiling and total-cost assessment, migration included." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-store", title: "SMB Reality", items: [] },
  { icon: "fa-solid fa-money-bill-wave", title: "COD Honesty", items: [] },
  { icon: "fa-solid fa-comments", title: "WhatsApp Native", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Shopify Advice", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Margin Reporting", items: [] },
  { icon: "fa-solid fa-mobile-screen", title: "Real-Device Testing", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Plans sized for small teams and cash flow, not enterprise theatre.",
  "We report delivered and collected orders, because gross COD sales flatter everyone.",
  "Enquiries, confirmation and retention built where Indian customers already are.",
  "If you have outgrown Dukaan, we say so and plan the move.",
  "Ads, gateway, shipping, RTO and discounts in one contribution number.",
  "Inexpensive Android phones and uneven data are the test, not the office laptop.",
  "One lead coordinating management, marketing and creative.",
  "Your store and data, with a plain account of what moved.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Jaipur Textiles", sub: "Dukaan — ethnic fashion, Jaipur", img: "/images/ind-ind-jewelry.webp", alt: "Gold jewellery and gemstone pieces in a glass display case", challenge: "Strong Instagram demand, orders taken in chats, COD refusals nobody measured.", services: "Store build, COD process and WhatsApp flows.", strategy: "Keep the social funnel, put tracked orders and confirmation underneath it.", execution: "Catalog build, pincode COD rules, prepaid incentive and NDR follow-up.", result: "Festive orders became measurable, and RTO stopped being a surprise.", metrics: [{"value": "UPI", "label": "Prepaid up"}, {"value": "RTO", "label": "Measured"}, {"value": "WhatsApp", "label": "Tracked"}] },
  { name: "Pune Kitchen Co", sub: "Dukaan — kitchenware, Pune", img: "/images/ind-case-kitchenary.webp", alt: "Kitchen with red cookware, open shelves and white tiles", challenge: "A marketplace seller with no own customer list and margins set by commission.", services: "Dukaan management, SEO and retention.", strategy: "Own store for combos and repeat buyers, marketplaces for discovery.", execution: "Category content, combo offers, tracking and lifecycle messages.", result: "Repeat orders began arriving without marketplace commission.", metrics: [{"value": "D2C", "label": "Own list"}, {"value": "Combos", "label": "Higher baskets"}, {"value": "SEO", "label": "Categories"}] },
  { name: "Kochi Wellness", sub: "Dukaan — wellness, Kochi", img: "/images/ind-case-nutriblend.webp", alt: "Customer paying at a wellness store counter with shelves of supplements", challenge: "Good products, slow mobile pages and no replenishment rhythm.", services: "CRO, creative and retention.", strategy: "Lighten the store, answer trust questions, remind before the jar empties.", execution: "Image and plugin audit, product-page rewrite and WhatsApp replenishment.", result: "A faster store and a repeat base that no longer needs a sale to return.", metrics: [{"value": "Mobile", "label": "Faster"}, {"value": "Repeat", "label": "Replenishment"}, {"value": "Plugins", "label": "Consolidated"}] },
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
    <div className="duk-card-head">
      <span className="duk-tile duk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function DukaanAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero duk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Dukaan Agency</Pill>
              <h1>A Dukaan Agency for Indian SMBs and D2C Brands</h1>
              <p className="lead">Setup, management, marketing and creative for Dukaan stores in India — UPI, COD, WhatsApp, couriers and festival demand handled as one operation, with honest advice about when Shopify becomes the better answer.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row duk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dukaan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="duk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-market-mumbai.webp"
                  alt="Mumbai cityscape with new high-rise development"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="duk-hero-stats">
                {heroStats.map((s) => (
                  <div className="duk-hero-stat" key={s.label}>
                    <span className="duk-hero-stat-icon">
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
      <section className="section duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Dukaan challenges we solve</h2>
            <p className="lead">Dukaan makes opening a store easy. It does not bring traffic, confirm COD orders, stop RTO or make ads profitable. Those are the problems we are hired for.</p>
          </div>
          <div className="duk-prob-grid">
            {problems.map((p) => (
              <article className="duk-prob-card" key={p.title}>
                <span className="duk-tile duk-tile-orange duk-tile-lg">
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
      <section className="section section-soft duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Dukaan services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page; this page is about how they behave for an Indian SMB on a hosted, phone-first platform.</p>
          </div>
          <div className="duk-services-grid">
            {services.map((s) => (
              <article className="duk-service-card" key={s.num}>
                <p className="duk-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="duk-closing">Comparing platforms? See <Link href="/shopify-agency/">Shopify</Link>, our <Link href="/ecommerce-agency-india/">India eCommerce</Link> page or <Link href="/platforms/">all platforms we support</Link>. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Dukaan store management</h2>
            <p className="lead">Catalog, orders, COD confirmation, dispatch, NDR and campaigns — documented weekly work, not founder memory.</p>
          </div>
          <div className="duk-ops-grid">
            {opsCards.map((c) => (
              <article className="duk-ops-card" key={c.title}>
                <Image
                  className="duk-card-img"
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
          <p className="duk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, sized for Indian SMB teams and cash flow.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Dukaan marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. A Dukaan store has no marketplace footfall, so traffic must be built, conversion must survive COD, and repeat revenue must be owned.</p>
          </div>
          <div className="duk-lanes-grid">
            {lanes.map((lane) => (
              <article className="duk-lane-card" key={lane.title}>
                <Image
                  className="duk-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="duk-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="duk-lane-label-item">
                      <h4 className="duk-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right duk-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down duk-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="duk-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Dukaan development &amp; configuration</h2>
            <p className="lead">Hosted software with real limits. We configure theme, plugins, tracking and integrations inside them, and keep a migration path documented rather than pretending the ceiling is not there.</p>
          </div>
          <Image
            className="duk-build-img"
            src="/images/ecommerce-app-development-hero.webp"
            alt="A team designing a mobile app interface on screens and sketches"
            width={1920}
            height={960}
          />
          <p className="duk-build-intro">Ten areas we work in on Dukaan. Payments, COD rules and shipping come first, because a store that cannot deliver profitably does not need more ads.</p>
          <div className="duk-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="duk-closing">The full engineering and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section duk-page duk-navy">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Dukaan CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in Indian ways: slow pages on real phones, unclear COD, guessed delivery dates, addresses that couriers cannot find. We measure delivered orders, not clicks.</p>
          </div>
          <div className="duk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="duk-journey-item">
                <h4 className="duk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right duk-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="duk-conv-grid">
            {conversionCards.map((c) => (
              <article className="duk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list duk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="duk-closing duk-closing-navy">Checkout control is bounded, which makes prepaid, pincode and trust messaging before checkout matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Dukaan plugins &amp; integrations</h2>
            <p className="lead">The plugin ecosystem is smaller than Shopify’s, so each tool must earn its speed and subscription cost.</p>
          </div>
          <div className="duk-stack-grid">
            {stackCards.map((c) => (
              <article className="duk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="duk-closing">Every engagement starts with a plugin and integration audit: payments, couriers, accounting and marketing tools checked for overlap, cost and mobile speed.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Dukaan growth process</h2>
            <p className="lead">Six steps. Margin per delivered order sits at the front, because growth that increases RTO is not growth.</p>
          </div>
          <div className="duk-steps-grid">
            {steps.map((s) => (
              <article className="duk-step-card" key={s.num}>
                <p className="duk-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="duk-closing">The constraint is as often RTO and cash flow as traffic. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Dukaan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — profitable delivered orders beat a prettier store.</p>
          </div>
          <div className="duk-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`duk-compare-row${i % 2 === 1 ? " duk-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Dukaan agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="duk-why-grid">
            {whyUs.map((w, i) => (
              <article className="duk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Dukaan results &amp; case studies</h2>
            <p className="lead">Three Indian store engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="duk-case-grid">
            {cases.map((c) => (
              <article className="duk-case-card" key={c.name}>
                <Image
                  className="duk-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="duk-case-sub">{c.sub}</p>
                <div>
                  <p className="duk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="duk-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="duk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="duk-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="duk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="duk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="duk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row duk-case-btns">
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
      <section className="section duk-page">
        <div className="container">
          <div className="duk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Dukaan FAQs</h2>
            <p className="lead">Eight questions that come up in most Dukaan conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section duk-page final-cta-blue duk-cta">
        <div className="container">
          <h2>Find out what your Indian store is really making</h2>
          <p className="lead">Book a Dukaan audit. We will review store, catalog, UPI and COD, RTO, shipping, ads, retention and margin, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row duk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dukaan audit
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
