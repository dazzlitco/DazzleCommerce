import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wuilt Agency Egypt | Arabic Store & COD Experts",
  description: "Wuilt agency for Egyptian sellers: Arabic no-code stores, cash on delivery, courier zones, social traffic, costs and pounds per delivered order.",
  alternates: { canonical: "https://dazzlecommerce.com/wuilt-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/wuilt-agency/", siteName: "Dazzle Commerce",
    title: "Wuilt Agency Egypt | Arabic Store & COD Experts", description: "Wuilt agency for Egyptian sellers: Arabic no-code stores, cash on delivery, courier zones, social traffic, costs and pounds per delivered order.",
  },
  twitter: {
    card: "summary_large_image", title: "Wuilt Agency Egypt | Arabic Store & COD Experts", description: "Wuilt agency for Egyptian sellers: Arabic no-code stores, cash on delivery, courier zones, social traffic, costs and pounds per delivered order.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "How to start a Wuilt store in Egypt?", a: "Pick the plan, connect your domain, load a tight catalogue in Arabic, set Egyptian-pound prices, cash on delivery and card options where available, agree courier zones beyond Cairo, and build the phone-confirmation habit before ads. Wuilt removes the coding; it does not remove stock, margin or delivery work." },
  { q: "Who is Wuilt for?", a: "Egyptian small businesses and Facebook or Instagram sellers who need an Arabic, no-code store fast, plus regional sellers testing demand. Large catalogues, complex B2B or heavy customisation will feel the ceiling and should compare ExpandCart or Shopify early." },
  { q: "What does Wuilt cost?", a: "Subscription by plan, plus domain, payment charges where cards are used, courier and COD collection costs, ads and the refusals nobody budgets. We calculate Egyptian pounds kept per delivered order, because the plan fee is the smallest honest number." },
  { q: "Why is cash on delivery still central?", a: "Many Egyptian buyers trust the doorstep more than a card form. COD converts, then refusals and fake orders tax you — hence phone confirmation, address quality and refusal reporting by governorate and campaign." },
  { q: "Wuilt, ExpandCart, Salla or Shopify?", a: "Wuilt for a fast Egyptian start; ExpandCart for deeper MENA multi-country selling; Salla where Saudi and Gulf gravity dominates; Shopify for the largest ecosystem at higher assembly cost. Catalogue, team and country decide." },
  { q: "What about Egyptian tax and e-invoicing?", a: "Tax registration, VAT and e-invoicing obligations depend on your business and change; your Egyptian accountant sets them. We keep store records, invoices and customer data in your name so advice can actually be followed." },
  { q: "Does Wuilt bring traffic?", a: "No. It is your store, not Jumia or Amazon Egypt. Facebook, Instagram, TikTok, WhatsApp and Google in Arabic must be built deliberately and judged on delivered orders." },
  { q: "What happens when we outgrow it?", a: "Domain, products, customers and list travel if we kept them yours from day one. Outgrowing a starter platform is success, provided migration was planned before pain forced it." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "بالعربي", label: "Arabic no-code store" },
  { icon: "fa-solid fa-money-bill-wave", value: "EGP + COD", label: "Pounds at the doorstep" },
  { icon: "fa-solid fa-truck-fast", value: "المحافظات", label: "Beyond Cairo" },
  { icon: "fa-solid fa-store", value: "Your traffic", label: "No marketplace buyers" },
];

