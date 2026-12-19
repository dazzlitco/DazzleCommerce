import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Global Sources B2B Agency | Supplier Lead Generation",
  description: "Global Sources B2B agency for manufacturers and exporters: verified supplier profile and product catalog, sourcing enquiry strategy, subscription and trade-show visibility planning, and lead-quality reporting.",
  alternates: { canonical: "https://dazzlecommerce.com/global-sources-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/global-sources-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Global Sources B2B Agency | Supplier Lead Generation",
    description: "Global Sources B2B agency for manufacturers and exporters: verified supplier profile and product catalog, sourcing enquiry strategy, subscription and trade-show visibility planning, and lead-quality reporting.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Sources B2B Agency | Supplier Lead Generation",
    description: "Global Sources B2B agency for manufacturers and exporters: verified supplier profile and product catalog, sourcing enquiry strategy, subscription and trade-show visibility planning, and lead-quality reporting.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Is Global Sources a store where buyers check out?", a: "No. Global Sources is a B2B sourcing and lead-generation platform, historically centred on verified suppliers in China and wider Asia, with online catalogs, sourcing enquiries, trade shows and matching services. Buyers shortlist suppliers and negotiate directly; quotation, samples, payment and shipping happen between buyer and supplier. Anyone guaranteeing orders from a listing is misrepresenting the model — good management buys more, better-qualified enquiries and a higher conversion rate on them." },
  { q: "How do Global Sources fees and subscriptions work?", a: "Suppliers generally pay for membership and marketing packages that determine catalog capacity, search placement and access to buyer enquiries and trade-show or online sourcing events. Exact pricing is quoted by Global Sources and varies by package and category, so we model the tier against enquiry volume and lead quality rather than quoting a headline rate — and we will tell you if a smaller package fits." },
  { q: "How is Global Sources different from Alibaba?", a: "Both connect international buyers with Asian suppliers, but Global Sources has long positioned around verified suppliers, curated categories, trade shows and editorial sourcing content, with strength in electronics and consumer products. The right choice depends on your category and buyer type; many exporters run both with one catalog system and platform-specific ranking work." },
  { q: "Why are we getting enquiries but no orders?", a: "Usually one of four things: slow first response across time zones, quotations missing specifications, MOQ or lead-time clarity, pricing that ignores freight and duties, or catalog pages attracting buyers whose volumes you cannot serve. We diagnose which stage leaks before recommending more visibility spend." },
  { q: "What does supplier verification actually involve?", a: "Global Sources has historically emphasised verified supplier status, with business registration and capability checks depending on package. Verification helps trust but does not replace a complete catalog, factory proof and fast, precise replies — buyers still compare you against every other verified supplier in the category." },
  { q: "How much does response time matter with overseas buyers?", a: "A great deal. The same sourcing requirement often reaches several suppliers, and buyers shortlist from the first credible replies, often within one working day across time zones. We set up alerts, specification-ready templates and a rota so first response lands while the buyer is still comparing." },
  { q: "Who owns the Global Sources account and leads?", a: "You do, always. The membership, catalog, enquiry history and buyer contacts stay in your account under your credentials. We work with the access you grant, and if the relationship ends everything — listings, creative, lead history and documentation — stays with you." },
  { q: "Can you manage Global Sources alongside Alibaba and trade shows?", a: "Yes. B2B catalogs, specifications and enquiry handling benefit from one system across platforms and events, with each channel’s ranking and lead mechanics respected. See our platforms page for the wider picture." },
];

const heroStats = [
  { icon: "fa-solid fa-inbox", value: "2.2x", label: "Qualified enquiries" },
  { icon: "fa-solid fa-bolt", value: "<12 hr", label: "Lead response time" },
  { icon: "fa-solid fa-dollar-sign", value: "-28%", label: "Cost per lead" },
  { icon: "fa-solid fa-certificate", value: "Verified", label: "Profile maintained" },
];

