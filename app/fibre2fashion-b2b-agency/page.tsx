import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fibre2Fashion Agency | Textile & Apparel B2B Listings and Leads",
  description: "Fibre2Fashion agency services: textile and apparel supplier profiles, fabric and garment listings, sampling and trade-lead management — a B2B portal, not guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/fibre2fashion-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/fibre2fashion-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Fibre2Fashion Agency | Textile & Apparel B2B Listings and Leads", description: "Fibre2Fashion agency services: textile and apparel supplier profiles, fabric and garment listings, sampling and trade-lead management — a B2B portal, not guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "Fibre2Fashion Agency | Textile & Apparel B2B Listings and Leads", description: "Fibre2Fashion agency services: textile and apparel supplier profiles, fabric and garment listings, sampling and trade-lead management — a B2B portal, not guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is Fibre2Fashion, exactly?", "a": "Fibre2Fashion is a B2B portal for the textile, apparel and fashion industry: a supplier marketplace and directory with trade leads, alongside industry news, market intelligence and related services. Suppliers of yarn, fabric, garments, home textiles, machinery, dyes and chemicals list profiles and products; buyers send enquiries. Sampling, contracts, payment and shipment are handled directly, off-platform."}, {"q": "Is it a marketplace with checkout?", "a": "Not in the transactional sense. Treat it as directory and lead generation in front of a specialist trade audience. That audience is the point — but an enquiry is the start of a sampling and negotiation process, not an order, and we report it that way."}, {"q": "How good are the trade leads?", "a": "Mixed, like every open B2B portal: genuine sourcing managers alongside price-fishing, copied requirements and spam. We qualify on company, quantity, destination, specification and timeline before samples are cut, because in textiles an unqualified lead costs fabric, courier and lab time, not just an email."}, {"q": "Can you guarantee fabric or garment orders?", "a": "No. Buyers book on quality, hand feel, colour approval, price, MOQ, lead time, compliance and past delivery. We make listings spec-complete, sampling disciplined and follow-up fast, and we judge the channel on approved samples and repeat bookings. Guaranteed textile orders do not exist."}, {"q": "What does Fibre2Fashion cost in general?", "a": "Registration generally starts free or basic, with paid membership, catalogue and promotional packages — and separate intelligence or advertising products — sold under current terms. We check any quote against the qualities and markets you actually sell, and we do not let news readership figures stand in for buyer demand."}, {"q": "What must a fabric or yarn listing include?", "a": "Composition, count or GSM, construction, width, finish, colour options, MOQ by colour where that applies, lead time, packing and the certifications genuinely in scope. A sourcing manager should be able to cost the quality from the listing and ask for a swatch, not start an email chain to learn what the fabric is."}, {"q": "How should organic or recycled claims be handled?", "a": "Only with certificates that cover the product, site and claim being made, kept current and shown on request. Buyers and their brands audit these claims, and a loose badge on a listing can end a relationship faster than a high price."}, {"q": "Who owns the account and buyer correspondence?", "a": "Your company does. The profile, catalogue and lead history stay in your legal name; we work under granted access and document listing standards, sampling rules and follow-up so your team can run it without us."}];

const heroStats = [{"icon": "fa-solid fa-shirt", "value": "Textiles", "label": "Yarn, fabric and apparel"}, {"icon": "fa-solid fa-newspaper", "value": "Industry", "label": "Marketplace plus intelligence"}, {"icon": "fa-solid fa-envelope-open-text", "value": "Trade leads", "label": "Enquiries, not checkout"}, {"icon": "fa-solid fa-id-card", "value": "Membership", "label": "Plans, not guaranteed orders"}];

