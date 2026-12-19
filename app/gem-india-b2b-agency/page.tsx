import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "GeM Agency India | Government e-Marketplace Seller Services",
  description: "GeM agency services in India: Government e-Marketplace seller registration, catalog and brand approval, bid and reverse-auction support, compliance and order operations — no tender guarantees.",
  alternates: { canonical: "https://dazzlecommerce.com/gem-india-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/gem-india-b2b-agency/", siteName: "Dazzle Commerce",
    title: "GeM Agency India | Government e-Marketplace Seller Services", description: "GeM agency services in India: Government e-Marketplace seller registration, catalog and brand approval, bid and reverse-auction support, compliance and order operations — no tender guarantees.",
  },
  twitter: {
    card: "summary_large_image", title: "GeM Agency India | Government e-Marketplace Seller Services", description: "GeM agency services in India: Government e-Marketplace seller registration, catalog and brand approval, bid and reverse-auction support, compliance and order operations — no tender guarantees.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is GeM, and who buys there?", a: "The Government e-Marketplace (GeM) is India’s online public procurement platform, where central and state government departments, ministries, public sector undertakings, autonomous bodies and other eligible public buyers purchase goods and services. Depending on value and current procurement rules, buying can happen by direct purchase, price comparison, bidding or reverse auction. It is a regulated procurement system, not a consumer marketplace with ads." },
  { q: "Who is eligible to sell on GeM?", a: "In practice, an Indian business that can complete seller registration and verification — organisation PAN, authorised signatory identity, bank account, address and tax details, GST where applicable, and Udyam registration if you claim MSME status. Categories, brands and services can carry their own approval, OEM or authorised-reseller, licence and past-performance requirements. Overseas brands normally sell through an Indian entity or authorised Indian partner. We check eligibility against current GeM rules before promising a catalog." },
  { q: "Can you guarantee tenders, bids or government orders?", a: "No, and you should walk away from anyone who does. Awards depend on buyer requirements, technical qualification, eligibility criteria, price — often L1 among qualified bidders — delivery terms and evaluation by the buyer. We improve registration, catalog, documentation, bid selection, pricing discipline and response quality. We do not claim insider access, influence buyers or guarantee an award." },
  { q: "What does selling on GeM cost in general?", a: "Registration itself is not a paid marketplace subscription in the consumer sense, but sellers should budget for caution money where applicable, transaction charges under current GeM policy, earnest money or performance security on specific bids, testing, certification, catalog and compliance work, delivery, inspection and working capital until payment. Amounts and slabs change by policy and bid, so we model the current terms per category rather than quoting a fixed fee here." },
  { q: "Why was our product, brand or catalog rejected?", a: "Common reasons are the wrong category, specifications that do not match the category template, missing brand or OEM authorisation, unclear make and model, documents that do not prove the claim, or prices and images that fail validation. Re-uploading the same file rarely helps; the category parameters and evidence have to be fixed together." },
  { q: "How do bids and reverse auctions actually get won?", a: "First by qualifying: eligibility, turnover, experience, OEM authorisation, local-content or MSME criteria where the bid states them, and complete technical documents. Then by price and deliverability. Chasing every bid at any price destroys margin and invites penalties, so we run a bid/no-bid review with landed cost, delivery location, inspection, payment and penalty terms before submission." },
  { q: "What happens after an order — delivery, inspection and payment?", a: "The contract governs: dispatch and delivery timelines, consignee inspection and acceptance, invoice and documents, then payment processing by the buyer organisation. Delays, mismatched specifications or incomplete paperwork can mean rejection, liquidated damages or slow payment. Operations after the award are half the business, and we manage them as such." },
  { q: "Who owns the GeM account and credentials?", a: "Your organisation does. Registration stays in your legal name with your authorised signatory, bank and tax details; we work under the access and approvals you grant, keep an audit trail, and never register your business in someone else’s name." },
];

