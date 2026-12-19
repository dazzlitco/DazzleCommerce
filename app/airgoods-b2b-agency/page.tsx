import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Airgoods Agency | Wholesale Marketplace for Independent Retailers",
  description: "Airgoods agency services for CPG brands: verified independent retailers, low minimums, samples, Net terms and dropship operations — continental US, no guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/airgoods-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/airgoods-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Airgoods Agency | Wholesale Marketplace for Independent Retailers", description: "Airgoods agency services for CPG brands: verified independent retailers, low minimums, samples, Net terms and dropship operations — continental US, no guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "Airgoods Agency | Wholesale Marketplace for Independent Retailers", description: "Airgoods agency services for CPG brands: verified independent retailers, low minimums, samples, Net terms and dropship operations — continental US, no guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {"q": "What is Airgoods, and who buys there?", "a": "Airgoods is a wholesale platform for independent retailers, rooted in grocery and extending to specialty food, cafes, bottle shops, gift, home, wellness and convenience stores. Retailers are verified as businesses buying for resale, generally in the continental US, and order from many brands in one checkout. Most orders ship direct from the brand."},
  {"q": "Who is a fit to sell on Airgoods?", "a": "Emerging and independent CPG brands that are retail-ready: UPCs, compliant labels, case packs, wholesale margin for the store, shelf life that survives parcel shipping, and a warehouse that can ship small orders. If you need refrigerated national distribution or chain slotting, this is a complement, not a replacement."},
  {"q": "Can you guarantee store orders?", "a": "No. Low minimums and samples lower the cost of a test; they do not make a buyer spend shelf space. Orders follow margin, taste, velocity evidence, packaging and follow-up. We improve those and report samples, first orders and reorders separately."},
  {"q": "What does Airgoods cost brands in general?", "a": "In general terms Airgoods positions itself as free to join and list, earning commission when a marketplace sale happens, with different treatment for accounts a brand brings itself. Current rates live in its seller terms, so we model your actual commission, samples, promotions and freight rather than quoting a rate here."},
  {"q": "How do minimums, shipping and Net terms work?", "a": "Brands generally set their own order minimums and shipping rates or free-shipping thresholds, with landed cost shown at checkout. Eligible verified retailers may get Net 30 or Net 60 terms, with Airgoods handling invoicing and collections under current policy. Set minimums a corner store can test, not minimums your pallet rack prefers."},
  {"q": "Are samples worth it?", "a": "For food and beverage, usually yes if targeted: buyers rarely commit shelf space untasted. Sample requests and curated sample programmes can put product in decision-makers' hands, but samples without follow-up are just free product. We track sample to first order to reorder."},
  {"q": "What are the distribution limits?", "a": "Independent retail in the continental US, mostly brand-shipped parcels, is the core. That means freight by zone, breakage, temperature and code dates are your problem, returns are limited, and large chains and mainline distributor economics sit elsewhere. We plan Airgoods alongside, not instead of, that route."},
  {"q": "Who owns the Airgoods storefront?", "a": "Your brand does, in your legal name with your payout and tax details. We work under granted access and never list your products under an agency account."},
];

const heroStats = [
  {"icon": "fa-solid fa-store", "value": "Verified", "label": "Independent US retailers"},
  {"icon": "fa-solid fa-box", "value": "Low MOQs", "label": "Brand-set minimums"},
  {"icon": "fa-solid fa-file-invoice-dollar", "value": "Net terms", "label": "For eligible retailers"},
  {"icon": "fa-solid fa-truck-fast", "value": "Direct", "label": "Brands ship most orders"},
];