const heroChecks = ["Honest model first: Fibre2Fashion puts a textile supplier in front of a trade audience — it does not take orders, hold payment or guarantee bookings", "Listings written the way sourcing managers read them: composition, count or GSM, width, finish, MOQ and lead time", "Trade leads triaged for spam and price-fishing, samples and lab dips tracked to an outcome instead of posted and forgotten"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Generic textile listings", "body": "Premium quality fabric, where a sourcing manager needs composition and construction."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "GSM and count missing", "body": "The numbers buyers filter and cost by left out of the listing entirely."}, {"icon": "fa-solid fa-certificate", "title": "Screen colour as evidence", "body": "Shades sold from a monitor, with no lab dip or swatch process behind them."}, {"icon": "fa-solid fa-gavel", "title": "Fabric and garments mixed", "body": "Yarn, fabric and finished garments in one muddled catalogue structure."}, {"icon": "fa-solid fa-dollar-sign", "title": "Sampling unpriced", "body": "Free samples posted worldwide with no qualification or follow-up."}, {"icon": "fa-solid fa-clock", "title": "Compliance claimed loosely", "body": "Organic, recycled or certified claims with no in-scope certificate to show."}, {"icon": "fa-solid fa-file-invoice", "title": "Spam trade leads", "body": "Copied requirements and price-fishing treated as a sales pipeline."}, {"icon": "fa-solid fa-truck-fast", "title": "MOQs nobody can meet", "body": "Minimums set by habit, not by loom, dye lot or production reality."}, {"icon": "fa-solid fa-shield-halved", "title": "Capacity overstated", "body": "Monthly capacity a buyer visit or audit would not support."}, {"icon": "fa-solid fa-box-open", "title": "News audience mistaken for buyers", "body": "Industry readership counted as if it were sourcing demand."}, {"icon": "fa-solid fa-chart-pie", "title": "Leads answered after the window", "body": "Enquiries opened once the fabric booking window has closed."}, {"icon": "fa-solid fa-handshake", "title": "Season uploaded late", "body": "New qualities listed after buyers have already placed the season."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "Fibre2Fashion Account Management", "href": "/ecommerce-management/", "body": "Setup, eligibility and verification checks, package configuration, and the weekly supplier profile and textile catalogue and enquiry rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Textile Catalogue And Listings", "body": "Your yarn, fabric or garment range structured by composition, count or GSM, width and finish, with MOQs, sampling terms, lead times and payment terms stated up front rather than extracted by email."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which sourcing managers, garment makers and textile importers actually search this range, in which countries, at what specification and price."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Trade-Lead Triage & Sampling", "body": "Enquiries qualified against spam enquiries, unverified buyers and sample requests that never convert, answered fast when real, and followed to sample, quote or a polite no."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, a Fibre2Fashion membership or promotional package under its current terms, freight, credit and working capital modelled together before a price is published."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery, datasheets and documents a buyer can shortlist a supplier from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Production, quality inspection, packing and shipment against confirmed orders, with changes and problems owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "Qualified leads, quotes, orders and contribution by market, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among sourcing managers, garment makers and textile importers", "Competitor ranges, specifications and price positions reviewed", "Requirements by composition, count or GSM, width and finish checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and composition, count or GSM, width and finish complete per item", "MOQs, sampling terms, lead times and payment terms stated, not implied", "Certifications and product data buyers can verify, in scope and current", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Your yarn, fabric or garment range in the categories buyers actually search", "Variants by real buying unit, not marketing names", "Eligibility, verification and package limits respected", "New lines added and discontinued items removed on a calendar"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected, hidden or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability, documents and dates maintained, not remembered"]}];