const heroChecks = [
  "Built for page sellers escaping direct messages: sizes, stock and confirmation replacing screenshots and memory",
  "COD refusals measured by governorate and ad set, because courier fees both ways are the silent margin killer",
  "Honest ceiling advice — Wuilt fast and simple now, ExpandCart or Shopify when catalogue and team demand it",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Orders living in chats", body: "Sizes sold twice, addresses in screenshots, stock in one head." },
  { icon: "fa-solid fa-credit-card", title: "Refusals never counted", body: "Parcels rejected at doors, courier paid twice, ads praised anyway." },
  { icon: "fa-solid fa-bullhorn", title: "Store launched, buyers assumed", body: "No traffic plan because the website exists." },
  { icon: "fa-solid fa-truck-fast", title: "Ads to a thin page", body: "Three photos, no delivery promise, price without shipping." },
  { icon: "fa-solid fa-money-bill-wave", title: "Cairo-only promises", body: "Governorates given capital delivery times nobody keeps." },
  { icon: "fa-solid fa-file-invoice", title: "No phone confirmation", body: "Fake and mistyped COD orders shipped at full cost." },
  { icon: "fa-solid fa-comments", title: "Arabic copy unproofed", body: "Dialect, spelling and trust left to chance." },
  { icon: "fa-solid fa-store", title: "Margin never totalled", body: "Product, ad, courier, refusal and plan in separate heads." },
  { icon: "fa-solid fa-mobile-screen", title: "List never built", body: "Every buyer rented again from Meta or TikTok." },
  { icon: "fa-solid fa-layer-group", title: "Returns negotiated in chat", body: "Each case invented, customers learning inconsistency." },
  { icon: "fa-solid fa-chart-pie", title: "Ceiling hit silently", body: "Team and catalogue forced into starter limits." },
  { icon: "fa-solid fa-percent", title: "Tax assumed away", body: "Registration and e-invoicing ignored because setup was easy." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Wuilt Store Management", href: "/ecommerce-management/", body: "Catalogue, orders, COD, couriers and support run weekly for Egyptian sellers." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Social Traffic in Arabic", href: "/ecommerce-marketing/", body: "Facebook, Instagram, TikTok, WhatsApp and Google as one system." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Arabic SEO Within Limits", href: "/ecommerce-seo/", body: "Product and guide content buyers search, honest about platform controls." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Ads Judged on Delivery", href: "/ecommerce-ppc/", body: "Campaigns measured to kept orders in pounds, not clicks." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Mobile CRO", href: "/conversion-rate-optimization/", body: "Product pages, COD presentation and shipping clarity on real phones." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "WhatsApp and Email Retention", href: "/email-retention-marketing/", body: "Lists you own, repeat offers and win-back." },
  { num: "07", icon: "fa-solid fa-code", title: "Setup and Configuration", href: "/ecommerce-development/", body: "Theme, domain, payments, zones, taxes and tracking inside hosted limits." },
  { num: "08", icon: "fa-solid fa-camera", title: "Photography and Short Video", href: "/ecommerce-creative-content/", body: "Egyptian products shot for feeds and product pages together." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue behind the page", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Variants and stock in one truth", "Arabic names, sizes and fabric detail", "Collections for campaigns and seasons", "Prices with courier reality inside"] },
  { icon: "fa-solid fa-credit-card", title: "COD and checkout", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Cash first, cards and wallets where available", "Phone confirmation before dispatch", "Address and landmark quality"] },
  { icon: "fa-solid fa-truck-fast", title: "Couriers and governorates", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Zones, times and COD collection by region", "Refusal and return routines", "Support on WhatsApp where buyers are"] },
  { icon: "fa-solid fa-chart-column", title: "Pounds-kept reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Refusals by campaign and governorate", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Meta ads", "TikTok", "WhatsApp", "Google"], title: "Traffic you must create", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Wuilt supplies no buyers, so Arabic social and search are built and judged on delivered orders." },
  { labels: ["Product page", "COD trust", "Mobile"], title: "Convert the click", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Delivery promise, sizes and payment clarity on the phones Egypt actually uses." },
  { labels: ["WhatsApp list", "Email", "Repeat"], title: "Own the second order", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Customers reachable without renting Meta again every month." },
];

const buildItemsA = [
  "Plan, theme, domain and records reviewed first",
  "COD, cards and local methods configured as available",
  "Courier zones beyond Cairo and Alexandria",
  "Tax and e-invoicing aligned to your accountant",
  "Catalogue and variants built for phones",
];

const buildItemsB = [
  "Analytics and ad tracking tested with real orders",
  "WhatsApp, email and customer lists in your name",
  "Returns and refusal processes documented",
  "Jumia or Amazon Egypt used without dependence",
  "A step-up plan for ExpandCart or Shopify",
];

const journeyLabels = [
  "Feed or search",
  "Arabic product page",
  "COD order",
  "Phone confirmation",
  "Courier",
  "Repeat on WhatsApp",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Social in Egyptian dialect where it fits", "Marketplaces tested, not obeyed", "List built from day one"] },
  { title: "Product page", items: ["Pounds, shipping and sizes clear", "Real photos and fabric detail", "Delivery by governorate"] },
  { title: "Checkout", items: ["COD without suspicion", "Phone number quality", "No surprise courier fee"] },
  { title: "After dispatch", items: ["Confirmation and tracking messages", "Returns without a fight", "Second order invited"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Payments", items: ["COD collection discipline", "Cards and wallets where offered", "Payout reconciliation"] },
  { icon: "fa-solid fa-truck-fast", title: "Couriers", items: ["Zones and rates", "Labels and dispatch", "Refusal tracking"] },
  { icon: "fa-solid fa-file-invoice", title: "Records", items: ["Invoicing and tax files", "Stock across channels", "Customer data you own"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["WhatsApp and email lists", "Meta and TikTok tracking", "Reviews where they fit"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Pounds per delivered order", "Campaign and governorate reports", "Backups before migration"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Margin audit", body: "Store, ads, COD refusals, couriers, tax records and list." },
  { num: "02", title: "Rank the leaks", body: "Refusals and thin pages before new traffic." },
  { num: "03", title: "Ninety-day plan", body: "Catalogue, campaigns and seasons with owners." },
  { num: "04", title: "Build and confirm", body: "Store, zones, tracking and phone scripts tested." },
  { num: "05", title: "Measure delivered", body: "Kept orders and pounds monthly, not dashboard orders." },
  { num: "06", title: "Scale or step up", body: "Grow on Wuilt or migrate before the ceiling hurts." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch in Egypt properly", fit: "Arabic catalogue, COD, zones and confirmation." },
  { goal: "Escape direct messages", fit: "Stock and orders behind the content." },
  { goal: "Cut COD refusals", fit: "Phone scripts and campaign reporting." },
  { goal: "Sell beyond Cairo", fit: "Governorate promises couriers keep." },
  { goal: "Know pounds kept", fit: "Ads, courier, refusals and plan together." },
  { goal: "Build repeat buyers", fit: "WhatsApp and email you own." },
  { goal: "Prepare Ramadan and peaks", fit: "Stock, couriers and support sized early." },
  { goal: "Decide the step up", fit: "ExpandCart or Shopify compared honestly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Egyptian reality", items: [] },
  { icon: "fa-solid fa-store", title: "Refusal maths", items: [] },
  { icon: "fa-solid fa-percent", title: "Arabic first", items: [] },
  { icon: "fa-solid fa-envelope", title: "List ownership", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Accountant-aware", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Ceiling honesty", items: [] },
  { icon: "fa-solid fa-people-group", title: "One lead", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Delivered-order reporting", items: [] },
];

const whyUsBodies = [
  "Governorates, COD and dialect, not a translated template.",
  "Courier both ways counted in every campaign.",
  "Copy proofed for buyers, not suppliers.",
  "Customers reachable without Meta's permission.",
  "E-invoicing questions sent to your accountant early.",
  "We will name the month Wuilt stops fitting.",
  "Store, ads and retention under one owner.",
  "Kept orders and pounds, monthly.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: Cairo clothing page", sub: "Wuilt — Instagram to store", img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", challenge: "Chat orders, sizes sold twice, refusals uncounted.", services: "Build, confirmation and ads.", strategy: "Catalogue behind content, phone check before dispatch.", execution: "Size discipline, refusal report, WhatsApp list.", result: "Illustrative aim: the page sells, a system fulfils.", metrics: [{"value": "Confirmed", "label": "COD orders"}, {"value": "Single", "label": "Stock truth"}, {"value": "Counted", "label": "Refusals"}] },
  { name: "Illustrative: Alexandria cosmetics", sub: "Wuilt — Egyptian D2C", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "Ads to thin pages, no delivery promise, repeat buyers lost.", services: "Rebuild, CRO and retention.", strategy: "Trust and zones before more spend.", execution: "Arabic copy proofed, governorate promises, list capture.", result: "Illustrative aim: same ads, store worth landing on.", metrics: [{"value": "Clear", "label": "Delivery"}, {"value": "Proofed", "label": "Arabic"}, {"value": "Owned", "label": "Repeat list"}] },
  { name: "Illustrative: Homeware brand growing up", sub: "Wuilt — then the step up", img: "/images/etsy-hero.webp", alt: "Hands shaping clay on a pottery wheel in a maker workshop", challenge: "Catalogue and team pressing starter limits, fear of moving.", services: "Audit and migration plan.", strategy: "Stay until ceiling costs money, move once.", execution: "Products, customers and domain prepared.", result: "Illustrative aim: growth planned, not forced.", metrics: [{"value": "Named", "label": "Ceiling"}, {"value": "Portable", "label": "Data"}, {"value": "Planned", "label": "Migration"}] },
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
              <Pill icon="fa-solid fa-store">Egyptian stores, Arabic first</Pill>
              <h1>A Wuilt Agency for Egyptian Page Sellers Becoming Stores</h1>
              <p className="lead">Wuilt gives Egyptian businesses an Arabic, no-code store without a development project — then the real work starts: COD refusals, courier zones beyond Cairo, phone confirmation and traffic no storefront supplies. We build and run Wuilt stores for social sellers and small brands, in pounds per delivered order.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wui-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my Wuilt margins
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
            <h2>What a no-code store does not fix</h2>
            <p className="lead">Wuilt removes coding, not stock chaos, fake COD orders or governorate delivery. Twelve problems we are actually hired for:</p>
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
            <h2>Store, social traffic and COD</h2>
            <p className="lead">Eight services shaped by Egyptian payments, couriers and Arabic feeds.</p>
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
          <p className="wui-closing">Weighing the regional routes? Compare <Link href="/expandcart-agency/">ExpandCart</Link>, <Link href="/youcan-agency/">YouCan</Link> or <Link href="/shopify-agency/">Shopify</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> in the full index. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Orders, confirmation and couriers</h2>
            <p className="lead">Catalogue, COD, zones and WhatsApp support as documented weekly work, not chat improvisation.</p>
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
          <p className="wui-closing">Run like our <Link href="/ecommerce-management/">eCommerce management</Link> service, shrunk to Egyptian small-business reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Traffic you create, orders you keep</h2>
            <p className="lead">Social and search in Arabic, a mobile store that converts COD buyers, and lists that make the second order cheaper.</p>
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
          <p className="wui-closing">Methods behind the lanes: <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Setup inside hosted limits</h2>
            <p className="lead">Arabic-first configuration, Egyptian courier zones and social-selling workflows — with the ceiling named before you hit it.</p>
          </div>
          <Image
            className="wui-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="wui-build-intro">Ten setup jobs. Payments, zones, tax records and margin before decoration, because a pretty store losing pounds per parcel is a hobby.</p>
          <div className="wui-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="wui-closing">Tracking, integrations and the eventual step-up store sit on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section wui-page wui-navy">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Mobile pages COD buyers trust</h2>
            <p className="lead">Shipping surprises, unproofed Arabic and delivery promises nobody believes leak more than design. We measure kept orders.</p>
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
          <p className="wui-closing wui-closing-navy">Hosted checkout has boundaries, so trust around it carries the sale. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Couriers, lists and records</h2>
            <p className="lead">Wuilt bundles basics; COD discipline, invoicing files and honest reporting add the value.</p>
          </div>
          <div className="wui-stack-grid">
            {stackCards.map((c) => (
              <article className="wui-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wui-closing">We audit payments, zones, taxes and what data could travel if you stepped up tomorrow.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages from refusals to repeat</h2>
            <p className="lead">How to start a Wuilt store is easy; margin per delivered order is the discipline that follows.</p>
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
          <p className="wui-closing">Shipping and confirmation are marketing here. A refused parcel wastes the ad that bought it.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section wui-page">
        <div className="container">
          <div className="wui-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>By Egyptian business problem</h2>
            <p className="lead">Direct-message chaos, refusals or the ceiling — pick the row costing pounds now.</p>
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
            <h2>Why sellers trust us with COD</h2>
            <p className="lead">Governorate realism, refusal maths and ceiling honesty you can check.</p>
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
            <h2>Illustrative Wuilt engagements</h2>
            <p className="lead">Clothing page, cosmetics and a brand growing up — labelled patterns, no invented returns.</p>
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
            <h2>Wuilt costs, COD and ceiling questions</h2>
            <p className="lead">How to start, who it fits and what delivered orders really cost. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section wui-page final-cta-blue wui-cta">
        <div className="container">
          <h2>What is your store keeping in pounds?</h2>
          <p className="lead">We will review catalogue, ads, COD refusals, courier zones, tax records and your list, then name two fixes — and whether Wuilt still fits.</p>
          <div className="btn-row wui-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my Wuilt margins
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
