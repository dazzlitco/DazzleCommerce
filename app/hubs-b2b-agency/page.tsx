import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Hubs Agency | Protolabs Network Manufacturing Partner Services",
  description: "Hubs (Protolabs Network) agency services: manufacturing partner readiness, capability, quality, quoting and delivery — vetted network, acceptance and orders never promised.",
  alternates: { canonical: "https://dazzlecommerce.com/hubs-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/hubs-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Hubs Agency | Protolabs Network Manufacturing Partner Services", description: "Hubs (Protolabs Network) agency services: manufacturing partner readiness, capability, quality, quoting and delivery — vetted network, acceptance and orders never promised.",
  },
  twitter: {
    card: "summary_large_image", title: "Hubs Agency | Protolabs Network Manufacturing Partner Services", description: "Hubs (Protolabs Network) agency services: manufacturing partner readiness, capability, quality, quoting and delivery — vetted network, acceptance and orders never promised.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is Hubs, and what is the Protolabs Network?", "a": "Hubs began as 3D Hubs and was acquired by Protolabs; it now operates as the Protolabs Network, routing custom manufactured parts to vetted partners for CNC machining, 3D printing, sheet metal and injection moulding. It is no longer an open hobbyist printing marketplace."}, {"q": "Can you get us accepted as a manufacturing partner?", "a": "We can get you ready; acceptance is Protolabs' decision, based on capability, equipment, quality systems, location and current network needs. We never promise acceptance, and you should walk away from anyone who does."}, {"q": "Can you guarantee jobs or revenue?", "a": "No. Job flow depends on demand in your processes and region, your pricing and lead times, and the quality and delivery record you build. We work on those inputs and report job-level margin, not vanity volume."}, {"q": "What does participation cost in general?", "a": "Generally onboarding and quality requirements, inspection time and equipment, materials and tooling carried before payment, packing and shipping, and the commercial terms of your partner agreement. We model the full landed job cost, freight included, before you accept work."}, {"q": "What quality standards are expected?", "a": "A functioning quality system, calibrated inspection, material certificates and traceability, and honest root-cause handling when something is rejected. ISO 9001 and sector certifications matter for some work; consistent parts and records matter for all of it."}, {"q": "How is customer IP protected?", "a": "Design files are customer intellectual property: restricted access, no unauthorised subcontracting or sharing, controlled retention and secure transfer. We build those controls into your job routine from day one."}, {"q": "What about export controls and ITAR?", "a": "Some parts are export-controlled, and ITAR applies to certain defence work in the United States. Registration, eligibility and handling rules decide what you may take; we keep unqualified work out of your queue."}, {"q": "Who owns the partner account?", "a": "Your company, in its legal name, with its certifications and production history. We operate under granted access and document everything so your team can continue without us."}];

const heroStats = [{"icon": "fa-solid fa-network-wired", "value": "Network", "label": "Protolabs Network"}, {"icon": "fa-solid fa-gears", "value": "CNC +", "label": "Printing, sheet metal, moulding"}, {"icon": "fa-solid fa-user-check", "value": "Vetted", "label": "Manufacturing partners"}, {"icon": "fa-solid fa-globe", "value": "Global", "label": "Regional production"}];

