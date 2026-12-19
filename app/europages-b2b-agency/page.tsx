import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Europages B2B Agency | European Lead Generation",
  description: "Europages B2B agency for manufacturers, wholesalers and industrial suppliers: multilingual company profile and product catalog, RFQ and enquiry strategy, subscription visibility planning and lead-quality reporting.",
  alternates: { canonical: "https://dazzlecommerce.com/europages-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/europages-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Europages B2B Agency | European Lead Generation",
    description: "Europages B2B agency for manufacturers, wholesalers and industrial suppliers: multilingual company profile and product catalog, RFQ and enquiry strategy, subscription visibility planning and lead-quality reporting.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Europages B2B Agency | European Lead Generation",
    description: "Europages B2B agency for manufacturers, wholesalers and industrial suppliers: multilingual company profile and product catalog, RFQ and enquiry strategy, subscription visibility planning and lead-quality reporting.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Is Europages a store where buyers check out?", a: "No. Europages is a European B2B directory and lead-generation platform: buyers search for manufacturers, wholesalers and service providers, view company profiles and product pages, and send enquiries or requests for quotation. The deal — quotation, negotiation, payment, delivery — happens between buyer and supplier. Anyone guaranteeing orders from a listing is misrepresenting the model; good management buys more, better-qualified enquiries and a higher conversion rate on them." },
  { q: "How do Europages fees and subscriptions work?", a: "There is generally a basic company presence, with paid packages that improve search placement, product-page capacity and visibility across Europages’ language editions and partner network. Exact pricing is quoted by Europages and varies by package and market, so we model the tier against enquiry volume and lead quality rather than quoting a headline rate — and we will tell you if a smaller package fits." },
  { q: "Why does language matter so much on Europages?", a: "Because buyers search in their own language. Europages operates across many European language editions, and a profile that only exists in English is invisible to a German, French or Spanish buyer searching in theirs. We build product and company content per priority language, with keywords researched in that language — not machine-translated afterthoughts." },
  { q: "Why are we getting profile views but no enquiries?", a: "Usually one of four things: product pages too thin to answer specification questions, no clear sectors or applications listed, missing certifications European buyers expect, or contact routes that make enquiring harder than it should be. We diagnose which stage leaks before recommending more visibility spend." },
  { q: "Which businesses suit Europages best?", a: "Manufacturers, industrial suppliers, wholesalers and B2B service providers selling into Europe — especially SMEs whose buyers research suppliers by sector, capability and country. If your buyers are consumers, or your supply base cannot serve European orders, other channels will usually fit better and we will say so." },
  { q: "How much does response time matter?", a: "A great deal. Buyers typically contact several suppliers from a shortlist, and the first credible, specification-complete reply sets the benchmark. We set up alerts, multilingual response templates with your real specifications, and a rota, so first response is measured in hours during the European working day." },
  { q: "Who owns the Europages account and leads?", a: "You do, always. The subscription, company profile, product pages, enquiry history and buyer contacts stay in your account under your credentials. We work with the access you grant, and if the relationship ends everything — content, creative, lead history and documentation — stays with you." },
  { q: "Can you manage Europages alongside wlw or Alibaba?", a: "Yes. Europages and its sister platform wlw share a B2B audience logic, and catalogs, specifications and enquiry handling benefit from one system across platforms, with each marketplace’s ranking and language mechanics respected. See our platforms page for the wider picture." },
];

const heroStats = [
  { icon: "fa-solid fa-inbox", value: "2.1x", label: "Qualified enquiries" },
  { icon: "fa-solid fa-language", value: "6", label: "Languages managed" },
  { icon: "fa-solid fa-euro-sign", value: "-26%", label: "Cost per lead" },
  { icon: "fa-solid fa-bolt", value: "<4 hr", label: "Lead response time" },
];

