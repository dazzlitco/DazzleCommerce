import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "HKTDC Sourcing Agency | Hong Kong Supplier Listings & Buyer Enquiries",
  description: "HKTDC Sourcing agency services: supplier profiles, product catalogues and enquiry management linked to Hong Kong trade fairs — trade promotion and leads, not guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/hktdc-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/hktdc-b2b-agency/", siteName: "Dazzle Commerce",
    title: "HKTDC Sourcing Agency | Hong Kong Supplier Listings & Buyer Enquiries", description: "HKTDC Sourcing agency services: supplier profiles, product catalogues and enquiry management linked to Hong Kong trade fairs — trade promotion and leads, not guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "HKTDC Sourcing Agency | Hong Kong Supplier Listings & Buyer Enquiries", description: "HKTDC Sourcing agency services: supplier profiles, product catalogues and enquiry management linked to Hong Kong trade fairs — trade promotion and leads, not guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is HKTDC Sourcing, exactly?", "a": "It is the online sourcing platform run by the Hong Kong Trade Development Council, the statutory body that promotes Hong Kong's trade and organises major Hong Kong trade fairs. Suppliers publish company profiles and product listings, and international buyers search, shortlist and send enquiries — often around the fairs themselves. Contracts, payment, inspection and shipping are arranged directly between supplier and buyer."}, {"q": "Who is eligible to list?", "a": "Eligibility, verification and package terms are set by HKTDC and change over time; the platform exists to promote Hong Kong trade, so Hong Kong suppliers and exhibitors are its core. We check your company against the current rules first and tell you plainly if you do not qualify, rather than selling catalogue work you cannot publish."}, {"q": "Is it a transactional marketplace?", "a": "No. Think trade promotion plus lead generation with a credible institutional name behind it. That credibility helps a buyer shortlist you, but there is no platform checkout holding the buyer's money, and an enquiry still has to survive samples, compliance and price negotiation."}, {"q": "Can you guarantee orders or fair buyers?", "a": "No. Buyers choose on product, certification for their market, MOQ, lead time, price and trust. We make the catalogue searchable and complete, align it with the fairs you exhibit at, and follow up enquiries while buyers are still deciding. Anyone guaranteeing HKTDC orders is misusing the name."}, {"q": "What does it cost in general?", "a": "Costs generally sit in sourcing packages, advertising or related HKTDC services, and for many suppliers in trade-fair participation itself, all under current published or quoted terms. We model the online package and the fair spend together, because judging either alone hides where buyers actually came from."}, {"q": "How good are the enquiries?", "a": "Better anchored than an anonymous directory, still mixed: serious importers and retailers alongside price-fishing and occasional spam. We qualify on company, market, quantity and certification needs before samples ship, and we report qualified buyers, not profile views."}, {"q": "We exhibit at Hong Kong fairs — what changes online?", "a": "The listing should do the work before and after the booth: buyers plan fair visits from online catalogues and check suppliers again once home. Models, specifications and new products need to be current before the fair, and fair leads and online enquiries belong in one followed-up pipeline."}, {"q": "Who owns the account and the leads?", "a": "Your company does, under HKTDC's terms. The profile, catalogue and buyer correspondence stay in your legal name; we work under granted access and document the setup so your team can run it without us."}];

const heroStats = [{"icon": "fa-solid fa-location-dot", "value": "Hong Kong", "label": "Trade promotion by HKTDC"}, {"icon": "fa-solid fa-people-group", "value": "Trade fairs", "label": "Listings beside the fair calendar"}, {"icon": "fa-solid fa-envelope-open-text", "value": "Enquiries", "label": "Sourcing leads, not checkout"}, {"icon": "fa-solid fa-id-card", "value": "Eligibility", "label": "Under current HKTDC rules"}];