const operationsLists: string[][] = [["Account management — supplier profile and textile catalogue, terms and package settings", "Catalogue and document maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries answered to a service level, qualified before quoting", "Samples, datasheets and document requests tracked to outcome", "Spam and price-fishing filtered out of the sales queue"], ["Order coordination — production, quality inspection, packing and shipment", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement sourcing managers, garment makers and textile importers actually browse, search and filter by", "Completeness by composition, count or GSM, width and finish against platform requirements", "Data in text a search can read, not locked in brochure images"], ["Discovery built on marketplace search, category placement, trade-lead matching and a textile trade audience", "Verification, certifications and availability as trust inputs", "Evidence of capacity and delivery where it is genuine"], ["Countries, categories and capability stated accurately", "The supplier profile and textile catalogue refreshed as ranges and rules change", "Competitor tracking across your B2B channels"]];

const paidLists: string[][] = [["Real costs first: a Fibre2Fashion membership or promotional package under its current terms, catalogue build, imagery, documents and any translation work", "No package presented as guaranteed distribution or orders", "Samples and promotions tied to qualified buyers"], ["First-order economics separated from repeat-order economics", "Discount floors agreed before negotiations start", "Freight and credit costed by destination and order size"], ["Working capital reserved for production before payment", "Spend judged on qualified leads, orders and contribution", "Renewal reviewed against pipeline, never profile views"]];

const healthLists: string[][] = [["Account, verification and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Enquiries, samples, quotes and deadlines tracked"], ["Lead and delivery monitoring — spam enquiries, unverified buyers and sample requests that never convert", "Payment, credit and dispute exposure", "Competitor pricing and specification in your categories"], ["Certification, label and authorisation validity where relevant", "Fashion seasons, fabric booking windows and textile trade fairs awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per composition, count or GSM, width and finish", "Detail imagery buyers can judge quality from", "Production and quality-control imagery that proves capacity", "Certificates and compliance documents presented legibly and in scope"], ["Price lists, terms, datasheets and sell sheets organised by buyer type", "Capacity, range and delivery evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Supplier capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory video"}];

const journeyLabels = ["Listing found", "Sample approved", "Order booked", "Shipment delivered"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The supplier profile and textile catalogue complete and accurate", "MOQs, sampling terms, lead times and payment terms stated", "Verification and documents buyers can trust"]}, {"title": "Chosen", "items": ["Specification and margin clear for sourcing managers, garment makers and textile importers", "Imagery and data that answer questions", "Enquiries qualified and answered fast"]}, {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Production, quality inspection, packing and shipment on time", "Problems fixed without argument", "Repeat orders prompted on rhythm"]}];