const heroChecks = ["Honest model first: verified independent retailers and low minimums help testing, but no listing guarantees store orders", "Brand-set minimums, case packs, margins, UPCs and landed cost clear before a buyer builds a cart", "Samples, promotions and reorders run as a system, because first cases are not distribution"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {"icon": "fa-solid fa-door-closed", "title": "Storefront as distribution", "body": "Listed and waiting, while buyers browse past."},
  {"icon": "fa-solid fa-file-circle-exclamation", "title": "Minimums set for pallets", "body": "First-order thresholds a corner store cannot justify."},
  {"icon": "fa-solid fa-certificate", "title": "Margin never shown", "body": "Case price without the retail margin buyers decide on."},
  {"icon": "fa-solid fa-gavel", "title": "Freight killing landed cost", "body": "Shipping thresholds copied from DTC, not case economics."},
  {"icon": "fa-solid fa-dollar-sign", "title": "Samples without follow-up", "body": "Product tasted, nobody asking for the first case."},
  {"icon": "fa-solid fa-clock", "title": "Data buyers cannot use", "body": "Missing UPCs, nutrition, case pack or shelf life."},
  {"icon": "fa-solid fa-file-invoice", "title": "Short codes shipped", "body": "Expiry risk handed to the smallest stores."},
  {"icon": "fa-solid fa-truck-fast", "title": "Breakage in parcel transit", "body": "Glass and cans packed for pallets, shipped by parcel."},
  {"icon": "fa-solid fa-shield-halved", "title": "Promotions without maths", "body": "Discounts stacked on commission and free shipping."},
  {"icon": "fa-solid fa-box-open", "title": "Direct accounts ignored", "body": "Existing retailers never brought through your own link."},
  {"icon": "fa-solid fa-chart-pie", "title": "Reorders left to memory", "body": "No rhythm tied to sell-through or code dates."},
  {"icon": "fa-solid fa-handshake", "title": "Guaranteed-shelf pitches", "body": "Fees charged against store orders nobody can promise."},
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {"num": "01", "icon": "fa-solid fa-gears", "title": "Airgoods Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or subscription configuration, and the weekly wholesale storefront rhythm."},
  {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Wholesale Storefront Build", "body": "Food, beverage and emerging cpg structured by case pack and minimum, with brand-set minimums, shipping thresholds and Net terms where eligible stated up front."},
  {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which independent grocers, specialty, cafe, bottle and convenience stores actually buy this range, at what margin."},
  {"num": "04", "icon": "fa-solid fa-handshake", "title": "Buyer Outreach & Adoption", "body": "Existing accounts onboarded, new buyers approached with evidence, not blasts."},
  {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Wholesale margin, commission on marketplace sales under current policy, freight and working capital modelled together."},
  {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit shelf or rail space from."},
  {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Shipment direct from your warehouse on most orders, confirmations, changes and reorders owned end to end."},
  {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First orders, reorders and contribution by account, plus adjacent B2B routes."},
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among independent grocers, specialty, cafe, bottle and convenience stores", "Competitor ranges, packs and price positions reviewed", "Requirements by case pack and minimum checked before upload"]},
  {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and case pack and minimum complete per item", "Brand-set minimums, shipping thresholds and net terms where eligible stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]},
  {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Food, beverage and emerging cpg in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, price lists or verification respected", "New lines and discontinued items tracked"]},
  {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]},
];

const operationsLists: string[][] = [["Account management — wholesale storefront, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, appointments or orders answered to a service level", "Samples, linesheets or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — shipment direct from your warehouse on most orders", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement independent grocers, specialty, cafe, bottle and convenience stores actually browse and filter by", "Completeness by case pack and minimum against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on category browsing, samples, promotions and direct retailer outreach", "Margin and availability as trust inputs", "Reviews, velocity or sell-through evidence where genuine"], ["Territories, categories and capability stated accurately", "Wholesale storefront refreshed as ranges and rules change", "Competitor tracking across wholesale channels"]];

const paidLists: string[][] = [["Real costs first: commission on marketplace sales under current policy, samples, promotions, freight subsidies and dropship operations", "No spend presented as guaranteed distribution", "Samples and promotions tied to named accounts"], ["First-order economics separated from reorder economics", "Discount floors agreed before promotions run", "Freight subsidies costed by zone and order size"], ["Working capital reserved for stock before payment", "Spend judged on reorders and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — shelf life, breakage, expired stock and small-order freight", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Sample programmes, seasonal flavours and category resets awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per case pack and minimum", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, sell-through or range evidence where genuine", "Samples and swatches tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"},
  {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"},
  {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"},
  {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"},
  {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Brand capability"},
  {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"},
  {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"},
  {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Brand video"},
];

const journeyLabels = ["Store discovers", "Sample or first case", "Direct shipment", "Reorder"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {"title": "Ready", "items": ["Wholesale storefront complete and accurate", "Brand-set minimums, shipping thresholds and net terms where eligible stated", "Stock and dates buyers can trust"]},
  {"title": "Chosen", "items": ["Margin clear for independent grocers, specialty, cafe, bottle and convenience stores", "Imagery and data that answer questions", "Samples or appointments followed up"]},
  {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]},
  {"title": "Reordered", "items": ["Shipment direct from your warehouse on most orders on time", "Problems fixed without argument", "Replenishment prompted on rhythm"]},
];

const campaignTimeline = ["Plan", "Storefront", "Samples", "First orders", "Reorders", "Review"];

const campaignCards: OpsCard[] = [
  {"icon": "fa-solid fa-calendar-days", "title": "Wholesale Calendar", "items": ["Sample programmes, seasonal flavours and category resets planned ahead", "Catalogue and stock ready before buyers commit", "Capacity checked against likely orders"]},
  {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts prioritised by fit and margin", "Outreach and appointments with named owners", "Samples and terms never left dangling"]},
  {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Exclusives and territories respected"]},
  {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First orders and reorders by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]},
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {"num": "01", "title": "Audit", "body": "Account, wholesale storefront, pricing, terms, fulfilment and past orders. You keep the document either way."},
  {"num": "02", "title": "Research", "body": "Buyer and category demand among independent grocers, specialty, cafe, bottle and convenience stores, with unit economics and working capital in it."},
  {"num": "03", "title": "Build the Strategy", "body": "Twelve months around sample programmes, seasonal flavours and category resets, with target accounts and named owners."},
  {"num": "04", "title": "Set Up Properly", "body": "Wholesale storefront, data, permissions and terms before any buyer is chased."},
  {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts only, priced to deliver, followed up on schedule."},
  {"num": "06", "title": "Deliver & Scale", "body": "Reorders protected first, then adjacent categories or B2B channels."},
];

const fitRows = [
  {"goal": "Set up Airgoods correctly", "fit": "Account, wholesale storefront and terms in your legal name, configured once."},
  {"goal": "Get the catalogue complete", "fit": "Data, imagery and case pack and minimum fixed together, not piecemeal."},
  {"goal": "Stop losing on terms", "fit": "Brand-set minimums, shipping thresholds and net terms where eligible plain before the first order."},
  {"goal": "Reach fitted buyers", "fit": "Outreach to independent grocers, specialty, cafe, bottle and convenience stores who can actually buy the range."},
  {"goal": "Price wholesale safely", "fit": "Margin, platform costs, freight and credit in every price."},
  {"goal": "Deliver without drama", "fit": "Shipment direct from your warehouse on most orders, tracked to the buyer."},
  {"goal": "Turn tests into reorders", "fit": "Samples and first orders followed to replenishment."},
  {"goal": "Expand B2B beyond Airgoods", "fit": "Faire, Alibaba and direct wholesale on one catalogue plan."},
];

const whyUs = [
  {"icon": "fa-solid fa-store", "title": "Wholesale, Not Retail", "body": "Airgoods buyers commit working capital; we work to buying logic, not consumer habits."},
  {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing wholesale orders is selling something else. We say so plainly."},
  {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the wholesale storefront long before the pitch."},
  {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."},
  {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Sample programmes, seasonal flavours and category resets tracked, not remembered."},
  {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First orders flatter; reorders and contribution decide."},
  {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."},
  {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "Airgoods alongside Faire and direct wholesale, one catalogue and pipeline."},
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {"name": "Illustrative: Functional Beverage Brand", "sub": "Airgoods — grocery and convenience", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Storefront and minimums programme", "challenge": "DTC pricing habits, minimums small stores refused.", "services": "Case economics, samples and outreach.", "strategy": "Testable minimums, margin shown, samples followed up.", "result": "First cases a store could justify trying.", "metrics": [{"value": "Testable", "label": "MOQ"}, {"value": "Clear", "label": "Margin"}, {"value": "Followed", "label": "Samples"}]},
  {"name": "Illustrative: Specialty Snack Label", "sub": "Airgoods — independent grocers", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Reorder system", "challenge": "First orders scattered, reorders left to chance.", "services": "Reporting, promotions and replenishment.", "strategy": "Store rhythm by code date and sell-through, promos costed.", "result": "Repeat cases managed as the real channel.", "metrics": [{"value": "Tracked", "label": "Stores"}, {"value": "Costed", "label": "Promos"}, {"value": "Repeat", "label": "Cases"}]},
  {"name": "Illustrative: Pantry CPG Brand", "sub": "Airgoods — specialty and cafe", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Direct-account programme", "challenge": "Existing retailers ordering by email at full admin cost.", "services": "Storefront, direct link and terms setup.", "strategy": "Accounts moved to self-service, invoicing handled in platform.", "result": "Less chasing, same relationships.", "metrics": [{"value": "Self-serve", "label": "Accounts"}, {"value": "Clear", "label": "Terms"}, {"value": "Less", "label": "Admin"}]},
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
    <div className="air-card-head">
      <span className="air-tile air-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="air-list-card">
      <div className="air-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AirgoodsB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero air-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Airgoods B2B Agency</Pill>
              <h1>Airgoods Agency for CPG Brands Selling to Independent Retailers</h1>
              <p className="lead">Airgoods is a US wholesale platform with deep grocery roots: independent grocers, specialty shops, cafes, bottle shops and convenience stores discover emerging brands, try samples and order a few cases at a time, while brands generally ship direct. We build the storefront, case economics and outreach — and guarantee no orders.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row air-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Airgoods audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="air-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="air-hero-stats">
                {heroStats.map((s) => (
                  <div className="air-hero-stat" key={s.label}>
                    <span className="air-hero-stat-icon">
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
      <section className="section air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Airgoods challenges we solve</h2>
            <p className="lead">Airgoods rewards ready ranges, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for independent grocers, specialty, cafe, bottle and convenience stores to arrive uninvited.</p>
          </div>
          <div className="air-prob-grid">
            {problems.map((pr) => (
              <article className="air-prob-card" key={pr.title}>
                <span className="air-tile air-tile-orange air-tile-lg">
                  <i className={pr.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Airgoods services</h2>
            <p className="lead">Eight services covering the whole wholesale operation. The wholesale storefront and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="air-services-grid">
            {services.map((sv) => (
              <article className="air-service-card" key={sv.num}>
                <p className="air-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="air-closing">Selling wholesale elsewhere too? See <Link href="/faire-wholesale-management/">Faire</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Airgoods account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="air-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to wholesale deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale storefront, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Independent grocers, specialty, cafe, bottle and convenience stores validate the case pack and minimum, margin and terms before committing working capital.</p>
          </div>
          <div className="air-ops-grid">
            {catalogCards.map((c) => (
              <article className="air-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="air-closing">In most wholesale accounts we audit, the blockers are data, pack and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Airgoods visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to wholesale demand. Discovery comes from category browsing, samples, promotions and direct retailer outreach, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="air-closing">Wholesale discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Airgoods costs, pricing &amp; wholesale economics</h2>
            <p className="lead">Paid growth here means commission on marketplace sales under current policy, samples, promotions, freight subsidies and dropship operations — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="air-closing">No agency can buy distribution or guarantee wholesale orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in wholesale. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="air-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="air-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="air-bullets-card">
            <div className="air-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="air-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section air-page air-navy">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the shelf. You control readiness, terms, your floor price and whether delivery earns the reorder.</p>
          </div>
          <div className="air-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="air-journey-item">
                <h4 className="air-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right air-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="air-conv-grid">
            {conversionCards.map((c) => (
              <article className="air-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list air-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="air-closing air-closing-navy">A brand that chases every account drowns in unprofitable first orders. Fit and reorder discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Airgoods operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock, shelf life, breakage, expired stock and small-order freight, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Wholesale seasons &amp; buying cycles</h2>
            <p className="lead">Wholesale follows sample programmes, seasonal flavours and category resets. Catalogue and stock ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="air-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="air-timeline-item">
                <h4 className="air-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right air-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="air-ops-grid">
            {campaignCards.map((c) => (
              <article className="air-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="air-closing">Buying seasons are won on catalogue and stock preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Airgoods growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="air-steps-grid">
            {steps.map((st) => (
              <article className="air-step-card" key={st.num}>
                <p className="air-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="air-closing">Chasing buyers with an incomplete catalogue is the most common wasted effort on Airgoods. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Airgoods services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need catalogue and reorder discipline, not more listings.</p>
          </div>
          <div className="air-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`air-compare-row${i % 2 === 1 ? " air-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Airgoods</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="air-why-grid">
            {whyUs.map((w) => (
              <article className="air-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Airgoods programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="air-case-grid">
            {cases.map((c) => (
              <article className="air-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="air-case-sub">{c.sub}</p>
                <Image className="air-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="air-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="air-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="air-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="air-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="air-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="air-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="air-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row air-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section air-page">
        <div className="container">
          <div className="air-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Airgoods FAQs</h2>
            <p className="lead">Eight questions that come up in most Airgoods conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section air-page final-cta-blue air-cta">
        <div className="container">
          <h2>Find out whether your range fits Airgoods</h2>
          <p className="lead">Book a Airgoods audit. We will review fit, the wholesale storefront, brand-set minimums, shipping thresholds and Net terms where eligible, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row air-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Airgoods audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
