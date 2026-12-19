import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Taiwantrade Agency | TAITRA Listings for Taiwan Makers",
  description: "Sell through Taiwantrade enquiries: TAITRA profiles for Taiwan electronics, machinery and component makers, with technical listings and lead screening.",
  alternates: { canonical: "https://dazzlecommerce.com/taiwantrade-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/taiwantrade-b2b-agency/", siteName: "Dazzle Commerce",
    title: "Taiwantrade Agency | TAITRA Listings for Taiwan Makers", description: "Sell through Taiwantrade enquiries: TAITRA profiles for Taiwan electronics, machinery and component makers, with technical listings and lead screening.",
  },
  twitter: {
    card: "summary_large_image", title: "Taiwantrade Agency | TAITRA Listings for Taiwan Makers", description: "Sell through Taiwantrade enquiries: TAITRA profiles for Taiwan electronics, machinery and component makers, with technical listings and lead screening.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "How do I sell on Taiwantrade?", "a": "Register an eligible Taiwan company with TAITRA, complete the supplier profile, publish products with the specifications engineers filter by, then work the enquiries. Taiwantrade is a sourcing portal, not a shop: there is no platform checkout, so RFQs, samples or demos, contracts, payment and export shipping are agreed directly with the buyer."}, {"q": "How do I list on Taiwantrade if our range is technical?", "a": "Model by model, in text. A machine tool needs travel, spindle and control; a board needs form factor, processor and I/O; a part needs fitment and standard. We turn Chinese datasheets and brochure scans into English listings a purchasing engineer can compare without emailing you for basics."}, {"q": "Who is eligible for Taiwantrade?", "a": "TAITRA built the portal to promote Taiwan exports, so it is for properly registered Taiwan companies, verified under its current rules. If you are not a Taiwan supplier, we will say so and point you to a portal that fits rather than dress up an application that should not be made."}, {"q": "What are Taiwantrade fees and membership costs in general?", "a": "Basic presence for eligible Taiwan firms has generally been accessible, with paid membership tiers, promotional placements and wider TAITRA programmes or trade-show participation priced under current terms. The larger costs are usually yours: English technical content, datasheets, samples, certification and show travel. We check the current package before recommending any upgrade."}, {"q": "Will TAITRA's name close deals for us?", "a": "It helps a buyer believe you are a real Taiwan maker rather than an anonymous trader — no small thing. It does not inspect your shipment, guarantee payment or replace a distributor agreement. Quality, support and terms still close the deal."}, {"q": "Which Taiwan industries fit best?", "a": "The island's strengths: semiconductors and electronics, ICT and embedded systems, machine tools and automation, auto parts, fasteners and hardware, bicycles and components, medical devices and precision manufacturing. Buyers come looking for engineering and reliability, not simply the cheapest quote."}, {"q": "How do we handle distributor and exclusivity requests?", "a": "Slowly, and with questions. Territory, existing lines, service capability, stocking commitment and annual targets come before any exclusivity talk. We screen these separately from end-user RFQs so a spare-parts enquiry and a country-rights request never get the same reply."}, {"q": "Can you guarantee enquiries or orders?", "a": "No. Industrial buying cycles are long and specification-led. We can make you findable and credible, answer fast in good English, and report qualified RFQs, demos and quotations — not page views dressed up as pipeline."}];

const heroStats = [{"icon": "fa-solid fa-location-dot", "value": "Taiwan", "label": "TAITRA export-promotion portal"}, {"icon": "fa-solid fa-industry", "value": "Precision", "label": "Chips, machine tools, components"}, {"icon": "fa-solid fa-envelope-open-text", "value": "RFQs", "label": "Sourcing enquiries, no checkout"}, {"icon": "fa-solid fa-id-card", "value": "TW companies", "label": "Registered Taiwan suppliers only"}];

const heroChecks = ["For Taiwan makers selling engineering — Hsinchu electronics, Taichung machine tools, Tainan components — not a generic directory blast", "Datasheets turned into searchable English specifications, because portal search cannot read a brochure scan", "Distributors, OEMs and end users screened differently, with exclusivity never given away in a first reply"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Specifications trapped in scans", "body": "Travel, tolerance and I/O invisible to portal search."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Machine-translated English", "body": "Copy no purchasing engineer would trust with a line stoppage."}, {"icon": "fa-solid fa-certificate", "title": "Eligibility checked last", "body": "Content planned before TAITRA's company rules are read."}, {"icon": "fa-solid fa-gavel", "title": "Expired approvals on display", "body": "CE or UL marks shown past validity or outside scope."}, {"icon": "fa-solid fa-dollar-sign", "title": "OEM and ODM hand-waving", "body": "Customisation claimed with no NRE, MOQ or lead time."}, {"icon": "fa-solid fa-clock", "title": "Minimums and lead times absent", "body": "Buyers cannot tell a stock item from a built-to-order one."}, {"icon": "fa-solid fa-file-invoice", "title": "Exclusivity asked, exclusivity implied", "body": "Territory rights discussed before the requester is vetted."}, {"icon": "fa-solid fa-truck-fast", "title": "Engineering hours burned on spam", "body": "Every message quoted as if it were a real RFQ."}, {"icon": "fa-solid fa-shield-halved", "title": "Fitment and compatibility missing", "body": "Parts listed without the vehicles, boards or standards they suit."}, {"icon": "fa-solid fa-box-open", "title": "Support and spares unmentioned", "body": "A machine sold with no word on service, training or parts."}, {"icon": "fa-solid fa-chart-pie", "title": "Shows and portal in separate silos", "body": "COMPUTEX or TIMTOS contacts never meeting portal RFQs."}, {"icon": "fa-solid fa-handshake", "title": "Discontinued models still live", "body": "Buyers enquiring about kit you stopped making years ago."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "Taiwantrade Account Management", "href": "/ecommerce-management/", "body": "TAITRA registration, verification, membership settings and steady upkeep of profile, catalogue and RFQ inbox."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Technical Catalogue And Listings", "body": "Models published with specifications, standards, options, MOQs and downloadable datasheets in buyer-grade English."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Market & Competitor Research", "href": "/ecommerce-seo/", "body": "Where your machines, boards or components are bought, against which Korean, Japanese or mainland rivals, at what spec."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "RFQ Triage & Distributor Screening", "body": "End users, OEMs and would-be agents separated, vetted and answered at the depth each deserves."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Export Pricing & Terms", "body": "Ex-works to landed cost, NRE and tooling, warranty, spares, credit and membership spend modelled before quoting."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Datasheets, Video & Imagery", "href": "/ecommerce-creative-content/", "body": "Clean product shots, factory and test-bench video, and datasheets an engineer can file."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Build, Test & Export Operations", "body": "Production slots, FAT or testing, crating and shipment from Taiwan tracked to the buyer's dock."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Pipeline Reporting & Expansion", "href": "/ecommerce-marketing/", "body": "Qualified RFQs by country and sector, then adjacent routes such as Global Sources or EC21."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Engineering Research", "items": ["The specifications buyers in your sector filter by first", "Rival models benchmarked on performance, not slogans", "Standards required in each target market confirmed"]}, {"icon": "fa-solid fa-align-left", "title": "Technical Content", "items": ["Model, key parameters and options in plain searchable text", "MOQ, lead time, warranty and spares policy stated", "Certifications current, scoped and downloadable", "English reviewed by someone who knows the product"]}, {"icon": "fa-solid fa-sitemap", "title": "Range Architecture", "items": ["Families and models organised the way buyers specify", "Compatibility and fitment cross-referenced", "Stock, built-to-order and OEM lines clearly separated", "Retired models archived, successors pointed to"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Catalogue Maintenance", "items": ["Rejected or thin listings rebuilt with real data", "Enquiry quality reviewed model by model", "Slow lines demoted, proven platforms deepened", "Datasheet revisions kept in step with production"]}];

const operationsLists: string[][] = [["Company profile and TAITRA verification kept accurate", "Catalogue and datasheet revisions published promptly", "Competitor models and prices monitored"], ["RFQs acknowledged fast, qualified before engineering time is spent", "Sample, demo and quotation requests tracked to an outcome", "Spam and copycat requests filtered from the sales queue"], ["Production, testing and crating milestones chased", "Payment, letter-of-credit and credit follow-up", "Weekly pipeline by country, sector and stage"]];

const organicLists: string[][] = [["Portal categories and terms engineers actually type", "Parameters in text fields, not only in PDFs", "Model numbers consistent across portal, site and datasheet"], ["Discovery from Taiwantrade search and TAITRA promotion", "Verified Taiwan company status as a trust signal", "Test, metrology and cleanroom evidence where real"], ["Factory locations and capabilities stated precisely", "New platforms launched alongside show appearances", "Rivals tracked across your export channels"]];

const paidLists: string[][] = [["Membership tier, promotions, content, samples and shows costed together", "Upgrades recommended only against enquiry evidence", "Demo units reserved for vetted buyers"], ["First machine versus repeat and spares economics separated", "Distributor margins and discount floors set in advance", "Freight and crating costed by destination"], ["Working capital planned around build-to-order cycles", "Spend judged on qualified RFQs and quotations", "Renewal reviewed against pipeline, never traffic"]];

const healthLists: string[][] = [["Verification and certification expiry monitored", "Thin, duplicate or rejected listings flagged", "RFQ, sample and quotation deadlines tracked"], ["Unvetted agents and price-fishers screened out", "Credit, warranty and dispute exposure watched", "Rival specifications and pricing noted"], ["Safety, EMC and sector approvals kept in scope", "Show dates and model-launch windows diarised", "Short exception reports with owners and dates"]];

const creativeLists: string[][] = [["Product photography that shows machining and finish", "Detail shots of controls, connectors and nameplates", "Factory, assembly and test-bench imagery", "Certificates and test reports legible and current"], ["Datasheets, manuals and spares lists organised by model", "Capability and capacity evidence without exaggeration", "Demo and sample units tracked by serial number", "Versioned English asset library your team controls"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Assembly & production"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Model photography"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Approvals & test reports"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Metrology & inspection"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Engineering capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Export demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Crating & export packing"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory and demo video"}];

const journeyLabels = ["Specification matched", "RFQ qualified", "Sample or demo", "Installed & supported"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Specified", "items": ["Parameters complete enough to shortlist from", "Standards and approvals in scope", "MOQ and lead time without asking"]}, {"title": "Trusted", "items": ["Verified Taiwan maker, real factory evidence", "Warranty, spares and training explained", "English answers from people who know the kit"]}, {"title": "Ordered", "items": ["Landed cost and payment terms clear", "Acceptance testing agreed up front", "Distributor rights earned, not gifted"]}, {"title": "Kept", "items": ["Spares and support that arrive", "Upgrades and successors communicated early", "Repeat and adjacent lines proposed on merit"]}];

const campaignTimeline = ["Roadmap", "Listings", "Shows", "Demos", "Delivery", "Support"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "Industrial Calendar", "items": ["COMPUTEX, TIMTOS, Taipei Cycle and sector shows planned ahead", "Listings live before buyers arrange meetings", "Build slots checked against likely orders"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["RFQs prioritised by fit, country and timeline", "Demos and samples allocated to vetted buyers", "Quotations followed up on an agreed cadence"]}, {"icon": "fa-solid fa-bullhorn", "title": "Platform Focus", "items": ["Proven models led with, successors introduced clearly", "OEM offers aimed at brands, not end users", "Territories and existing agents respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Show Review", "items": ["Qualified RFQs, demos and orders by market", "Contribution after membership, shows and samples", "Specification gaps fed back to product planning"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Eligibility & Audit", "body": "Taiwan registration, TAITRA standing, current listings and enquiry history. You keep the findings either way."}, {"num": "02", "title": "Sector Research", "body": "Target countries, rival models and the specifications that decide shortlists in your industry."}, {"num": "03", "title": "Export Plan", "body": "A year mapped to shows, launches and industrial buying cycles, with owners for content and follow-up."}, {"num": "04", "title": "Technical Build", "body": "Profile, model listings, datasheets and approvals published in English buyers can specify from."}, {"num": "05", "title": "Work The RFQs", "body": "Vetted enquiries, protected engineering time, demos and quotations followed to a decision."}, {"num": "06", "title": "Deliver & Support", "body": "Testing, shipment, spares and service first; then new markets or adjacent portals."}];

const fitRows = [{"goal": "Register with TAITRA correctly", "fit": "Eligibility, verification and profile in your Taiwan company's legal name."}, {"goal": "Make engineers find you", "fit": "Specifications in searchable English, model by model."}, {"goal": "Protect engineering time", "fit": "RFQs qualified before anyone designs or quotes anything."}, {"goal": "Appoint distributors safely", "fit": "Territory, service and stocking vetted before rights are discussed."}, {"goal": "Sell support, not just kit", "fit": "Warranty, spares and training stated as part of the offer."}, {"goal": "Quote exports safely", "fit": "NRE, crating, freight, credit and warranty inside the price."}, {"goal": "Ship without surprises", "fit": "Testing, packing and documents tracked to the buyer's dock."}, {"goal": "Expand beyond Taiwantrade", "fit": "Global Sources, EC21 and direct wholesale on one catalogue — part of the 484 platforms we support (76 storefronts, 371 consumer marketplaces and 37 B2B)."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "Engineering First", "body": "We write for purchasing engineers, not consumers scrolling a feed."}, {"icon": "fa-solid fa-handshake", "title": "No Invented Pipeline", "body": "Qualified RFQs reported separately from views and spam."}, {"icon": "fa-solid fa-filter", "title": "Vetting Before Quoting", "body": "Agents, OEMs and end users screened on different criteria."}, {"icon": "fa-solid fa-file-invoice", "title": "Datasheet Discipline", "body": "Revisions, approvals and model numbers kept consistent."}, {"icon": "fa-solid fa-calculator", "title": "Landed-Cost Thinking", "body": "Crating, freight, warranty and spares in every quotation."}, {"icon": "fa-solid fa-calendar-days", "title": "Show-Aware Timing", "body": "Listings and demos ready for Taipei's show calendar."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Company, Your Leads", "body": "TAITRA account and correspondence stay in your name."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Portal, One Catalogue", "body": "Taiwantrade beside Global Sources and direct export sales."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: Taichung Machine Tool Maker", "sub": "Taiwantrade — machining centres, distributors and factories", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Specifications made searchable", "challenge": "Machines listed as brochure scans; travel, spindle and control invisible to search.", "services": "Model listings, English datasheets and agent screening.", "strategy": "Working envelope, options, accuracy and service terms stated per model.", "result": "RFQs arrived from buyers who had already matched a machine to a job.", "metrics": [{"value": "By model", "label": "Specs"}, {"value": "Vetted", "label": "Agents"}, {"value": "Stated", "label": "Service"}]}, {"name": "Illustrative: Embedded Board Supplier", "sub": "Taiwantrade — industrial computing, OEMs and integrators", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Platform catalogue rebuild", "challenge": "Boards named by internal code, lifecycle and I/O nowhere to be seen.", "services": "Technical content, lifecycle policy and OEM triage.", "strategy": "Form factor, processor, I/O, temperature range and longevity published.", "result": "Integrators could shortlist a platform without a fortnight of emails.", "metrics": [{"value": "Clear", "label": "Lifecycle"}, {"value": "Full", "label": "I/O data"}, {"value": "Qualified", "label": "OEMs"}]}, {"name": "Illustrative: Bicycle Component Brand", "sub": "Taiwantrade — drivetrain and components, brands and distributors", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Show and portal alignment", "challenge": "Taipei Cycle contacts in one file, portal RFQs in another, OEM terms absent.", "services": "OEM minimums, current range and one pipeline.", "strategy": "New model year live before the show; custom finishes and MOQs plain.", "result": "Brands and distributors each got answers on the terms they needed.", "metrics": [{"value": "Plain", "label": "OEM terms"}, {"value": "One", "label": "Pipeline"}, {"value": "Current", "label": "Model year"}]}];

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
              <h1>Taiwantrade Agency for Taiwan Makers Who Sell on Specification, Not Slogans</h1>
              <p className="lead">Taiwantrade is TAITRA's official sourcing portal for Taiwan exports — the place buyers look for semiconductors and electronics, machine tools, auto parts, fasteners, bicycles and precision components made on the island. We turn datasheets into findable English listings and screen the RFQs that follow. It generates enquiries, not checkout orders, and it is for eligible Taiwan companies.</p>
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
            <h2>Why good Taiwan factories get poor Taiwantrade enquiries</h2>
            <p className="lead">The factory is rarely the problem. Scanned specifications, shaky English, expired approvals and unvetted agents are what waste a good maker's time.</p>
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
            <h2>Services for TAITRA portal suppliers</h2>
            <p className="lead">Eight services covering registration to supported install, with technical content and RFQ vetting at the centre.</p>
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
          <p className="twt-closing">Running other export portals too? See <Link href="/global-sources-b2b-agency/">Global Sources</Link>, <Link href="/ec21-b2b-agency/">EC21</Link> or <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>RFQ management that protects engineering time</h2>
            <p className="lead">Every unqualified quotation costs engineering hours. Acknowledge fast, qualify hard, then quote the buyers who can actually buy.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="twt-closing">The operating discipline mirrors our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to RFQs and build slots.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Technical listings engineers can specify from</h2>
            <p className="lead">A purchasing engineer shortlists on parameters, standards and lifecycle. Give those in text and you are in the comparison; hide them in a scan and you are not.</p>
          </div>
          <div className="twt-ops-grid">
            {catalogCards.map((c) => (
              <article className="twt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="twt-closing">In our Taiwan audits the gap is almost never machining or design. It is English data, approvals and terms.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Visibility in Taiwantrade search</h2>
            <p className="lead">TAITRA's name gets you considered. Complete specifications, current approvals and consistent model numbers get you shortlisted.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="twt-closing">Portal search and Google reward different things; our web method sits on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Membership, shows and export economics</h2>
            <p className="lead">Membership is the small line. Samples, demos, shows, crating and warranty are where export margin is won or lost.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="twt-closing">No agency can buy a distributor network. Where paid media does apply, see our <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Datasheets, demos and factory evidence</h2>
            <p className="lead">Buyers of capital kit and components want proof of process. Eight asset types, from metrology to crating.</p>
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
          <p className="twt-closing">Photography, video and datasheet process: our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section twt-page twt-navy">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From specification match to supported install</h2>
            <p className="lead">You do not control a buyer's capex committee. You control specification clarity, support terms and whether the first machine earns the second.</p>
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
          <p className="twt-closing twt-closing-navy">A factory that quotes everything quotes nothing well. Vet first, engineer second.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Approvals, credit and catalogue health</h2>
            <p className="lead">Certification expiry, agent risk, credit exposure and stale models — monitored quietly, reported briefly.</p>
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
            <h2>Shows, launches and industrial cycles</h2>
            <p className="lead">Industrial demand follows shows, model years and investment cycles, not retail seasons. Plan listings and demos around them.</p>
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
          <p className="twt-closing">Shows reward the makers whose listings were live before buyers packed a bag.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Taiwantrade process</h2>
            <p className="lead">Six steps, starting with Taiwan eligibility and ending with support — because spares sell the next machine.</p>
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
          <p className="twt-closing">Specification clarity beats promotional noise in industrial sourcing, every time.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section twt-page">
        <div className="container">
          <div className="twt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Matched to your export goal</h2>
            <p className="lead">Whether you need distributors, OEMs or end users changes everything about the listing. Start there.</p>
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
            <h2>Why Taiwan makers work with us</h2>
            <p className="lead">Eight reasons grounded in engineering sales, none of them a guarantee of orders.</p>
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
            <h2>Illustrative Taiwantrade programmes</h2>
            <p className="lead">Three illustrative programmes with no invented clients or statistics — just the work and what it changed.</p>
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
            <h2>Taiwantrade questions, answered plainly</h2>
            <p className="lead">How to list, what membership costs, who is eligible and how to handle agents. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section twt-page final-cta-blue twt-cta">
        <div className="container">
          <h2>Find out if Taiwantrade fits your factory</h2>
          <p className="lead">Book a Taiwantrade audit. We will review TAITRA eligibility, technical listings, approvals, RFQ quality and export terms, then tell you the two fixes worth doing first — whether or not you hire us.</p>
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