const campaignTimeline = ["Plan", "Profile", "Listings", "Sampling", "Shipment", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "Buying Calendar", "items": ["Fashion seasons, fabric booking windows and textile trade fairs planned ahead", "Catalogue and samples ready before buyers commit", "Capacity checked against likely orders"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Enquiries prioritised by fit, market and margin", "Qualification and follow-up with named owners", "Samples, quotes and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Territories and distributor rights respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Cycle", "items": ["Qualified leads, quotes and orders by market", "Contribution after package, freight and samples", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Eligibility, account, supplier profile and textile catalogue, pricing, terms, lead quality and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among sourcing managers, garment makers and textile importers, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around fashion seasons, fabric booking windows and textile trade fairs, with target markets and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "Verification, supplier profile and textile catalogue, documents and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Qualified enquiries only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Repeat orders protected first, then adjacent categories, markets or B2B channels."}];

const fitRows = [{"goal": "Set up Fibre2Fashion correctly", "fit": "Eligibility, verification, supplier profile and textile catalogue and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and composition, count or GSM, width and finish fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "MOQs, sampling terms, lead times and payment terms plain before the first quote."}, {"goal": "Reach fitted buyers", "fit": "Listings and follow-up aimed at sourcing managers, garment makers and textile importers who can actually buy the range."}, {"goal": "Filter the inbox", "fit": "Qualification rules that keep spam enquiries, unverified buyers and sample requests that never convert out of the sales queue."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Production, quality inspection, packing and shipment, tracked to the buyer."}, {"goal": "Expand B2B beyond Fibre2Fashion", "fit": "FashionGo, Alibaba and direct wholesale on one catalogue plan — part of the 484 platforms we support (76 storefronts, 371 consumer marketplaces and 37 B2B)."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "Fibre2Fashion buyers commit working capital; we work to sourcing logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing orders from a directory or lead platform is selling something else. We say so plainly."}, {"icon": "fa-solid fa-filter", "title": "Lead Triage", "body": "Qualified buyers separated from spam and price-fishing before sales time is spent."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Shortlists are won in the supplier profile and textile catalogue long before the quotation."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Package costs, samples, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Cycle Systems", "body": "Fashion seasons, fabric booking windows and textile trade fairs tracked, not remembered."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your company, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "Fibre2Fashion alongside FashionGo and direct wholesale, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Woven Fabric Mill", "sub": "Fibre2Fashion — shirting and dress fabrics, garment makers", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Specification-led catalogue", "challenge": "Listings named by internal quality codes, with GSM, width and composition buried or absent.", "services": "Catalogue rebuild and trade-lead triage.", "strategy": "Qualities listed by composition, construction and finish, MOQs tied to dye-lot reality.", "result": "Enquiries arrived asking for swatches of named qualities, not for a price list of everything.", "metrics": [{"value": "Spec-complete", "label": "Listings"}, {"value": "Real", "label": "MOQs"}, {"value": "Qualified", "label": "Leads"}]}, {"name": "Illustrative: Knitwear Garment Exporter", "sub": "Fibre2Fashion — knit garments, importers and brands", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Sampling discipline programme", "challenge": "Free samples sent to every enquiry, with no record of what was approved or why it stalled.", "services": "Lead qualification, sampling terms and follow-up.", "strategy": "Samples gated on quantity, target price and timeline, each one tracked to approval or rejection.", "result": "The sample room worked on buyers with a season to fill, and knew which styles were live.", "metrics": [{"value": "Tracked", "label": "Samples"}, {"value": "Gated", "label": "Freebies"}, {"value": "Live", "label": "Styles"}]}, {"name": "Illustrative: Home Textiles Supplier", "sub": "Fibre2Fashion — bed and bath linen, distributors", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Compliance and terms setup", "challenge": "Certification claims on every listing, certificates covering only part of the range.", "services": "Claim audit, listing data and terms.", "strategy": "Claims matched to in-scope certificates, thread counts and packing stated plainly.", "result": "Buyers could shortlist the range without a compliance surprise at audit stage.", "metrics": [{"value": "In scope", "label": "Claims"}, {"value": "Stated", "label": "Packing"}, {"value": "Clean", "label": "Audit"}]}];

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
    <div className="f2f-card-head">
      <span className="f2f-tile f2f-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="f2f-list-card">
      <div className="f2f-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Fibre2FashionB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero f2f-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fibre2Fashion B2B Agency</Pill>
              <h1>Fibre2Fashion Agency for Textile and Apparel Suppliers Who Sell on Specification</h1>
              <p className="lead">Fibre2Fashion is a textile, apparel and fashion B2B portal combining a supplier marketplace, trade leads and industry news and intelligence — yarn, fabric, garments, home textiles, machinery, dyes and chemicals. It is a lead-generation and directory platform, not a checkout: sampling, lab dips, contracts, payment and shipment stay between you and the buyer.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row f2f-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Fibre2Fashion audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="f2f-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="f2f-hero-stats">
                {heroStats.map((s) => (
                  <div className="f2f-hero-stat" key={s.label}>
                    <span className="f2f-hero-stat-icon">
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
      <section className="section f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fibre2Fashion challenges we solve</h2>
            <p className="lead">Fibre2Fashion rewards complete data, clear terms and fast, qualified follow-up. Most accounts we inherit are listed but incomplete, priced without freight, or treating every enquiry from sourcing managers, garment makers and textile importers — and everyone else — as a buyer.</p>
          </div>
          <div className="f2f-prob-grid">
            {problems.map((pr) => (
              <article className="f2f-prob-card" key={pr.title}>
                <span className="f2f-tile f2f-tile-orange f2f-tile-lg">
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
      <section className="section section-soft f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fibre2Fashion services</h2>
            <p className="lead">Eight services covering the whole B2B operation. Eligibility, the supplier profile and textile catalogue and your terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="f2f-services-grid">
            {services.map((sv) => (
              <article className="f2f-service-card" key={sv.num}>
                <p className="f2f-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="f2f-closing">Running B2B elsewhere too? See <Link href="/fashiongo-b2b-agency/">FashionGo</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Fibre2Fashion account &amp; enquiry management</h2>
            <p className="lead">The daily work: buyer enquiries triaged before quoting, catalogue accuracy, samples, orders and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="f2f-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Supplier profile and textile catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Sourcing managers, garment makers and textile importers validate the composition, count or GSM, width and finish, margin and terms before committing working capital.</p>
          </div>
          <div className="f2f-ops-grid">
            {catalogCards.map((c) => (
              <article className="f2f-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="f2f-closing">In most B2B accounts we audit, the blockers are data, document and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Fibre2Fashion visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from marketplace search, category placement, trade-lead matching and a textile trade audience, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="f2f-closing">Portal discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Fibre2Fashion costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means a Fibre2Fashion membership or promotional package under its current terms, catalogue build, imagery, documents and lead follow-up — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="f2f-closing">No agency can buy distribution or guarantee B2B orders from a directory or lead platform. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B sourcing. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="f2f-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="f2f-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="f2f-bullets-card">
            <div className="f2f-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="f2f-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section f2f-page f2f-navy">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to repeat buyer</h2>
            <p className="lead">You do not control the buyer, the project or the shortlist. You control readiness, terms, your floor price and whether delivery earns the repeat order.</p>
          </div>
          <div className="f2f-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="f2f-journey-item">
                <h4 className="f2f-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right f2f-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="f2f-conv-grid">
            {conversionCards.map((c) => (
              <article className="f2f-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list f2f-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="f2f-closing f2f-closing-navy">A supplier that chases every enquiry drowns in spam enquiries, unverified buyers and sample requests that never convert. Qualification and repeat-order discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Fibre2Fashion operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: verification and document expiry, catalogue status, spam enquiries, unverified buyers and sample requests that never convert, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Buying cycles &amp; sourcing seasons</h2>
            <p className="lead">B2B demand follows fashion seasons, fabric booking windows and textile trade fairs. Catalogue, samples and capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="f2f-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="f2f-timeline-item">
                <h4 className="f2f-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right f2f-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="f2f-ops-grid">
            {campaignCards.map((c) => (
              <article className="f2f-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="f2f-closing">Buying cycles are won on catalogue, sample and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fibre2Fashion growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="f2f-steps-grid">
            {steps.map((st) => (
              <article className="f2f-step-card" key={st.num}>
                <p className="f2f-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="f2f-closing">Chasing buyers with an incomplete catalogue — or an unqualified inbox — is the most common wasted effort on Fibre2Fashion. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Fibre2Fashion services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need catalogue completeness and lead discipline, not more listings.</p>
          </div>
          <div className="f2f-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`f2f-compare-row${i % 2 === 1 ? " f2f-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Fibre2Fashion</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="f2f-why-grid">
            {whyUs.map((w) => (
              <article className="f2f-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fibre2Fashion programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics, named clients or order guarantees.</p>
          </div>
          <div className="f2f-case-grid">
            {cases.map((c) => (
              <article className="f2f-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="f2f-case-sub">{c.sub}</p>
                <Image className="f2f-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="f2f-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="f2f-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="f2f-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="f2f-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="f2f-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="f2f-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="f2f-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row f2f-case-btns">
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
      <section className="section f2f-page">
        <div className="container">
          <div className="f2f-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fibre2Fashion FAQs</h2>
            <p className="lead">Eight questions that come up in most Fibre2Fashion conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section f2f-page final-cta-blue f2f-cta">
        <div className="container">
          <h2>Find out whether your range fits Fibre2Fashion</h2>
          <p className="lead">Book a Fibre2Fashion audit. We will review eligibility and fit, the supplier profile and textile catalogue, MOQs, sampling terms, lead times and payment terms, lead quality, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row f2f-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Fibre2Fashion audit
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
