import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "DirectIndustry Agency | Industrial Product Listings & Quote Requests",
  description: "DirectIndustry agency services: industrial product catalogues, technical data, datasheets and quote-request management for manufacturers — lead generation, not guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/directindustry-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/directindustry-b2b-agency/", siteName: "Dazzle Commerce",
    title: "DirectIndustry Agency | Industrial Product Listings & Quote Requests", description: "DirectIndustry agency services: industrial product catalogues, technical data, datasheets and quote-request management for manufacturers — lead generation, not guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "DirectIndustry Agency | Industrial Product Listings & Quote Requests", description: "DirectIndustry agency services: industrial product catalogues, technical data, datasheets and quote-request management for manufacturers — lead generation, not guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is DirectIndustry, exactly?", "a": "DirectIndustry is an industrial B2B product platform operated by the VirtualExpo group. Manufacturers and brands publish a company profile and product catalogue — machinery, components, instrumentation, materials and industrial equipment — and engineers, integrators and procurement teams search by category and specification, then request a quote, documentation or distributor contact. It has a strong European base and a worldwide technical audience."}, {"q": "Is it a marketplace where buyers check out?", "a": "Not in the usual transactional sense for industrial equipment. Treat it as subscription lead generation: the platform delivers product visibility and quote requests, and qualification, engineering, pricing, contract and delivery happen between you, your distributor and the buyer."}, {"q": "How good are the quote requests?", "a": "Mixed, and that is normal for industrial lead generation. Real projects sit alongside early research, students, competitors and requests from territories you do not serve. We triage on application, company, territory, quantity and timeline, route distributor territories correctly, and report qualified projects — not raw lead counts."}, {"q": "Can you guarantee orders or a return on the subscription?", "a": "No. Industrial buying runs on specification fit, standards, installed base, service, lead time and capital approval, often over months. We make products findable by the parameters engineers filter on and the follow-up fast and qualified, and we judge renewal on pipeline, not clicks."}, {"q": "What does DirectIndustry cost in general?", "a": "It is generally sold as an annual subscription or visibility package, priced by catalogue scope, product volume and promotional options under current commercial terms. We check any quote against the product families and countries that can realistically return it, and we will say so if a smaller package fits."}, {"q": "What makes an industrial product sheet work?", "a": "The exact parameters of the category — ranges, capacities, materials, connections, accuracy, power — plus standards genuinely in scope, options, a current datasheet and imagery that shows the product, not the factory. Engineers shortlist from data; a marketing paragraph without numbers is skipped."}, {"q": "We sell through distributors. Can that work?", "a": "Yes, if territories are set up deliberately. Quote requests should reach the distributor who owns the territory, with your team seeing the pipeline, and direct territories answered by you. Unclear routing is how platforms create channel conflict instead of projects."}, {"q": "Who owns the account, catalogue and leads?", "a": "Your company does, under the platform's terms. The profile, product data and lead history stay in your name; we work under granted access, keep a master copy of the catalogue data and document the setup so your team can run it without us."}];

const heroStats = [{"icon": "fa-solid fa-industry", "value": "Industrial", "label": "Machinery, components and instruments"}, {"icon": "fa-solid fa-gears", "value": "Engineers", "label": "Specification-led search"}, {"icon": "fa-solid fa-file-invoice", "value": "Quote requests", "label": "Leads, not checkout"}, {"icon": "fa-solid fa-id-card", "value": "Subscription", "label": "Packages, not guaranteed orders"}];