const heroChecks = [
  "Honest model first: Europages sells visibility and enquiries on subscription — there is no cart, checkout or guaranteed order",
  "Company and product content built per priority language, with keywords researched in each one",
  "Enquiry response discipline, because the fastest credible reply usually wins the shortlist",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-cart-xmark", title: "Expecting checkout sales", body: "Treating Europages like a retail marketplace and judging it on orders, when it is a lead channel judged on qualified enquiries and quotations." },
  { icon: "fa-solid fa-language", title: "English-only profile", body: "Invisible to buyers searching in German, French, Spanish or Italian on their own language edition." },
  { icon: "fa-solid fa-box-open", title: "Thin product pages", body: "A company description with no real product catalog, while competitors publish ranges with specifications." },
  { icon: "fa-solid fa-magnifying-glass", title: "Keywords never researched", body: "Sector labels copied from your brochure instead of the terms European buyers actually search with." },
  { icon: "fa-solid fa-hourglass-half", title: "Slow enquiry response", body: "RFQs answered days later, after the buyer has shortlisted faster suppliers." },
  { icon: "fa-solid fa-crown", title: "Wrong subscription package", body: "Paying for visibility the profile cannot support, or staying basic while competitors buy the top positions." },
  { icon: "fa-solid fa-file-invoice", title: "Quotations without detail", body: "Prices sent without specifications, MOQ, delivery terms or lead-time clarity." },
  { icon: "fa-solid fa-image", title: "Poor company imagery", body: "No factory, machinery, team or certification photography to prove you are a real, capable supplier." },
  { icon: "fa-solid fa-certificate", title: "Certifications missing", body: "CE, ISO and sector approvals European buyers check first, left off the profile entirely." },
  { icon: "fa-solid fa-map-location-dot", title: "Markets not prioritised", body: "Visibility spread thinly across Europe instead of focused on the countries you can actually serve." },
  { icon: "fa-solid fa-chart-pie", title: "No lead-quality tracking", body: "Enquiry counts reported with no view of which became quotations or orders, or from which language edition." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side task", body: "One person checking enquiries between other jobs, so leads age and follow-ups never happen." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Europages Account Management", href: "/ecommerce-management/", body: "Subscription, company profile, catalog settings and the weekly rhythm that keeps enquiries flowing and answered." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Product Page Management", body: "Product and service pages with specifications, sectors and applications buyers can act on." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Europages SEO & Visibility", href: "/ecommerce-seo/", body: "Keyword and sector research per language for how European buyers actually search." },
  { num: "04", icon: "fa-solid fa-language", title: "Multilingual Content Management", body: "Company and product content built and maintained in your priority European languages." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Subscription & Visibility Planning", body: "Package and market decisions modelled on enquiry volume and lead quality." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Factory, product, team and certification imagery that makes a supplier look real." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Enquiry-to-Quotation Optimization", href: "/conversion-rate-optimization/", body: "Response templates, quotation structure and follow-up cadence that turn leads into orders." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Lead Reporting", href: "/ecommerce-marketing/", body: "Cost per qualified lead, quotation rate and order conversion, by language and category." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Buyer keyword research per priority language", "Competitor profile and product-page analysis", "Sector and category placement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around buyer search terms in each language", "Specifications, materials and variants in full", "Sectors and applications spelled out", "Certifications and approvals stated clearly"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Product and service page creation and hygiene", "Duplicate and cannibalising pages cleaned up", "Image quality and profile completeness", "Company details, locations and contacts completed"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Enquiry volume tracked by page, language and keyword", "Pages with views but no enquiries reworked", "Competitor position reviewed monthly", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [["Account and subscription management — users, alerts and settings", "Profile and catalog publication, completeness monitoring and issue resolution", "Enquiry and RFQ inbox triage with response-time tracking"], ["Multilingual profile maintenance across language editions", "Operational monitoring — paused, rejected or duplicate pages", "Visibility and placement checks by country and language"], ["Quotation and follow-up workflow management", "Performance reporting on enquiries, quotations and orders", "Ongoing optimization queued weekly, prioritised by lead impact"]];

const organicLists: string[][] = [["Keyword research from real buyer search behaviour, per language", "Title optimization around sector and product terms", "Specification completeness, which feeds relevance and filtering"], ["Category and sector placement structure", "Content depth — applications, certifications, capacity", "Profile completeness and trust signals as ranking inputs"], ["Language-edition coverage effects on enquiry rate", "Response rate and activity levels as visibility factors", "Competitor visibility tracking by keyword and country"]];

const paidLists: string[][] = [["Subscription package modelled against enquiry economics", "Visibility spend focused on priority countries and languages", "Package upgrades timed to capacity, not sales pressure"], ["Enquiry prioritisation by volume, region and buyer fit", "Renewal negotiation support with performance evidence", "Catalog expansion into adjacent buyer searches"], ["Enquiry source split — organic, package and partner network", "Cost per qualified lead tracked by language and category", "Spend measured against quotations and orders, not clicks"]];

const healthLists: string[][] = [["Subscription and package status against renewal dates", "Page status — rejected, paused and duplicate items", "Enquiry response time and response rate monitoring"], ["Lead quality tracking by language edition", "Profile completeness and certification checks", "Competitor position monitoring by country"], ["Company detail, location and compliance maintenance", "Buyer complaint and rating awareness", "Operational reporting with an exception list, not a data dump"]];

const creativeLists: string[][] = [["Product photography on clean backgrounds with scale reference", "Specification graphics answering the questions buyers ask first", "Factory, machinery and team imagery that proves you manufacture", "Certification and testing documentation presented clearly"], ["Packaging and palletisation imagery for trade buyers", "Application photography showing the product in use", "Company profile and catalog banner creative maintained", "Short factory walkthrough video where the category supports it"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/mic-tile-factory.webp", alt: "Products moving along a factory conveyor", title: "Factory imagery" },
  { img: "/images/alibaba-tile-quality.webp", alt: "A warehouse worker checking stock against a clipboard", title: "Quality inspection" },
  { img: "/images/mic-tile-quality.webp", alt: "A worker folding and inspecting fabric in a factory", title: "Quality control" },
  { img: "/images/1688-tile-cert.webp", alt: "A worker beside stacked folded garments in a factory", title: "Production capacity" },
  { img: "/images/alibaba-tile-packaging.webp", alt: "A warehouse aisle lined with shelved cardboard boxes", title: "Packaging & dispatch" },
  { img: "/images/mic-tile-packaging.webp", alt: "Rows of pallets in a distribution warehouse", title: "Warehouse capacity" },
  { img: "/images/alibaba-tile-video.webp", alt: "Operators running heavy machinery in a factory", title: "Factory video" },
  { img: "/images/alibaba-tile-custom.webp", alt: "An open cardboard shipping box with protective tissue", title: "Export packing" },
];

const journeyLabels = ["Found in search", "Enquiry sent", "Fast first reply", "Quotation & order"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Sector and application fit made explicit", "Titles and specifications aligned to buyer intent", "Country and delivery-area presentation that filters properly"] },
  { title: "Presentation", items: ["Image quality and factory proof", "Specification clarity in the buyer’s language", "Certification and capacity signals up front"] },
  { title: "Trust", items: ["Complete, verified company details", "Certifications, history and references maintained", "Consistent identity across language editions"] },
  { title: "Response", items: ["First reply in hours, in the buyer’s language", "Quotations with delivery terms and lead time clear", "Follow-up cadence until a yes or a no"] },
];

const campaignTimeline = ["Audit", "Catalog build", "Language rollout", "Lead system", "Quote & follow up", "Renewal review"];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Trade Seasons", items: ["Sector demand cycles and European trade-fair calendar planning", "Capacity planning against enquiry forecast", "Peak-season preparation for relevant categories"] },
  { icon: "fa-solid fa-inbox", title: "Enquiry Mechanics", items: ["RFQ qualification with modelled package spend", "Multilingual response templates with real specifications", "Buyer-fit screening before investing sales time"] },
  { icon: "fa-solid fa-bullhorn", title: "Visibility", items: ["Subscription package and placement decisions", "Language-edition expansion into priority markets", "Profile and trust-signal refresh ahead of renewals"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Cost per qualified lead after all spend", "Quotation and order conversion by language", "Learnings fed into the next subscription term"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Package tier, profile and catalog completeness, language coverage, search visibility, enquiry history and lead quality. You keep the document either way." },
  { num: "02", title: "Research", body: "Buyer keyword research per priority language, competitor profile analysis, plus a lead-economics model with subscription costs in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan around your priority markets and capacity, with named owners, target enquiry metrics and package decisions." },
  { num: "04", title: "Optimize & Implement", body: "Complete the catalog, certifications and language editions, then fix response discipline before buying more visibility." },
  { num: "05", title: "Generate & Qualify Leads", body: "Enquiries qualified hard, answered fast in the buyer’s language, quotations structured to convert." },
  { num: "06", title: "Monitor & Scale", body: "Lead quality and cost per quotation monitored weekly, then scaling — more languages, more categories, or a higher package." },
];

const fitRows = [
  { goal: "Launch on Europages", fit: "Account setup, profile and catalog creation, package selection and a market plan matched to capacity." },
  { goal: "Fix a silent profile", fit: "Product-page management — keyword titles, specifications and completeness work." },
  { goal: "Improve search visibility", fit: "Europages SEO — per-language keyword research and catalog structure." },
  { goal: "Reach buyers in their language", fit: "Multilingual content built and maintained across priority editions." },
  { goal: "Get more qualified enquiries", fit: "Catalog depth plus language coverage plus response discipline, in that order." },
  { goal: "Choose the right package", fit: "Tier modelling against enquiry volume, lead quality and margin." },
  { goal: "Convert enquiries to orders", fit: "Quotation and follow-up optimization with response-time systems." },
  { goal: "Expand into new European markets", fit: "Profile and catalog built for target-country buyers and compliance." },
];

const whyUs = [
  { icon: "fa-solid fa-industry", title: "B2B Marketplace Expertise", body: "Europages is a lead channel, not a store, and we manage it to enquiries, quotations and orders — not clicks." },
  { icon: "fa-solid fa-handshake", title: "Honest About the Model", body: "No guaranteed orders, no checkout promises. We will tell you if a smaller package, or another platform, fits better." },
  { icon: "fa-solid fa-language", title: "Multilingual by Default", body: "Content researched and written per language, because European buyers search in their own." },
  { icon: "fa-solid fa-bolt", title: "Response Discipline", body: "Alerts, templates and rotas so first replies land in hours while competitors take days." },
  { icon: "fa-solid fa-certificate", title: "Trust Signals Completed", body: "Certifications, company details and factory proof finished, because B2B buyers check before they enquire." },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", body: "Enquiry-to-quotation rates by page and language drive decisions, not enquiry counts alone." },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", body: "Cost per qualified lead after subscription — less flattering, more useful." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", body: "Europages alongside wlw, Alibaba and your own site, on one catalog strategy." },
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
    sub: "Europages — industrial machinery",
    img: "/images/alibaba-case-hanley.webp",
    alt: "Workers operating a large industrial machine",
    gallery: "Hanley factory and product imagery",
    challenge: "A paid package with an English-only profile and thin product pages, invisible to buyers searching in their own language.",
    services: "Catalog management, multilingual content and lead systems.",
    strategy: "Rebuild product pages with specifications in four languages, complete certifications, and put a same-day response rota in place.",
    result: "Qualified enquiries and quotation rate up strongly on the same subscription package.",
    metrics: [{ value: "+2.1x", label: "Qualified enquiries" }, { value: "4", label: "Languages live" }, { value: "+31%", label: "Quotation rate" }],
  },
  {
    name: "Chenxi Components",
    sub: "Europages — electrical components",
    img: "/images/1688-case-chenxi.webp",
    alt: "Wiring assemblies on a production rack",
    gallery: "Chenxi specification graphics",
    challenge: "Enquiries from markets the company could not serve, with no tracking of which leads converted.",
    services: "Enquiry strategy, analytics and operations.",
    strategy: "Market prioritisation by delivery economics, buyer screening before quoting, and lead-quality reporting by language.",
    result: "Cost per qualified lead down by over a quarter, with sales time focused on fulfilable requirements.",
    metrics: [{ value: "-26%", label: "Cost per lead" }, { value: "91%", label: "Leads in-spec" }, { value: "+23%", label: "Orders from leads" }],
  },
  {
    name: "Nordray Manufacturing",
    sub: "Europages — metal fabrication",
    img: "/images/mic-case-nordray.webp",
    alt: "Engineers working on a large green industrial press",
    gallery: "Nordray workshop and packaging imagery",
    challenge: "Strong capability invisible to buyers: generic sector labels, no factory proof, certifications missing.",
    services: "Europages SEO, content and package planning.",
    strategy: "Keyword-led catalog rebuild per language, factory and certification imagery, and a package upgrade modelled on enquiry economics.",
    result: "Search visibility and enquiry share from priority markets up, with renewals now justified by lead data.",
    metrics: [{ value: "+54%", label: "Enquiry volume" }, { value: "6", label: "Languages managed" }, { value: "Top 3", label: "Core keywords" }],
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
    <div className="eur-card-head">
      <span className="eur-tile eur-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="eur-list-card">
      <div className="eur-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EuropagesB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero eur-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Europages B2B Agency</Pill>
              <h1>Europages B2B Agency for Manufacturers & Suppliers</h1>
              <p className="lead">Europages is a European B2B lead-generation platform, not a checkout store: buyers send enquiries and RFQs, and suppliers win or lose on catalog quality, language coverage and response speed. We manage that whole funnel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row eur-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Europages audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="eur-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A forklift moving pallets through a distribution warehouse"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="eur-hero-stats">
                {heroStats.map((s) => (
                  <div className="eur-hero-stat" key={s.label}>
                    <span className="eur-hero-stat-icon">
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
      <section className="section eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Europages seller challenges we solve</h2>
            <p className="lead">Europages rewards complete product pages, credible company profiles and content in the buyer’s own language. Most struggling suppliers are stuck on one of those three before subscription spend is even relevant.</p>
          </div>
          <div className="eur-prob-grid">
            {problems.map((pr) => (
              <article className="eur-prob-card" key={pr.title}>
                <span className="eur-tile eur-tile-orange eur-tile-lg">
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
      <section className="section section-soft eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Europages services</h2>
            <p className="lead">Eight services covering the whole lead funnel. On Europages, catalog quality and language coverage gate everything else, so that is where the work starts.</p>
          </div>
          <div className="eur-services-grid">
            {services.map((sv) => (
              <article className="eur-service-card" key={sv.num}>
                <p className="eur-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="eur-closing">Selling on wlw or other B2B marketplaces too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Profile completeness and enquiry response time are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="eur-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Europages.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks or converts until specifications are complete and titles match how buyers search in each language.</p>
          </div>
          <div className="eur-ops-grid">
            {catalogCards.map((c) => (
              <article className="eur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="eur-closing">On the last few Europages accounts we took on, most profiles existed in one language only. Fixing that is usually free enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Europages search &amp; organic visibility</h2>
            <p className="lead">Europages search weighs relevance, catalog completeness, profile trust, language-edition coverage and response behaviour. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="eur-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Europages advertising &amp; paid growth</h2>
            <p className="lead">Paid visibility on Europages means subscription packages and placement, not ad auctions. Spend should follow lead quality and the markets you can actually serve.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="eur-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Proof-heavy by default: European buyers want to see the factory, the process and the certifications. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="eur-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="eur-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="eur-bullets-card">
            <div className="eur-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="eur-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section eur-page eur-navy">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is no checkout to optimize, so conversion means everything from search result to signed order — and response speed in the buyer’s language does much of the selling.</p>
          </div>
          <div className="eur-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="eur-journey-item">
                <h4 className="eur-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right eur-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="eur-conv-grid">
            {conversionCards.map((c) => (
              <article className="eur-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list eur-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="eur-closing eur-closing-navy">A slow first reply quietly caps conversion no matter how good the profile is. Fixing response discipline is often worth more than a higher package.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Package status, profile completeness and response behaviour affect visibility and lead flow directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">B2B demand is seasonal by sector and trade-fair calendar. Planning visibility and capacity around those peaks decides a large share of the year.</p>
          </div>
          <div className="eur-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="eur-timeline-item">
                <h4 className="eur-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right eur-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="eur-ops-grid">
            {campaignCards.map((c) => (
              <article className="eur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="eur-closing">Trade seasons are won on catalog and language preparation, not last-minute package upgrades. Planning them as normal months is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Europages growth process</h2>
            <p className="lead">Six steps. Catalog completeness and language coverage sit at the front, because nothing else can start until buyers can find, read and trust you.</p>
          </div>
          <div className="eur-steps-grid">
            {steps.map((st) => (
              <article className="eur-step-card" key={st.num}>
                <p className="eur-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="eur-closing">Buying visibility for an incomplete, single-language profile is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Europages services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most suppliers need two of these, not eight.</p>
          </div>
          <div className="eur-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`eur-compare-row${i % 2 === 1 ? " eur-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Europages</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="eur-why-grid">
            {whyUs.map((w) => (
              <article className="eur-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Europages results &amp; case studies</h2>
            <p className="lead">Three suppliers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="eur-case-grid">
            {cases.map((c) => (
              <article className="eur-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="eur-case-sub">{c.sub}</p>
                <Image className="eur-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="eur-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="eur-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="eur-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="eur-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="eur-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="eur-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="eur-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row eur-case-btns">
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
      <section className="section eur-page">
        <div className="container">
          <div className="eur-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Europages FAQs</h2>
            <p className="lead">Eight questions that come up in most Europages conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section eur-page final-cta-blue eur-cta">
        <div className="container">
          <h2>Find out what your Europages presence is actually capable of</h2>
          <p className="lead">Book an Europages audit. We will review package tier, profile and catalog completeness, language coverage, search visibility, enquiry handling and lead quality, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row eur-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Europages audit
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
