import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sary Agency | Saudi B2B Wholesale, FMCG Supply & Operations",
  description: "Sary agency services for Saudi B2B wholesale: supplier setup, FMCG catalogue, case pricing, delivery coverage and retailer operations — local entity and eligibility first.",
  alternates: { canonical: "https://dazzlecommerce.com/sary-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/sary-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Sary Agency | Saudi B2B Wholesale, FMCG Supply & Operations", description: "Sary agency services for Saudi B2B wholesale: supplier setup, FMCG catalogue, case pricing, delivery coverage and retailer operations — local entity and eligibility first.",
  },
  twitter: {
    card: "summary_large_image", title: "Sary Agency | Saudi B2B Wholesale, FMCG Supply & Operations", description: "Sary agency services for Saudi B2B wholesale: supplier setup, FMCG catalogue, case pricing, delivery coverage and retailer operations — local entity and eligibility first.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is Sary, exactly?", "a": "Sary is a Saudi B2B wholesale platform: suppliers and brands list products, and grocers, retailers and food-service businesses order stock digitally, with warehousing and delivery arranged inside the Kingdom. It digitises traditional distribution rather than selling to consumers."}, {"q": "Can we sell on Sary from outside Saudi Arabia?", "a": "Usually not directly. In practice you generally need a Saudi commercial presence or an authorised local importer or distributor, VAT registration, compliant Arabic labelling and stock held in Kingdom. We establish which route is real for you before any catalogue work."}, {"q": "Can you guarantee orders or distribution?", "a": "No. Retailers reorder on case price, margin, availability in their city, shelf life and whether the last delivery arrived complete. We make those inputs right and report what buyers did; guaranteed Saudi distribution does not exist."}, {"q": "What does Sary cost in general?", "a": "Costs generally sit in your supplier commercial agreement — platform or margin terms, plus warehousing, delivery, promotions and any credit or financing arrangements, and they vary by category and deal. We model your actual terms per case before recommending a launch range."}, {"q": "Which products fit Sary best?", "a": "Fast-moving consumer goods and everyday wholesale lines a grocer or food-service buyer replenishes: food and beverage, household and personal care, and similar repeat-purchase categories. Slow, considered or heavily serviced products usually belong in another channel."}, {"q": "How do pricing and retailer margin work?", "a": "A grocer compares your case price with the wholesaler he already knows. The case price, pack size, promotions and payment terms together decide whether switching is worth it, so we price from the retailer's margin backwards, not from your export list forwards."}, {"q": "What about shelf life and compliance?", "a": "Expiry dates, Arabic labelling, import and SFDA requirements where relevant, and storage conditions are gating items, not paperwork for later. Short-dated or non-compliant stock can be rejected and damages the account."}, {"q": "Who owns the Sary account and the data?", "a": "Your Saudi entity or your authorised local partner, as the agreement states — never us. We work under granted access and document the setup, pricing and coverage so your team can run it without us."}];

const heroStats = [{"icon": "fa-solid fa-location-dot", "value": "Saudi", "label": "Grocers, retailers & HoReCa"}, {"icon": "fa-solid fa-boxes-stacked", "value": "FMCG", "label": "Wholesale by the case"}, {"icon": "fa-solid fa-truck-fast", "value": "Local", "label": "Warehousing & delivery"}, {"icon": "fa-solid fa-building", "value": "Entity", "label": "Saudi setup first"}];