const heroStats = [
  { icon: "fa-solid fa-landmark", value: "Govt", label: "Public buyers across India" },
  { icon: "fa-solid fa-file-contract", value: "Bids", label: "Tenders & reverse auctions" },
  { icon: "fa-solid fa-indian-rupee-sign", value: "L1", label: "Price after qualification" },
  { icon: "fa-solid fa-certificate", value: "Verified", label: "PAN, GST & Udyam checks" },
];

const heroChecks = [
  "Honest model first: GeM awards are decided by buyers on eligibility, technical qualification and price — we guarantee no tender, ever",
  "Registration, brand and catalog approval built on PAN, GST, Udyam, OEM authorisation and documents that actually prove the claim",
  "Bid/no-bid discipline with landed cost, delivery, inspection, penalties and working capital priced before you quote",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-door-closed", title: "Registration stuck", body: "PAN, signatory, bank, GST or Udyam details that do not match across documents." },
  { icon: "fa-solid fa-file-circle-exclamation", title: "Catalog rejected", body: "Wrong category, template parameters unmet, make and model unclear." },
  { icon: "fa-solid fa-certificate", title: "Brand not approved", body: "No OEM authorisation, trademark or reseller evidence for the brand claimed." },
  { icon: "fa-solid fa-gavel", title: "Bidding on everything", body: "Every tender chased, including ones the business cannot qualify for or deliver." },
  { icon: "fa-solid fa-indian-rupee-sign", title: "L1 at a loss", body: "Price quoted without freight, inspection, penalties or payment delay in it." },
  { icon: "fa-solid fa-clock", title: "Deadlines missed", body: "Bid documents assembled the night before submission closes." },
  { icon: "fa-solid fa-file-invoice", title: "Technical bid incomplete", body: "Turnover, experience, licences or test reports missing or expired." },
  { icon: "fa-solid fa-truck-fast", title: "Delivery underestimated", body: "Remote consignee, installation or inspection terms read after the award." },
  { icon: "fa-solid fa-shield-halved", title: "Compliance drift", body: "Caution money, ratings, notices and document expiry nobody owns." },
  { icon: "fa-solid fa-box-open", title: "Catalog out of date", body: "Discontinued models listed, new categories and services never added." },
  { icon: "fa-solid fa-chart-pie", title: "No bid economics", body: "Bids counted, qualification and win rate by category never analysed." },
  { icon: "fa-solid fa-handshake", title: "Guarantee sellers", body: "Agents promising government orders for a fee — a red flag, not a channel." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "GeM Account Management", href: "/ecommerce-management/", body: "Registration, verification, caution money, notices and the weekly bid rhythm." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Brand Approval", body: "Categories, specifications, make and model, OEM documents and imagery to template." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Category & Buyer Research", href: "/ecommerce-seo/", body: "Which categories, buyers and regions actually purchase what you sell." },
  { num: "04", icon: "fa-solid fa-gavel", title: "Bid & Reverse Auction Support", body: "Bid/no-bid review, technical documents, pricing models and submission checks." },
  { num: "05", icon: "fa-solid fa-calculator", title: "Pricing & Working Capital", body: "Landed cost, transaction charges, security deposits and payment-cycle modelling." },
  { num: "06", icon: "fa-solid fa-camera", title: "Product Content & Documents", href: "/ecommerce-creative-content/", body: "Specification sheets, test reports and imagery buyers can evaluate." },
  { num: "07", icon: "fa-solid fa-truck-fast", title: "Order & Compliance Operations", body: "Dispatch, inspection, invoicing, ratings and penalty prevention." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & B2B Expansion", href: "/ecommerce-marketing/", body: "Qualification and win rate by category, plus IndiaMART and TradeIndia routes." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Category and buyer demand research", "Competitor catalog and price-position review", "Eligibility, licence and OEM requirements by category"] },
  { icon: "fa-solid fa-align-left", title: "Catalog Content", items: ["Titles, make, model and specifications to template", "Warranty, delivery and installation terms stated", "Test reports and certifications uploaded as evidence", "Copy written for evaluation, not advertising"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog Structure", items: ["Products and services in the categories buyers use", "Variants by specification, not marketing names", "Brand and OEM authorisation kept current", "New lines and category changes tracked"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Rejection reasons fixed at the parameter level", "Price reasonableness reviewed against the market", "Slow categories pruned, proven ones deepened", "Document expiry managed on a calendar"] },
];