const heroChecks = ["Honest model first: DirectIndustry sells visibility and quote requests on subscription — your team still has to qualify, quote and win the project", "Product data written for engineers: the parameters they filter by, standards in scope, options, datasheets and CAD or documents where you offer them", "Every quote request triaged by application, territory and timeline before it reaches sales or a distributor"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Brochure uploaded as catalogue", "body": "PDF pages where engineers need searchable product data."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Filter parameters missing", "body": "The values buyers narrow by left out of the product sheet."}, {"icon": "fa-solid fa-certificate", "title": "Datasheets outdated", "body": "Documents that no longer match the product being sold."}, {"icon": "fa-solid fa-gavel", "title": "Standards claimed loosely", "body": "Approvals implied beyond the certificate's actual scope."}, {"icon": "fa-solid fa-dollar-sign", "title": "Territories unclear", "body": "Quote requests arriving where a distributor already owns the account."}, {"icon": "fa-solid fa-clock", "title": "Quotes unqualified", "body": "Application, quantity and timeline never asked before pricing."}, {"icon": "fa-solid fa-file-invoice", "title": "Every lead to sales", "body": "Students, competitors and hobbyists in the same queue as plants."}, {"icon": "fa-solid fa-truck-fast", "title": "Prices without configuration", "body": "A headline number for a machine sold by option list."}, {"icon": "fa-solid fa-shield-halved", "title": "Translations neglected", "body": "English only, on a platform engineers read in several languages."}, {"icon": "fa-solid fa-box-open", "title": "Documents missing", "body": "No datasheet, manual or CAD where competitors provide them."}, {"icon": "fa-solid fa-chart-pie", "title": "Obsolete models live", "body": "Discontinued products still collecting quote requests."}, {"icon": "fa-solid fa-handshake", "title": "Subscription judged on clicks", "body": "Renewal argued from views, never from qualified projects."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "DirectIndustry Account Management", "href": "/ecommerce-management/", "body": "Setup, eligibility and verification checks, package configuration, and the weekly company profile and industrial product catalogue and enquiry rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Industrial Catalogue And Product Data", "body": "Your industrial product range structured by technical specification, standard, options and datasheet, with price basis where shown, MOQs, lead times and distribution territories stated up front rather than extracted by email."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which engineers, integrators and industrial procurement teams actually search this range, in which countries, at what specification and price."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Quote-Request Triage & Routing", "body": "Enquiries qualified against unqualified quote requests, students and competitors, and leads outside your distribution territories, answered fast when real, and followed to sample, quote or a polite no."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, a DirectIndustry subscription or visibility package under its current terms, freight, credit and working capital modelled together before a price is published."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery, datasheets and documents a buyer can shortlist a supplier from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Manufacture, testing, delivery and after-sales support against confirmed orders, with changes and problems owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "Qualified leads, quotes, orders and contribution by market, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among engineers, integrators and industrial procurement teams", "Competitor ranges, specifications and price positions reviewed", "Requirements by technical specification, standard, options and datasheet checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and technical specification, standard, options and datasheet complete per item", "Price basis where shown, MOQs, lead times and distribution territories stated, not implied", "Certifications and product data buyers can verify, in scope and current", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Your industrial product range in the categories buyers actually search", "Variants by real buying unit, not marketing names", "Eligibility, verification and package limits respected", "New lines added and discontinued items removed on a calendar"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected, hidden or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability, documents and dates maintained, not remembered"]}];

const operationsLists: string[][] = [["Account management — company profile and industrial product catalogue, terms and package settings", "Catalogue and document maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries answered to a service level, qualified before quoting", "Samples, datasheets and document requests tracked to outcome", "Spam and price-fishing filtered out of the sales queue"], ["Order coordination — manufacture, testing, delivery and after-sales support", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement engineers, integrators and industrial procurement teams actually browse, search and filter by", "Completeness by technical specification, standard, options and datasheet against platform requirements", "Data in text a search can read, not locked in brochure images"], ["Discovery built on product search, category placement, specification filters and an engineering audience", "Verification, certifications and availability as trust inputs", "Evidence of capacity and delivery where it is genuine"], ["Countries, categories and capability stated accurately", "The company profile and industrial product catalogue refreshed as ranges and rules change", "Competitor tracking across your B2B channels"]];

const paidLists: string[][] = [["Real costs first: a DirectIndustry subscription or visibility package under its current terms, catalogue build, imagery, documents and any translation work", "No package presented as guaranteed distribution or orders", "Samples and promotions tied to qualified buyers"], ["First-order economics separated from repeat-order economics", "Discount floors agreed before negotiations start", "Freight and credit costed by destination and order size"], ["Working capital reserved for production before payment", "Spend judged on qualified leads, orders and contribution", "Renewal reviewed against pipeline, never profile views"]];

const healthLists: string[][] = [["Account, verification and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Enquiries, samples, quotes and deadlines tracked"], ["Lead and delivery monitoring — unqualified quote requests, students and competitors, and leads outside your distribution territories", "Payment, credit and dispute exposure", "Competitor pricing and specification in your categories"], ["Certification, label and authorisation validity where relevant", "Capital-expenditure cycles, maintenance shutdowns and industrial trade shows awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per technical specification, standard, options and datasheet", "Detail imagery buyers can judge quality from", "Production and quality-control imagery that proves capacity", "Certificates and compliance documents presented legibly and in scope"], ["Price lists, terms, datasheets and sell sheets organised by buyer type", "Capacity, range and delivery evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Supplier capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory video"}];

const journeyLabels = ["Product found", "Quote requested", "Application qualified", "Project delivered"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The company profile and industrial product catalogue complete and accurate", "Price basis where shown, MOQs, lead times and distribution territories stated", "Verification and documents buyers can trust"]}, {"title": "Chosen", "items": ["Specification and margin clear for engineers, integrators and industrial procurement teams", "Imagery and data that answer questions", "Enquiries qualified and answered fast"]}, {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Manufacture, testing, delivery and after-sales support on time", "Problems fixed without argument", "Repeat orders prompted on rhythm"]}];

const campaignTimeline = ["Plan", "Profile", "Products", "Quotes", "Projects", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "Buying Calendar", "items": ["Capital-expenditure cycles, maintenance shutdowns and industrial trade shows planned ahead", "Catalogue and samples ready before buyers commit", "Capacity checked against likely orders"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Enquiries prioritised by fit, market and margin", "Qualification and follow-up with named owners", "Samples, quotes and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Territories and distributor rights respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Cycle", "items": ["Qualified leads, quotes and orders by market", "Contribution after package, freight and samples", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Eligibility, account, company profile and industrial product catalogue, pricing, terms, lead quality and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among engineers, integrators and industrial procurement teams, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around capital-expenditure cycles, maintenance shutdowns and industrial trade shows, with target markets and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "Verification, company profile and industrial product catalogue, documents and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Qualified enquiries only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Repeat orders protected first, then adjacent categories, markets or B2B channels."}];

const fitRows = [{"goal": "Set up DirectIndustry correctly", "fit": "Eligibility, verification, company profile and industrial product catalogue and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and technical specification, standard, options and datasheet fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "Price basis where shown, MOQs, lead times and distribution territories plain before the first quote."}, {"goal": "Reach fitted buyers", "fit": "Listings and follow-up aimed at engineers, integrators and industrial procurement teams who can actually buy the range."}, {"goal": "Filter the inbox", "fit": "Qualification rules that keep unqualified quote requests, students and competitors, and leads outside your distribution territories out of the sales queue."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Manufacture, testing, delivery and after-sales support, tracked to the buyer."}, {"goal": "Expand B2B beyond DirectIndustry", "fit": "Europages, Thomasnet and direct wholesale on one catalogue plan — part of the 484 platforms we support (76 storefronts, 371 consumer marketplaces and 37 B2B)."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "DirectIndustry buyers commit working capital; we work to sourcing logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing orders from a directory or lead platform is selling something else. We say so plainly."}, {"icon": "fa-solid fa-filter", "title": "Lead Triage", "body": "Qualified buyers separated from spam and price-fishing before sales time is spent."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Shortlists are won in the company profile and industrial product catalogue long before the quotation."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Package costs, samples, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Cycle Systems", "body": "Capital-expenditure cycles, maintenance shutdowns and industrial trade shows tracked, not remembered."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your company, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "DirectIndustry alongside Europages and direct wholesale, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Process Instrumentation Maker", "sub": "DirectIndustry — sensors and instruments, plant engineers", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Product data programme", "challenge": "Instruments listed by family name, ranges and connections missing from the sheets.", "services": "Parameter-level product data and datasheet refresh.", "strategy": "Each model filterable by the values engineers actually specify.", "result": "Quote requests named a model and an application instead of asking what was available.", "metrics": [{"value": "Filterable", "label": "Products"}, {"value": "Current", "label": "Datasheets"}, {"value": "Qualified", "label": "Quotes"}]}, {"name": "Illustrative: Packaging Machinery Brand", "sub": "DirectIndustry — packaging lines, food and pharma plants", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Lead routing setup", "challenge": "Every request priced centrally, including distributor territories and student projects.", "services": "Triage rules, territory routing and follow-up rhythm.", "strategy": "Projects qualified on throughput, product and timeline before engineering time was spent.", "result": "Sales worked live projects, and distributors stopped finding leads answered around them.", "metrics": [{"value": "Routed", "label": "Territories"}, {"value": "Qualified", "label": "Projects"}, {"value": "Protected", "label": "Channel"}]}, {"name": "Illustrative: Industrial Components Manufacturer", "sub": "DirectIndustry — components, OEMs and integrators", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Catalogue and document rebuild", "challenge": "Obsolete parts live, CAD and manuals absent, standards implied rather than shown.", "services": "Range audit, documents and claim check.", "strategy": "Current components with datasheets, models and approvals in scope.", "result": "Integrators could design the part in without an email chain first.", "metrics": [{"value": "Current", "label": "Range"}, {"value": "Attached", "label": "Documents"}, {"value": "In scope", "label": "Standards"}]}];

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
    <div className="din-card-head">
      <span className="din-tile din-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="din-list-card">
      <div className="din-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DirectIndustryB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero din-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">DirectIndustry B2B Agency</Pill>
              <h1>DirectIndustry Agency for Industrial Brands Turning Product Views into Qualified Quote Requests</h1>
              <p className="lead">DirectIndustry is an industrial product platform from the VirtualExpo group, where manufacturers publish product catalogues and engineers, integrators and procurement teams compare specifications and request quotes, documentation or a distributor. Strong in Europe and read worldwide, it is subscription lead generation — not a checkout, and not a promise of purchase orders.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row din-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your DirectIndustry audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="din-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="din-hero-stats">
                {heroStats.map((s) => (
                  <div className="din-hero-stat" key={s.label}>
                    <span className="din-hero-stat-icon">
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
      <section className="section din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>DirectIndustry challenges we solve</h2>
            <p className="lead">DirectIndustry rewards complete data, clear terms and fast, qualified follow-up. Most accounts we inherit are listed but incomplete, priced without freight, or treating every enquiry from engineers, integrators and industrial procurement teams — and everyone else — as a buyer.</p>
          </div>
          <div className="din-prob-grid">
            {problems.map((pr) => (
              <article className="din-prob-card" key={pr.title}>
                <span className="din-tile din-tile-orange din-tile-lg">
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
      <section className="section section-soft din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our DirectIndustry services</h2>
            <p className="lead">Eight services covering the whole B2B operation. Eligibility, the company profile and industrial product catalogue and your terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="din-services-grid">
            {services.map((sv) => (
              <article className="din-service-card" key={sv.num}>
                <p className="din-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="din-closing">Running B2B elsewhere too? See <Link href="/europages-b2b-agency/">Europages</Link>, <Link href="/thomasnet-b2b-agency/">Thomasnet</Link> or <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>DirectIndustry account &amp; enquiry management</h2>
            <p className="lead">The daily work: buyer enquiries triaged before quoting, catalogue accuracy, samples, orders and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="din-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Company profile and industrial product catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Engineers, integrators and industrial procurement teams validate the technical specification, standard, options and datasheet, margin and terms before committing working capital.</p>
          </div>
          <div className="din-ops-grid">
            {catalogCards.map((c) => (
              <article className="din-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="din-closing">In most B2B accounts we audit, the blockers are data, document and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>DirectIndustry visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from product search, category placement, specification filters and an engineering audience, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="din-closing">Portal discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>DirectIndustry costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means a DirectIndustry subscription or visibility package under its current terms, catalogue build, imagery, documents and lead follow-up — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="din-closing">No agency can buy distribution or guarantee B2B orders from a directory or lead platform. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B sourcing. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="din-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="din-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="din-bullets-card">
            <div className="din-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="din-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section din-page din-navy">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to repeat buyer</h2>
            <p className="lead">You do not control the buyer, the project or the shortlist. You control readiness, terms, your floor price and whether delivery earns the repeat order.</p>
          </div>
          <div className="din-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="din-journey-item">
                <h4 className="din-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right din-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="din-conv-grid">
            {conversionCards.map((c) => (
              <article className="din-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list din-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="din-closing din-closing-navy">A supplier that chases every enquiry drowns in unqualified quote requests, students and competitors, and leads outside your distribution territories. Qualification and repeat-order discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>DirectIndustry operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: verification and document expiry, catalogue status, unqualified quote requests, students and competitors, and leads outside your distribution territories, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Buying cycles &amp; sourcing seasons</h2>
            <p className="lead">B2B demand follows capital-expenditure cycles, maintenance shutdowns and industrial trade shows. Catalogue, samples and capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="din-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="din-timeline-item">
                <h4 className="din-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right din-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="din-ops-grid">
            {campaignCards.map((c) => (
              <article className="din-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="din-closing">Buying cycles are won on catalogue, sample and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our DirectIndustry growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="din-steps-grid">
            {steps.map((st) => (
              <article className="din-step-card" key={st.num}>
                <p className="din-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="din-closing">Chasing buyers with an incomplete catalogue — or an unqualified inbox — is the most common wasted effort on DirectIndustry. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>DirectIndustry services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need catalogue completeness and lead discipline, not more listings.</p>
          </div>
          <div className="din-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`din-compare-row${i % 2 === 1 ? " din-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for DirectIndustry</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="din-why-grid">
            {whyUs.map((w) => (
              <article className="din-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>DirectIndustry programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics, named clients or order guarantees.</p>
          </div>
          <div className="din-case-grid">
            {cases.map((c) => (
              <article className="din-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="din-case-sub">{c.sub}</p>
                <Image className="din-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="din-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="din-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="din-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="din-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="din-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="din-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="din-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row din-case-btns">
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
      <section className="section din-page">
        <div className="container">
          <div className="din-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>DirectIndustry FAQs</h2>
            <p className="lead">Eight questions that come up in most DirectIndustry conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section din-page final-cta-blue din-cta">
        <div className="container">
          <h2>Find out whether your range fits DirectIndustry</h2>
          <p className="lead">Book a DirectIndustry audit. We will review eligibility and fit, the company profile and industrial product catalogue, price basis where shown, MOQs, lead times and distribution territories, lead quality, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row din-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your DirectIndustry audit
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