const heroChecks = ["Honest model first: Sary is Saudi B2B wholesale — a local entity, VAT, compliant labels and stock in Kingdom usually come before sales", "Catalogue built by case pack, shelf life, city coverage and retailer margin, not copied from a consumer store", "Availability, delivery windows and credit managed as the product, because a grocer who is let down once reorders elsewhere"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "No Saudi entity", "body": "Wanting to list from abroad with no local company, VAT or importer."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Consumer packs listed", "body": "Single units where grocers buy cases and cartons."}, {"icon": "fa-solid fa-certificate", "title": "Labels not compliant", "body": "Arabic labelling, expiry and SFDA requirements checked too late."}, {"icon": "fa-solid fa-gavel", "title": "Shelf life ignored", "body": "Short-dated stock pushed into a channel that notices."}, {"icon": "fa-solid fa-dollar-sign", "title": "Case price unworked", "body": "Margin for the retailer never modelled against traditional wholesale."}, {"icon": "fa-solid fa-clock", "title": "Coverage overpromised", "body": "National availability claimed, two cities actually served."}, {"icon": "fa-solid fa-file-invoice", "title": "Minimums too high", "body": "First orders a small grocer cannot finance."}, {"icon": "fa-solid fa-truck-fast", "title": "Delivery let-downs", "body": "Late or partial drops treated as a logistics detail."}, {"icon": "fa-solid fa-shield-halved", "title": "Ramadan missed", "body": "Seasonal stock planned after buyers have committed."}, {"icon": "fa-solid fa-box-open", "title": "Stockouts on heroes", "body": "The lines that reorder are the lines that run out."}, {"icon": "fa-solid fa-chart-pie", "title": "No city-level read", "body": "Sales counted nationally, coverage gaps invisible."}, {"icon": "fa-solid fa-handshake", "title": "Credit unmanaged", "body": "Terms extended without limits, ageing or follow-up."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "Sary Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or partner configuration, and the weekly wholesale catalogue rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Catalogue And Case-Pack Build", "body": "Structured by case pack, shelf life and delivery area, with case prices, minimums, delivery windows and payment terms stated up front."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which Saudi grocers, retailers and food-service buyers actually need this range, at what margin."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Retailer Coverage & Availability", "body": "Cities, store types and availability prioritised where you can actually deliver, not promised nationally on day one."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, Sary's commercial terms under your current supplier agreement, local warehousing and delivery, promotions and credit modelled together."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit budget from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Warehousing, picking and last-mile delivery inside Saudi Arabia, confirmations, changes and follow-up owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First orders, reorders and contribution by account, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among Saudi grocers, retailers and food-service buyers", "Competitor ranges, packs and price positions reviewed", "Requirements by case pack, shelf life and delivery area checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and case pack, shelf life and delivery area complete per item", "Case prices, minimums, delivery windows and payment terms stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["The wholesale catalogue in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, eligibility or verification respected", "New lines and discontinued items tracked"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]}];