const heroChecks = ["Honest model first: HKTDC Sourcing is trade promotion and enquiry generation — negotiation, payment and shipment happen between you and the buyer", "Eligibility and verification checked against current HKTDC rules before any catalogue work is sold to you", "Listings, fair presence and buyer follow-up run as one system, so a fair conversation and an online enquiry land in the same pipeline"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Fair stand, dead listing", "body": "A booth staffed for four days and an online catalogue untouched for a year."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Eligibility assumed", "body": "Catalogue work planned before anyone checks current HKTDC supplier rules."}, {"icon": "fa-solid fa-certificate", "title": "Only hero products listed", "body": "Five showcase items where buyers search by model and specification."}, {"icon": "fa-solid fa-gavel", "title": "Certificates for the wrong market", "body": "Test reports shown without regard to the buyer's destination rules."}, {"icon": "fa-solid fa-dollar-sign", "title": "MOQs hidden", "body": "Retailers and importers left to guess whether a trial order is possible."}, {"icon": "fa-solid fa-clock", "title": "OEM and ODM vague", "body": "Customisation claimed with no tooling, minimum or timeline behind it."}, {"icon": "fa-solid fa-file-invoice", "title": "Enquiries answered after the fair", "body": "Online leads opened once buyers have flown home and shortlisted."}, {"icon": "fa-solid fa-truck-fast", "title": "Price-only requests", "body": "Every enquiry quoted at full effort, qualified or not."}, {"icon": "fa-solid fa-shield-halved", "title": "Duplicate models", "body": "The same product listed under three names with three specifications."}, {"icon": "fa-solid fa-box-open", "title": "Shipping terms vague", "body": "No trade-term basis, port or lead time attached to the offer."}, {"icon": "fa-solid fa-chart-pie", "title": "No fair follow-up system", "body": "Business cards in a drawer, online enquiries in another inbox."}, {"icon": "fa-solid fa-handshake", "title": "Package renewed blind", "body": "Renewal judged on profile views rather than qualified buyers."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "HKTDC Sourcing Account Management", "href": "/ecommerce-management/", "body": "Setup, eligibility and verification checks, package configuration, and the weekly supplier profile and sourcing catalogue and enquiry rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Sourcing Catalogue And Listings", "body": "Your export product range structured by model, specification, certification and MOQ, with MOQs, OEM or ODM terms, lead times and payment terms stated up front rather than extracted by email."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which international importers, retailers and distributors actually search this range, in which countries, at what specification and price."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Enquiry Triage & Fair Follow-Up", "body": "Enquiries qualified against price-only enquiries, unverified buyers and fair leads that go cold, answered fast when real, and followed to sample, quote or a polite no."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, an HKTDC Sourcing package, fair participation or related service under current terms, freight, credit and working capital modelled together before a price is published."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery, datasheets and documents a buyer can shortlist a supplier from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Production, quality control, export packing and shipment against confirmed orders, with changes and problems owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "Qualified leads, quotes, orders and contribution by market, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among international importers, retailers and distributors", "Competitor ranges, specifications and price positions reviewed", "Requirements by model, specification, certification and MOQ checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and model, specification, certification and MOQ complete per item", "MOQs, OEM or ODM terms, lead times and payment terms stated, not implied", "Certifications and product data buyers can verify, in scope and current", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Your export product range in the categories buyers actually search", "Variants by real buying unit, not marketing names", "Eligibility, verification and package limits respected", "New lines added and discontinued items removed on a calendar"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected, hidden or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability, documents and dates maintained, not remembered"]}];

const operationsLists: string[][] = [["Account management — supplier profile and sourcing catalogue, terms and package settings", "Catalogue and document maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries answered to a service level, qualified before quoting", "Samples, datasheets and document requests tracked to outcome", "Spam and price-fishing filtered out of the sales queue"], ["Order coordination — production, quality control, export packing and shipment", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement international importers, retailers and distributors actually browse, search and filter by", "Completeness by model, specification, certification and MOQ against platform requirements", "Data in text a search can read, not locked in brochure images"], ["Discovery built on sourcing search, category placement and the buyer audience HKTDC trade fairs attract", "Verification, certifications and availability as trust inputs", "Evidence of capacity and delivery where it is genuine"], ["Countries, categories and capability stated accurately", "The supplier profile and sourcing catalogue refreshed as ranges and rules change", "Competitor tracking across your B2B channels"]];

const paidLists: string[][] = [["Real costs first: an HKTDC Sourcing package, fair participation or related service under current terms, catalogue build, imagery, documents and any translation work", "No package presented as guaranteed distribution or orders", "Samples and promotions tied to qualified buyers"], ["First-order economics separated from repeat-order economics", "Discount floors agreed before negotiations start", "Freight and credit costed by destination and order size"], ["Working capital reserved for production before payment", "Spend judged on qualified leads, orders and contribution", "Renewal reviewed against pipeline, never profile views"]];

const healthLists: string[][] = [["Account, verification and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Enquiries, samples, quotes and deadlines tracked"], ["Lead and delivery monitoring — price-only enquiries, unverified buyers and fair leads that go cold", "Payment, credit and dispute exposure", "Competitor pricing and specification in your categories"], ["Certification, label and authorisation validity where relevant", "The Hong Kong fair calendar and seasonal sourcing windows awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per model, specification, certification and MOQ", "Detail imagery buyers can judge quality from", "Production and quality-control imagery that proves capacity", "Certificates and compliance documents presented legibly and in scope"], ["Price lists, terms, datasheets and sell sheets organised by buyer type", "Capacity, range and delivery evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Supplier capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory video"}];

const journeyLabels = ["Supplier found", "Enquiry qualified", "Sample approved", "Shipment delivered"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The supplier profile and sourcing catalogue complete and accurate", "MOQs, OEM or ODM terms, lead times and payment terms stated", "Verification and documents buyers can trust"]}, {"title": "Chosen", "items": ["Specification and margin clear for international importers, retailers and distributors", "Imagery and data that answer questions", "Enquiries qualified and answered fast"]}, {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Production, quality control, export packing and shipment on time", "Problems fixed without argument", "Repeat orders prompted on rhythm"]}];

const campaignTimeline = ["Plan", "Profile", "Listings", "Fairs", "Shipment", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "Buying Calendar", "items": ["The Hong Kong fair calendar and seasonal sourcing windows planned ahead", "Catalogue and samples ready before buyers commit", "Capacity checked against likely orders"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Enquiries prioritised by fit, market and margin", "Qualification and follow-up with named owners", "Samples, quotes and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Territories and distributor rights respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Cycle", "items": ["Qualified leads, quotes and orders by market", "Contribution after package, freight and samples", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Eligibility, account, supplier profile and sourcing catalogue, pricing, terms, lead quality and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among international importers, retailers and distributors, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around the Hong Kong fair calendar and seasonal sourcing windows, with target markets and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "Verification, supplier profile and sourcing catalogue, documents and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Qualified enquiries only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Repeat orders protected first, then adjacent categories, markets or B2B channels."}];

const fitRows = [{"goal": "Set up HKTDC Sourcing correctly", "fit": "Eligibility, verification, supplier profile and sourcing catalogue and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and model, specification, certification and MOQ fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "MOQs, OEM or ODM terms, lead times and payment terms plain before the first quote."}, {"goal": "Reach fitted buyers", "fit": "Listings and follow-up aimed at international importers, retailers and distributors who can actually buy the range."}, {"goal": "Filter the inbox", "fit": "Qualification rules that keep price-only enquiries, unverified buyers and fair leads that go cold out of the sales queue."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Production, quality control, export packing and shipment, tracked to the buyer."}, {"goal": "Expand B2B beyond HKTDC Sourcing", "fit": "Global Sources, Alibaba and direct wholesale on one catalogue plan — part of the 484 platforms we support (76 storefronts, 371 consumer marketplaces and 37 B2B)."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "HKTDC Sourcing buyers commit working capital; we work to sourcing logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing orders from a directory or lead platform is selling something else. We say so plainly."}, {"icon": "fa-solid fa-filter", "title": "Lead Triage", "body": "Qualified buyers separated from spam and price-fishing before sales time is spent."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Shortlists are won in the supplier profile and sourcing catalogue long before the quotation."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Package costs, samples, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Cycle Systems", "body": "The Hong Kong fair calendar and seasonal sourcing windows tracked, not remembered."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your company, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "HKTDC Sourcing alongside Global Sources and direct wholesale, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Hong Kong Electronics Supplier", "sub": "HKTDC Sourcing — consumer electronics, importers", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Catalogue and certification programme", "challenge": "Showcase listings with marketing claims, test reports unmatched to destination markets.", "services": "Model-level catalogue, certification mapping and enquiry triage.", "strategy": "Each model listed with specification, MOQ and the approvals genuinely held.", "result": "Buyers could shortlist by market instead of discovering compliance gaps after samples.", "metrics": [{"value": "By model", "label": "Listings"}, {"value": "Mapped", "label": "Approvals"}, {"value": "Qualified", "label": "Enquiries"}]}, {"name": "Illustrative: Gifts And Houseware Exhibitor", "sub": "HKTDC Sourcing — gifts and houseware, fair buyers", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Fair and online alignment", "challenge": "A busy booth, a stale online catalogue and fair leads followed up from memory.", "services": "Pre-fair catalogue update and one lead pipeline.", "strategy": "New lines live before the fair, booth and online enquiries tracked together.", "result": "Buyers who found the company online arrived at the stand already shortlisting.", "metrics": [{"value": "Pre-fair", "label": "Catalogue"}, {"value": "One", "label": "Pipeline"}, {"value": "Followed up", "label": "Leads"}]}, {"name": "Illustrative: Jewellery Supplier", "sub": "HKTDC Sourcing — jewellery, retailers and distributors", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Terms and trust setup", "challenge": "Beautiful imagery, no materials, weights, MOQs or customisation terms stated.", "services": "Listing data, terms and qualification rules.", "strategy": "Materials and specifications stated per design, samples gated on trade credentials.", "result": "Serious retailers could cost a range; casual enquiries were filtered politely and early.", "metrics": [{"value": "Stated", "label": "Materials"}, {"value": "Gated", "label": "Samples"}, {"value": "Filtered", "label": "Noise"}]}];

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
    <div className="hkd-card-head">
      <span className="hkd-tile hkd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hkd-list-card">
      <div className="hkd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HktdcB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hkd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">HKTDC Sourcing B2B Agency</Pill>
              <h1>HKTDC Sourcing Agency for Hong Kong Suppliers Connecting Listings to Trade-Fair Buyers</h1>
              <p className="lead">HKTDC Sourcing is the online sourcing platform of the Hong Kong Trade Development Council, the body that promotes Hong Kong trade and runs its major trade fairs. Supplier profiles and product listings sit alongside that fair calendar and draw enquiries from international buyers. It is trade promotion and lead generation, not a transactional checkout — and eligibility follows HKTDC rules, not an agency promise.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hkd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your HKTDC Sourcing audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hkd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hkd-hero-stats">
                {heroStats.map((s) => (
                  <div className="hkd-hero-stat" key={s.label}>
                    <span className="hkd-hero-stat-icon">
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
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>HKTDC Sourcing challenges we solve</h2>
            <p className="lead">HKTDC Sourcing rewards complete data, clear terms and fast, qualified follow-up. Most accounts we inherit are listed but incomplete, priced without freight, or treating every enquiry from international importers, retailers and distributors — and everyone else — as a buyer.</p>
          </div>
          <div className="hkd-prob-grid">
            {problems.map((pr) => (
              <article className="hkd-prob-card" key={pr.title}>
                <span className="hkd-tile hkd-tile-orange hkd-tile-lg">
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
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our HKTDC Sourcing services</h2>
            <p className="lead">Eight services covering the whole B2B operation. Eligibility, the supplier profile and sourcing catalogue and your terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hkd-services-grid">
            {services.map((sv) => (
              <article className="hkd-service-card" key={sv.num}>
                <p className="hkd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hkd-closing">Running B2B elsewhere too? See <Link href="/global-sources-b2b-agency/">Global Sources</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>HKTDC Sourcing account &amp; enquiry management</h2>
            <p className="lead">The daily work: buyer enquiries triaged before quoting, catalogue accuracy, samples, orders and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hkd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Supplier profile and sourcing catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. International importers, retailers and distributors validate the model, specification, certification and MOQ, margin and terms before committing working capital.</p>
          </div>
          <div className="hkd-ops-grid">
            {catalogCards.map((c) => (
              <article className="hkd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hkd-closing">In most B2B accounts we audit, the blockers are data, document and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>HKTDC Sourcing visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from sourcing search, category placement and the buyer audience HKTDC trade fairs attract, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hkd-closing">Portal discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>HKTDC Sourcing costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means an HKTDC Sourcing package, fair participation or related service under current terms, catalogue build, imagery, documents and lead follow-up — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hkd-closing">No agency can buy distribution or guarantee B2B orders from a directory or lead platform. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B sourcing. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="hkd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hkd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hkd-bullets-card">
            <div className="hkd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hkd-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hkd-page hkd-navy">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to repeat buyer</h2>
            <p className="lead">You do not control the buyer, the project or the shortlist. You control readiness, terms, your floor price and whether delivery earns the repeat order.</p>
          </div>
          <div className="hkd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hkd-journey-item">
                <h4 className="hkd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hkd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hkd-conv-grid">
            {conversionCards.map((c) => (
              <article className="hkd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hkd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hkd-closing hkd-closing-navy">A supplier that chases every enquiry drowns in price-only enquiries, unverified buyers and fair leads that go cold. Qualification and repeat-order discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>HKTDC Sourcing operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: verification and document expiry, catalogue status, price-only enquiries, unverified buyers and fair leads that go cold, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Buying cycles &amp; sourcing seasons</h2>
            <p className="lead">B2B demand follows the Hong Kong fair calendar and seasonal sourcing windows. Catalogue, samples and capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="hkd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hkd-timeline-item">
                <h4 className="hkd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hkd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hkd-ops-grid">
            {campaignCards.map((c) => (
              <article className="hkd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hkd-closing">Buying cycles are won on catalogue, sample and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our HKTDC Sourcing growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="hkd-steps-grid">
            {steps.map((st) => (
              <article className="hkd-step-card" key={st.num}>
                <p className="hkd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hkd-closing">Chasing buyers with an incomplete catalogue — or an unqualified inbox — is the most common wasted effort on HKTDC Sourcing. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>HKTDC Sourcing services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need catalogue completeness and lead discipline, not more listings.</p>
          </div>
          <div className="hkd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hkd-compare-row${i % 2 === 1 ? " hkd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for HKTDC Sourcing</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hkd-why-grid">
            {whyUs.map((w) => (
              <article className="hkd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>HKTDC Sourcing programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics, named clients or order guarantees.</p>
          </div>
          <div className="hkd-case-grid">
            {cases.map((c) => (
              <article className="hkd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hkd-case-sub">{c.sub}</p>
                <Image className="hkd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hkd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hkd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hkd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hkd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hkd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hkd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hkd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hkd-case-btns">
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
      <section className="section hkd-page">
        <div className="container">
          <div className="hkd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>HKTDC Sourcing FAQs</h2>
            <p className="lead">Eight questions that come up in most HKTDC Sourcing conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hkd-page final-cta-blue hkd-cta">
        <div className="container">
          <h2>Find out whether your range fits HKTDC Sourcing</h2>
          <p className="lead">Book a HKTDC Sourcing audit. We will review eligibility and fit, the supplier profile and sourcing catalogue, MOQs, OEM or ODM terms, lead times and payment terms, lead quality, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hkd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your HKTDC Sourcing audit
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
