import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ExportersIndia Agency | B2B Profile, Product Listings & Lead Management",
  description: "ExportersIndia agency services: verified supplier profiles, export product listings, buy-lead triage and enquiry management for Indian manufacturers and exporters — directory leads, not guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/exportersindia-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/exportersindia-b2b-agency/", siteName: "Dazzle Commerce",
    title: "ExportersIndia Agency | B2B Profile, Product Listings & Lead Management", description: "ExportersIndia agency services: verified supplier profiles, export product listings, buy-lead triage and enquiry management for Indian manufacturers and exporters — directory leads, not guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "ExportersIndia Agency | B2B Profile, Product Listings & Lead Management", description: "ExportersIndia agency services: verified supplier profiles, export product listings, buy-lead triage and enquiry management for Indian manufacturers and exporters — directory leads, not guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is ExportersIndia, exactly?", "a": "ExportersIndia is an Indian B2B directory and lead-generation portal. Manufacturers, exporters, suppliers and traders publish a company profile and product listings, and buyers send enquiries or post buy requirements. There is no platform checkout in the usual sense: samples, contracts, payment, inspection and shipping are arranged directly between supplier and buyer."}, {"q": "How good are the leads, honestly?", "a": "Mixed, as on every open B2B directory. Real importers sit alongside price-fishing, domestic resellers, copied requirements and outright spam. The value is in triage: checking company details, quantities, destination and specification before quoting, and replying fast to the enquiries that pass. Enquiry volume alone proves nothing."}, {"q": "Can you guarantee export orders?", "a": "No. Importers choose on specification, landed price, MOQ, lead time, compliance and trust, usually after samples. We make the profile credible, the listings complete and the follow-up disciplined, and we report qualified leads rather than raw counts. Anyone guaranteeing export orders from a directory listing is selling something else."}, {"q": "What does ExportersIndia cost in general?", "a": "Listing generally starts with free or basic registration, with paid membership and promotional packages sold for visibility, catalogue features and lead access under current terms. Packages change, so we check your actual quote against the categories and countries you really sell to before recommending one — and we judge renewal on qualified leads, not impressions."}, {"q": "What verification should we complete?", "a": "Whatever business, identity and export documentation the portal currently asks for, kept accurate and current, plus the trust evidence buyers ask for themselves: registrations, certifications in scope, factory or warehouse imagery and references you can stand behind. Verification helps a buyer shortlist you; it does not replace due diligence on either side."}, {"q": "Manufacturer, exporter or trader — what should the profile say?", "a": "The truth, precisely. Buyers filter and negotiate differently with a factory than with a merchant exporter, and a profile claiming to be everything reads as none of them. State what you make, what you source, your capacity and your export markets, and let the listings match that claim."}, {"q": "How does ExportersIndia compare with IndiaMART or TradeIndia?", "a": "There is overlap, but the emphasis differs: ExportersIndia leans toward exporters and international enquiries, while IndiaMART is heavily domestic and TradeIndia sits across both. Most Indian suppliers we work with run one disciplined catalogue across the portals that fit, rather than three neglected profiles."}, {"q": "Who owns the account and the leads?", "a": "Your company does. The profile, listings and buyer correspondence stay in your legal name; we work under granted access and document the setup, lead criteria and follow-up rhythm so your team can run it without us."}];

const heroStats = [{"icon": "fa-solid fa-location-dot", "value": "India", "label": "Manufacturers and exporters"}, {"icon": "fa-solid fa-address-book", "value": "Directory", "label": "Profiles and product listings"}, {"icon": "fa-solid fa-envelope-open-text", "value": "Leads", "label": "Enquiries, not checkout"}, {"icon": "fa-solid fa-id-card", "value": "Membership", "label": "Plans, not guaranteed orders"}];