const operationsLists: string[][] = [
  ["Account management — verification, caution money and notices", "Catalog and brand approval maintenance included", "Buyer, category and competitor monitoring"],
  ["Daily bid and reverse-auction watch by category", "Technical document library kept submission-ready", "Clarifications and corrigenda tracked to deadline"],
  ["Order, dispatch and inspection coordination", "Invoice and payment follow-up by contract", "Weekly pipeline reporting with owners and dates"],
];

const organicLists: string[][] = [
  ["Category placement buyers actually search and filter by", "Specification completeness against the category template", "Make, model and brand data that survives validation"],
  ["Price position against comparable approved products", "Seller rating and performance as trust inputs", "MSME, startup or local-content status where genuinely held"],
  ["Service areas and delivery capability stated accurately", "Catalog refreshed as categories and rules change", "Competitor tracking across public procurement"],
];

const paidLists: string[][] = [
  ["No ads to buy: GeM visibility is eligibility, catalog and price", "Caution money and transaction charges modelled per category", "Earnest money and performance security planned per bid"],
  ["Bid selection by qualification odds and margin, not volume", "Reverse-auction floor prices agreed before the auction", "Testing and certification spend tied to real categories"],
  ["Working capital reserved for delivery before payment", "Spend judged on qualified bids and contribution", "Quarterly review of categories that never convert"],
];

const healthLists: string[][] = [
  ["Verification, caution money and document expiry monitoring", "Catalog status — rejected, suspended or incomplete items", "Bid deadlines, corrigenda and clarification tracking"],
  ["Delivery, inspection and acceptance monitoring", "Ratings, notices and penalty exposure", "Competitor pricing in your categories"],
  ["GST, Udyam and authorisation validity", "Financial-year and budget-season awareness", "Exception reporting, not a data dump"],
];

const creativeLists: string[][] = [
  ["Clean product photography against category requirements", "Specification sheets evaluators can check line by line", "Factory, line and QC imagery that proves capacity", "Certificates and test reports presented legibly"],
  ["OEM and authorisation documents organised by brand", "Past-performance and completion evidence", "Service capability and manpower documentation", "A bid document library, versioned and dated"],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/mic-tile-factory.webp", alt: "Products moving along a factory conveyor", title: "Manufacturing capability" },
  { img: "/images/mic-tile-main.webp", alt: "Products arranged for a B2B catalogue photograph", title: "Product catalog" },
  { img: "/images/mic-tile-cert.webp", alt: "Certification documents and quality seals", title: "Certifications & licences" },
  { img: "/images/mic-tile-quality.webp", alt: "A worker folding and inspecting fabric in a factory", title: "Quality & inspection" },
  { img: "/images/b2b-capabilities.webp", alt: "A team reviewing manufacturing capabilities", title: "Supplier capability" },
  { img: "/images/b2b-demand.webp", alt: "Charts showing global product demand", title: "Buyer demand" },
  { img: "/images/mic-tile-packaging.webp", alt: "Rows of pallets in a distribution warehouse", title: "Dispatch & delivery" },
  { img: "/images/mic-tile-video.webp", alt: "Filming a factory tour video", title: "Facility evidence" },
];

