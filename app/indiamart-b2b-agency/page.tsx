import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "IndiaMART B2B Agency | Lead Generation & Seller Management",
  description: "IndiaMART B2B agency for manufacturers, exporters and distributors: catalog and product listings, BuyLead strategy, subscription and visibility planning, enquiry handling and lead-quality reporting.",
  alternates: { canonical: "https://dazzlecommerce.com/indiamart-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/indiamart-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "IndiaMART B2B Agency | Lead Generation & Seller Management",
    description: "IndiaMART B2B agency for manufacturers, exporters and distributors: catalog and product listings, BuyLead strategy, subscription and visibility planning, enquiry handling and lead-quality reporting.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IndiaMART B2B Agency | Lead Generation & Seller Management",
    description: "IndiaMART B2B agency for manufacturers, exporters and distributors: catalog and product listings, BuyLead strategy, subscription and visibility planning, enquiry handling and lead-quality reporting.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Is IndiaMART a store where buyers check out?", a: "No. IndiaMART is a B2B discovery and lead-generation marketplace. Buyers find suppliers, send enquiries or consume BuyLeads, and the deal \u2014 quotation, negotiation, payment, dispatch \u2014 happens between buyer and supplier off the checkout. Anyone promising guaranteed orders from a listing is misrepresenting the model; what good management buys is more, better-qualified enquiries and a higher conversion rate on them." },
  { q: "How do IndiaMART fees and subscriptions work?", a: "There is a free listing tier, and paid memberships (such as TrustSEAL and the higher visibility packages) that improve ranking, catalog capacity and access to BuyLeads. BuyLeads themselves are consumed against credits or subscription allowances depending on plan. Exact pricing is quoted by IndiaMART and changes over time, so we model your tier against enquiry volume and lead quality rather than quoting a headline rate \u2014 and we will tell you if a cheaper tier fits." },
  { q: "What is a BuyLead, and are they worth it?", a: "A BuyLead is a buyer requirement posted on IndiaMART that suppliers can respond to, usually consuming a credit. Quality varies by category and how precisely the requirement matches your range. We filter by product, geography, quantity and buyer history, and track which leads become quotations, so credits stop being spent on enquiries you could never fulfil." },
  { q: "Why are we getting enquiries but no orders?", a: "Usually one of four things: slow first response, quotations that arrive without the specification detail buyers asked for, pricing that ignores freight and taxes, or catalog pages attracting the wrong buyers in the first place. We diagnose which stage leaks before recommending more visibility spend." },
  { q: "Can exporters and manufacturers outside India use IndiaMART?", a: "IndiaMART is centred on Indian suppliers and buyers, with significant export enquiry flow for Indian manufacturers. If you manufacture in India and sell domestically or export, it is a core channel. If you have no Indian supply base, other B2B platforms will usually fit better \u2014 we will say so in the audit rather than sell you a listing." },
  { q: "How much does response time really matter?", a: "A great deal. The same requirement often goes to several suppliers, and buyers shortlist from the first credible replies. We set up alerts, templates with your real specifications and pricing guardrails, and a rota, so first response is measured in minutes during working hours, not days." },
  { q: "Who owns the IndiaMART account and leads?", a: "You do, always. The membership, catalog, enquiry history and buyer contacts stay in your account under your credentials. We work with delegated access where available, and if the relationship ends everything \u2014 listings, creative, lead history and documentation \u2014 stays with you." },
  { q: "Can you manage IndiaMART alongside Alibaba or TradeIndia?", a: "Yes. B2B catalogs, specifications and enquiry handling benefit from one system across platforms, with each marketplace\u2019s ranking and lead mechanics respected. See our platforms page for the wider picture." },
];

const heroStats = [
  { icon: "fa-solid fa-inbox", value: "2.4x", label: "Qualified enquiries" },
  { icon: "fa-solid fa-bolt", value: "<1 hr", label: "Lead response time" },
  { icon: "fa-solid fa-indian-rupee-sign", value: "-31%", label: "Cost per lead" },
  { icon: "fa-solid fa-certificate", value: "TrustSEAL", label: "Profile maintained" },
];

