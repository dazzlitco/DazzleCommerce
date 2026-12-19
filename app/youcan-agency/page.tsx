import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "YouCan Agency Morocco | COD Store Experts",
  description: "YouCan agency for Moroccan sellers: COD stores and landing pages, Darija and French copy, confirmation calls, regional delivery and costs.",
  alternates: { canonical: "https://dazzlecommerce.com/youcan-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/youcan-agency/", siteName: "Dazzle Commerce",
    title: "YouCan Agency Morocco | COD Store Experts", description: "YouCan agency for Moroccan sellers: COD stores and landing pages, Darija and French copy, confirmation calls, regional delivery and costs.",
  },
  twitter: {
    card: "summary_large_image", title: "YouCan Agency Morocco | COD Store Experts", description: "YouCan agency for Moroccan sellers: COD stores and landing pages, Darija and French copy, confirmation calls, regional delivery and costs.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "How to start a YouCan store in Morocco?", a: "Choose the plan, connect a domain, build product pages in the Arabic, Darija or French your buyers actually read, price in dirhams with cash on delivery at the centre, agree delivery partners for Casablanca and the regions, and set up order confirmation by phone or WhatsApp before buying ads. YouCan removes code; confirmation and delivery still make the business." },
  { q: "Who is YouCan for?", a: "Moroccan e-commerçants, Instagram and TikTok sellers and small brands across MENA who need COD-first stores and landing pages without developers. Complex catalogues, B2B or deep customisation should compare Shopify or ExpandCart before the ceiling surprises them." },
  { q: "What does YouCan cost?", a: "Subscription by plan, domain, delivery and COD collection charges, confirmation time, ads and refused parcels. Card payment costs apply where used. We report dirhams kept per delivered order, because plan price is never the business cost." },
  { q: "Why does confirmation matter so much in Morocco?", a: "COD buyers order easily and refuse easily. A short call or WhatsApp check of address, city and intent — in Darija where it helps — saves courier fees to Agadir and back for a parcel nobody wanted." },
  { q: "YouCan, Wuilt, ExpandCart or Shopify?", a: "YouCan is rooted in Moroccan COD selling; Wuilt in Egyptian Arabic stores; ExpandCart goes deeper across MENA; Shopify offers the global ecosystem and assembly bill. Country, catalogue and team decide." },
  { q: "What about Moroccan tax and status?", a: "Auto-entrepreneur or company, ICE, TVA and invoicing depend on your situation and turnover; a Moroccan comptable should set the frame. We keep orders, customers and records exportable and in your name." },
  { q: "French, Arabic or Darija?", a: "By product and audience. Beauty in Casablanca, home goods in the regions and premium lines do not read alike. We test language on product pages and confirmation scripts rather than translating once and hoping." },
  { q: "Can we sell beyond Morocco?", a: "Yes where delivery, COD collection, customs and returns genuinely work — Gulf demand is tempting and operationally different. We prove one country before flags multiply." },
];

const heroStats = [
  { icon: "fa-solid fa-money-bill-wave", value: "MAD + COD", label: "Dirhams at the door" },
  { icon: "fa-solid fa-phone-volume", value: "Darija / français", label: "Language by audience" },
  { icon: "fa-solid fa-bullhorn", value: "Casablanca → régions", label: "Delivery that reaches" },
  { icon: "fa-solid fa-store", value: "Confirmation", label: "Calls before couriers" },
];

