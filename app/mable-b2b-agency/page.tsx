import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mable Agency | Wholesale Grocery & Distributor Marketplace Services",
  description: "Mable agency services for CPG brands: independent grocery and distributor marketplaces, dropship catalog, case pricing and order operations — no guaranteed distribution.",
  alternates: { canonical: "https://dazzlecommerce.com/mable-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/mable-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Mable Agency | Wholesale Grocery & Distributor Marketplace Services", description: "Mable agency services for CPG brands: independent grocery and distributor marketplaces, dropship catalog, case pricing and order operations — no guaranteed distribution.",
  },
  twitter: {
    card: "summary_large_image", title: "Mable Agency | Wholesale Grocery & Distributor Marketplace Services", description: "Mable agency services for CPG brands: independent grocery and distributor marketplaces, dropship catalog, case pricing and order operations — no guaranteed distribution.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {"q": "What is Mable today?", "a": "Mable builds tools for food and beverage distribution. It launched as a B2B wholesale marketplace connecting independent retailers with emerging brands, and has grown into dropship marketplaces run with distributors plus replenishment tools for independent stores. Scope and partner programmes change, so we verify the current routes for your category before onboarding."},
  {"q": "Who is a fit to sell through Mable?", "a": "Generally retail-ready US food and beverage brands: UPCs, compliant labels, case packs, shelf life that survives dropship, and the ability to ship small store orders reliably and quickly. Brands already in full mainline distribution everywhere gain less; emerging brands without it are the intended fit."},
  {"q": "Can you guarantee distribution or store orders?", "a": "No. Being orderable through a marketplace or distributor programme is not the same as being bought. Stores order on margin, velocity evidence, shelf fit and trust. Mable itself points brands toward actively selling to retailers once live, and so do we."},
  {"q": "What does Mable cost in general?", "a": "In general terms, budget for onboarding or setup costs, possible fees per distributor marketplace, and transaction or commission terms under current policy, plus samples, freight and dropship labour. Exact amounts change by programme, so we model your actual terms rather than printing a fee table that ages badly."},
  {"q": "How does dropship fulfilment work?", "a": "The store orders through Mable or its distributor's marketplace and the brand generally ships direct to the store by parcel carrier, rather than the distributor stocking the case. That removes slotting and warehouse onboarding, and puts speed, packaging and breakage squarely on you."},
  {"q": "What product data do grocers and distributors need?", "a": "Clean UPCs, case pack and dimensions, wholesale and suggested retail price, landed cost logic, ingredients, allergens, dietary attributes, shelf life and storage. Distributor systems and data pools reject sloppy data, so this is onboarding work, not admin."},
  {"q": "How should case pricing and MOQs be set?", "a": "Around a small store's test: a case it can sell through before code dates bite, a margin worth the shelf, and shipping that does not erase either. Price your lowest sustainable wholesale, because landed cost is what the buyer compares."},
  {"q": "Who owns the Mable account?", "a": "Your brand does, with your banking, tax and product data in your name. We work under granted access and keep the catalog and programme decisions documented."},
];

const heroStats = [
  {"icon": "fa-solid fa-basket-shopping", "value": "Grocery", "label": "Independent & specialty stores"},
  {"icon": "fa-solid fa-truck-fast", "value": "Dropship", "label": "Brand ships to store"},
  {"icon": "fa-solid fa-warehouse", "value": "Distributors", "label": "Marketplaces powered by Mable"},
  {"icon": "fa-solid fa-box", "value": "Cases", "label": "UPC, pack & landed cost"},
];

