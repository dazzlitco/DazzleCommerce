import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ExpandCart Agency | Arabic Store Management & Growth",
  description: "ExpandCart agency for MENA brands: Arabic RTL stores, local gateways, cash on delivery, couriers, SEO and ads — with honest ceilings versus Shopify, Salla and Zid.",
  alternates: { canonical: "https://dazzlecommerce.com/expandcart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/expandcart-agency/", siteName: "Dazzle Commerce",
    title: "ExpandCart Agency | Arabic Store Management & Growth", description: "ExpandCart agency for MENA brands: Arabic RTL stores, local gateways, cash on delivery, couriers, SEO and ads — with honest ceilings versus Shopify, Salla and Zid.",
  },
  twitter: {
    card: "summary_large_image", title: "ExpandCart Agency | Arabic Store Management & Growth", description: "ExpandCart agency for MENA brands: Arabic RTL stores, local gateways, cash on delivery, couriers, SEO and ads — with honest ceilings versus Shopify, Salla and Zid.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is ExpandCart, and who is it for?", a: "ExpandCart is a hosted eCommerce platform built for the Middle East and North Africa, with Arabic right-to-left storefronts, multi-language and multi-currency selling, and regional payment and shipping integrations. It suits MENA SMBs that want local plumbing included rather than assembled on a global platform." },
  { q: "How much does ExpandCart cost in general?", a: "Generally a subscription that varies by plan, plus gateway charges, cash-on-delivery and courier costs, paid apps or themes, domain and your tax and invoicing costs. Plans change, so we model total cost at your order mix — COD share included — rather than quoting a headline price here." },
  { q: "Does ExpandCart bring me customers?", a: "No. It is your storefront, not a marketplace like noon or Amazon. Traffic comes from search, social, WhatsApp, email and your reputation. You keep the customer and the data; you must earn the visit." },
  { q: "How do you handle cash on delivery?", a: "As a controlled system: order confirmation by phone or WhatsApp, address checks, refusal tracking by city and campaign, and gentle incentives to prepay where margin allows. COD is a MENA reality; unmeasured COD is a choice." },
  { q: "Is Arabic RTL really handled properly?", a: "The platform supports it; stores often waste it. We write and proof Arabic copy, check RTL layout, numerals, forms and checkout on phones, and keep Arabic and English catalogues in step rather than letting one rot." },
  { q: "What about VAT and e-invoicing?", a: "Obligations differ by country — VAT registration, e-invoicing in markets that mandate it, and record-keeping remain yours. We configure taxes and documents to your adviser's position and never claim the platform has made you compliant." },
  { q: "ExpandCart, Salla, Zid or Shopify?", a: "Salla and Zid are very strong in Saudi Arabia; ExpandCart covers the wider region, Egypt included, with multi-country selling in mind. Shopify offers the deepest ecosystem and customisation, with more local assembly and cost. Your country decides, and we say so plainly." },
  { q: "Can I sell across several MENA countries?", a: "Yes, but each country is an operation: gateways, couriers, COD behaviour, taxes, customs and pricing. We launch one market properly, then clone what worked — not five half-stores at once." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "Arabic", label: "RTL done right" },
  { icon: "fa-solid fa-money-bill-wave", value: "COD", label: "Controlled" },
  { icon: "fa-solid fa-credit-card", value: "Gateways", label: "Regional" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "Arabic first where your buyers are Arabic first: RTL layout, numerals, copy and support checked by readers, not mirrored and hoped",
  "Cash on delivery managed as a system — confirmation, address quality, refusal rates — not accepted as fate",
  "Honest platform advice versus Salla, Zid and Shopify for your specific country, not the region in general",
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
  { num: "01", icon: "fa-solid fa-gears", title: "ExpandCart Management", href: "/ecommerce-management/", body: "Catalogue, orders, payments, shipping and support run weekly for Egyptian, Saudi, Emirati, Kuwaiti and wider MENA SMB brands, documented rather than improvised." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "ExpandCart Marketing", href: "/ecommerce-marketing/", body: "Traffic you own: Google in Arabic and English, Instagram, TikTok, Snapchat where it matters, WhatsApp and email, planned as one system because ExpandCart brings no buyers of its own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "ExpandCart SEO", href: "/ecommerce-seo/", body: "Product, category and guide content in the language your buyers search in, within the platform's real SEO controls — and honest about those limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Search and social ads judged on delivered, kept orders and margin, never on clicks or order counts alone." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "ExpandCart CRO", href: "/conversion-rate-optimization/", body: "Product pages, payment presentation, shipping clarity and checkout tested on the phones your buyers actually use." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and messaging lists you own, repeat-purchase flows and win-back, so every sale is not bought again." },
  { num: "07", icon: "fa-solid fa-code", title: "ExpandCart Setup & Configuration", href: "/ecommerce-development/", body: "Theme, payments, shipping, taxes, tracking and integrations configured inside hosted limits, with Arabic right-to-left storefronts beside English, multi-currency and multi-language selling, regional gateways and couriers, and cash-on-delivery habits global platforms handle badly." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, short video and copy written for the Middle East and North Africa, not translated supplier text." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue & Merchandising", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Products, variants and stock in one truth", "Copy and images written for local buyers", "Collections and search that find things", "Prices with fees and shipping inside them"] },
  { icon: "fa-solid fa-credit-card", title: "Payments & Checkout", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Regional cards and wallets, local gateways, buy-now-pay-later where your market expects it, and cash on delivery controlled rather than feared", "Checkout tested on real phones", "Failed and abandoned payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Shipping & Support", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Regional courier rates, cash-on-delivery collection, address quality where postcodes do not save you, and delivery promises by city", "Dispatch and returns documented", "Support where buyers actually message"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Margin per delivered order", "Traffic and conversion by channel", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Social", "Ads", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "ExpandCart is your store, not a marketplace, so Google in Arabic and English, Instagram, TikTok, Snapchat where it matters, WhatsApp and email must be built deliberately — and measured to delivered orders." },
  { labels: ["Product page", "Payments", "CRO"], title: "Conversion", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Local payment presentation, honest shipping and trust signals for the Middle East and North Africa, tested rather than assumed." },
  { labels: ["Email", "Messaging", "Repeat"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Lists you own, repeat offers and service that earns the second order, because rented traffic only gets dearer." },
];

const buildItemsA = [
  "ExpandCart setup or rebuild — plan, theme, domain, taxes and records reviewed first",
  "Payments configured for the Middle East and North Africa: regional cards and wallets, local gateways, buy-now-pay-later where your market expects it, and cash on delivery controlled rather than feared",
  "Shipping set on reality: regional courier rates, cash-on-delivery collection, address quality where postcodes do not save you, and delivery promises by city",
  "Tax and invoicing aligned to your adviser: VAT registration and invoicing where it applies, e-invoicing obligations in markets that require them, and records that remain yours",
  "Catalogue, variants, stock and search built for phones first",
];

const buildItemsB = [
  "Analytics, ad tracking and consent connected and tested",
  "Email, messaging and customer lists in your name from day one",
  "Returns, refunds and support processes documented",
  "Marketplace and social channels integrated with one stock discipline where they fit",
  "A step-up plan ready for the ceiling: a smaller app, theme and developer ecosystem and bounded checkout customisation versus Shopify, and strong local rivals in Salla and Zid in Saudi Arabia",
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
  { num: "01", title: "Audit", body: "Store, payments, shipping, taxes, traffic, margins and list. You keep the document, whether or not ExpandCart is the right platform." },
  { num: "02", title: "Size the Opportunities", body: "Leaks ranked by margin per delivered order, not by fashion." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of channels and seasons, ninety days detailed." },
  { num: "04", title: "Implement", body: "Store, checkout and tracking rebuilt; we place real test orders before buyers do." },
  { num: "05", title: "Measure & Optimize", body: "Delivered orders, margin, conversion and repeat rate, monthly." },
  { num: "06", title: "Scale or Step Up", body: "Grow on ExpandCart — or migrate cleanly when the ceiling starts costing money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch properly in the Middle East and North Africa", fit: "Payments, shipping, taxes and catalogue right before ad spend." },
  { goal: "Fix checkout conversion", fit: "Local methods, shipping clarity and phone testing." },
  { goal: "Escape marketplace dependence", fit: "Discovery there, margin and customers in your store." },
  { goal: "Make social selling a system", fit: "Catalogue, stock and confirmation behind the content." },
  { goal: "Know your real margin", fit: "Fees, shipping, returns and ads in one number." },
  { goal: "Build repeat buyers", fit: "Lists you own and retention flows." },
  { goal: "Prepare for peak season", fit: "Stock, promises and support sized to the peak." },
  { goal: "Decide ExpandCart or the step up", fit: "Ceilings, cost and control compared honestly." },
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
  "Payments, shipping, language and tax for the Middle East and North Africa, not a translated template.",
  "A storefront brings no buyers; we build the traffic plan with the store.",
  "Fees, shipping, returns and ads totalled per delivered order.",
  "Customers reachable without any platform's permission.",
  "Invoicing and records aligned to your adviser, never assumed handled.",
  "Salla and Zid are formidable in Saudi Arabia; Shopify is the global ceiling — and we will say when to move.",
  "One lead for store, traffic and retention.",
  "Delivered orders, margin and repeat rate monthly.",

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
              <h1>An ExpandCart Agency for Arabic and MENA Brands</h1>
              <p className="lead">Store build, management, SEO, paid media and conversion work for ExpandCart merchants across the Middle East and North Africa — Arabic right-to-left selling, local gateways, cash on delivery and couriers done properly, not bolted on.</p>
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
            <h2>ExpandCart challenges we solve</h2>
            <p className="lead">ExpandCart gives you the store and the local plumbing. It does not bring buyers, price your margins, confirm your orders or keep your records straight. Those are the problems we are hired for in the Middle East and North Africa.</p>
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
            <h2>Our ExpandCart services</h2>
            <p className="lead">Eight services across the store. Each links to the specialist page; this page is about how they behave when local payments, shipping and language decide the sale.</p>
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
            <h2>ExpandCart store management</h2>
            <p className="lead">Catalogue, payments, shipping, support and reporting — documented weekly work for the Middle East and North Africa, not improvisation in chat.</p>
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
            <h2>ExpandCart marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. You must create the traffic, the store must convert it in the buyer's language and payment habits, and retention decides whether margin compounds.</p>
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
            <h2>ExpandCart setup &amp; configuration</h2>
            <p className="lead">Hosted software with real strengths — Arabic right-to-left storefronts beside English, multi-currency and multi-language selling, regional gateways and couriers, and cash-on-delivery habits global platforms handle badly — and real limits: a smaller app, theme and developer ecosystem and bounded checkout customisation versus Shopify, and strong local rivals in Salla and Zid in Saudi Arabia. We configure it well and keep domain, data, list and records yours.</p>
          </div>
          <Image
            className="exc-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="exc-build-intro">Ten areas we work in on ExpandCart. Payments, shipping, taxes and margin come first, because a beautiful store that loses money per parcel is not a business.</p>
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
            <h2>ExpandCart CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in local ways: missing payment methods, shipping surprises, unproofed language, delivery promises nobody believes. We measure delivered orders and margin, not clicks.</p>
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
            <h2>ExpandCart integrations &amp; tools</h2>
            <p className="lead">The platform bundles the local basics, so gateways, carriers, invoicing, lists and honest reporting are where the value is added.</p>
          </div>
          <div className="exc-stack-grid">
            {stackCards.map((c) => (
              <article className="exc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exc-closing">Every engagement starts with an audit of payments, shipping, taxes, tracking and records — including what you could take with you if you stepped up.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ExpandCart growth process</h2>
            <p className="lead">Six steps. Margin per delivered order sits at the front, because order counts that refuse, return or charge back are not growth.</p>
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
          <p className="exc-closing">The constraint is as often shipping, confirmation or stock as marketing. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section exc-page">
        <div className="container">
          <div className="exc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>ExpandCart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — delivered, kept, profitable orders beat busy dashboards.</p>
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
            <h2>Why choose us as your ExpandCart agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with local payments and margin.</p>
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
            <h2>ExpandCart results &amp; case studies</h2>
            <p className="lead">Three illustrative engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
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
          <h2>Find out what your store is really keeping</h2>
          <p className="lead">Book a ExpandCart audit. We will review traffic, payments, shipping, taxes, margins and your list, and tell you which two things to fix first — whether or not you hire us, and whether or not ExpandCart is still the right platform.</p>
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
