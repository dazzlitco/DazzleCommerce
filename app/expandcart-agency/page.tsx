import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ExpandCart Agency | Arabic RTL Stores for MENA Brands",
  description: "ExpandCart agency for MENA brands: Arabic RTL stores, mada and regional gateways, COD control, couriers, ZATCA-aware records and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/expandcart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/expandcart-agency/", siteName: "Dazzle Commerce",
    title: "ExpandCart Agency | Arabic RTL Stores for MENA Brands", description: "ExpandCart agency for MENA brands: Arabic RTL stores, mada and regional gateways, COD control, couriers, ZATCA-aware records and growth.",
  },
  twitter: {
    card: "summary_large_image", title: "ExpandCart Agency | Arabic RTL Stores for MENA Brands", description: "ExpandCart agency for MENA brands: Arabic RTL stores, mada and regional gateways, COD control, couriers, ZATCA-aware records and growth.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "How to start an ExpandCart store?", a: "Choose a plan, register the business details for your country, connect a domain, load an Arabic-first catalogue, then configure the parts global templates forget: local gateways, cash on delivery rules, courier zones, VAT and WhatsApp support. Launch in one country properly before cloning prices across the Gulf." },
  { q: "What does ExpandCart cost in general?", a: "A subscription that varies by plan, plus gateway fees, COD collection and refusal losses, couriers, domain, any paid theme or app, and accounting. In Egypt the courier and refused parcels often matter more than the subscription; we model cost per delivered order in EGP, SAR or AED." },
  { q: "Who is ExpandCart actually for?", a: "MENA small and mid-sized brands that need Arabic RTL, regional payments and couriers without assembling them on Shopify. It is less compelling for a Saudi-only store that Salla or Zid serves natively, or for complex custom checkout." },
  { q: "Does ExpandCart supply customers?", a: "No. noon and Amazon rent you demand; ExpandCart gives you the shop. Instagram, TikTok, Snapchat, Google, WhatsApp and email have to bring people, which is why traffic planning starts with the build." },
  { q: "How do you stop COD refusals eating margin?", a: "Confirmation by WhatsApp or phone, address landmarks, refusal history by city and campaign, deposits or prepay incentives where the market accepts them, and pausing ad sets that generate orders nobody accepts." },
  { q: "Which payments matter by country?", a: "mada and Apple Pay in Saudi Arabia, cards and Fawry-style options in Egypt, KNET in Kuwait, Tabby or Tamara where instalments fit the basket — availability depends on your gateway and licence, so we verify before promising." },
  { q: "What about ZATCA, VAT and e-invoicing?", a: "Saudi e-invoicing, Egyptian tax records and Gulf VAT remain your obligations. We configure store taxes and document flows to your adviser's position; software alone does not make a business compliant." },
  { q: "ExpandCart, Salla, Zid or Shopify?", a: "Salla and Zid are formidable inside Saudi Arabia. ExpandCart earns its place across Egypt and several MENA markets. Shopify wins on ecosystem and customisation, at more assembly and cost. Country first, platform second." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "Arabic", label: "RTL done right" },
  { icon: "fa-solid fa-money-bill-wave", value: "COD", label: "Controlled" },
  { icon: "fa-solid fa-credit-card", value: "Gateways", label: "Regional" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "Arabic written and proofed as the first language, with RTL forms, numerals and checkout tested on phones",
  "Cash on delivery run as a confirmation and refusal system, city by city",
  "Country-by-country gateways, couriers and tax — Cairo is not Riyadh with a currency switch",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "RTL mirrored, not designed", body: "An English store flipped sideways, with Arabic copy nobody proofread." },
  { icon: "fa-solid fa-credit-card", title: "COD refusals unmeasured", body: "Cash orders shipped blind, refused at the door, margin gone." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A store launched as if ExpandCart supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Gateways half-configured", body: "Cards working, wallets and local methods missing at checkout." },
  { icon: "fa-solid fa-money-bill-wave", title: "Addresses that fail", body: "No confirmation step where postcodes do not pinpoint a door." },
  { icon: "fa-solid fa-file-invoice", title: "VAT and e-invoicing vague", body: "Tax obligations discovered by the accountant, not the store setup." },
  { icon: "fa-solid fa-comments", title: "WhatsApp disconnected", body: "Buyers message there; orders and support live somewhere else." },
  { icon: "fa-solid fa-store", title: "Two languages, one neglected", body: "English updated weekly, Arabic left a season behind." },
  { icon: "fa-solid fa-mobile-screen", title: "Currencies without pricing", body: "Multi-currency switched on with no country pricing strategy." },
  { icon: "fa-solid fa-layer-group", title: "Courier promises copied", body: "Delivery times promised for the capital, broken everywhere else." },
  { icon: "fa-solid fa-chart-pie", title: "Ramadan unplanned", body: "The biggest trading moments met with an ordinary calendar." },
  { icon: "fa-solid fa-percent", title: "Margins never totalled", body: "Subscription, gateway, COD losses and courier costs never in one number." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "ExpandCart Store Build", href: "/ecommerce-management/", body: "Theme, domain, Arabic and English catalogue, taxes and tracking configured for one launch country." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "MENA Payments Setup", href: "/ecommerce-marketing/", body: "Cards, mada, Apple Pay, KNET, Fawry-style options or BNPL where your gateway and licence allow, beside controlled COD." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Courier and COD Operations", href: "/ecommerce-seo/", body: "Bosta, Aramex, SMSA or local carriers zoned by city, with confirmation scripts and refusal reporting." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Arabic SEO", href: "/ecommerce-ppc/", body: "Category and product content in the dialect-aware Arabic buyers search, within ExpandCart's real SEO controls." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Social and Search Ads", href: "/conversion-rate-optimization/", body: "Instagram, TikTok, Snapchat and Google judged on delivered orders, not cheap COD form fills." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "WhatsApp and Retention", href: "/email-retention-marketing/", body: "Order updates, repeat offers and support where MENA customers actually reply, with email as the owned backstop." },
  { num: "07", icon: "fa-solid fa-code", title: "RTL Conversion Work", href: "/ecommerce-development/", body: "Product pages, size guidance, delivery promises and checkout tested right-to-left on mid-range phones." },
  { num: "08", icon: "fa-solid fa-camera", title: "Multi-Country Expansion", href: "/ecommerce-creative-content/", body: "Egypt, Saudi, UAE or Kuwait added as separate operations with their own prices, couriers and tax." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue in Two Languages", img: "/images/ecommerce-web-design-category-template.webp", alt: "Arabic product page on a phone for an ExpandCart store", items: ["Arabic first, English kept in step", "Sizes, fabrics and ingredients localised", "Stock shared without overselling", "Prices set per country, not converted blindly"] },
  { icon: "fa-solid fa-credit-card", title: "Payments and COD", img: "/images/conversion-rate-optimization-hero.webp", alt: "Checkout showing regional payment choices", items: ["Gateways verified for your licence", "COD confirmation before dispatch", "Refusals coded by city and campaign"] },
  { icon: "fa-solid fa-truck-fast", title: "Couriers and Addresses", img: "/images/ret-unbox.webp", alt: "Courier parcel prepared for a MENA delivery", items: ["Landmarks where postcodes do not pinpoint doors", "Capital and province promises separated", "Returns collected without a fight"] },
  { icon: "fa-solid fa-chart-column", title: "Delivered-Order Reporting", img: "/images/tlm-dashboard.webp", alt: "Dashboard of delivered orders and refusal rates", items: ["Margin after courier and COD losses", "Ads judged on kept parcels", "Repeat buyers by country"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Instagram", "TikTok", "Snapchat", "Google"], title: "Demand You Must Create", img: "/images/ecommerce-seo-hero.webp", alt: "Arabic social content planned for an ExpandCart store", body: "ExpandCart brings no marketplace crowd. Arabic content, creators, search and WhatsApp broadcasts build the visit, and every campaign is read through to parcels customers actually accepted." },
  { labels: ["RTL page", "Local payments", "COD trust"], title: "Converting in Arabic", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Right-to-left product page on a mobile phone", body: "Clear Arabic copy, familiar payment marks, delivery dates by city and a confirmation step that feels like service rather than suspicion." },
  { labels: ["WhatsApp", "Email", "Ramadan"], title: "Repeat Orders", img: "/images/ret-email.webp", alt: "Customer message thread beside packaged orders", body: "Lists you own, Ramadan and White Friday calendars, and replenishment offers timed to how households in Cairo, Riyadh and Dubai actually buy." },
];

const buildItemsA = [
  "Plan, domain and theme chosen for Arabic RTL performance on phones",
  "Gateways tested with real transactions in the launch currency",
  "Courier zones, COD fees and refusal rules written before ads",
  "VAT, ZATCA or Egyptian records aligned with your adviser",
  "Catalogue, variants and search built in Arabic first",
];

const buildItemsB = [
  "Analytics and ad pixels checked against delivered orders",
  "WhatsApp number, support hours and reply scripts connected",
  "Returns and exchange process priced into margin",
  "noon or Amazon listings coordinated without stock lies",
  "Exit plan documented if Salla, Zid or Shopify later fits better",
];

const journeyLabels = [
  "Arabic ad",
  "RTL product page",
  "WhatsApp confirm",
  "Courier",
  "Cash or card",
  "Repeat order",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Creators and search in local Arabic", "Marketplaces used for reach, not dependence", "WhatsApp list built from day one"] },
  { title: "Product Page", items: ["Price, COD and delivery city clear", "Real sizes and fabric detail", "Reviews from the same country"] },
  { title: "Checkout", items: ["mada, cards, wallets or COD as expected", "Address landmarks captured", "No surprise courier fee"] },
  { title: "At the Door", items: ["Confirmation before dispatch", "Courier calls that succeed", "Exchange offered before refund"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Gateways", items: ["Regional cards and wallets", "BNPL where basket size justifies it", "Payout reconciliation by currency"] },
  { icon: "fa-solid fa-truck-fast", title: "Couriers", items: ["City zones and COD collection", "Label and pickup workflow", "Refusal and return tracking"] },
  { icon: "fa-solid fa-file-invoice", title: "Tax and Records", items: ["ZATCA or local e-invoicing flow", "VAT reports for your adviser", "Stock across store and marketplaces"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["WhatsApp and email lists", "Arabic ad tracking", "Reviews and loyalty"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Delivered margin by city", "Refusal rate by campaign", "Data exports you own"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Country Audit", body: "Licence, gateways, couriers, tax, catalogue and COD behaviour in the launch market." },
  { num: "02", title: "Margin per Parcel", body: "Subscription, gateway, courier, refusals and ads in one delivered-order number." },
  { num: "03", title: "Arabic Build", body: "Store, content and confirmation scripts written for local buyers." },
  { num: "04", title: "Test Orders", body: "Card, COD, a province address and a return, placed before customers do." },
  { num: "05", title: "Trade the Calendar", body: "Ramadan, Eid, White Friday and payday rhythms staffed and stocked." },
  { num: "06", title: "Add Countries Slowly", body: "A second market only when the first delivers profitably." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch in Egypt", fit: "Arabic store, Fawry-style payments, Bosta-style courier logic and COD control." },
  { goal: "Sell into Saudi Arabia", fit: "mada, ZATCA records and an honest Salla comparison." },
  { goal: "Cut COD refusals", fit: "Confirmation, address quality and campaign-level refusal data." },
  { goal: "Escape Instagram DMs", fit: "Catalogue, stock and payments behind the content." },
  { goal: "Know delivered margin", fit: "Courier and refused parcels inside the number." },
  { goal: "Prepare for Ramadan", fit: "Stock, support hours and delivery cut-offs moved early." },
  { goal: "Open a second country", fit: "New prices, couriers and tax, not a currency toggle." },
  { goal: "Decide the platform ceiling", fit: "ExpandCart, Salla, Zid or Shopify costed plainly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Arabic First", items: [] },
  { icon: "fa-solid fa-store", title: "COD Measured", items: [] },
  { icon: "fa-solid fa-percent", title: "Country by Country", items: [] },
  { icon: "fa-solid fa-envelope", title: "Gateway Realism", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Courier Maths", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "WhatsApp Native", items: [] },
  { icon: "fa-solid fa-people-group", title: "Tax-Aware", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Honest Ceilings", items: [] },
];

const whyUsBodies = [
  "RTL proofed by readers, not mirrored and hoped.",
  "Refusals coded by city, campaign and product.",
  "Cairo, Riyadh and Dubai get separate operations.",
  "Methods verified for your licence before promises.",
  "Delivered parcels, not order counts, drive decisions.",
  "Support where customers already message.",
  "ZATCA and VAT aligned with your adviser.",
  "Salla, Zid or Shopify recommended when they fit better.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Cairo Beauty Brand", sub: "ExpandCart — Egypt, Arabic first", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "English-first store, COD refusals uncounted, WhatsApp orders outside the system.", services: "Rebuild, COD control and paid social.", strategy: "Arabic storefront, confirmation step, refusal reporting by city.", execution: "RTL proofing, address checks and prepay incentives tested carefully.", result: "Illustrative outcome: COD kept, its losses finally visible and falling.", metrics: [{"value": "Arabic", "label": "First"}, {"value": "COD", "label": "Measured"}, {"value": "Refusals", "label": "Tracked"}] },
  { name: "Illustrative: The Gulf Homeware Seller", sub: "ExpandCart — multi-country MENA", img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", challenge: "Three currencies, one price list, courier promises broken outside capitals.", services: "Country pricing, shipping and SEO.", strategy: "Each market priced and promised on its own costs.", execution: "Zoned delivery, local gateways and Arabic and English search content.", result: "Illustrative outcome: expansion that stops subsidising itself.", metrics: [{"value": "Pricing", "label": "By country"}, {"value": "Delivery", "label": "Honest"}, {"value": "Gateways", "label": "Local"}] },
  { name: "Illustrative: The Modest Fashion Label", sub: "ExpandCart — social to store", img: "/images/jwl-gifting.webp", alt: "A gift box lined with white tissue paper", challenge: "Instagram demand, direct-message orders, sizes sold twice.", services: "Build, inventory and retention.", strategy: "A real catalogue behind content that already converted.", execution: "Stock discipline, Ramadan calendar and email and WhatsApp lists you own.", result: "Illustrative outcome: peak season met with a system, not heroics.", metrics: [{"value": "Stock", "label": "One truth"}, {"value": "Ramadan", "label": "Planned"}, {"value": "List", "label": "Owned"}] },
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
    <div className="exc-card-head">
      <span className="exc-tile exc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ExpandCartAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero exc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ExpandCart Agency</Pill>
              <h1>An ExpandCart Agency for Arabic-First MENA Brands</h1>
              <p className="lead">ExpandCart agency work for merchants in Egypt, Saudi Arabia, the UAE and Kuwait: Arabic RTL stores, mada and regional gateways, cash on delivery that is confirmed rather than feared, and couriers zoned by city. The platform supplies local plumbing; we supply traffic, margin discipline and honest advice versus Salla, Zid and Shopify.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row exc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ExpandCart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="exc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-journey-discover.webp"
                  alt="Shopper holding a smartphone while browsing online"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="exc-hero-stats">
                {heroStats.map((s) => (
                  <div className="exc-hero-stat" key={s.label}>
                    <span className="exc-hero-stat-icon">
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
      <section className="section exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where MENA stores leak money</h2>
            <p className="lead">An English store flipped sideways, COD parcels refused in the provinces, Ramadan met with ordinary stock. The leaks are local, so the repairs must be.</p>
          </div>
          <div className="exc-prob-grid">
            {problems.map((p) => (
              <article className="exc-prob-card" key={p.title}>
                <span className="exc-tile exc-tile-orange exc-tile-lg">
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
      <section className="section section-soft exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>ExpandCart services</h2>
            <p className="lead">Build, payments, couriers, Arabic SEO and retention — sequenced around delivered orders.</p>
          </div>
          <div className="exc-services-grid">
            {services.map((s) => (
              <article className="exc-service-card" key={s.num}>
                <p className="exc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="exc-closing">Comparing routes? See <Link href="/salla-agency/">Salla</Link>, <Link href="/zid-agency/">Zid</Link> or <Link href="/shopify-agency/">Shopify</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Running the store each week</h2>
            <p className="lead">Catalogue in two languages, confirmation calls, courier exceptions and refusal rates, visible in one report.</p>
          </div>
          <div className="exc-ops-grid">
            {opsCards.map((c) => (
              <article className="exc-ops-card" key={c.title}>
                <Image
                  className="exc-card-img"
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
          <p className="exc-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Traffic, RTL conversion and repeat orders</h2>
            <p className="lead">ExpandCart is not noon. Demand must be created in Arabic, converted on phones and kept through WhatsApp.</p>
          </div>
          <div className="exc-lanes-grid">
            {lanes.map((lane) => (
              <article className="exc-lane-card" key={lane.title}>
                <Image
                  className="exc-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="exc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="exc-lane-label-item">
                      <h4 className="exc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right exc-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down exc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="exc-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Setup for one country at a time</h2>
            <p className="lead">Hosted software with genuine regional strengths and bounded customisation. We configure what it does well and name what it does not.</p>
          </div>
          <Image
            className="exc-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="exc-build-intro">Ten build areas, with gateways, couriers, tax and COD ahead of decoration.</p>
          <div className="exc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="exc-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section exc-page exc-navy">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion right to left</h2>
            <p className="lead">Forms, numerals, payment marks and address landmarks tested as an Arabic buyer experiences them.</p>
          </div>
          <div className="exc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="exc-journey-item">
                <h4 className="exc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right exc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exc-conv-grid">
            {conversionCards.map((c) => (
              <article className="exc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list exc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="exc-closing exc-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Gateways, couriers and records</h2>
            <p className="lead">The stack is regional: payment providers, carriers, e-invoicing and lists you own.</p>
          </div>
          <div className="exc-stack-grid">
            {stackCards.map((c) => (
              <article className="exc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exc-closing">Every engagement begins by tracing a COD order from ad to doorstep, including the parcels that come back.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From country audit to Ramadan</h2>
            <p className="lead">Six stages, because a store that loses money per delivered parcel should not scale ads.</p>
          </div>
          <div className="exc-steps-grid">
            {steps.map((s) => (
              <article className="exc-step-card" key={s.num}>
                <p className="exc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="exc-closing">Often the constraint is confirmation staffing or courier zones, not creative. We audit the whole chain.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Pick the country and the bottleneck</h2>
            <p className="lead">Launch, refusals, or a second market — one operation at a time.</p>
          </div>
          <div className="exc-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`exc-compare-row${i % 2 === 1 ? " exc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why MENA brands work with us</h2>
            <p className="lead">Arabic first, COD measured and platform ceilings stated plainly.</p>
          </div>
          <div className="exc-why-grid">
            {whyUs.map((w, i) => (
              <article className="exc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative ExpandCart patterns</h2>
            <p className="lead">Three illustrative stores across Egypt, the Gulf and social selling — examples, not invented statistics.</p>
          </div>
          <div className="exc-case-grid">
            {cases.map((c) => (
              <article className="exc-case-card" key={c.name}>
                <Image
                  className="exc-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="exc-case-sub">{c.sub}</p>
                <div>
                  <p className="exc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="exc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="exc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="exc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="exc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="exc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="exc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row exc-case-btns">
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
      <section className="section exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ExpandCart FAQs</h2>
            <p className="lead">Eight questions that come up in most ExpandCart conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section exc-page final-cta-blue exc-cta">
        <div className="container">
          <h2>What is your store keeping after refused parcels?</h2>
          <p className="lead">Send a month of orders and courier invoices. We will review gateways, COD, cities, tax and traffic, then name the first two repairs.</p>
          <div className="btn-row exc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ExpandCart audit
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