const heroChecks = [
  "Honest model first: Global Sources sells supplier visibility and sourcing enquiries on subscription — there is no cart, checkout or guaranteed order",
  "Product catalog built around the exact terms international buyers search with",
  "Enquiry response discipline across time zones, because the fastest credible reply usually wins the conversation",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-cart-xmark", title: "Expecting checkout sales", body: "Treating Global Sources like a retail marketplace and judging it on orders, when it is a lead channel judged on qualified enquiries and quotations." },
  { icon: "fa-solid fa-box-open", title: "Thin product catalog", body: "A handful of generic listings while competitors publish full ranges with specifications, variants and MOQs." },
  { icon: "fa-solid fa-magnifying-glass", title: "Titles buyers never search", body: "Internal model codes instead of the generic product terms buyers type into sourcing search." },
  { icon: "fa-solid fa-hourglass-half", title: "Slow enquiry response", body: "Requirements answered days later, after the buyer has shortlisted faster suppliers in another time zone." },
  { icon: "fa-solid fa-crown", title: "Wrong subscription package", body: "Paying for visibility the catalog cannot support, or staying basic while competitors buy the top positions." },
  { icon: "fa-solid fa-file-invoice", title: "Quotations without detail", body: "Prices sent without specifications, MOQ, lead time or freight clarity, so buyers go quiet instead of negotiating." },
  { icon: "fa-solid fa-image", title: "Poor product photography", body: "Blurry factory snapshots and no packaging, certification or quality-control imagery to build supplier trust." },
  { icon: "fa-solid fa-certificate", title: "Verification left incomplete", body: "Company profile, certifications and capability details unfinished, so buyers discount credibility." },
  { icon: "fa-solid fa-map-location-dot", title: "Export markets ignored", body: "Enquiries chased everywhere when freight, compliance or MOQ economics only work in certain regions." },
  { icon: "fa-solid fa-language", title: "Catalog English that misleads", body: "Translated specifications with errors that make a capable factory look careless." },
  { icon: "fa-solid fa-chart-pie", title: "No lead-quality tracking", body: "Enquiry counts reported with no view of which became samples, quotations or orders." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side task", body: "One person checking enquiries between other jobs, so leads age and follow-ups never happen." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Global Sources Account Management", href: "/ecommerce-management/", body: "Membership, verified profile, catalog settings and the weekly rhythm that keeps enquiries flowing and answered." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Product Listing Management", body: "Full-range listings with specifications, variants, MOQs and lead times buyers can act on." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Global Sources SEO & Visibility", href: "/ecommerce-seo/", body: "Keyword and category research for how international buyers actually search." },
  { num: "04", icon: "fa-solid fa-inbox", title: "Sourcing Enquiry Strategy", href: "/ecommerce-ppc/", body: "Which enquiries to prioritise, how to qualify them, and the response system behind them." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Subscription & Trade-Show Planning", body: "Package and event decisions modelled on enquiry volume and lead quality." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Product, factory, packaging and certification imagery that makes a supplier look real." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Enquiry-to-Quotation Optimization", href: "/conversion-rate-optimization/", body: "Response templates, quotation structure and follow-up cadence that turn leads into orders." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Lead Reporting", href: "/ecommerce-marketing/", body: "Cost per qualified lead, quotation rate and order conversion, by product category." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Buyer keyword research by product and application", "Competitor catalog and MOQ analysis", "Category placement and attribute mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around generic buyer search terms", "Specifications, materials, sizes and variants in full", "MOQs and lead times stated where buyers expect them", "Certifications and target-market compliance spelled out"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Full-range listing creation and hygiene", "Duplicate and cannibalising listings cleaned up", "Image compliance and catalog completeness", "Company profile and verification details completed"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Enquiry volume tracked by listing and keyword", "Listings with views but no enquiries reworked", "MOQ and price competitiveness reviewed monthly", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [["Account and membership management — users, alerts and settings", "Catalog publication, completeness monitoring and issue resolution", "Enquiry inbox triage with response-time tracking"], ["Verified supplier profile maintenance", "Operational monitoring — paused, rejected or duplicate listings", "Sourcing-event and trade-show lead follow-up"], ["Quotation and sample workflow management", "Performance reporting on enquiries, quotations and orders", "Ongoing optimization queued weekly, prioritised by lead impact"]];

const organicLists: string[][] = [["Keyword research from real buyer search behaviour", "Title optimization around generic product terms", "Specification completeness, which feeds relevance and filtering"], ["Category placement and catalog structure", "Content depth — applications, certifications, capacity", "Verified profile and trust signals as ranking inputs"], ["MOQ and lead-time presentation effects on enquiry rate", "Response rate and activity levels as visibility factors", "Competitor visibility tracking by keyword and category"]];

const paidLists: string[][] = [["Subscription package modelled against enquiry economics", "Visibility spend paced to production capacity, not vanity", "Trade-show and online sourcing event selection"], ["Enquiry prioritisation by volume, region and buyer history", "Renewal negotiation support with performance evidence", "Catalog expansion into adjacent buyer searches"], ["Enquiry source split — organic, package and event leads", "Cost per qualified lead tracked by category", "Spend measured against quotations and orders, not clicks"]];

const healthLists: string[][] = [["Membership and package status against renewal dates", "Listing status — rejected, paused and duplicate items", "Enquiry response time and response rate monitoring"], ["Lead quality and sample-request tracking", "Catalog completeness and verification checks", "MOQ, lead-time and competitor position monitoring"], ["Certification and compliance detail maintenance", "Buyer complaint and rating awareness", "Operational reporting with an exception list, not a data dump"]];

const creativeLists: string[][] = [["Product photography on clean backgrounds with scale reference", "Specification graphics answering the questions buyers ask first", "Factory, machinery and team imagery that proves you manufacture", "Certification and testing documentation presented clearly"], ["Packaging and palletisation imagery for export buyers", "Application photography showing the product in use", "Company profile and catalog banner creative maintained", "Short factory walkthrough video where the category supports it"]];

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

const journeyLabels = ["Found in search", "Enquiry sent", "Fast first reply", "Quotation & order"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["MOQs competitive against comparable suppliers", "Titles and specifications aligned to buyer intent", "Variant and customisation presentation that filters properly"] },
  { title: "Presentation", items: ["Image quality and factory proof", "Specification clarity and expectation setting", "Certification and capacity signals up front"] },
  { title: "Trust", items: ["Verified profile details maintained", "Company history, audits and ratings kept current", "Consistent identity across catalog and profile"] },
  { title: "Response", items: ["First reply within one working day, usually faster", "Quotations with freight, lead time and terms clear", "Follow-up cadence until a yes or a no"] },
];

const campaignTimeline = ["Audit", "Catalog build", "Visibility plan", "Lead system", "Quote & follow up", "Renewal review"];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Sourcing Seasons", items: ["Category demand cycles and trade-show calendar planning", "Capacity planning against enquiry forecast", "Peak-season preparation for relevant categories"] },
  { icon: "fa-solid fa-inbox", title: "Enquiry Mechanics", items: ["Requirement qualification with modelled package spend", "Response templates with real specifications", "Buyer-history screening before investing sales time"] },
  { icon: "fa-solid fa-bullhorn", title: "Visibility", items: ["Subscription package and placement decisions", "Catalog expansion into adjacent buyer searches", "Profile and trust-signal refresh ahead of renewals and shows"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Cost per qualified lead after all spend", "Quotation and order conversion by category", "Learnings fed into the next subscription term"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Package tier, catalog completeness, search visibility, enquiry history, response times and lead quality. You keep the document either way." },
  { num: "02", title: "Research", body: "Buyer keyword research, competitor catalog analysis, plus a lead-economics model with subscription and event costs in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan around your capacity and sourcing seasons, with named owners, target enquiry metrics and package decisions." },
  { num: "04", title: "Optimize & Implement", body: "Complete the catalog and trust signals, then fix response discipline before buying more visibility." },
  { num: "05", title: "Generate & Qualify Leads", body: "Enquiries qualified hard, answered fast, and quotations structured to convert." },
  { num: "06", title: "Monitor & Scale", body: "Lead quality and cost per quotation monitored weekly, then scaling — more categories, a higher package, or new export markets." },
];

const fitRows = [
  { goal: "Launch on Global Sources", fit: "Account setup, catalog creation, package selection and a launch plan matched to capacity." },
  { goal: "Fix a silent catalog", fit: "Listing management — keyword titles, specifications and completeness work." },
  { goal: "Improve search visibility", fit: "Global Sources SEO — buyer keyword research and catalog structure." },
  { goal: "Get more qualified enquiries", fit: "Catalog depth plus enquiry qualification plus response discipline, in that order." },
  { goal: "Choose the right package", fit: "Tier modelling against enquiry volume, lead quality and margin." },
  { goal: "Convert enquiries to orders", fit: "Quotation and follow-up optimization with response-time systems." },
  { goal: "Make trade shows pay", fit: "Event selection, catalog alignment and disciplined lead follow-up." },
  { goal: "Expand into new export markets", fit: "Catalog and profile built for target-region buyers and compliance." },
];

const whyUs = [
  { icon: "fa-solid fa-industry", title: "B2B Marketplace Expertise", body: "Global Sources is a lead channel, not a store, and we manage it to enquiries, quotations and orders — not clicks." },
  { icon: "fa-solid fa-handshake", title: "Honest About the Model", body: "No guaranteed orders, no checkout promises. We will tell you if a smaller package, or another platform, fits better." },
  { icon: "fa-solid fa-bolt", title: "Response Discipline", body: "Alerts, templates and rotas so first replies land within a working day while competitors take a week." },
  { icon: "fa-solid fa-certificate", title: "Trust Signals Completed", body: "Verified profile, certifications and factory proof finished, because overseas buyers check before they enquire." },
  { icon: "fa-solid fa-globe", title: "Export-Market Thinking", body: "MOQ, freight and compliance planned by target region, not one catalog for the whole world." },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", body: "Enquiry-to-quotation rates by listing and category drive decisions, not enquiry counts alone." },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", body: "Cost per qualified lead after subscription and events — less flattering, more useful." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", body: "Global Sources alongside Alibaba, Made-in-China and your own site, on one catalog strategy." },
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
    name: "Solmara Industrial",
    sub: "Global Sources — metal components",
    img: "/images/alibaba-case-solmara.webp",
    alt: "Workers operating large green industrial machinery in a factory",
    gallery: "Solmara factory and product imagery",
    challenge: "A paid package with a thin catalog and slow, specification-light replies, producing enquiries without quotations.",
    services: "Catalog management, account management and lead systems.",
    strategy: "Rebuild the full range with specifications and MOQs, complete verification details, and put a same-day response rota in place.",
    result: "Qualified enquiries and quotation rate up strongly on the same subscription package.",
    metrics: [{ value: "+2.2x", label: "Qualified enquiries" }, { value: "<12 hr", label: "First response" }, { value: "+34%", label: "Quotation rate" }],
  },
  {
    name: "Kaisen Machinery",
    sub: "Global Sources — industrial equipment",
    img: "/images/mic-case-kaisen.webp",
    alt: "Engineers inspecting a large green industrial press",
    gallery: "Kaisen specification graphics",
    challenge: "Sales time burned on mismatched volumes and regions, with no tracking of which enquiries converted.",
    services: "Enquiry strategy, analytics and operations.",
    strategy: "Qualification rules by volume and geography, buyer screening before quoting, and lead-quality reporting by category.",
    result: "Cost per qualified lead down by over a quarter, with quotations now focused on fulfilable requirements.",
    metrics: [{ value: "-28%", label: "Cost per lead" }, { value: "90%", label: "Leads in-spec" }, { value: "+25%", label: "Orders from leads" }],
  },
  {
    name: "Weiland Textiles",
    sub: "Global Sources — textiles & export",
    img: "/images/mic-case-weiland.webp",
    alt: "A team working on a factory floor",
    gallery: "Weiland mill and packaging imagery",
    challenge: "Strong production capacity invisible to buyers: generic titles, no factory proof, export enquiries missed.",
    services: "Global Sources SEO, content and package planning.",
    strategy: "Keyword-led catalog rebuild, factory and certification imagery, and a package upgrade modelled on enquiry economics.",
    result: "Search visibility and export enquiry share up, with renewals now justified by lead data.",
    metrics: [{ value: "+58%", label: "Enquiry volume" }, { value: "3x", label: "Export enquiries" }, { value: "Top 3", label: "Core keywords" }],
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
    <div className="gso-card-head">
      <span className="gso-tile gso-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="gso-list-card">
      <div className="gso-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GlobalSourcesB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero gso-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Global Sources B2B Agency</Pill>
              <h1>Global Sources B2B Agency for Manufacturers & Exporters</h1>
              <p className="lead">Global Sources is a B2B sourcing and lead-generation platform, not a checkout store: international buyers send enquiries, and suppliers win or lose on catalog quality, verification and response speed. We manage that whole funnel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row gso-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Global Sources audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gso-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/1688-hero.webp"
                  alt="Factory floor with machinery and stacked boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="gso-hero-stats">
                {heroStats.map((s) => (
                  <div className="gso-hero-stat" key={s.label}>
                    <span className="gso-hero-stat-icon">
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
      <section className="section gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Global Sources seller challenges we solve</h2>
            <p className="lead">Global Sources rewards complete catalogs, credible verified profiles and fast replies across time zones. Most struggling suppliers are stuck on one of those three before subscription spend is even relevant.</p>
          </div>
          <div className="gso-prob-grid">
            {problems.map((pr) => (
              <article className="gso-prob-card" key={pr.title}>
                <span className="gso-tile gso-tile-orange gso-tile-lg">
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
      <section className="section section-soft gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Global Sources services</h2>
            <p className="lead">Eight services covering the whole lead funnel. On Global Sources, catalog quality and response speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="gso-services-grid">
            {services.map((sv) => (
              <article className="gso-service-card" key={sv.num}>
                <p className="gso-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="gso-closing">Selling on Alibaba or other B2B marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Catalog completeness and enquiry response time are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="gso-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Global Sources.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks or converts until specifications are complete and titles match how buyers search.</p>
          </div>
          <div className="gso-ops-grid">
            {catalogCards.map((c) => (
              <article className="gso-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gso-closing">On the last few Global Sources accounts we took on, most listings lacked specifications or MOQs. Completing them is usually free enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Global Sources search &amp; organic visibility</h2>
            <p className="lead">Global Sources search weighs relevance, catalog completeness, verified trust, activity and response behaviour. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="gso-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Global Sources advertising &amp; paid growth</h2>
            <p className="lead">Paid visibility here means subscription packages and sourcing events, not ad auctions. Spend should follow lead quality and production capacity.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="gso-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Proof-heavy by default: overseas buyers want to see the factory, the process and the packaging. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="gso-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="gso-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="gso-bullets-card">
            <div className="gso-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="gso-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section gso-page gso-navy">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is no checkout to optimize, so conversion means everything from search result to signed order — and response speed does much of the selling.</p>
          </div>
          <div className="gso-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="gso-journey-item">
                <h4 className="gso-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gso-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gso-conv-grid">
            {conversionCards.map((c) => (
              <article className="gso-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list gso-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gso-closing gso-closing-navy">A slow first reply quietly caps conversion no matter how good the catalog is. Fixing response discipline is often worth more than a higher package.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Package status, catalog completeness and response behaviour affect visibility and lead flow directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">B2B sourcing is seasonal by category and trade-show calendar. Planning visibility and capacity around those peaks decides a large share of the year.</p>
          </div>
          <div className="gso-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="gso-timeline-item">
                <h4 className="gso-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gso-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gso-ops-grid">
            {campaignCards.map((c) => (
              <article className="gso-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gso-closing">Sourcing peaks are won on catalog and capacity preparation, not last-minute package upgrades. Planning them as normal months is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Global Sources growth process</h2>
            <p className="lead">Six steps. Catalog completeness and response discipline sit at the front, because nothing else can start until buyers can find, trust and reach you.</p>
          </div>
          <div className="gso-steps-grid">
            {steps.map((st) => (
              <article className="gso-step-card" key={st.num}>
                <p className="gso-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="gso-closing">Buying visibility for an incomplete catalog with slow replies is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Global Sources services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need two of these, not eight.</p>
          </div>
          <div className="gso-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`gso-compare-row${i % 2 === 1 ? " gso-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Global Sources</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="gso-why-grid">
            {whyUs.map((w) => (
              <article className="gso-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Global Sources results &amp; case studies</h2>
            <p className="lead">Three suppliers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="gso-case-grid">
            {cases.map((c) => (
              <article className="gso-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="gso-case-sub">{c.sub}</p>
                <Image className="gso-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="gso-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="gso-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="gso-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="gso-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="gso-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="gso-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="gso-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row gso-case-btns">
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
      <section className="section gso-page">
        <div className="container">
          <div className="gso-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Global Sources FAQs</h2>
            <p className="lead">Eight questions that come up in most Global Sources conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section gso-page final-cta-blue gso-cta">
        <div className="container">
          <h2>Find out what your Global Sources presence is actually capable of</h2>
          <p className="lead">Book a Global Sources audit. We will review package tier, catalog completeness, search visibility, enquiry handling and lead quality, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row gso-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Global Sources audit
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
