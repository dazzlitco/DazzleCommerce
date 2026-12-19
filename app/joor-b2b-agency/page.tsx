import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "JOOR Agency | Wholesale Fashion Linesheets & Order Management",
  description: "JOOR agency services: digital linesheets, showroom and buyer setup, order management and wholesale operations for fashion brands — subscription software, not guaranteed traffic.",
  alternates: { canonical: "https://dazzlecommerce.com/joor-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/joor-b2b-agency/", siteName: "Dazzle Commerce",
    title: "JOOR Agency | Wholesale Fashion Linesheets & Order Management", description: "JOOR agency services: digital linesheets, showroom and buyer setup, order management and wholesale operations for fashion brands — subscription software, not guaranteed traffic.",
  },
  twitter: {
    card: "summary_large_image", title: "JOOR Agency | Wholesale Fashion Linesheets & Order Management", description: "JOOR agency services: digital linesheets, showroom and buyer setup, order management and wholesale operations for fashion brands — subscription software, not guaranteed traffic.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {"q": "What is JOOR, exactly?", "a": "JOOR is a B2B wholesale platform built for fashion: brands and showrooms publish digital linesheets and virtual showrooms, connect with retail buyers, take and manage wholesale orders, and track them through delivery. Retailers use it to buy across brands in one system. Think trade infrastructure, not a shop window for consumers."},
  {"q": "Will JOOR bring us new retailers by itself?", "a": "Not reliably, and we will not sell it that way. Discovery features exist, but most wholesale volume still comes from relationships, reps, showrooms, trade shows and outreach. JOOR makes those relationships easier to buy from; it does not replace selling. If you have no buyer list, that is the first problem to fix."},
  {"q": "Can you guarantee wholesale orders?", "a": "No. Buyers commit open-to-buy on collection, price, delivery window, margin and past sell-through. We make linesheets clear, appointments efficient and orders clean, and we report what buyers actually did. Guaranteed fashion wholesale does not exist."},
  {"q": "What does JOOR cost in general?", "a": "JOOR is subscription software, generally priced by plan, users, brands or volume under current commercial terms, with implementation and integration work on top. Retailer-side arrangements differ. We check your actual quote against the order volume you will really run through it before recommending a plan."},
  {"q": "What makes a linesheet buyers actually order from?", "a": "Accurate imagery per style and colourway, wholesale and suggested retail prices, size runs, minimums, fabric and care, delivery windows and cancel dates — complete before the appointment. A beautiful linesheet missing delivery dates generates emails, not orders."},
  {"q": "How do buyer permissions and pricing work?", "a": "Brands generally control who sees which collection and price list, which matters for regional pricing, exclusives and key accounts. Permissions set carelessly leak prices or lock out the buyer you wanted. We structure accounts, territories and price lists deliberately."},
  {"q": "Does JOOR replace our ERP or invoicing?", "a": "Usually not. JOOR handles linesheets and wholesale orders; inventory, production, invoicing and accounting typically stay in your ERP or finance stack, connected by integration or disciplined exports. We map that flow before go-live so orders are not retyped."},
  {"q": "Who owns the JOOR account and buyer data?", "a": "Your brand does. The subscription, collections and buyer relationships stay in your name; we work under granted access and document the setup so your team can run it without us."},
];

const heroStats = [
  {"icon": "fa-solid fa-shirt", "value": "Fashion", "label": "Brands, showrooms & retailers"},
  {"icon": "fa-solid fa-file-lines", "value": "Linesheets", "label": "Digital, by season"},
  {"icon": "fa-solid fa-clipboard-list", "value": "Orders", "label": "Wholesale order management"},
  {"icon": "fa-solid fa-credit-card", "value": "Subscription", "label": "Software, not ad traffic"},
];

