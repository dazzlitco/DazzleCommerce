import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Taiwantrade Agency | Taiwan Supplier Listings, TAITRA Portal & Leads",
  description: "Taiwantrade agency services: TAITRA portal supplier profiles, product catalogues and enquiry management for Taiwan companies — trade promotion and leads, not guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/taiwantrade-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/taiwantrade-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Taiwantrade Agency | Taiwan Supplier Listings, TAITRA Portal & Leads", description: "Taiwantrade agency services: TAITRA portal supplier profiles, product catalogues and enquiry management for Taiwan companies — trade promotion and leads, not guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "Taiwantrade Agency | Taiwan Supplier Listings, TAITRA Portal & Leads", description: "Taiwantrade agency services: TAITRA portal supplier profiles, product catalogues and enquiry management for Taiwan companies — trade promotion and leads, not guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is Taiwantrade, exactly?", "a": "Taiwantrade is the official B2B sourcing portal operated by TAITRA, the Taiwan External Trade Development Council, to promote Taiwan's exports. Taiwan suppliers publish company profiles and product catalogues across machinery, electronics, auto parts, hardware, bicycles, medical and consumer goods, and international buyers search and send enquiries. Negotiation, contracts, payment and shipping happen directly between the two companies."}, {"q": "Who is eligible to list?", "a": "The portal exists for Taiwan companies, and registration, verification and membership terms are set by TAITRA under its current rules — generally a properly registered Taiwan business with accurate company data. We confirm eligibility before selling any catalogue work, and if your company is not a Taiwan supplier we will point you to portals that fit instead."}, {"q": "Is Taiwantrade a transactional marketplace?", "a": "No. It is trade promotion and lead generation with an official name behind it, which helps buyers trust that a supplier is real and Taiwan-based. There is no platform checkout guaranteeing payment, so samples, inspection, credit and shipping terms still need doing properly."}, {"q": "Can you guarantee enquiries or orders?", "a": "No. Buyers choose Taiwan suppliers on specification, quality, standards, MOQ, lead time, support and price. We make the catalogue findable and credible in English, qualify enquiries and follow up fast, and report qualified buyers rather than page views."}, {"q": "What does it cost in general?", "a": "Registration and basic presence have generally been accessible to eligible Taiwan companies, with membership tiers, promotional placements and wider TAITRA programmes or trade-show participation priced under current terms. We check the current package against your export markets before recommending spend."}, {"q": "How good are the leads?", "a": "Mixed, as on any open sourcing portal: genuine importers, distributors and industrial buyers alongside price-fishing, exclusivity hunters and occasional spam. We screen on company, territory, quantity and timeline — especially before discussing distribution rights or sending engineering time into a quotation."}, {"q": "Our products are technical. What do listings need?", "a": "Model numbers, the specifications buyers filter by, standards and certifications in scope, compatibility where parts are involved, options, MOQ, lead time and downloadable datasheets — in text a search can read, not only in a brochure image. Taiwan's advantage is engineering quality; the listing has to prove it."}, {"q": "Who owns the account and the leads?", "a": "Your company does, under TAITRA's terms. The profile, catalogue and buyer correspondence stay in your legal name; we work under granted access and document the setup so your team can run it without us."}];

const heroStats = [{"icon": "fa-solid fa-location-dot", "value": "Taiwan", "label": "Suppliers promoted by TAITRA"}, {"icon": "fa-solid fa-industry", "value": "Industry", "label": "Machinery, parts and electronics"}, {"icon": "fa-solid fa-envelope-open-text", "value": "Enquiries", "label": "Sourcing leads, not checkout"}, {"icon": "fa-solid fa-id-card", "value": "Eligibility", "label": "Taiwan companies, current rules"}];