const heroChecks = ["Honest model first: a Mable or distributor-marketplace listing is access, not distribution, and guarantees no store orders", "Case packs, landed cost, shelf life, UPC and label data ready for grocers and distributor systems", "Dropship fulfilment that can actually ship small store orders fast, priced before the first case moves"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {"icon": "fa-solid fa-door-closed", "title": "Listing mistaken for distribution", "body": "Live on a marketplace, waiting for grocers to notice."},
  {"icon": "fa-solid fa-file-circle-exclamation", "title": "Case too big to test", "body": "Packs sized for chains, offered to independent stores."},
  {"icon": "fa-solid fa-certificate", "title": "Landed cost unexamined", "body": "Shipping turning a good wholesale price into a bad shelf price."},
  {"icon": "fa-solid fa-gavel", "title": "Sloppy product data", "body": "UPCs, dimensions and attributes distributor systems reject."},
  {"icon": "fa-solid fa-dollar-sign", "title": "Shelf life ignored", "body": "Short codes dropshipped to stores that sell slowly."},
  {"icon": "fa-solid fa-clock", "title": "Dropship not ready", "body": "Warehouse built for pallets, asked for single cases fast."},
  {"icon": "fa-solid fa-file-invoice", "title": "Labels and claims unchecked", "body": "Nutrition, allergen and dietary data incomplete."},
  {"icon": "fa-solid fa-truck-fast", "title": "No velocity story", "body": "Buyers given ingredients, never evidence it sells."},
  {"icon": "fa-solid fa-shield-halved", "title": "Outreach never done", "body": "Orderable everywhere, sold to nobody."},
  {"icon": "fa-solid fa-box-open", "title": "Breakage and temperature", "body": "Glass and chocolate shipped like dry goods in summer."},
  {"icon": "fa-solid fa-chart-pie", "title": "Reorders left to chance", "body": "First cases placed, replenishment never prompted."},
  {"icon": "fa-solid fa-handshake", "title": "Guaranteed-distribution pitches", "body": "Fees charged against shelf space nobody can promise."},
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {"num": "01", "icon": "fa-solid fa-gears", "title": "Mable Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or subscription configuration, and the weekly wholesale catalog rhythm."},
  {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Wholesale Catalog Build", "body": "Food, beverage and grocery cpg structured by case pack and UPC, with case MOQs, landed cost, shipping and payment terms stated up front."},
  {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which independent grocers, specialty stores and distributor customers actually buy this range, at what margin."},
  {"num": "04", "icon": "fa-solid fa-handshake", "title": "Buyer Outreach & Adoption", "body": "Existing accounts onboarded, new buyers approached with evidence, not blasts."},
  {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Wholesale margin, onboarding or setup costs and any distributor-marketplace or transaction terms under current policy, freight and working capital modelled together."},
  {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit shelf or rail space from."},
  {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Dropship from your warehouse direct to store, confirmations, changes and reorders owned end to end."},
  {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First orders, reorders and contribution by account, plus adjacent B2B routes."},
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among independent grocers, specialty stores and distributor customers", "Competitor ranges, packs and price positions reviewed", "Requirements by case pack and UPC checked before upload"]},
  {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and case pack and UPC complete per item", "Case moqs, landed cost, shipping and payment terms stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]},
  {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Food, beverage and grocery cpg in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, price lists or verification respected", "New lines and discontinued items tracked"]},
  {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]},
];

const operationsLists: string[][] = [["Account management — wholesale catalog, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, appointments or orders answered to a service level", "Samples, linesheets or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — dropship from your warehouse direct to store", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement independent grocers, specialty stores and distributor customers actually browse and filter by", "Completeness by case pack and UPC against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on category and dietary filters, distributor marketplace placement and direct buyer outreach", "Margin and availability as trust inputs", "Reviews, velocity or sell-through evidence where genuine"], ["Territories, categories and capability stated accurately", "Wholesale catalog refreshed as ranges and rules change", "Competitor tracking across wholesale channels"]];

const paidLists: string[][] = [["Real costs first: onboarding or setup costs and any distributor-marketplace or transaction terms under current policy, plus samples, freight and dropship operations", "No spend presented as guaranteed distribution", "Samples and promotions tied to named accounts"], ["First-order economics separated from reorder economics", "Discount floors agreed before promotions run", "Freight subsidies costed by zone and order size"], ["Working capital reserved for stock before payment", "Spend judged on reorders and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — shelf life, breakage, temperature and small-order freight", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Category reviews, seasonal sets and distributor programmes awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per case pack and UPC", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, sell-through or range evidence where genuine", "Samples and swatches tracked to outcome", "A versioned asset library, dated and owned"]];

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

const journeyLabels = ["Store discovers", "Case & margin checked", "Dropship order", "Shelf & reorder"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {"title": "Ready", "items": ["Wholesale catalog complete and accurate", "Case moqs, landed cost, shipping and payment terms stated", "Stock and dates buyers can trust"]},
  {"title": "Chosen", "items": ["Margin clear for independent grocers, specialty stores and distributor customers", "Imagery and data that answer questions", "Samples or appointments followed up"]},
  {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]},
  {"title": "Reordered", "items": ["Dropship from your warehouse direct to store on time", "Problems fixed without argument", "Replenishment prompted on rhythm"]},
];

const campaignTimeline = ["Plan", "Onboarding", "Catalog live", "Outreach", "Reorders", "Review"];

const campaignCards: OpsCard[] = [
  {"icon": "fa-solid fa-calendar-days", "title": "Wholesale Calendar", "items": ["Category reviews, seasonal sets and distributor programmes planned ahead", "Catalogue and stock ready before buyers commit", "Capacity checked against likely orders"]},
  {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts prioritised by fit and margin", "Outreach and appointments with named owners", "Samples and terms never left dangling"]},
  {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Exclusives and territories respected"]},
  {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First orders and reorders by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]},
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {"num": "01", "title": "Audit", "body": "Account, wholesale catalog, pricing, terms, fulfilment and past orders. You keep the document either way."},
  {"num": "02", "title": "Research", "body": "Buyer and category demand among independent grocers, specialty stores and distributor customers, with unit economics and working capital in it."},
  {"num": "03", "title": "Build the Strategy", "body": "Twelve months around category reviews, seasonal sets and distributor programmes, with target accounts and named owners."},
  {"num": "04", "title": "Set Up Properly", "body": "Wholesale catalog, data, permissions and terms before any buyer is chased."},
  {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts only, priced to deliver, followed up on schedule."},
  {"num": "06", "title": "Deliver & Scale", "body": "Reorders protected first, then adjacent categories or B2B channels."},
];

const fitRows = [
  {"goal": "Set up Mable correctly", "fit": "Account, wholesale catalog and terms in your legal name, configured once."},
  {"goal": "Get the catalogue complete", "fit": "Data, imagery and case pack and UPC fixed together, not piecemeal."},
  {"goal": "Stop losing on terms", "fit": "Case moqs, landed cost, shipping and payment terms plain before the first order."},
  {"goal": "Reach fitted buyers", "fit": "Outreach to independent grocers, specialty stores and distributor customers who can actually buy the range."},
  {"goal": "Price wholesale safely", "fit": "Margin, platform costs, freight and credit in every price."},
  {"goal": "Deliver without drama", "fit": "Dropship from your warehouse direct to store, tracked to the buyer."},
  {"goal": "Turn tests into reorders", "fit": "Samples and first orders followed to replenishment."},
  {"goal": "Expand B2B beyond Mable", "fit": "Faire, Alibaba and direct wholesale on one catalogue plan."},
];

const whyUs = [
  {"icon": "fa-solid fa-store", "title": "Wholesale, Not Retail", "body": "Mable buyers commit working capital; we work to buying logic, not consumer habits."},
  {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing wholesale orders is selling something else. We say so plainly."},
  {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the wholesale catalog long before the pitch."},
  {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."},
  {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Category reviews, seasonal sets and distributor programmes tracked, not remembered."},
  {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First orders flatter; reorders and contribution decide."},
  {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."},
  {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "Mable alongside Faire and direct wholesale, one catalogue and pipeline."},
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {"name": "Illustrative: Specialty Snack Brand", "sub": "Mable — independent grocery", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Catalog and case restructure", "challenge": "Chain-sized cases and data distributor systems kept rejecting.", "services": "Product data, case packs and landed cost.", "strategy": "Testable cases, clean UPC and attribute data, buyer outreach list.", "result": "Orderable, and actually presented to stores.", "metrics": [{"value": "Clean", "label": "Data"}, {"value": "Testable", "label": "Cases"}, {"value": "Active", "label": "Outreach"}]},
  {"name": "Illustrative: Beverage Label", "sub": "Mable — distributor marketplace", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Dropship operations setup", "challenge": "Pallet warehouse, no single-case pick, breakage on every shipment.", "services": "Dropship, packaging and terms.", "strategy": "Case pick process, protective packaging, freight modelled by zone.", "result": "Small store orders shipped without drama.", "metrics": [{"value": "Direct", "label": "Dropship"}, {"value": "Packed", "label": "Safely"}, {"value": "Modelled", "label": "Freight"}]},
  {"name": "Illustrative: Pantry CPG Brand", "sub": "Mable — specialty stores", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Reorder programme", "challenge": "First orders placed, nobody tracking code dates or reorders.", "services": "Reporting, samples and replenishment prompts.", "strategy": "Store-level reorder rhythm tied to shelf life.", "result": "Repeat cases treated as the business, not a bonus.", "metrics": [{"value": "Tracked", "label": "Codes"}, {"value": "Prompted", "label": "Reorders"}, {"value": "By store", "label": "Data"}]},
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
    <div className="mab-card-head">
      <span className="mab-tile mab-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mab-list-card">
      <div className="mab-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MableB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mab-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mable B2B Agency</Pill>
              <h1>Mable Agency for CPG Brands Selling to Independent Grocers</h1>
              <p className="lead">Mable started as a wholesale marketplace connecting emerging food and beverage brands with independent grocers, and now also powers dropship marketplaces for distributors and replenishment tools for stores. Brands generally ship direct to the store. We build the catalog, case economics and operations — without guaranteeing distribution.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mab-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Mable audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mab-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mab-hero-stats">
                {heroStats.map((s) => (
                  <div className="mab-hero-stat" key={s.label}>
                    <span className="mab-hero-stat-icon">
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
      <section className="section mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mable challenges we solve</h2>
            <p className="lead">Mable rewards ready ranges, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for independent grocers, specialty stores and distributor customers to arrive uninvited.</p>
          </div>
          <div className="mab-prob-grid">
            {problems.map((pr) => (
              <article className="mab-prob-card" key={pr.title}>
                <span className="mab-tile mab-tile-orange mab-tile-lg">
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
      <section className="section section-soft mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mable services</h2>
            <p className="lead">Eight services covering the whole wholesale operation. The wholesale catalog and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mab-services-grid">
            {services.map((sv) => (
              <article className="mab-service-card" key={sv.num}>
                <p className="mab-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mab-closing">Selling wholesale elsewhere too? See <Link href="/faire-wholesale-management/">Faire</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Mable account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mab-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to wholesale deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale catalog, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Independent grocers, specialty stores and distributor customers validate the case pack and UPC, margin and terms before committing working capital.</p>
          </div>
          <div className="mab-ops-grid">
            {catalogCards.map((c) => (
              <article className="mab-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mab-closing">In most wholesale accounts we audit, the blockers are data, pack and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mable visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to wholesale demand. Discovery comes from category and dietary filters, distributor marketplace placement and direct buyer outreach, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mab-closing">Wholesale discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mable costs, pricing &amp; wholesale economics</h2>
            <p className="lead">Paid growth here means onboarding or setup costs and any distributor-marketplace or transaction terms under current policy, plus samples, freight and dropship operations — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mab-closing">No agency can buy distribution or guarantee wholesale orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in wholesale. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="mab-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mab-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mab-bullets-card">
            <div className="mab-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mab-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mab-page mab-navy">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the shelf. You control readiness, terms, your floor price and whether delivery earns the reorder.</p>
          </div>
          <div className="mab-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mab-journey-item">
                <h4 className="mab-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mab-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mab-conv-grid">
            {conversionCards.map((c) => (
              <article className="mab-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mab-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mab-closing mab-closing-navy">A brand that chases every account drowns in unprofitable first orders. Fit and reorder discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Mable operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock, shelf life, breakage, temperature and small-order freight, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Wholesale seasons &amp; buying cycles</h2>
            <p className="lead">Wholesale follows category reviews, seasonal sets and distributor programmes. Catalogue and stock ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="mab-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mab-timeline-item">
                <h4 className="mab-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mab-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mab-ops-grid">
            {campaignCards.map((c) => (
              <article className="mab-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mab-closing">Buying seasons are won on catalogue and stock preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mable growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="mab-steps-grid">
            {steps.map((st) => (
              <article className="mab-step-card" key={st.num}>
                <p className="mab-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mab-closing">Chasing buyers with an incomplete catalogue is the most common wasted effort on Mable. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mable services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need catalogue and reorder discipline, not more listings.</p>
          </div>
          <div className="mab-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mab-compare-row${i % 2 === 1 ? " mab-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mable</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mab-why-grid">
            {whyUs.map((w) => (
              <article className="mab-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mable programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="mab-case-grid">
            {cases.map((c) => (
              <article className="mab-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mab-case-sub">{c.sub}</p>
                <Image className="mab-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mab-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mab-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mab-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mab-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mab-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mab-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mab-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mab-case-btns">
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
      <section className="section mab-page">
        <div className="container">
          <div className="mab-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mable FAQs</h2>
            <p className="lead">Eight questions that come up in most Mable conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mab-page final-cta-blue mab-cta">
        <div className="container">
          <h2>Find out whether your range fits Mable</h2>
          <p className="lead">Book a Mable audit. We will review fit, the wholesale catalog, case MOQs, landed cost, shipping and payment terms, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mab-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Mable audit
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