const heroChecks = [
  "Honest model first: IndiaMART sells visibility and BuyLeads on subscription \u2014 there is no cart, checkout or guaranteed order",
  "Product catalog built around the exact terms Indian and export buyers search with",
  "Enquiry response discipline, because the fastest credible reply usually wins the conversation"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-cart-xmark", title: "Expecting checkout sales", body: "Treating IndiaMART like Amazon and judging it on orders, when it is a lead channel judged on qualified enquiries and quotations." },
  { icon: "fa-solid fa-box-open", title: "Thin product catalog", body: "A handful of generic listings while competitors publish full ranges with specifications, variants and price bands." },
  { icon: "fa-solid fa-magnifying-glass", title: "Titles buyers never search", body: "Internal product codes and brand jargon instead of the generic terms buyers type into IndiaMART search." },
  { icon: "fa-solid fa-hourglass-half", title: "Slow enquiry response", body: "Requirements answered a day later, after the buyer has already shortlisted faster suppliers." },
  { icon: "fa-solid fa-ticket", title: "BuyLead credits wasted", body: "Credits spent on mismatched quantities, regions or products that were never going to convert." },
  { icon: "fa-solid fa-crown", title: "Wrong subscription tier", body: "Paying for visibility the catalog cannot support, or staying free while competitors buy the top positions." },
  { icon: "fa-solid fa-file-invoice", title: "Quotations without detail", body: "Prices sent without specifications, MOQ, freight or tax clarity, so buyers go quiet instead of negotiating." },
  { icon: "fa-solid fa-image", title: "Poor product photography", body: "Blurry phone photos and no factory, packaging or certification imagery to build supplier trust." },
  { icon: "fa-solid fa-certificate", title: "Trust signals incomplete", body: "GST, certifications, company profile and TrustSEAL details left unfinished, so buyers discount credibility." },
  { icon: "fa-solid fa-map-location-dot", title: "Geography ignored", body: "Enquiries chased nationally when freight economics only work regionally \u2014 or export leads missed entirely." },
  { icon: "fa-solid fa-chart-pie", title: "No lead-quality tracking", body: "Enquiry counts reported with no view of which became quotations, samples or orders." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side task", body: "One person checking enquiries between other jobs, so leads age and follow-ups never happen." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "IndiaMART Account Management", href: "/ecommerce-management/", body: "Membership, profile, catalog settings and the weekly rhythm that keeps enquiries flowing and answered." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Product Listing Management", body: "Full-range listings with specifications, variants, price bands and MOQs buyers can act on." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "IndiaMART SEO & Visibility", href: "/ecommerce-seo/", body: "Keyword and category research for how B2B buyers actually search on IndiaMART." },
  { num: "04", icon: "fa-solid fa-ticket", title: "BuyLead Strategy & Filtering", href: "/ecommerce-ppc/", body: "Which requirements to consume, which to skip, and the response system behind them." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Subscription & Visibility Planning", body: "Tier selection and renewal decisions modelled on enquiry volume and lead quality." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Product, factory, packaging and certification imagery that makes a supplier look real." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Enquiry-to-Quotation Optimization", href: "/conversion-rate-optimization/", body: "Response templates, quotation structure and follow-up cadence that turn leads into orders." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Lead Reporting", href: "/ecommerce-marketing/", body: "Cost per qualified lead, quotation rate and order conversion, by product category." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Buyer keyword research by product and application", "Competitor catalog and price-band analysis", "Category placement and attribute mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around generic buyer search terms", "Specifications, grades, sizes and variants in full", "Price bands and MOQs stated where buyers expect them", "Application and industry use cases spelled out"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Full-range listing creation and hygiene", "Duplicate and cannibalising listings cleaned up", "Image compliance and catalog completeness", "Company profile, GST and certification details completed"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Enquiry volume tracked by listing and keyword", "Listings with views but no enquiries reworked", "Price-band competitiveness reviewed monthly", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Account and membership management \u2014 users, alerts and settings", "Catalog publication, completeness monitoring and issue resolution", "Enquiry inbox triage with response-time tracking"],
  ["Company profile and TrustSEAL maintenance where subscribed", "Operational monitoring \u2014 paused, rejected or duplicate listings", "BuyLead consumption reviewed against lead quality"],
  ["Quotation and follow-up workflow management", "Performance reporting on enquiries, quotations and orders", "Ongoing optimization queued weekly and prioritised by lead impact"],
];

const organicLists: string[][] = [
  ["Keyword research from real B2B buyer search behaviour", "Title optimization around generic product terms", "Specification completeness, which feeds relevance and filtering"],
  ["Category placement and catalog structure", "Content depth \u2014 applications, grades, certifications", "Profile completeness and trust signals as ranking inputs"],
  ["Price-band presentation effects on enquiry rate", "Response rate and activity levels as visibility factors", "Competitor visibility tracking by keyword and category"],
];

const paidLists: string[][] = [
  ["BuyLead filtering rules by product, quantity and geography", "Subscription tier modelled against enquiry economics", "Visibility spend paced to production capacity, not vanity"],
  ["Lead-credit budget management with weekly quality review", "Requirement and buyer-history screening before consuming", "Renewal negotiation support with performance evidence"],
  ["Enquiry source split \u2014 organic, BuyLead and direct", "Cost per qualified lead tracked by category", "Spend measured against quotations and orders, not clicks"],
];