const journeyLabels = [
  "Buyer requirement",
  "Qualification",
  "Bid / auction",
  "Order & delivery",
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Eligibility", items: ["PAN, GST, Udyam and bank verified", "Category and brand approvals in place", "Licences and authorisations current"] },
  { title: "Qualification", items: ["Technical documents complete and valid", "Turnover and experience evidenced", "Specifications matched to the bid"] },
  { title: "Price", items: ["Landed cost with freight and charges", "Auction floor agreed in advance", "Margin protected from L1 panic"] },
  { title: "Delivery", items: ["Dispatch and inspection to contract", "Invoices and documents right first time", "Ratings protected for the next bid"] },
];

const campaignTimeline = [
  "Plan",
  "Registration",
  "Catalog approved",
  "Bid pipeline",
  "Budget season",
  "Review",
];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Procurement Calendar", items: ["Financial-year and budget cycles planned ahead", "Catalog and documents ready before demand peaks", "Capacity and stock against likely orders"] },
  { icon: "fa-solid fa-gavel", title: "Bid Mechanics", items: ["Bid/no-bid criteria applied consistently", "Reverse-auction floors and authority agreed", "Corrigenda and clarifications never missed"] },
  { icon: "fa-solid fa-bullhorn", title: "Category Focus", items: ["Proven categories deepened first", "New categories entered with evidence", "Services and manpower where qualified"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Season", items: ["Qualification and win rate by category", "Contribution after penalties and delays", "Learnings fed into the next cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Eligibility, documents, categories, catalog, pricing and past bids. You keep the document either way." },
  { num: "02", title: "Research", body: "Buyer and category demand, competitor prices and a bid-economics model with working capital in it." },
  { num: "03", title: "Build the Strategy", body: "Twelve months around procurement cycles, with target categories and named owners." },
  { num: "04", title: "Register & Approve", body: "Seller verification, brand and catalog approval before any bid is chased." },
  { num: "05", title: "Bid with Discipline", body: "Qualified bids only, priced to deliver, submitted complete and on time." },
  { num: "06", title: "Deliver & Scale", body: "Inspection, invoicing and ratings protected, then adjacent categories or B2B channels." },
];

const fitRows = [
  { goal: "Register on GeM correctly", fit: "PAN, GST, Udyam, bank and signatory verified in your legal name." },
  { goal: "Get catalog approved", fit: "Categories, specifications, brand and OEM evidence fixed together." },
  { goal: "Stop losing on documents", fit: "A submission-ready technical library with expiry tracking." },
  { goal: "Bid only where you can win", fit: "Bid/no-bid review by qualification, margin and deliverability." },
  { goal: "Price reverse auctions safely", fit: "Landed cost and floor prices agreed before the auction." },
  { goal: "Deliver without penalties", fit: "Dispatch, inspection and invoicing managed to contract." },
  { goal: "Use MSME status properly", fit: "Udyam and eligible preferences claimed only where genuinely held." },
  { goal: "Expand B2B beyond GeM", fit: "IndiaMART, TradeIndia and direct B2B on one catalog plan." },
];

const whyUs = [
  { icon: "fa-solid fa-landmark", title: "Procurement, Not Marketplaces", body: "GeM is regulated public buying; we work to its rules, not consumer-marketplace habits." },
  { icon: "fa-solid fa-handshake", title: "No Tender Guarantees", body: "Anyone guaranteeing government orders is selling something else. We say so plainly." },
  { icon: "fa-solid fa-file-invoice", title: "Document Discipline", body: "Qualification is won in the document library long before the auction." },
  { icon: "fa-solid fa-calculator", title: "Bid Economics", body: "Landed cost, charges, security and payment delay in every price." },
  { icon: "fa-solid fa-calendar-days", title: "Deadline Systems", body: "Corrigenda, clarifications and submissions tracked, not remembered." },
  { icon: "fa-solid fa-chart-line", title: "Win-Rate Data", body: "Qualification and contribution by category drive the pipeline." },
  { icon: "fa-solid fa-shield-halved", title: "Compliance First", body: "Your account, your documents, an audit trail on every submission." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Channel B2B", body: "GeM alongside IndiaMART and TradeIndia, one catalog and pipeline." },
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Pune Industrial Supplies", sub: "GeM — industrial goods, Maharashtra", img: "/images/mic-case-kaisen.webp", alt: "Industrial supplier catalog programme", gallery: "Catalog and brand approval", challenge: "Registered for a year, catalog repeatedly rejected, no OEM evidence organised.", services: "Catalog, brand approval and bid process.", strategy: "Fix categories and documents first, then bid only in proven lines.", result: "Approved catalog and a qualified-bid pipeline instead of random tender chasing.", metrics: [{"value": "Approved", "label": "Catalog"}, {"value": "Qualified", "label": "Bid pipeline"}, {"value": "Priced", "label": "Landed cost"}] },
  { name: "Delhi Office Systems", sub: "GeM — office equipment, NCR", img: "/images/mic-case-nordray.webp", alt: "Office equipment supplier operations", gallery: "Bid discipline programme", challenge: "Bidding on everything, winning the orders that lost money on delivery.", services: "Bid/no-bid, pricing and operations.", strategy: "Qualification odds, freight and inspection in every price; walk away below the floor.", result: "Fewer bids, better qualification, contribution protected.", metrics: [{"value": "Fewer", "label": "Better bids"}, {"value": "L1", "label": "With a floor"}, {"value": "On time", "label": "Delivery"}] },
  { name: "Indore Facility Services", sub: "GeM — services, Madhya Pradesh", img: "/images/mic-case-weiland.webp", alt: "Facility services team at work", gallery: "Services catalog and compliance", challenge: "MSME status held but documents expired, service categories incomplete.", services: "Udyam and document audit, services catalog.", strategy: "Make eligibility provable, then target regional buyers the team can serve.", result: "Submission-ready documents and a regional bid calendar.", metrics: [{"value": "Udyam", "label": "Verified"}, {"value": "Ready", "label": "Documents"}, {"value": "Regional", "label": "Bid focus"}] },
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
    <div className="gem-card-head">
      <span className="gem-tile gem-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="gem-list-card">
      <div className="gem-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GemIndiaB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero gem-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">GeM B2B Agency</Pill>
              <h1>GeM Agency for Government e-Marketplace Sellers in India</h1>
              <p className="lead">The Government e-Marketplace is where Indian ministries, departments, PSUs and public bodies buy goods and services — by direct purchase, price comparison, bids and reverse auctions under procurement rules. We handle registration, catalog and brand approval, bid discipline and order operations, without ever guaranteeing a tender.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row gem-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your GeM audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gem-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="gem-hero-stats">
                {heroStats.map((s) => (
                  <div className="gem-hero-stat" key={s.label}>
                    <span className="gem-hero-stat-icon">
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
      <section className="section gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>GeM seller challenges we solve</h2>
            <p className="lead">GeM rewards eligible, documented and deliverable sellers. Most accounts we inherit are registered but unapproved, approved but bidding blindly, or winning orders priced without freight and penalties.</p>
          </div>
          <div className="gem-prob-grid">
            {problems.map((pr) => (
              <article className="gem-prob-card" key={pr.title}>
                <span className="gem-tile gem-tile-orange gem-tile-lg">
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
      <section className="section section-soft gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our GeM services</h2>
            <p className="lead">Eight services covering the whole public-procurement operation. Eligibility and documents gate everything else, so that is where the work starts.</p>
          </div>
          <div className="gem-services-grid">
            {services.map((sv) => (
              <article className="gem-service-card" key={sv.num}>
                <p className="gem-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="gem-closing">Selling B2B elsewhere too? See <Link href="/indiamart-b2b-agency/">IndiaMART</Link>, <Link href="/tradeindia-b2b-agency/">TradeIndia</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>GeM account &amp; bid management</h2>
            <p className="lead">The daily work: bid watch, corrigenda, document readiness, dispatch and inspection. Deadlines are the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="gem-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to public procurement deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalog, brand &amp; category approval</h2>
            <p className="lead">Catalog work is evaluation work. Buyers and the platform validate category, specification, brand and evidence before price is even discussed.</p>
          </div>
          <div className="gem-ops-grid">
            {catalogCards.map((c) => (
              <article className="gem-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gem-closing">On the last few sellers we took on, rejections were parameter and evidence problems, not product problems. Fixing both together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>GeM category visibility &amp; buyer discovery</h2>
            <p className="lead">There is no advertising shortcut on GeM. Discovery comes from correct categories, complete specifications, ratings and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="gem-closing">Procurement search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>GeM costs, pricing &amp; bid economics</h2>
            <p className="lead">Paid growth here means caution money, transaction charges, securities, testing and working capital — modelled per category, not discovered after an award.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="gem-closing">No agency can buy GeM ranking or guarantee an award. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; bid documents</h2>
            <p className="lead">Presentation is evidence in public procurement. Eight asset types below, in the order evaluators usually need them.</p>
          </div>
          <div className="gem-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="gem-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="gem-bullets-card">
            <div className="gem-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="gem-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section gem-page gem-navy">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From qualification to delivered order</h2>
            <p className="lead">You do not control the buyer or the L1 price. You control eligibility, qualification, your floor price and whether delivery protects your rating.</p>
          </div>
          <div className="gem-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="gem-journey-item">
                <h4 className="gem-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gem-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gem-conv-grid">
            {conversionCards.map((c) => (
              <article className="gem-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list gem-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gem-closing gem-closing-navy">A seller that chases every tender drowns in disqualifications and loss-making L1 prices. Qualification discipline is worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>GeM operations, ratings &amp; compliance</h2>
            <p className="lead">The monitoring layer: document expiry, notices, ratings, inspection and penalty exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Procurement cycles &amp; budget seasons</h2>
            <p className="lead">Public buying follows financial years, budgets and departmental cycles. Catalog and documents ready before the peak decide how much of it you can bid for.</p>
          </div>
          <div className="gem-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="gem-timeline-item">
                <h4 className="gem-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gem-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gem-ops-grid">
            {campaignCards.map((c) => (
              <article className="gem-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gem-closing">Budget seasons are won on catalog and document preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our GeM growth process</h2>
            <p className="lead">Six steps. Registration and approval sit at the front, because no bid strategy survives an unapproved catalog.</p>
          </div>
          <div className="gem-steps-grid">
            {steps.map((st) => (
              <article className="gem-step-card" key={st.num}>
                <p className="gem-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="gem-closing">Chasing bids with an unapproved catalog is the most common wasted effort on GeM. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>GeM services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need approval and bid discipline, not more tenders.</p>
          </div>
          <div className="gem-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`gem-compare-row${i % 2 === 1 ? " gem-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for GeM</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="gem-why-grid">
            {whyUs.map((w) => (
              <article className="gem-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>GeM results &amp; case studies</h2>
            <p className="lead">Three Indian sellers with the baseline, the work and the outcome — reported without invented tender guarantees.</p>
          </div>
          <div className="gem-case-grid">
            {cases.map((c) => (
              <article className="gem-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="gem-case-sub">{c.sub}</p>
                <Image className="gem-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="gem-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="gem-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="gem-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="gem-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="gem-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="gem-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="gem-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row gem-case-btns">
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
      <section className="section gem-page">
        <div className="container">
          <div className="gem-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>GeM FAQs</h2>
            <p className="lead">Eight questions that come up in most GeM conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section gem-page final-cta-blue gem-cta">
        <div className="container">
          <h2>Find out whether your business can win on GeM</h2>
          <p className="lead">Book a GeM audit. We will review eligibility, PAN, GST and Udyam documents, catalog and brand approval, bid history and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row gem-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your GeM audit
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