const operationsLists: string[][] = [["Account management — wholesale catalogue, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, RFQs or orders answered to a service level", "Samples, documents or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — warehousing, picking and last-mile delivery inside Saudi Arabia", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement Saudi grocers, retailers and food-service buyers actually browse and filter by", "Completeness by case pack, shelf life and delivery area against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on category placement, availability in the buyer's city, case price and reliable replenishment", "Margin and availability as trust inputs", "Reviews, velocity or delivery evidence where genuine"], ["Territories, categories and capability stated accurately", "The wholesale catalogue refreshed as ranges and rules change", "Competitor tracking across B2B channels"]];

const paidLists: string[][] = [["Real costs first: Sary's commercial terms under your current supplier agreement, local warehousing and delivery, promotions and credit", "No spend presented as guaranteed distribution or job flow", "Samples and promotions tied to named accounts"], ["Economics of first orders separated from reorders", "Discount floors agreed before promotions run", "Freight costed by zone and order size"], ["Working capital reserved for stock or materials before payment", "Spend judged on reorders and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — stockouts, short-dated stock, delivery failures and credit exposure", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Ramadan, Hajj, back-to-school and monthly retailer replenishment cycles awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean photography per case pack, shelf life and delivery area", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, delivery or range evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Company video"}];

const journeyLabels = ["Catalogue listed", "Retailer order", "Delivery confirmed", "Replenishment"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The wholesale catalogue complete and accurate", "Case prices, minimums, delivery windows and payment terms stated", "Stock, capacity and dates buyers can trust"]}, {"title": "Chosen", "items": ["Margin and fit clear for Saudi grocers, retailers and food-service buyers", "Imagery and data that answer questions", "Enquiries and samples followed up"]}, {"title": "Ordered", "items": ["Minimums and scope a first commitment can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Warehousing, picking and last-mile delivery inside Saudi Arabia on time", "Problems fixed without argument", "Replenishment or repeat work prompted on rhythm"]}];

const campaignTimeline = ["Plan", "Catalogue", "Coverage", "Orders", "Delivery", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "B2B Calendar", "items": ["Ramadan, Hajj, back-to-school and monthly retailer replenishment cycles planned ahead", "Catalogue, stock or capacity ready before buyers commit", "Capacity checked against likely demand"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts and jobs prioritised by fit and margin", "Outreach, quoting and follow-up with named owners", "Samples and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines and processes deepened first", "New lines entered with evidence", "Exclusives, territories and controls respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First orders and reorders by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Account, wholesale catalogue, pricing, terms, fulfilment and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among Saudi grocers, retailers and food-service buyers, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around Ramadan, Hajj, back-to-school and monthly retailer replenishment cycles, with target accounts and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "The wholesale catalogue, data, eligibility and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts and jobs only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Reorders protected first, then adjacent categories or B2B channels."}];

const fitRows = [{"goal": "Set up Sary correctly", "fit": "Account, wholesale catalogue and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and case pack, shelf life and delivery area fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "Case prices, minimums, delivery windows and payment terms plain before the first commitment."}, {"goal": "Reach fitted buyers", "fit": "Focus on Saudi grocers, retailers and food-service buyers who can actually buy the range."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Warehousing, picking and last-mile delivery inside Saudi Arabia, tracked to the buyer."}, {"goal": "Turn tests into reorders", "fit": "Samples and first orders followed to repeat business."}, {"goal": "Expand B2B beyond Sary", "fit": "Tradeling, noon and direct Saudi distribution on one catalogue plan."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "Sary buyers commit working capital; we work to buying logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing B2B orders or acceptance is selling something else. We say so plainly."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the wholesale catalogue long before the pitch."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Ramadan, Hajj, back-to-school and monthly retailer replenishment cycles tracked, not remembered."}, {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First orders flatter; reorders and contribution decide."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "Sary alongside Tradeling, noon and direct Saudi distribution, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Packaged Food Brand", "sub": "Sary — FMCG, Riyadh first", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "City-first launch programme", "challenge": "A consumer catalogue, single-unit prices and no city coverage plan.", "services": "Case packs, pricing and availability.", "strategy": "Hero lines only, one city served properly, shelf life controlled.", "result": "Retailers could order cases that arrived complete and in date.", "metrics": [{"value": "Cases", "label": "Pack format"}, {"value": "One city", "label": "First"}, {"value": "In date", "label": "Stock"}]}, {"name": "Illustrative: Household Products Supplier", "sub": "Sary — household, multi-city", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Coverage and replenishment operations", "challenge": "National availability claimed while hero lines stocked out.", "services": "Coverage, stock and delivery monitoring.", "strategy": "Cities sequenced to warehouse reality, heroes ring-fenced.", "result": "Fewer promises, kept more often, reorders protected.", "metrics": [{"value": "Sequenced", "label": "Cities"}, {"value": "Heroes", "label": "In stock"}, {"value": "Tracked", "label": "Delivery"}]}, {"name": "Illustrative: Imported Beverage Label", "sub": "Sary — beverages, local importer", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Importer and compliance setup", "challenge": "Export labels and no Saudi importer behind the listing.", "services": "Entity route, labelling and terms.", "strategy": "Authorised importer, Arabic labels and case economics agreed first.", "result": "A launch that was legal to sell before it was listed.", "metrics": [{"value": "Local", "label": "Importer"}, {"value": "Arabic", "label": "Labels"}, {"value": "Modelled", "label": "Cases"}]}];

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
    <div className="sar-card-head">
      <span className="sar-tile sar-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sar-list-card">
      <div className="sar-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SaryB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sar-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sary B2B Agency</Pill>
              <h1>Sary Agency for Suppliers Selling Wholesale to Saudi Retailers</h1>
              <p className="lead">Sary is a Saudi B2B wholesale marketplace connecting suppliers and brands with grocers, retailers and food-service buyers who order stock digitally instead of through layers of traditional distribution. It is a local operating model, not a cross-border listing you switch on from anywhere, and we build it that way.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sar-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Sary audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sar-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sar-hero-stats">
                {heroStats.map((s) => (
                  <div className="sar-hero-stat" key={s.label}>
                    <span className="sar-hero-stat-icon">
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
      <section className="section sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Sary challenges we solve</h2>
            <p className="lead">Sary rewards a ready range, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for Saudi grocers, retailers and food-service buyers to arrive uninvited.</p>
          </div>
          <div className="sar-prob-grid">
            {problems.map((pr) => (
              <article className="sar-prob-card" key={pr.title}>
                <span className="sar-tile sar-tile-orange sar-tile-lg">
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
      <section className="section section-soft sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Sary services</h2>
            <p className="lead">Eight services covering the whole B2B operation. The wholesale catalogue and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="sar-services-grid">
            {services.map((sv) => (
              <article className="sar-service-card" key={sv.num}>
                <p className="sar-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sar-closing">Selling in the region elsewhere too? See <Link href="/tradeling-seller-management/">Tradeling</Link>, <Link href="/noon-seller-management/">noon</Link> or <Link href="/platforms/">all 484 platforms we support</Link> — 76 storefronts, 371 consumer marketplaces and 37 B2B platforms.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Sary account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sar-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Saudi grocers, retailers and food-service buyers validate the case pack, shelf life and delivery area, margin and terms before committing working capital.</p>
          </div>
          <div className="sar-ops-grid">
            {catalogCards.map((c) => (
              <article className="sar-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sar-closing">In most B2B accounts we audit, the blockers are data, eligibility and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Sary visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from category placement, availability in the buyer's city, case price and reliable replenishment, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sar-closing">B2B discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sary costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means Sary's commercial terms under your current supplier agreement, local warehousing and delivery, promotions and credit — modelled per line or job, not discovered after the first commitment.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sar-closing">No agency can buy distribution, acceptance or guaranteed B2B orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="sar-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sar-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sar-bullets-card">
            <div className="sar-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sar-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sar-page sar-navy">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the platform. You control readiness, terms, your floor price and whether delivery earns the repeat business.</p>
          </div>
          <div className="sar-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sar-journey-item">
                <h4 className="sar-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sar-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sar-conv-grid">
            {conversionCards.map((c) => (
              <article className="sar-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sar-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sar-closing sar-closing-navy">A business that chases every account drowns in unprofitable first orders. Fit and repeat discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Sary operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock or capacity, stockouts, short-dated stock, delivery failures and credit exposure, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>B2B seasons &amp; buying cycles</h2>
            <p className="lead">B2B follows Ramadan, Hajj, back-to-school and monthly retailer replenishment cycles. Catalogue, stock or capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="sar-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sar-timeline-item">
                <h4 className="sar-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sar-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sar-ops-grid">
            {campaignCards.map((c) => (
              <article className="sar-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sar-closing">Buying cycles are won on catalogue, stock and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Sary growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="sar-steps-grid">
            {steps.map((st) => (
              <article className="sar-step-card" key={st.num}>
                <p className="sar-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sar-closing">Chasing buyers with an incomplete wholesale catalogue is the most common wasted effort on Sary. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Sary services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need catalogue and repeat discipline, not more listings.</p>
          </div>
          <div className="sar-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sar-compare-row${i % 2 === 1 ? " sar-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Sary</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sar-why-grid">
            {whyUs.map((w) => (
              <article className="sar-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Sary programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="sar-case-grid">
            {cases.map((c) => (
              <article className="sar-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sar-case-sub">{c.sub}</p>
                <Image className="sar-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sar-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sar-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sar-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sar-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sar-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sar-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sar-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sar-case-btns">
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
      <section className="section sar-page">
        <div className="container">
          <div className="sar-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Sary FAQs</h2>
            <p className="lead">Eight questions that come up in most Sary conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sar-page final-cta-blue sar-cta">
        <div className="container">
          <h2>Find out whether your range fits Sary</h2>
          <p className="lead">Book a Sary audit. We will review fit and eligibility, the wholesale catalogue, case prices, minimums, delivery windows and payment terms, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sar-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Sary audit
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