const heroChecks = ["Honest model first: JOOR is linesheet and order software on subscription — it does not manufacture buyer demand", "Linesheets, price lists, delivery windows and buyer permissions built season by season, account by account", "Orders, confirmations and changes managed in one place instead of spreadsheets and email threads"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {"icon": "fa-solid fa-door-closed", "title": "Bought as traffic", "body": "Subscription signed expecting buyers to arrive uninvited."},
  {"icon": "fa-solid fa-file-circle-exclamation", "title": "Linesheets half-finished", "body": "Missing prices, delivery windows or colourways at appointment time."},
  {"icon": "fa-solid fa-certificate", "title": "Price lists leaking", "body": "Permissions never structured by territory or key account."},
  {"icon": "fa-solid fa-gavel", "title": "Imagery from the lookbook", "body": "Editorial shots where buyers need clear style and colour views."},
  {"icon": "fa-solid fa-dollar-sign", "title": "Orders retyped", "body": "JOOR orders keyed again into ERP, errors included."},
  {"icon": "fa-solid fa-clock", "title": "Delivery windows vague", "body": "Ship dates buyers cannot plan a floor set around."},
  {"icon": "fa-solid fa-file-invoice", "title": "Minimums unexplained", "body": "Style and order minimums discovered at checkout."},
  {"icon": "fa-solid fa-truck-fast", "title": "Buyer list not invited", "body": "Existing accounts never connected or onboarded."},
  {"icon": "fa-solid fa-shield-halved", "title": "Season uploaded late", "body": "Collection live after market appointments are over."},
  {"icon": "fa-solid fa-box-open", "title": "Changes by email", "body": "Cancellations and revisions outside the system of record."},
  {"icon": "fa-solid fa-chart-pie", "title": "No sell-in analysis", "body": "Orders counted, style and account performance never read."},
  {"icon": "fa-solid fa-handshake", "title": "Reps working around it", "body": "Sales team back on spreadsheets within one season."},
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {"num": "01", "icon": "fa-solid fa-gears", "title": "JOOR Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or subscription configuration, and the weekly linesheets and showroom rhythm."},
  {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Linesheets And Showroom Build", "body": "Seasonal fashion collections structured by style, colour and delivery window, with wholesale price lists, minimums, delivery windows and payment terms stated up front."},
  {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which retail buyers and showroom accounts actually buy this range, at what margin."},
  {"num": "04", "icon": "fa-solid fa-handshake", "title": "Buyer Outreach & Adoption", "body": "Existing accounts onboarded, new buyers approached with evidence, not blasts."},
  {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Wholesale margin, the JOOR subscription under your current plan, freight and working capital modelled together."},
  {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit shelf or rail space from."},
  {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Production, allocation and shipment against confirmed orders, confirmations, changes and reorders owned end to end."},
  {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First orders, reorders and contribution by account, plus adjacent B2B routes."},
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among retail buyers and showroom accounts", "Competitor ranges, packs and price positions reviewed", "Requirements by style, colour and delivery window checked before upload"]},
  {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and style, colour and delivery window complete per item", "Wholesale price lists, minimums, delivery windows and payment terms stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]},
  {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Seasonal fashion collections in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, price lists or verification respected", "New lines and discontinued items tracked"]},
  {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]},
];

const operationsLists: string[][] = [["Account management — linesheets and showroom, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, appointments or orders answered to a service level", "Samples, linesheets or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — production, allocation and shipment against confirmed orders", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement retail buyers and showroom accounts actually browse and filter by", "Completeness by style, colour and delivery window against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on existing buyer relationships, showroom presentation and linesheet quality", "Margin and availability as trust inputs", "Reviews, velocity or sell-through evidence where genuine"], ["Territories, categories and capability stated accurately", "Linesheets and showroom refreshed as ranges and rules change", "Competitor tracking across wholesale channels"]];

const paidLists: string[][] = [["Real costs first: the JOOR subscription under your current plan, implementation, imagery, data cleanup and any integration work", "No spend presented as guaranteed distribution", "Samples and promotions tied to named accounts"], ["First-order economics separated from reorder economics", "Discount floors agreed before promotions run", "Freight subsidies costed by zone and order size"], ["Working capital reserved for stock before payment", "Spend judged on reorders and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — order changes, cancellations and delivery-window slippage", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Selling seasons, market appointments and delivery windows awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per style, colour and delivery window", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, sell-through or range evidence where genuine", "Samples and swatches tracked to outcome", "A versioned asset library, dated and owned"]];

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

const journeyLabels = ["Linesheet shared", "Buyer appointment", "Order confirmed", "Delivery window"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {"title": "Ready", "items": ["Linesheets and showroom complete and accurate", "Wholesale price lists, minimums, delivery windows and payment terms stated", "Stock and dates buyers can trust"]},
  {"title": "Chosen", "items": ["Margin clear for retail buyers and showroom accounts", "Imagery and data that answer questions", "Samples or appointments followed up"]},
  {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]},
  {"title": "Reordered", "items": ["Production, allocation and shipment against confirmed orders on time", "Problems fixed without argument", "Replenishment prompted on rhythm"]},
];

const campaignTimeline = ["Plan", "Linesheets", "Appointments", "Orders", "Delivery", "Review"];

const campaignCards: OpsCard[] = [
  {"icon": "fa-solid fa-calendar-days", "title": "Wholesale Calendar", "items": ["Selling seasons, market appointments and delivery windows planned ahead", "Catalogue and stock ready before buyers commit", "Capacity checked against likely orders"]},
  {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts prioritised by fit and margin", "Outreach and appointments with named owners", "Samples and terms never left dangling"]},
  {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Exclusives and territories respected"]},
  {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First orders and reorders by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]},
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {"num": "01", "title": "Audit", "body": "Account, linesheets and showroom, pricing, terms, fulfilment and past orders. You keep the document either way."},
  {"num": "02", "title": "Research", "body": "Buyer and category demand among retail buyers and showroom accounts, with unit economics and working capital in it."},
  {"num": "03", "title": "Build the Strategy", "body": "Twelve months around selling seasons, market appointments and delivery windows, with target accounts and named owners."},
  {"num": "04", "title": "Set Up Properly", "body": "Linesheets and showroom, data, permissions and terms before any buyer is chased."},
  {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts only, priced to deliver, followed up on schedule."},
  {"num": "06", "title": "Deliver & Scale", "body": "Reorders protected first, then adjacent categories or B2B channels."},
];

const fitRows = [
  {"goal": "Set up JOOR correctly", "fit": "Account, linesheets and showroom and terms in your legal name, configured once."},
  {"goal": "Get the catalogue complete", "fit": "Data, imagery and style, colour and delivery window fixed together, not piecemeal."},
  {"goal": "Stop losing on terms", "fit": "Wholesale price lists, minimums, delivery windows and payment terms plain before the first order."},
  {"goal": "Reach fitted buyers", "fit": "Outreach to retail buyers and showroom accounts who can actually buy the range."},
  {"goal": "Price wholesale safely", "fit": "Margin, platform costs, freight and credit in every price."},
  {"goal": "Deliver without drama", "fit": "Production, allocation and shipment against confirmed orders, tracked to the buyer."},
  {"goal": "Turn tests into reorders", "fit": "Samples and first orders followed to replenishment."},
  {"goal": "Expand B2B beyond JOOR", "fit": "Faire, Alibaba and direct wholesale on one catalogue plan."},
];

const whyUs = [
  {"icon": "fa-solid fa-store", "title": "Wholesale, Not Retail", "body": "JOOR buyers commit working capital; we work to buying logic, not consumer habits."},
  {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing wholesale orders is selling something else. We say so plainly."},
  {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the linesheets and showroom long before the pitch."},
  {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."},
  {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Selling seasons, market appointments and delivery windows tracked, not remembered."},
  {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First orders flatter; reorders and contribution decide."},
  {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."},
  {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "JOOR alongside Faire and direct wholesale, one catalogue and pipeline."},
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {"name": "Illustrative: Contemporary Womenswear Brand", "sub": "JOOR — linesheets and showroom, New York", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Season setup programme", "challenge": "Paper linesheets, price lists in email, orders retyped after market.", "services": "Linesheets, permissions and order flow.", "strategy": "Complete digital linesheets before appointments, accounts invited by territory.", "result": "Buyers ordered in the system instead of annotating PDFs.", "metrics": [{"value": "Digital", "label": "Linesheets"}, {"value": "Clean", "label": "Orders"}, {"value": "Set", "label": "Permissions"}]},
  {"name": "Illustrative: Multi-Brand Showroom", "sub": "JOOR — showroom, several lines", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Showroom operations", "challenge": "Each brand set up differently, reps inventing their own process.", "services": "Templates, training and reporting.", "strategy": "One linesheet standard, one order rhythm, sell-in by brand.", "result": "A showroom buyers could buy across without relearning it.", "metrics": [{"value": "One", "label": "Standard"}, {"value": "By brand", "label": "Sell-in"}, {"value": "Trained", "label": "Reps"}]},
  {"name": "Illustrative: Footwear Label", "sub": "JOOR — footwear, key accounts", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Key-account pricing setup", "challenge": "Regional prices visible to the wrong accounts.", "services": "Price lists and buyer permissions.", "strategy": "Territories and exclusives structured before the season opened.", "result": "Key accounts saw their terms, and only their terms.", "metrics": [{"value": "Private", "label": "Pricing"}, {"value": "Regional", "label": "Lists"}, {"value": "Ready", "label": "Pre-season"}]},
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
    <div className="joo-card-head">
      <span className="joo-tile joo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="joo-list-card">
      <div className="joo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JoorB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero joo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">JOOR B2B Agency</Pill>
              <h1>JOOR Agency for Fashion Brands Running Wholesale on Digital Linesheets</h1>
              <p className="lead">JOOR is wholesale software for fashion: digital linesheets, virtual showrooms, buyer connections and order management between brands and the retailers they already sell to, plus discovery where it applies. It is a subscription system, not a consumer marketplace, and we set it up as one.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row joo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your JOOR audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="joo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="joo-hero-stats">
                {heroStats.map((s) => (
                  <div className="joo-hero-stat" key={s.label}>
                    <span className="joo-hero-stat-icon">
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
      <section className="section joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>JOOR challenges we solve</h2>
            <p className="lead">JOOR rewards ready ranges, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for retail buyers and showroom accounts to arrive uninvited.</p>
          </div>
          <div className="joo-prob-grid">
            {problems.map((pr) => (
              <article className="joo-prob-card" key={pr.title}>
                <span className="joo-tile joo-tile-orange joo-tile-lg">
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
      <section className="section section-soft joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our JOOR services</h2>
            <p className="lead">Eight services covering the whole wholesale operation. The linesheets and showroom and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="joo-services-grid">
            {services.map((sv) => (
              <article className="joo-service-card" key={sv.num}>
                <p className="joo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="joo-closing">Running wholesale elsewhere too? See <Link href="/faire-wholesale-management/">Faire</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>JOOR account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="joo-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to wholesale deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Linesheets and showroom, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Retail buyers and showroom accounts validate the style, colour and delivery window, margin and terms before committing working capital.</p>
          </div>
          <div className="joo-ops-grid">
            {catalogCards.map((c) => (
              <article className="joo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="joo-closing">In most wholesale accounts we audit, the blockers are data, pack and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>JOOR visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to wholesale demand. Discovery comes from existing buyer relationships, showroom presentation and linesheet quality, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="joo-closing">Wholesale discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>JOOR costs, pricing &amp; wholesale economics</h2>
            <p className="lead">Paid growth here means the JOOR subscription under your current plan, implementation, imagery, data cleanup and any integration work — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="joo-closing">No agency can buy distribution or guarantee wholesale orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in wholesale. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="joo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="joo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="joo-bullets-card">
            <div className="joo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="joo-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section joo-page joo-navy">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the shelf. You control readiness, terms, your floor price and whether delivery earns the reorder.</p>
          </div>
          <div className="joo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="joo-journey-item">
                <h4 className="joo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right joo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="joo-conv-grid">
            {conversionCards.map((c) => (
              <article className="joo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list joo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="joo-closing joo-closing-navy">A brand that chases every account drowns in unprofitable first orders. Fit and reorder discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>JOOR operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock, order changes, cancellations and delivery-window slippage, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Wholesale seasons &amp; buying cycles</h2>
            <p className="lead">Wholesale follows selling seasons, market appointments and delivery windows. Catalogue and stock ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="joo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="joo-timeline-item">
                <h4 className="joo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right joo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="joo-ops-grid">
            {campaignCards.map((c) => (
              <article className="joo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="joo-closing">Buying seasons are won on catalogue and stock preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our JOOR growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="joo-steps-grid">
            {steps.map((st) => (
              <article className="joo-step-card" key={st.num}>
                <p className="joo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="joo-closing">Chasing buyers with an incomplete catalogue is the most common wasted effort on JOOR. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>JOOR services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need catalogue and reorder discipline, not more listings.</p>
          </div>
          <div className="joo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`joo-compare-row${i % 2 === 1 ? " joo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for JOOR</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="joo-why-grid">
            {whyUs.map((w) => (
              <article className="joo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>JOOR programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="joo-case-grid">
            {cases.map((c) => (
              <article className="joo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="joo-case-sub">{c.sub}</p>
                <Image className="joo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="joo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="joo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="joo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="joo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="joo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="joo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="joo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row joo-case-btns">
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
      <section className="section joo-page">
        <div className="container">
          <div className="joo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>JOOR FAQs</h2>
            <p className="lead">Eight questions that come up in most JOOR conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section joo-page final-cta-blue joo-cta">
        <div className="container">
          <h2>Find out whether your range fits JOOR</h2>
          <p className="lead">Book a JOOR audit. We will review fit, the linesheets and showroom, wholesale price lists, minimums, delivery windows and payment terms, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row joo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your JOOR audit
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