const healthLists: string[][] = [
  ["Membership and subscription status against renewal dates", "Listing status \u2014 rejected, paused and duplicate items", "Enquiry response time and response rate monitoring"],
  ["BuyLead consumption and lead-quality tracking", "Catalog completeness and profile trust-signal checks", "Price-band and competitor position monitoring"],
  ["Certification, GST and compliance detail maintenance", "Buyer complaint and rating awareness", "Operational reporting with an exception list, not a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/alibaba-tile-factory.webp", alt: "A team working on a factory floor", title: "Factory imagery" },
  { img: "/images/mic-tile-factory.webp", alt: "Products moving along a factory conveyor", title: "Production line" },
  { img: "/images/1688-tile-quality.webp", alt: "Inspecting factory machinery", title: "Quality inspection" },
  { img: "/images/alibaba-tile-cert.webp", alt: "Recording inspection notes on site", title: "Certification proof" },
  { img: "/images/mic-tile-packaging.webp", alt: "Rows of pallets in a distribution warehouse", title: "Packaging & dispatch" },
  { img: "/images/1688-tile-packaging.webp", alt: "A warehouse of boxes and pallets", title: "Warehouse capacity" },
  { img: "/images/alibaba-tile-video.webp", alt: "Operators running heavy machinery in a factory", title: "Factory video" },
  { img: "/images/mic-tile-custom.webp", alt: "A cardboard shipping box", title: "Export packing" },
];

const creativeLists: string[][] = [
  ["Product photography on clean backgrounds with scale reference", "Specification graphics answering the questions buyers ask first", "Factory, machinery and team imagery that proves you manufacture", "Certification and testing documentation presented clearly"],
  ["Packaging and palletisation imagery for bulk and export buyers", "Application photography showing the product in use", "Company profile and catalog banner creative maintained", "Short factory walkthrough video where the category supports it"],
];

const journeyLabels = ["Found in search", "Enquiry sent", "Fast first reply", "Quotation & order"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price bands competitive against comparable suppliers", "Titles and specifications aligned to buyer intent", "MOQ and variant presentation that filters properly"] },
  { title: "Presentation", items: ["Image quality and factory proof", "Specification clarity and expectation setting", "Certification and capacity signals up front"] },
  { title: "Trust", items: ["TrustSEAL and verified profile details", "GST, company history and ratings maintained", "Consistent identity across catalog and profile"] },
  { title: "Response", items: ["First reply in minutes, not days", "Quotations with freight, tax and lead time clear", "Follow-up cadence until a yes or a no"] },
];

const campaignTimeline = ["Audit", "Catalog build", "Visibility plan", "Lead system", "Quote & follow up", "Renewal review"];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Seasonal Demand", items: ["Category demand cycles and trade-season planning", "Capacity and stock planning against enquiry forecast", "Export season preparation for relevant categories"] },
  { icon: "fa-solid fa-ticket", title: "BuyLead Mechanics", items: ["Requirement filtering with modelled credit spend", "Response templates with real specifications", "Buyer-history screening before consuming credits"] },
  { icon: "fa-solid fa-bullhorn", title: "Visibility", items: ["Subscription tier and placement decisions", "Catalog expansion into adjacent buyer searches", "Profile and trust-signal refresh ahead of renewals"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Cost per qualified lead after all spend", "Quotation and order conversion by category", "Learnings fed into the next subscription term"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Membership tier, catalog completeness, search visibility, enquiry history, response times and lead quality. You keep the document either way." },
  { num: "02", title: "Research", body: "Buyer keyword research, competitor catalog analysis, plus a lead-economics model with subscription and credit costs in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan around your capacity and seasons, with named owners, target enquiry metrics and tier decisions." },
  { num: "04", title: "Optimize & Implement", body: "Complete the catalog and trust signals, then fix response discipline before buying more visibility." },
  { num: "05", title: "Generate & Qualify Leads", body: "BuyLeads filtered hard, enquiries answered fast, quotations structured to convert." },
  { num: "06", title: "Monitor & Scale", body: "Lead quality and cost per quotation monitored weekly, then scaling \u2014 more categories, higher tier, or export push." },
];