const heroChecks = ["Honest model first: ExportersIndia generates directory visibility and enquiries — it does not process orders, hold payment or guarantee exports", "Company profile, verification documents and product listings built around specification, MOQ, export packing and trade terms", "Every enquiry and buy lead triaged for spam, price-fishing and real import intent before your sales team spends time on it"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Bought as a marketplace", "body": "A membership signed expecting paid orders, when the portal delivers visibility and enquiries."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Spam in the inbox", "body": "Generic, copied and price-fishing enquiries treated as if every one were an importer."}, {"icon": "fa-solid fa-certificate", "title": "Profile says everything", "body": "Manufacturer, exporter and trader claimed at once, so buyers believe none of it."}, {"icon": "fa-solid fa-gavel", "title": "Listings copied across portals", "body": "The same thin titles and photos as everywhere else, with no export specification."}, {"icon": "fa-solid fa-dollar-sign", "title": "No MOQ or packing", "body": "Bulk buyers left to guess minimums, carton sizes and container loading."}, {"icon": "fa-solid fa-clock", "title": "Prices without a basis", "body": "A number with no trade term, port or validity attached to it."}, {"icon": "fa-solid fa-file-invoice", "title": "Verification left incomplete", "body": "Business and export documents never finished, trust signals left on the table."}, {"icon": "fa-solid fa-truck-fast", "title": "Catalogue scans as photos", "body": "Low-resolution images where buyers need to judge finish, scale and packing."}, {"icon": "fa-solid fa-shield-halved", "title": "Buy leads answered late", "body": "Enquiries opened days later, after competing suppliers have quoted."}, {"icon": "fa-solid fa-box-open", "title": "Every enquiry chased", "body": "Sales time spent on students, resellers and bots instead of importers."}, {"icon": "fa-solid fa-chart-pie", "title": "Export readiness missing", "body": "No documentation, labelling or destination-compliance plan behind the listing."}, {"icon": "fa-solid fa-handshake", "title": "Membership renewed blind", "body": "Package renewed on enquiry counts, never on qualified leads or shipments."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "ExportersIndia Account Management", "href": "/ecommerce-management/", "body": "Setup, eligibility and verification checks, package configuration, and the weekly company profile and product catalogue and enquiry rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Profile And Product Listings", "body": "Your export product range structured by specification, MOQ and export packing, with MOQs, trade-term basis, lead times and payment terms stated up front rather than extracted by email."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which importers, distributors and bulk buyers actually search this range, in which countries, at what specification and price."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Buy-Lead Triage & Follow-Up", "body": "Enquiries qualified against spam enquiries, unverified buyers and price-only requests, answered fast when real, and followed to sample, quote or a polite no."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, an ExportersIndia membership or promotional package under its current terms, freight, credit and working capital modelled together before a price is published."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery, datasheets and documents a buyer can shortlist a supplier from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Production, export packing, documentation and shipment against confirmed orders, with changes and problems owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "Qualified leads, quotes, orders and contribution by market, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among importers, distributors and bulk buyers", "Competitor ranges, specifications and price positions reviewed", "Requirements by specification, MOQ and export packing checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and specification, MOQ and export packing complete per item", "MOQs, trade-term basis, lead times and payment terms stated, not implied", "Certifications and product data buyers can verify, in scope and current", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Your export product range in the categories buyers actually search", "Variants by real buying unit, not marketing names", "Eligibility, verification and package limits respected", "New lines added and discontinued items removed on a calendar"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected, hidden or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability, documents and dates maintained, not remembered"]}];

const operationsLists: string[][] = [["Account management — company profile and product catalogue, terms and package settings", "Catalogue and document maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries answered to a service level, qualified before quoting", "Samples, datasheets and document requests tracked to outcome", "Spam and price-fishing filtered out of the sales queue"], ["Order coordination — production, export packing, documentation and shipment", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement importers, distributors and bulk buyers actually browse, search and filter by", "Completeness by specification, MOQ and export packing against platform requirements", "Data in text a search can read, not locked in brochure images"], ["Discovery built on directory search, category placement, product keywords and buy-lead matching", "Verification, certifications and availability as trust inputs", "Evidence of capacity and delivery where it is genuine"], ["Countries, categories and capability stated accurately", "The company profile and product catalogue refreshed as ranges and rules change", "Competitor tracking across your B2B channels"]];

const paidLists: string[][] = [["Real costs first: an ExportersIndia membership or promotional package under its current terms, catalogue build, imagery, documents and any translation work", "No package presented as guaranteed distribution or orders", "Samples and promotions tied to qualified buyers"], ["First-order economics separated from repeat-order economics", "Discount floors agreed before negotiations start", "Freight and credit costed by destination and order size"], ["Working capital reserved for production before payment", "Spend judged on qualified leads, orders and contribution", "Renewal reviewed against pipeline, never profile views"]];

const healthLists: string[][] = [["Account, verification and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Enquiries, samples, quotes and deadlines tracked"], ["Lead and delivery monitoring — spam enquiries, unverified buyers and price-only requests", "Payment, credit and dispute exposure", "Competitor pricing and specification in your categories"], ["Certification, label and authorisation validity where relevant", "Sourcing cycles, trade fairs and seasonal import demand awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per specification, MOQ and export packing", "Detail imagery buyers can judge quality from", "Production and quality-control imagery that proves capacity", "Certificates and compliance documents presented legibly and in scope"], ["Price lists, terms, datasheets and sell sheets organised by buyer type", "Capacity, range and delivery evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Supplier capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory video"}];

const journeyLabels = ["Profile found", "Enquiry qualified", "Terms agreed", "Shipment delivered"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The company profile and product catalogue complete and accurate", "MOQs, trade-term basis, lead times and payment terms stated", "Verification and documents buyers can trust"]}, {"title": "Chosen", "items": ["Specification and margin clear for importers, distributors and bulk buyers", "Imagery and data that answer questions", "Enquiries qualified and answered fast"]}, {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Production, export packing, documentation and shipment on time", "Problems fixed without argument", "Repeat orders prompted on rhythm"]}];

const campaignTimeline = ["Plan", "Profile", "Listings", "Leads", "Shipment", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "Buying Calendar", "items": ["Sourcing cycles, trade fairs and seasonal import demand planned ahead", "Catalogue and samples ready before buyers commit", "Capacity checked against likely orders"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Enquiries prioritised by fit, market and margin", "Qualification and follow-up with named owners", "Samples, quotes and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Territories and distributor rights respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Cycle", "items": ["Qualified leads, quotes and orders by market", "Contribution after package, freight and samples", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Eligibility, account, company profile and product catalogue, pricing, terms, lead quality and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among importers, distributors and bulk buyers, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around sourcing cycles, trade fairs and seasonal import demand, with target markets and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "Verification, company profile and product catalogue, documents and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Qualified enquiries only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Repeat orders protected first, then adjacent categories, markets or B2B channels."}];

const fitRows = [{"goal": "Set up ExportersIndia correctly", "fit": "Eligibility, verification, company profile and product catalogue and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and specification, MOQ and export packing fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "MOQs, trade-term basis, lead times and payment terms plain before the first quote."}, {"goal": "Reach fitted buyers", "fit": "Listings and follow-up aimed at importers, distributors and bulk buyers who can actually buy the range."}, {"goal": "Filter the inbox", "fit": "Qualification rules that keep spam enquiries, unverified buyers and price-only requests out of the sales queue."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Production, export packing, documentation and shipment, tracked to the buyer."}, {"goal": "Expand B2B beyond ExportersIndia", "fit": "IndiaMART, TradeIndia and direct wholesale on one catalogue plan — part of the 484 platforms we support (76 storefronts, 371 consumer marketplaces and 37 B2B)."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "ExportersIndia buyers commit working capital; we work to sourcing logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing orders from a directory or lead platform is selling something else. We say so plainly."}, {"icon": "fa-solid fa-filter", "title": "Lead Triage", "body": "Qualified buyers separated from spam and price-fishing before sales time is spent."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Shortlists are won in the company profile and product catalogue long before the quotation."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Package costs, samples, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Cycle Systems", "body": "Sourcing cycles, trade fairs and seasonal import demand tracked, not remembered."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your company, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "ExportersIndia alongside IndiaMART and direct wholesale, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Indian Handicrafts Exporter", "sub": "ExportersIndia — handicrafts and home decor, export buyers", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Profile and catalogue programme", "challenge": "Hundreds of near-identical listings, no MOQs, and an inbox dominated by domestic retail enquiries.", "services": "Profile rebuild, listing consolidation and lead triage.", "strategy": "A smaller export-ready range with packing and minimums stated, and qualification questions in the first reply.", "result": "Sales time moved from answering everything to quoting importers who could actually buy.", "metrics": [{"value": "Export-ready", "label": "Range"}, {"value": "Qualified", "label": "Leads"}, {"value": "Stated", "label": "MOQs"}]}, {"name": "Illustrative: Industrial Fasteners Manufacturer", "sub": "ExportersIndia — engineering goods, distributors", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Specification-led listings", "challenge": "Titles written for search engines, with standards, grades and finishes missing from the listings.", "services": "Catalogue data, verification and buy-lead follow-up.", "strategy": "Listings rebuilt by standard, size and finish, with test and packing evidence attached.", "result": "Enquiries arrived with drawings and quantities instead of asking what the company made.", "metrics": [{"value": "By standard", "label": "Listings"}, {"value": "Complete", "label": "Data"}, {"value": "Faster", "label": "Quotes"}]}, {"name": "Illustrative: Agro Commodities Supplier", "sub": "ExportersIndia — agro products, bulk importers", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Compliance and terms setup", "challenge": "Seasonal prices quoted without validity, quality parameters or destination requirements.", "services": "Terms, quality documentation and enquiry discipline.", "strategy": "Grades, moisture and packing stated per product, prices tied to a trade-term basis and validity.", "result": "Serious buyers could compare the offer; price-only requests were filtered early.", "metrics": [{"value": "Graded", "label": "Products"}, {"value": "Dated", "label": "Prices"}, {"value": "Filtered", "label": "Spam"}]}];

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
    <div className="exd-card-head">
      <span className="exd-tile exd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="exd-list-card">
      <div className="exd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ExportersIndiaB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero exd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ExportersIndia B2B Agency</Pill>
              <h1>ExportersIndia Agency for Indian Suppliers Turning Directory Leads into Export Conversations</h1>
              <p className="lead">ExportersIndia is an Indian B2B directory and lead-generation portal where manufacturers, exporters, suppliers and traders publish company profiles and product listings and receive buyer enquiries and buy leads. It is not a transactional marketplace: negotiation, contracts, payment and shipment happen between you and the buyer. We manage it on those terms, with lead quality judged honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row exd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your ExportersIndia audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="exd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="exd-hero-stats">
                {heroStats.map((s) => (
                  <div className="exd-hero-stat" key={s.label}>
                    <span className="exd-hero-stat-icon">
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
      <section className="section exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ExportersIndia challenges we solve</h2>
            <p className="lead">ExportersIndia rewards complete data, clear terms and fast, qualified follow-up. Most accounts we inherit are listed but incomplete, priced without freight, or treating every enquiry from importers, distributors and bulk buyers — and everyone else — as a buyer.</p>
          </div>
          <div className="exd-prob-grid">
            {problems.map((pr) => (
              <article className="exd-prob-card" key={pr.title}>
                <span className="exd-tile exd-tile-orange exd-tile-lg">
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
      <section className="section section-soft exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ExportersIndia services</h2>
            <p className="lead">Eight services covering the whole B2B operation. Eligibility, the company profile and product catalogue and your terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="exd-services-grid">
            {services.map((sv) => (
              <article className="exd-service-card" key={sv.num}>
                <p className="exd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="exd-closing">Running B2B elsewhere too? See <Link href="/indiamart-b2b-agency/">IndiaMART</Link>, <Link href="/tradeindia-b2b-agency/">TradeIndia</Link> or <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>ExportersIndia account &amp; enquiry management</h2>
            <p className="lead">The daily work: buyer enquiries triaged before quoting, catalogue accuracy, samples, orders and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="exd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Company profile and product catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Importers, distributors and bulk buyers validate the specification, MOQ and export packing, margin and terms before committing working capital.</p>
          </div>
          <div className="exd-ops-grid">
            {catalogCards.map((c) => (
              <article className="exd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exd-closing">In most B2B accounts we audit, the blockers are data, document and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ExportersIndia visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from directory search, category placement, product keywords and buy-lead matching, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="exd-closing">Portal discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ExportersIndia costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means an ExportersIndia membership or promotional package under its current terms, catalogue build, imagery, documents and lead follow-up — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="exd-closing">No agency can buy distribution or guarantee B2B orders from a directory or lead platform. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B sourcing. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="exd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="exd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="exd-bullets-card">
            <div className="exd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="exd-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section exd-page exd-navy">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to repeat buyer</h2>
            <p className="lead">You do not control the buyer, the project or the shortlist. You control readiness, terms, your floor price and whether delivery earns the repeat order.</p>
          </div>
          <div className="exd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="exd-journey-item">
                <h4 className="exd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exd-conv-grid">
            {conversionCards.map((c) => (
              <article className="exd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list exd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="exd-closing exd-closing-navy">A supplier that chases every enquiry drowns in spam enquiries, unverified buyers and price-only requests. Qualification and repeat-order discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>ExportersIndia operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: verification and document expiry, catalogue status, spam enquiries, unverified buyers and price-only requests, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Buying cycles &amp; sourcing seasons</h2>
            <p className="lead">B2B demand follows sourcing cycles, trade fairs and seasonal import demand. Catalogue, samples and capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="exd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="exd-timeline-item">
                <h4 className="exd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exd-ops-grid">
            {campaignCards.map((c) => (
              <article className="exd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exd-closing">Buying cycles are won on catalogue, sample and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ExportersIndia growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="exd-steps-grid">
            {steps.map((st) => (
              <article className="exd-step-card" key={st.num}>
                <p className="exd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="exd-closing">Chasing buyers with an incomplete catalogue — or an unqualified inbox — is the most common wasted effort on ExportersIndia. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ExportersIndia services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need catalogue completeness and lead discipline, not more listings.</p>
          </div>
          <div className="exd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`exd-compare-row${i % 2 === 1 ? " exd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ExportersIndia</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="exd-why-grid">
            {whyUs.map((w) => (
              <article className="exd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ExportersIndia programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics, named clients or order guarantees.</p>
          </div>
          <div className="exd-case-grid">
            {cases.map((c) => (
              <article className="exd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="exd-case-sub">{c.sub}</p>
                <Image className="exd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="exd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="exd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="exd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="exd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="exd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="exd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="exd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row exd-case-btns">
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
      <section className="section exd-page">
        <div className="container">
          <div className="exd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ExportersIndia FAQs</h2>
            <p className="lead">Eight questions that come up in most ExportersIndia conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section exd-page final-cta-blue exd-cta">
        <div className="container">
          <h2>Find out whether your range fits ExportersIndia</h2>
          <p className="lead">Book a ExportersIndia audit. We will review eligibility and fit, the company profile and product catalogue, MOQs, trade-term basis, lead times and payment terms, lead quality, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row exd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your ExportersIndia audit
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