const heroChecks = ["Honest model first: Hubs is the Protolabs Network of vetted partners — acceptance and job flow are earned, never promised", "Capability, materials, tolerances and certifications stated exactly as the floor can prove them", "Quality, inspection and shipping discipline built for customers who may be a continent away"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Old 3D Hubs assumptions", "body": "Preparing for a hobbyist marketplace that no longer exists."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Capability inflated", "body": "Every process ticked, half of them subcontracted quietly."}, {"icon": "fa-solid fa-certificate", "title": "Documents out of date", "body": "Certifications and insurance lapsed before review."}, {"icon": "fa-solid fa-gavel", "title": "Inspection by eyeball", "body": "No measurement records when a part is questioned."}, {"icon": "fa-solid fa-dollar-sign", "title": "Shipping unpriced", "body": "Cross-border freight and duties eating the job margin."}, {"icon": "fa-solid fa-clock", "title": "Lead times optimistic", "body": "Dates accepted against a full shop and a long courier route."}, {"icon": "fa-solid fa-file-invoice", "title": "Customer files loose", "body": "Designs shared beyond the people making the part."}, {"icon": "fa-solid fa-truck-fast", "title": "Packing as an afterthought", "body": "Precision parts damaged in transit, remade at your cost."}, {"icon": "fa-solid fa-shield-halved", "title": "Controlled work misunderstood", "body": "Export-controlled or ITAR-relevant work taken without the controls."}, {"icon": "fa-solid fa-box-open", "title": "Materials substituted", "body": "Equivalent material used without approval or certificate."}, {"icon": "fa-solid fa-chart-pie", "title": "No margin by process", "body": "Printing subsidising machining, nobody able to see it."}, {"icon": "fa-solid fa-handshake", "title": "Rejections unexamined", "body": "Quality feedback filed instead of fixed at root cause."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "Hubs Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or partner configuration, and the weekly capability profile rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Capability Profile Build", "body": "Structured by process, material, tolerance and finish, with processes, materials, tolerances, certifications and real capacity stated up front."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which engineering and procurement teams actually need this capability, at what margin."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Job Readiness & Quoting", "body": "Work matched to your machines and materials, priced from real cycle time, accepted only when the date is real."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, partner onboarding and quality requirements, inspection, materials, tooling and shipping under your current agreement modelled together."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit budget from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Production, inspection and on-time shipment of accepted jobs, confirmations, changes and follow-up owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First jobs, repeat jobs and contribution by account, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among engineering and procurement teams", "Competitor ranges, packs and price positions reviewed", "Requirements by process, material, tolerance and finish checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and process, material, tolerance and finish complete per item", "Processes, materials, tolerances, certifications and real capacity stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["The capability profile in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, eligibility or verification respected", "New lines and discontinued items tracked"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]}];

const operationsLists: string[][] = [["Account management — capability profile, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, RFQs or orders answered to a service level", "Samples, documents or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — production, inspection and on-time shipment of accepted jobs", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement engineering and procurement teams actually browse and filter by", "Completeness by process, material, tolerance and finish against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on verified capability, location, certifications, capacity and delivery record", "Margin and availability as trust inputs", "Reviews, velocity or delivery evidence where genuine"], ["Territories, categories and capability stated accurately", "The capability profile refreshed as ranges and rules change", "Competitor tracking across B2B channels"]];

const paidLists: string[][] = [["Real costs first: partner onboarding and quality requirements, inspection, materials, tooling and shipping under your current agreement", "No spend presented as guaranteed distribution or job flow", "Samples and promotions tied to named accounts"], ["Economics of first jobs separated from repeat jobs", "Discount floors agreed before promotions run", "Freight costed by zone and order size"], ["Working capital reserved for stock or materials before payment", "Spend judged on repeat jobs and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — quality escapes, late jobs, capacity overcommitment and document expiry", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Prototype cycles, product launches and production ramp schedules awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean photography per process, material, tolerance and finish", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, delivery or range evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Company video"}];

const journeyLabels = ["Capability vetted", "Job accepted", "Parts produced", "Inspected & shipped"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The capability profile complete and accurate", "Processes, materials, tolerances, certifications and real capacity stated", "Stock, capacity and dates buyers can trust"]}, {"title": "Chosen", "items": ["Margin and fit clear for engineering and procurement teams", "Imagery and data that answer questions", "Enquiries and samples followed up"]}, {"title": "Ordered", "items": ["Minimums and scope a first commitment can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Production, inspection and on-time shipment of accepted jobs on time", "Problems fixed without argument", "Replenishment or repeat work prompted on rhythm"]}];

const campaignTimeline = ["Audit", "Capability", "Quoting", "Production", "Inspection", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "B2B Calendar", "items": ["Prototype cycles, product launches and production ramp schedules planned ahead", "Catalogue, stock or capacity ready before buyers commit", "Capacity checked against likely demand"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts and jobs prioritised by fit and margin", "Outreach, quoting and follow-up with named owners", "Samples and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines and processes deepened first", "New lines entered with evidence", "Exclusives, territories and controls respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First jobs and repeat jobs by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Account, capability profile, pricing, terms, fulfilment and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among engineering and procurement teams, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around prototype cycles, product launches and production ramp schedules, with target accounts and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "The capability profile, data, eligibility and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts and jobs only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Repeat jobs protected first, then adjacent categories or B2B channels."}];

const fitRows = [{"goal": "Set up Hubs correctly", "fit": "Account, capability profile and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and process, material, tolerance and finish fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "Processes, materials, tolerances, certifications and real capacity plain before the first commitment."}, {"goal": "Reach fitted buyers", "fit": "Focus on engineering and procurement teams who can actually buy the capability."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Production, inspection and on-time shipment of accepted jobs, tracked to the buyer."}, {"goal": "Turn tests into repeat jobs", "fit": "Samples and first jobs followed to repeat business."}, {"goal": "Expand B2B beyond Hubs", "fit": "Xometry, Thomasnet and direct engineering sales on one catalogue plan."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "Hubs buyers commit working capital; we work to buying logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing B2B orders or acceptance is selling something else. We say so plainly."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the capability profile long before the pitch."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Prototype cycles, product launches and production ramp schedules tracked, not remembered."}, {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First jobs flatter; repeat jobs and contribution decide."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "Hubs alongside Xometry, Thomasnet and direct engineering sales, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: European CNC Partner", "sub": "Hubs — Protolabs Network, CNC machining", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Capability and document preparation", "challenge": "Strong shop presenting itself like the old open marketplace.", "services": "Capability profile and quality evidence.", "strategy": "Processes, tolerances and certificates matched to the floor.", "result": "A credible partner file for a vetted network.", "metrics": [{"value": "Vetted", "label": "Ready"}, {"value": "Current", "label": "Documents"}, {"value": "Proven", "label": "Tolerances"}]}, {"name": "Illustrative: Industrial 3D Printing Bureau", "sub": "Hubs — 3D printing, regional production", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Capacity and shipping operations", "challenge": "Machine time sold twice, parts damaged in cross-border transit.", "services": "Capacity board, packing and job costing.", "strategy": "Builds scheduled to real machines, packing specified per part.", "result": "Fewer remakes, dates the courier could keep too.", "metrics": [{"value": "Real", "label": "Capacity"}, {"value": "Specified", "label": "Packing"}, {"value": "Costed", "label": "Freight"}]}, {"name": "Illustrative: Sheet Metal and Moulding Shop", "sub": "Hubs — sheet metal and injection moulding", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Quality and IP discipline", "challenge": "Material substitutions and loose design files.", "services": "Traceability, IP control and inspection.", "strategy": "Certificates per batch, named access to customer designs.", "result": "Trust a distant customer could audit.", "metrics": [{"value": "Traced", "label": "Materials"}, {"value": "Controlled", "label": "IP"}, {"value": "Recorded", "label": "Inspection"}]}];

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
    <div className="hbs-card-head">
      <span className="hbs-tile hbs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hbs-list-card">
      <div className="hbs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HubsB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hbs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Hubs B2B Agency</Pill>
              <h1>Hubs Agency for Manufacturers in the Protolabs Network</h1>
              <p className="lead">Hubs, now part of Protolabs as the Protolabs Network, routes custom parts — CNC machining, 3D printing, sheet metal and injection moulding — to vetted manufacturing partners worldwide. It is a screened production network, not a listing site, and a place in it is earned on capability, quality and delivery.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hbs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Hubs audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hbs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hbs-hero-stats">
                {heroStats.map((s) => (
                  <div className="hbs-hero-stat" key={s.label}>
                    <span className="hbs-hero-stat-icon">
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
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Hubs challenges we solve</h2>
            <p className="lead">Hubs rewards a ready capability, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for engineering and procurement teams to arrive uninvited.</p>
          </div>
          <div className="hbs-prob-grid">
            {problems.map((pr) => (
              <article className="hbs-prob-card" key={pr.title}>
                <span className="hbs-tile hbs-tile-orange hbs-tile-lg">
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
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Hubs services</h2>
            <p className="lead">Eight services covering the whole B2B operation. The capability profile and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hbs-services-grid">
            {services.map((sv) => (
              <article className="hbs-service-card" key={sv.num}>
                <p className="hbs-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hbs-closing">Running manufacturing demand elsewhere too? See <Link href="/xometry-b2b-agency/">Xometry</Link>, <Link href="/thomasnet-b2b-agency/">Thomasnet</Link> or <Link href="/platforms/">all 484 platforms we support</Link> — 76 storefronts, 371 consumer marketplaces and 37 B2B platforms.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Hubs account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hbs-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Capability profile, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Engineering and procurement teams validate the process, material, tolerance and finish, margin and terms before committing working capital.</p>
          </div>
          <div className="hbs-ops-grid">
            {catalogCards.map((c) => (
              <article className="hbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hbs-closing">In most B2B accounts we audit, the blockers are data, eligibility and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Hubs visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from verified capability, location, certifications, capacity and delivery record, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hbs-closing">B2B discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Hubs costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means partner onboarding and quality requirements, inspection, materials, tooling and shipping under your current agreement — modelled per line or job, not discovered after the first commitment.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hbs-closing">No agency can buy distribution, acceptance or guaranteed B2B orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="hbs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hbs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hbs-bullets-card">
            <div className="hbs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hbs-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hbs-page hbs-navy">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the platform. You control readiness, terms, your floor price and whether delivery earns the repeat business.</p>
          </div>
          <div className="hbs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hbs-journey-item">
                <h4 className="hbs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hbs-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hbs-conv-grid">
            {conversionCards.map((c) => (
              <article className="hbs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hbs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hbs-closing hbs-closing-navy">A business that chases every account drowns in unprofitable first jobs. Fit and repeat discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Hubs operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock or capacity, quality escapes, late jobs, capacity overcommitment and document expiry, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>B2B seasons &amp; buying cycles</h2>
            <p className="lead">B2B follows prototype cycles, product launches and production ramp schedules. Catalogue, stock or capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="hbs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hbs-timeline-item">
                <h4 className="hbs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hbs-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hbs-ops-grid">
            {campaignCards.map((c) => (
              <article className="hbs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hbs-closing">Buying cycles are won on catalogue, stock and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Hubs growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="hbs-steps-grid">
            {steps.map((st) => (
              <article className="hbs-step-card" key={st.num}>
                <p className="hbs-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hbs-closing">Chasing buyers with an incomplete capability profile is the most common wasted effort on Hubs. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Hubs services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most manufacturing partners need catalogue and repeat discipline, not more listings.</p>
          </div>
          <div className="hbs-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hbs-compare-row${i % 2 === 1 ? " hbs-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Hubs</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hbs-why-grid">
            {whyUs.map((w) => (
              <article className="hbs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Hubs programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="hbs-case-grid">
            {cases.map((c) => (
              <article className="hbs-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hbs-case-sub">{c.sub}</p>
                <Image className="hbs-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hbs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hbs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hbs-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hbs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hbs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hbs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hbs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hbs-case-btns">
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
      <section className="section hbs-page">
        <div className="container">
          <div className="hbs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Hubs FAQs</h2>
            <p className="lead">Eight questions that come up in most Hubs conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hbs-page final-cta-blue hbs-cta">
        <div className="container">
          <h2>Find out whether your capability fits Hubs</h2>
          <p className="lead">Book a Hubs audit. We will review fit and eligibility, the capability profile, processes, materials, tolerances, certifications and real capacity, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hbs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Hubs audit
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