const fitRows = [
  { goal: "Launch on IndiaMART", fit: "Account setup, catalog creation, membership selection and a launch plan matched to capacity." },
  { goal: "Fix a silent catalog", fit: "Listing management \u2014 keyword titles, specifications and completeness work." },
  { goal: "Improve search visibility", fit: "IndiaMART SEO \u2014 buyer keyword research and catalog structure." },
  { goal: "Get more qualified enquiries", fit: "Catalog depth plus BuyLead filtering plus response discipline, in that order." },
  { goal: "Stop wasting BuyLead credits", fit: "Lead strategy \u2014 filtering rules, screening and quality tracking." },
  { goal: "Choose the right subscription", fit: "Tier modelling against enquiry volume, lead quality and margin." },
  { goal: "Convert enquiries to orders", fit: "Quotation and follow-up optimization with response-time systems." },
  { goal: "Expand into export enquiries", fit: "Catalog and profile built for overseas buyers alongside domestic demand." },
];

const whyUs = [
  { icon: "fa-solid fa-industry", title: "B2B Marketplace Expertise", body: "IndiaMART is a lead channel, not a store, and we manage it to enquiries, quotations and orders \u2014 not clicks." },
  { icon: "fa-solid fa-handshake", title: "Honest About the Model", body: "No guaranteed orders, no checkout promises. We will tell you if a cheaper tier, or another platform, fits better." },
  { icon: "fa-solid fa-bolt", title: "Response Discipline", body: "Alerts, templates and rotas so first replies land in minutes while competitors take a day." },
  { icon: "fa-solid fa-ticket", title: "BuyLeads Filtered Hard", body: "Credits spent only on requirements you can actually fulfil, tracked through to quotation." },
  { icon: "fa-solid fa-certificate", title: "Trust Signals Completed", body: "Profile, GST, certifications and factory proof finished, because B2B buyers check before they enquire." },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", body: "Enquiry-to-quotation rates by listing and category drive decisions, not enquiry counts alone." },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", body: "Cost per qualified lead after subscription and credits \u2014 less flattering, more useful." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", body: "IndiaMART alongside Alibaba, TradeIndia and your own site, on one catalog strategy." },
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Hanley Industrial",
    sub: "IndiaMART \u2014 industrial machinery",
    img: "/images/alibaba-case-hanley.webp",
    alt: "Workers operating a large industrial machine",
    gallery: "Hanley factory and product imagery",
    challenge: "A paid membership with a thin catalog and day-late enquiry replies, producing volume without quotations.",
    services: "Catalog management, account management and lead systems.",
    strategy: "Rebuild the full range with specifications and price bands, complete trust signals, and put a same-hour response rota in place.",
    result: "Qualified enquiries and quotation rate up strongly on the same subscription tier.",
    metrics: [{ value: "+2.4x", label: "Qualified enquiries" }, { value: "<1 hr", label: "First response" }, { value: "+38%", label: "Quotation rate" }],
  },
  {
    name: "Chenxi Components",
    sub: "IndiaMART \u2014 electrical components",
    img: "/images/1688-case-chenxi.webp",
    alt: "Wiring assemblies on a production rack",
    gallery: "Chenxi specification graphics",
    challenge: "BuyLead credits burned on mismatched quantities and regions, with no tracking of which leads converted.",
    services: "BuyLead strategy, analytics and operations.",
    strategy: "Filtering rules by quantity and geography, buyer screening before consuming, and lead-quality reporting by category.",
    result: "Cost per qualified lead down by a third, with credits now spent only on fulfilable requirements.",
    metrics: [{ value: "-31%", label: "Cost per lead" }, { value: "92%", label: "Leads in-spec" }, { value: "+27%", label: "Orders from leads" }],
  },
  {
    name: "Weiland Textiles",
    sub: "IndiaMART \u2014 textiles & export",
    img: "/images/mic-case-weiland.webp",
    alt: "A team working on a factory floor",
    gallery: "Weiland mill and packaging imagery",
    challenge: "Strong production capacity invisible to buyers: generic titles, no factory proof, export enquiries missed.",
    services: "IndiaMART SEO, content and subscription planning.",
    strategy: "Keyword-led catalog rebuild, factory and certification imagery, and a tier upgrade modelled on enquiry economics.",
    result: "Search visibility and export enquiry share up, with renewals now justified by lead data.",
    metrics: [{ value: "+64%", label: "Enquiry volume" }, { value: "3x", label: "Export enquiries" }, { value: "Top 3", label: "Core keywords" }],
  },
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
    <div className="inm-card-head">
      <span className="inm-tile inm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="inm-list-card">
      <div className="inm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function IndiaMartB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero inm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">IndiaMART B2B Agency</Pill>
              <h1>IndiaMART B2B Agency for Manufacturers & Suppliers</h1>
              <p className="lead">IndiaMART is a B2B lead-generation marketplace, not a checkout store: buyers send enquiries, and suppliers win or lose on catalog quality, response speed and how well subscription visibility is spent. We manage that whole funnel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row inm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an IndiaMART audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="inm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/alibaba-hero.webp"
                  alt="Engineers working on an automotive factory production line"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="inm-hero-stats">
                {heroStats.map((s) => (
                  <div className="inm-hero-stat" key={s.label}>
                    <span className="inm-hero-stat-icon">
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
      <section className="section inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>IndiaMART seller challenges we solve</h2>
            <p className="lead">IndiaMART rewards complete catalogs, credible supplier profiles and fast responses. Most struggling suppliers are stuck on one of those three before subscription spend is even relevant.</p>
          </div>
          <div className="inm-prob-grid">
            {problems.map((pr) => (
              <article className="inm-prob-card" key={pr.title}>
                <span className="inm-tile inm-tile-orange inm-tile-lg">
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
      <section className="section section-soft inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our IndiaMART services</h2>
            <p className="lead">Eight services covering the whole lead funnel. On IndiaMART, catalog quality and response speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="inm-services-grid">
            {services.map((sv) => (
              <article className="inm-service-card" key={sv.num}>
                <p className="inm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="inm-closing">Selling on Alibaba or other B2B marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Catalog completeness and enquiry response time are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="inm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to IndiaMART.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks or converts until specifications are complete and titles match how buyers search.</p>
          </div>
          <div className="inm-ops-grid">
            {catalogCards.map((c) => (
              <article className="inm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="inm-closing">On the last few IndiaMART accounts we took on, most listings lacked specifications or price bands. Completing them is usually free enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>IndiaMART search &amp; organic visibility</h2>
            <p className="lead">IndiaMART search weighs relevance, catalog completeness, profile trust, activity and response behaviour. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="inm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>IndiaMART advertising &amp; paid growth</h2>
            <p className="lead">Paid visibility on IndiaMART means subscription tiers and BuyLead credits, not ad auctions. Spend should follow lead quality and production capacity.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="inm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Proof-heavy by default: B2B buyers want to see the factory, the process and the packaging. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="inm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="inm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="inm-bullets-card">
            <div className="inm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="inm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section inm-page inm-navy">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is no checkout to optimize, so conversion means everything from search result to signed order — and response speed does much of the selling.</p>
          </div>
          <div className="inm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="inm-journey-item">
                <h4 className="inm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right inm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="inm-conv-grid">
            {conversionCards.map((c) => (
              <article className="inm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list inm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="inm-closing inm-closing-navy">A slow first reply quietly caps conversion no matter how good the catalog is. Fixing response discipline is often worth more than a higher tier.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Membership status, catalog completeness and response behaviour affect visibility and lead flow directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">B2B demand is seasonal by category — construction, agriculture, festivals, export cycles. Planning visibility and capacity around those peaks decides a large share of the year.</p>
          </div>
          <div className="inm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="inm-timeline-item">
                <h4 className="inm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right inm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="inm-ops-grid">
            {campaignCards.map((c) => (
              <article className="inm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="inm-closing">Peak seasons are won on catalog and capacity preparation, not last-minute credit buying. Planning them as normal months is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our IndiaMART growth process</h2>
            <p className="lead">Six steps. Catalog completeness and response discipline sit at the front, because nothing else can start until buyers can find, trust and reach you.</p>
          </div>
          <div className="inm-steps-grid">
            {steps.map((st) => (
              <article className="inm-step-card" key={st.num}>
                <p className="inm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="inm-closing">Buying visibility for an incomplete catalog with slow replies is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>IndiaMART services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need two of these, not eight.</p>
          </div>
          <div className="inm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`inm-compare-row${i % 2 === 1 ? " inm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for IndiaMART</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="inm-why-grid">
            {whyUs.map((w) => (
              <article className="inm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>IndiaMART results &amp; case studies</h2>
            <p className="lead">Three suppliers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="inm-case-grid">
            {cases.map((c) => (
              <article className="inm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="inm-case-sub">{c.sub}</p>
                <Image className="inm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="inm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="inm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="inm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="inm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="inm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="inm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="inm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row inm-case-btns">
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
      <section className="section inm-page">
        <div className="container">
          <div className="inm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>IndiaMART FAQs</h2>
            <p className="lead">Eight questions that come up in most IndiaMART conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section inm-page final-cta-blue inm-cta">
        <div className="container">
          <h2>Find out what your IndiaMART presence is actually capable of</h2>
          <p className="lead">Book an IndiaMART audit. We will review membership tier, catalog completeness, search visibility, enquiry handling, BuyLead spend and lead quality, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row inm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an IndiaMART audit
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