const heroChecks = ["Honest model first: Taiwantrade generates sourcing enquiries for eligible Taiwan suppliers — contracts, payment and shipment stay between you and the buyer", "TAITRA eligibility and company verification confirmed before any catalogue work is promised", "English listings engineers and buyers can actually use: model, specification, standards, MOQ, lead time and support terms"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Eligibility checked last", "body": "Catalogue planned for a company that may not meet current TAITRA rules."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Spec sheet as an image", "body": "Specifications locked in a scanned brochure no search can read."}, {"icon": "fa-solid fa-certificate", "title": "Machine-translated English", "body": "Copy a buyer cannot trust with a purchase order."}, {"icon": "fa-solid fa-gavel", "title": "Certificates expired", "body": "Approvals displayed past their validity or outside their scope."}, {"icon": "fa-solid fa-dollar-sign", "title": "OEM capability vague", "body": "Customisation claimed with no process, minimum or timeline."}, {"icon": "fa-solid fa-clock", "title": "MOQs hidden", "body": "Distributors left to guess whether a first order is realistic."}, {"icon": "fa-solid fa-file-invoice", "title": "Distributors and end buyers mixed", "body": "Exclusivity requests answered like spare-parts enquiries."}, {"icon": "fa-solid fa-truck-fast", "title": "Spam and price-fishing", "body": "Every enquiry quoted at full engineering effort."}, {"icon": "fa-solid fa-shield-halved", "title": "Compatibility unclear", "body": "Parts listed without the models or standards they fit."}, {"icon": "fa-solid fa-box-open", "title": "Lead times absent", "body": "No production or shipping timeline attached to the offer."}, {"icon": "fa-solid fa-chart-pie", "title": "Trade-show leads separate", "body": "Show contacts and portal enquiries never meeting in one pipeline."}, {"icon": "fa-solid fa-handshake", "title": "Catalogue left stale", "body": "Discontinued models live, current range missing."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "Taiwantrade Account Management", "href": "/ecommerce-management/", "body": "Setup, eligibility and verification checks, package configuration, and the weekly supplier profile and product catalogue and enquiry rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Product Catalogue And Listings", "body": "Your export product range structured by model, specification, standard and MOQ, with MOQs, OEM terms, lead times and payment terms stated up front rather than extracted by email."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which international importers, distributors and industrial buyers actually search this range, in which countries, at what specification and price."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Enquiry Triage & Distributor Screening", "body": "Enquiries qualified against price-only enquiries, unverified buyers and distributor requests with no territory plan, answered fast when real, and followed to sample, quote or a polite no."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, a Taiwantrade membership, promotional service or related TAITRA programme under current terms, freight, credit and working capital modelled together before a price is published."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery, datasheets and documents a buyer can shortlist a supplier from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Production, testing, export packing and shipment against confirmed orders, with changes and problems owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "Qualified leads, quotes, orders and contribution by market, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among international importers, distributors and industrial buyers", "Competitor ranges, specifications and price positions reviewed", "Requirements by model, specification, standard and MOQ checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and model, specification, standard and MOQ complete per item", "MOQs, OEM terms, lead times and payment terms stated, not implied", "Certifications and product data buyers can verify, in scope and current", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Your export product range in the categories buyers actually search", "Variants by real buying unit, not marketing names", "Eligibility, verification and package limits respected", "New lines added and discontinued items removed on a calendar"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected, hidden or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability, documents and dates maintained, not remembered"]}];

const operationsLists: string[][] = [["Account management — supplier profile and product catalogue, terms and package settings", "Catalogue and document maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries answered to a service level, qualified before quoting", "Samples, datasheets and document requests tracked to outcome", "Spam and price-fishing filtered out of the sales queue"], ["Order coordination — production, testing, export packing and shipment", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement international importers, distributors and industrial buyers actually browse, search and filter by", "Completeness by model, specification, standard and MOQ against platform requirements", "Data in text a search can read, not locked in brochure images"], ["Discovery built on portal search, category placement and the buyer audience TAITRA trade promotion attracts", "Verification, certifications and availability as trust inputs", "Evidence of capacity and delivery where it is genuine"], ["Countries, categories and capability stated accurately", "The supplier profile and product catalogue refreshed as ranges and rules change", "Competitor tracking across your B2B channels"]];

const paidLists: string[][] = [["Real costs first: a Taiwantrade membership, promotional service or related TAITRA programme under current terms, catalogue build, imagery, documents and any translation work", "No package presented as guaranteed distribution or orders", "Samples and promotions tied to qualified buyers"], ["First-order economics separated from repeat-order economics", "Discount floors agreed before negotiations start", "Freight and credit costed by destination and order size"], ["Working capital reserved for production before payment", "Spend judged on qualified leads, orders and contribution", "Renewal reviewed against pipeline, never profile views"]];

const healthLists: string[][] = [["Account, verification and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Enquiries, samples, quotes and deadlines tracked"], ["Lead and delivery monitoring — price-only enquiries, unverified buyers and distributor requests with no territory plan", "Payment, credit and dispute exposure", "Competitor pricing and specification in your categories"], ["Certification, label and authorisation validity where relevant", "Taiwan trade shows, model launches and industrial buying cycles awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per model, specification, standard and MOQ", "Detail imagery buyers can judge quality from", "Production and quality-control imagery that proves capacity", "Certificates and compliance documents presented legibly and in scope"], ["Price lists, terms, datasheets and sell sheets organised by buyer type", "Capacity, range and delivery evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Supplier capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory video"}];

const journeyLabels = ["Supplier found", "Enquiry qualified", "Sample or demo", "Shipment delivered"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The supplier profile and product catalogue complete and accurate", "MOQs, OEM terms, lead times and payment terms stated", "Verification and documents buyers can trust"]}, {"title": "Chosen", "items": ["Specification and margin clear for international importers, distributors and industrial buyers", "Imagery and data that answer questions", "Enquiries qualified and answered fast"]}, {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Production, testing, export packing and shipment on time", "Problems fixed without argument", "Repeat orders prompted on rhythm"]}];

const campaignTimeline = ["Plan", "Profile", "Listings", "Shows", "Shipment", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "Buying Calendar", "items": ["Taiwan trade shows, model launches and industrial buying cycles planned ahead", "Catalogue and samples ready before buyers commit", "Capacity checked against likely orders"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Enquiries prioritised by fit, market and margin", "Qualification and follow-up with named owners", "Samples, quotes and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Territories and distributor rights respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Cycle", "items": ["Qualified leads, quotes and orders by market", "Contribution after package, freight and samples", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Eligibility, account, supplier profile and product catalogue, pricing, terms, lead quality and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among international importers, distributors and industrial buyers, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around Taiwan trade shows, model launches and industrial buying cycles, with target markets and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "Verification, supplier profile and product catalogue, documents and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Qualified enquiries only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Repeat orders protected first, then adjacent categories, markets or B2B channels."}];

const fitRows = [{"goal": "Set up Taiwantrade correctly", "fit": "Eligibility, verification, supplier profile and product catalogue and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and model, specification, standard and MOQ fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "MOQs, OEM terms, lead times and payment terms plain before the first quote."}, {"goal": "Reach fitted buyers", "fit": "Listings and follow-up aimed at international importers, distributors and industrial buyers who can actually buy the range."}, {"goal": "Filter the inbox", "fit": "Qualification rules that keep price-only enquiries, unverified buyers and distributor requests with no territory plan out of the sales queue."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Production, testing, export packing and shipment, tracked to the buyer."}, {"goal": "Expand B2B beyond Taiwantrade", "fit": "Global Sources, EC21 and direct wholesale on one catalogue plan — part of the 484 platforms we support (76 storefronts, 371 consumer marketplaces and 37 B2B)."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "Taiwantrade buyers commit working capital; we work to sourcing logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing orders from a directory or lead platform is selling something else. We say so plainly."}, {"icon": "fa-solid fa-filter", "title": "Lead Triage", "body": "Qualified buyers separated from spam and price-fishing before sales time is spent."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Shortlists are won in the supplier profile and product catalogue long before the quotation."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Package costs, samples, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Cycle Systems", "body": "Taiwan trade shows, model launches and industrial buying cycles tracked, not remembered."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your company, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "Taiwantrade alongside Global Sources and direct wholesale, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Machine Tool Maker", "sub": "Taiwantrade — machine tools, distributors and factories", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Technical catalogue programme", "challenge": "Machines listed by brochure scan, key specifications invisible to portal search.", "services": "Model-level listings, datasheets and distributor screening.", "strategy": "Working envelope, control, options and support terms stated per model.", "result": "Enquiries arrived from buyers who had already matched a machine to a job.", "metrics": [{"value": "By model", "label": "Listings"}, {"value": "Readable", "label": "Specs"}, {"value": "Screened", "label": "Distributors"}]}, {"name": "Illustrative: Auto Parts Supplier", "sub": "Taiwantrade — replacement parts, importers", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Compatibility data setup", "challenge": "Parts listed by internal code with no vehicle or standard reference.", "services": "Catalogue data, certification check and enquiry triage.", "strategy": "Fitment, standards and packing stated, expired approvals removed.", "result": "Importers could build a range from the catalogue instead of emailing for basics.", "metrics": [{"value": "Stated", "label": "Fitment"}, {"value": "Current", "label": "Approvals"}, {"value": "Qualified", "label": "Leads"}]}, {"name": "Illustrative: Bicycle Component Brand", "sub": "Taiwantrade — bicycle components, brands and distributors", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Show and portal alignment", "challenge": "Trade-show contacts in one file, portal enquiries in another, OEM terms nowhere.", "services": "OEM terms, catalogue update and one pipeline.", "strategy": "Current range live before the show, OEM minimums and timelines plain.", "result": "Brand buyers and distributors were answered on the terms each actually needed.", "metrics": [{"value": "Plain", "label": "OEM terms"}, {"value": "One", "label": "Pipeline"}, {"value": "Current", "label": "Range"}]}];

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
    <div className="twt-card-head">
      <span className="twt-tile twt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="twt-list-card">
      <div className="twt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TaiwantradeB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero twt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Taiwantrade B2B Agency</Pill>
              <h1>Taiwantrade Agency for Taiwan Suppliers Earning Serious Sourcing Enquiries</h1>
              <p className="lead">Taiwantrade is the B2B sourcing portal run by TAITRA, the Taiwan External Trade Development Council, to promote Taiwan suppliers to international buyers — machinery, electronics, auto parts, hardware, bicycles and much more. It is trade promotion and lead generation, not a checkout, and it is for eligible Taiwan companies: eligibility is checked first, catalogue second.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row twt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Taiwantrade audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="twt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="twt-hero-stats">
                {heroStats.map((s) => (
                  <div className="twt-hero-stat" key={s.label}>
                    <span className="twt-hero-stat-icon">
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
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Taiwantrade challenges we solve</h2>
            <p className="lead">Taiwantrade rewards complete data, clear terms and fast, qualified follow-up. Most accounts we inherit are listed but incomplete, priced without freight, or treating every enquiry from international importers, distributors and industrial buyers — and everyone else — as a buyer.</p>
          </div>
          <div className="twt-prob-grid">
            {problems.map((pr) => (
              <article className="twt-prob-card" key={pr.title}>
                <span className="twt-tile twt-tile-orange twt-tile-lg">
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
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Taiwantrade services</h2>
            <p className="lead">Eight services covering the whole B2B operation. Eligibility, the supplier profile and product catalogue and your terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="twt-services-grid">
            {services.map((sv) => (
              <article className="twt-service-card" key={sv.num}>
                <p className="twt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="twt-closing">Running B2B elsewhere too? See <Link href="/global-sources-b2b-agency/">Global Sources</Link>, <Link href="/ec21-b2b-agency/">EC21</Link> or <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Taiwantrade account &amp; enquiry management</h2>
            <p className="lead">The daily work: buyer enquiries triaged before quoting, catalogue accuracy, samples, orders and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="twt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Supplier profile and product catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. International importers, distributors and industrial buyers validate the model, specification, standard and MOQ, margin and terms before committing working capital.</p>
          </div>
          <div className="twt-ops-grid">
            {catalogCards.map((c) => (
              <article className="twt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="twt-closing">In most B2B accounts we audit, the blockers are data, document and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Taiwantrade visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from portal search, category placement and the buyer audience TAITRA trade promotion attracts, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="twt-closing">Portal discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Taiwantrade costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means a Taiwantrade membership, promotional service or related TAITRA programme under current terms, catalogue build, imagery, documents and lead follow-up — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="twt-closing">No agency can buy distribution or guarantee B2B orders from a directory or lead platform. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B sourcing. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="twt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="twt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="twt-bullets-card">
            <div className="twt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="twt-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section twt-page twt-navy">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to repeat buyer</h2>
            <p className="lead">You do not control the buyer, the project or the shortlist. You control readiness, terms, your floor price and whether delivery earns the repeat order.</p>
          </div>
          <div className="twt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="twt-journey-item">
                <h4 className="twt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right twt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="twt-conv-grid">
            {conversionCards.map((c) => (
              <article className="twt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list twt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="twt-closing twt-closing-navy">A supplier that chases every enquiry drowns in price-only enquiries, unverified buyers and distributor requests with no territory plan. Qualification and repeat-order discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Taiwantrade operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: verification and document expiry, catalogue status, price-only enquiries, unverified buyers and distributor requests with no territory plan, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Buying cycles &amp; sourcing seasons</h2>
            <p className="lead">B2B demand follows Taiwan trade shows, model launches and industrial buying cycles. Catalogue, samples and capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="twt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="twt-timeline-item">
                <h4 className="twt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right twt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="twt-ops-grid">
            {campaignCards.map((c) => (
              <article className="twt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="twt-closing">Buying cycles are won on catalogue, sample and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Taiwantrade growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="twt-steps-grid">
            {steps.map((st) => (
              <article className="twt-step-card" key={st.num}>
                <p className="twt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="twt-closing">Chasing buyers with an incomplete catalogue — or an unqualified inbox — is the most common wasted effort on Taiwantrade. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Taiwantrade services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need catalogue completeness and lead discipline, not more listings.</p>
          </div>
          <div className="twt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`twt-compare-row${i % 2 === 1 ? " twt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Taiwantrade</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="twt-why-grid">
            {whyUs.map((w) => (
              <article className="twt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Taiwantrade programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics, named clients or order guarantees.</p>
          </div>
          <div className="twt-case-grid">
            {cases.map((c) => (
              <article className="twt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="twt-case-sub">{c.sub}</p>
                <Image className="twt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="twt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="twt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="twt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="twt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="twt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="twt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="twt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row twt-case-btns">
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
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Taiwantrade FAQs</h2>
            <p className="lead">Eight questions that come up in most Taiwantrade conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section twt-page final-cta-blue twt-cta">
        <div className="container">
          <h2>Find out whether your range fits Taiwantrade</h2>
          <p className="lead">Book a Taiwantrade audit. We will review eligibility and fit, the supplier profile and product catalogue, MOQs, OEM terms, lead times and payment terms, lead quality, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row twt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Taiwantrade audit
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