const heroChecks = [
  "COD-first product pages and landing pages, with confirmation scripts in the language the buyer answers in",
  "Delivery partners and fees tested city by city — Casablanca speed is not a promise to Oujda or Laâyoune",
  "Dirhams kept after ads, courier, collection and refusals, with the Shopify ceiling named honestly",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Ads before confirmation", body: "COD orders shipped on hope, refusals funding couriers." },
  { icon: "fa-solid fa-credit-card", title: "Casablanca promises nationally", body: "Regional delivery times copied from the capital." },
  { icon: "fa-solid fa-bullhorn", title: "Language chosen by habit", body: "French pages for Darija buyers, or the reverse, untested." },
  { icon: "fa-solid fa-truck-fast", title: "Landing page, no trust", body: "Price without delivery fee, phone or returns clarity." },
  { icon: "fa-solid fa-money-bill-wave", title: "Product copied from suppliers", body: "Same photos and claims as every Moroccan seller." },
  { icon: "fa-solid fa-file-invoice", title: "Refusals blamed on customers", body: "Campaign, city and script never examined." },
  { icon: "fa-solid fa-comments", title: "Stock in messages", body: "WhatsApp orders and store stock disagreeing." },
  { icon: "fa-solid fa-store", title: "Margin in screenshots", body: "Revenue celebrated before courier and collection." },
  { icon: "fa-solid fa-mobile-screen", title: "No customer list", body: "TikTok and Meta rented for every sale." },
  { icon: "fa-solid fa-layer-group", title: "Returns improvised", body: "Each refusal and exchange a new negotiation." },
  { icon: "fa-solid fa-chart-pie", title: "Status and tax postponed", body: "Auto-entrepreneur, ICE and TVA left vague." },
  { icon: "fa-solid fa-percent", title: "Gulf expansion by flag", body: "Countries added before Morocco delivery works." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "YouCan Store Management", href: "/ecommerce-management/", body: "Products, orders, confirmation, delivery and support for Moroccan sellers." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "COD Landing Pages and Traffic", href: "/ecommerce-marketing/", body: "Meta, TikTok, Google and WhatsApp in Arabic, Darija or French." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Local SEO Within Limits", href: "/ecommerce-seo/", body: "Product and guide content buyers search, platform limits stated." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Ads Judged on Delivered Dirhams", href: "/ecommerce-ppc/", body: "Campaigns cut by refusal rate and city, not clicks." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Mobile and COD CRO", href: "/conversion-rate-optimization/", body: "Fees, delivery and trust clear before the order form." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "WhatsApp Retention", href: "/email-retention-marketing/", body: "Lists, repeat offers and service in your name." },
  { num: "07", icon: "fa-solid fa-code", title: "Setup and Delivery Configuration", href: "/ecommerce-development/", body: "Domain, zones, partners, tracking and records." },
  { num: "08", icon: "fa-solid fa-camera", title: "Video and Product Creative", href: "/ecommerce-creative-content/", body: "Short demonstrations Moroccan feeds actually watch." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Products that can travel", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Margins that survive COD and courier", "Sizes, ingredients and use in local language", "Bundles for delivery-fee sense", "Supplier claims checked, not copied"] },
  { icon: "fa-solid fa-credit-card", title: "Order and confirmation", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", items: ["Phone and WhatsApp scripts by audience", "Address, city and landmark quality", "COD and card options as available"] },
  { icon: "fa-solid fa-truck-fast", title: "Delivery partners", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Casablanca, Rabat, Marrakech and regional reality", "Collection and refusal routines", "Returns and exchanges documented"] },
  { icon: "fa-solid fa-chart-column", title: "Dirham reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Kept per delivered order", "Refusals by city and campaign", "Repeat buyers and list growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["TikTok", "Meta ads", "WhatsApp", "Google"], title: "Demand from feeds", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "YouCan brings no shoppers; Moroccan social and search must be built and filtered by delivery." },
  { labels: ["Landing page", "COD form", "Trust"], title: "Order without doubt", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", body: "Fee, city and returns clear before a thumb commits." },
  { labels: ["WhatsApp", "Service", "Repeat"], title: "Second order owned", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Buyers reached directly, in their language, without another ad auction." },
];

const buildItemsA = [
  "Plan, domain and business records first",
  "COD and local payment options configured",
  "Delivery zones and partners by region",
  "Status, ICE and TVA aligned to your comptable",
  "Products and landing pages for phones",
];

const buildItemsB = [
  "Tracking tested from ad to delivered parcel",
  "WhatsApp and customer lists in your name",
  "Confirmation, refusal and return scripts",
  "Marketplaces tested without dependence",
  "Step-up plan for Shopify or ExpandCart",
];

const journeyLabels = [
  "Feed video",
  "Landing page",
  "COD form",
  "Confirmation call",
  "Delivery",
  "WhatsApp repeat",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Darija, Arabic or French by audience", "Video showing real use", "List built beside platforms"] },
  { title: "Landing page", items: ["Dirhams and delivery fee up front", "City times that are true", "Phone and returns visible"] },
  { title: "Order form", items: ["Short, mobile, COD-clear", "Address quality prompted", "No surprise charges"] },
  { title: "After the call", items: ["Confirmed before courier", "Tracking on WhatsApp", "Exchange without drama"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Payments", items: ["COD collection reconciliation", "Cards where buyers use them", "Courier payouts checked"] },
  { icon: "fa-solid fa-truck-fast", title: "Delivery", items: ["Partners by region", "Labels and dispatch", "Refusal and return tracking"] },
  { icon: "fa-solid fa-file-invoice", title: "Records", items: ["Invoices and tax files", "Stock and customer exports", "Data in your name"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["WhatsApp lists", "Meta and TikTok tracking", "Reviews and user video"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Dirhams per delivered order", "City and campaign reports", "Migration-ready backups"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Delivered-order audit", body: "Ads, confirmation, couriers, refusals, records and list." },
  { num: "02", title: "Find the leak", body: "City, campaign or script ranked by dirhams lost." },
  { num: "03", title: "Ninety days", body: "Products, landing pages and peaks with owners." },
  { num: "04", title: "Build and call", body: "Store, zones, tracking and scripts tested live." },
  { num: "05", title: "Measure kept", body: "Delivered dirhams monthly, not form fills." },
  { num: "06", title: "Scale or step up", body: "Regions, Gulf or Shopify only on evidence." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch in Morocco properly", fit: "COD, confirmation and regional delivery." },
  { goal: "Cut refusals", fit: "Scripts, city reporting and campaign cuts." },
  { goal: "Sell beyond Casablanca", fit: "Partners and promises by region." },
  { goal: "Choose the right language", fit: "Darija, Arabic and French tested." },
  { goal: "Know dirhams kept", fit: "Ads, courier, collection and returns." },
  { goal: "Own repeat buyers", fit: "WhatsApp lists and service." },
  { goal: "Prepare Ramadan and rentrée", fit: "Stock, callers and couriers early." },
  { goal: "Expand or step up", fit: "Gulf, ExpandCart or Shopify honestly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Moroccan COD craft", items: [] },
  { icon: "fa-solid fa-store", title: "Confirmation discipline", items: [] },
  { icon: "fa-solid fa-percent", title: "Regional realism", items: [] },
  { icon: "fa-solid fa-envelope", title: "Language testing", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Comptable-aware", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Ceiling honesty", items: [] },
  { icon: "fa-solid fa-people-group", title: "One lead", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Delivered-dirham reporting", items: [] },
];

const whyUsBodies = [
  "Doorstep payment designed for, not apologised for.",
  "Calls and WhatsApp checks before courier fees.",
  "Oujda is not Casablanca in any promise we write.",
  "Darija, Arabic and French tested by audience.",
  "ICE and TVA questions raised with your comptable.",
  "We name when Shopify earns its bill.",
  "Store, ads and delivery under one owner.",
  "Kept dirhams, never form fills.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: Casablanca beauty seller", sub: "YouCan — TikTok to COD store", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "Viral orders, refusals and addresses nobody checked.", services: "Landing pages, confirmation and ads.", strategy: "Darija scripts, city fees clear, campaigns cut by delivery.", execution: "Call routine, WhatsApp list, bundle pricing.", result: "Illustrative aim: fewer parcels touring Morocco.", metrics: [{"value": "Confirmed", "label": "Before courier"}, {"value": "Clear", "label": "City fees"}, {"value": "Counted", "label": "Refusals"}] },
  { name: "Illustrative: Marrakech home goods", sub: "YouCan — regional delivery", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "Capital delivery promises made to every region.", services: "Delivery partners and CRO.", strategy: "Zones and times rebuilt, French and Arabic tested.", execution: "Partner routing, returns script, stock discipline.", result: "Illustrative aim: promises regions can believe.", metrics: [{"value": "Regional", "label": "Promises"}, {"value": "Tested", "label": "Language"}, {"value": "Calmer", "label": "Returns"}] },
  { name: "Illustrative: Agadir brand eyeing the Gulf", sub: "YouCan — then expansion", img: "/images/portfolio-hero.webp", alt: "Desk at night with a laptop and lamp overlooking city lights", challenge: "Morocco working, Gulf flags tempting, customs vague.", services: "Audit and expansion plan.", strategy: "Prove delivery and COD collection before launch.", execution: "Records, list and catalogue prepared to travel.", result: "Illustrative aim: expansion on operations, not hope.", metrics: [{"value": "Proven", "label": "Home market"}, {"value": "Checked", "label": "Customs"}, {"value": "Planned", "label": "Step up"}] },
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
    <div className="ycn-card-head">
      <span className="ycn-tile ycn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function YouCanAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ycn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Moroccan COD, confirmed first</Pill>
              <h1>A YouCan Agency for Moroccan Sellers and COD Stores</h1>
              <p className="lead">YouCan grew out of Moroccan e-commerce as it really is: TikTok and Instagram demand, cash on delivery, confirmation calls and couriers crossing from Casablanca to the regions. We build and run YouCan stores in Darija, Arabic or French, judged in dirhams kept per delivered parcel — not form fills.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ycn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my COD refusals
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ycn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="Smartphone mounted on a tripod for filming content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ycn-hero-stats">
                {heroStats.map((s) => (
                  <div className="ycn-hero-stat" key={s.label}>
                    <span className="ycn-hero-stat-icon">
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
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why Moroccan parcels come back</h2>
            <p className="lead">Unconfirmed orders, capital promises to distant cities and landing pages hiding the delivery fee. Twelve leaks behind the refusals:</p>
          </div>
          <div className="ycn-prob-grid">
            {problems.map((p) => (
              <article className="ycn-prob-card" key={p.title}>
                <span className="ycn-tile ycn-tile-orange ycn-tile-lg">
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
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Landing pages, calls and couriers</h2>
            <p className="lead">Eight services for COD-first selling, from video creative to regional delivery partners.</p>
          </div>
          <div className="ycn-services-grid">
            {services.map((s) => (
              <article className="ycn-service-card" key={s.num}>
                <p className="ycn-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ycn-closing">Comparing MENA storefronts? See <Link href="/wuilt-agency/">Wuilt</Link>, <Link href="/expandcart-agency/">ExpandCart</Link> or <Link href="/shopify-agency/">Shopify</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> in the full index. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Confirmation before courier fees</h2>
            <p className="lead">Orders checked by phone or WhatsApp, stock in one place and delivery partners routed by region.</p>
          </div>
          <div className="ycn-ops-grid">
            {opsCards.map((c) => (
              <article className="ycn-ops-card" key={c.title}>
                <Image
                  className="ycn-card-img"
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
          <p className="ycn-closing">Discipline from our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to Moroccan doorstep payment.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Feed demand, delivered dirhams</h2>
            <p className="lead">TikTok and Meta create the order; confirmation, delivery and WhatsApp decide whether it was worth buying.</p>
          </div>
          <div className="ycn-lanes-grid">
            {lanes.map((lane) => (
              <article className="ycn-lane-card" key={lane.title}>
                <Image
                  className="ycn-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="ycn-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="ycn-lane-label-item">
                      <h4 className="ycn-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right ycn-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down ycn-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="ycn-closing">Methods behind the lanes: <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Setup for COD and regions</h2>
            <p className="lead">Domain, zones, partners, tracking and records inside YouCan — with status and tax questions sent to your comptable early.</p>
          </div>
          <Image
            className="ycn-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="ycn-build-intro">Ten setup jobs, confirmation and delivery before decoration. A beautiful landing page shipping refusals is an expensive video.</p>
          <div className="ycn-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="ycn-closing">Custom tracking and the eventual step-up store sit on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section ycn-page ycn-navy">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Landing pages thumbs can trust</h2>
            <p className="lead">Fee, city, phone and returns before the form. We test language and measure delivered parcels.</p>
          </div>
          <div className="ycn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ycn-journey-item">
                <h4 className="ycn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ycn-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ycn-conv-grid">
            {conversionCards.map((c) => (
              <article className="ycn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ycn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ycn-closing ycn-closing-navy">Hosted checkout is bounded; trust and confirmation around it do the work. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Partners, lists and ledgers</h2>
            <p className="lead">Delivery companies, COD reconciliation, WhatsApp lists and exportable records.</p>
          </div>
          <div className="ycn-stack-grid">
            {stackCards.map((c) => (
              <article className="ycn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ycn-closing">We check what data, customers and catalogue could travel to Shopify or the Gulf tomorrow.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages from refusal audit</h2>
            <p className="lead">How to start a YouCan store takes a day; delivered-dirham discipline is the business after it.</p>
          </div>
          <div className="ycn-steps-grid">
            {steps.map((s) => (
              <article className="ycn-step-card" key={s.num}>
                <p className="ycn-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ycn-closing">An unconfirmed COD order is not a sale. It is a courier invoice looking for a door.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>By Moroccan selling problem</h2>
            <p className="lead">Refusals, regions, language or expansion — choose the leak costing dirhams.</p>
          </div>
          <div className="ycn-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ycn-compare-row${i % 2 === 1 ? " ycn-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why e-commerçants trust us</h2>
            <p className="lead">Confirmation craft, regional realism and reporting that never calls a form fill revenue.</p>
          </div>
          <div className="ycn-why-grid">
            {whyUs.map((w, i) => (
              <article className="ycn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative YouCan engagements</h2>
            <p className="lead">Casablanca beauty, Marrakech home goods and an Agadir brand — labelled, no invented delivery rates.</p>
          </div>
          <div className="ycn-case-grid">
            {cases.map((c) => (
              <article className="ycn-case-card" key={c.name}>
                <Image
                  className="ycn-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="ycn-case-sub">{c.sub}</p>
                <div>
                  <p className="ycn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ycn-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ycn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ycn-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="ycn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ycn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ycn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ycn-case-btns">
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
      <section className="section ycn-page">
        <div className="container">
          <div className="ycn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>YouCan costs, COD and expansion questions</h2>
            <p className="lead">How to start in Morocco, who it fits and what refusals really cost. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section ycn-page final-cta-blue ycn-cta">
        <div className="container">
          <h2>How many dirhams survive delivery?</h2>
          <p className="lead">We will review ads, landing pages, confirmation, couriers, refusals by city and your records, then name two fixes — and whether YouCan still fits.</p>
          <div className="btn-row ycn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my COD refusals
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
