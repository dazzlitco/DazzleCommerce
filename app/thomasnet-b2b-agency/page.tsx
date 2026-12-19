import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Thomasnet B2B Agency | Industrial Supplier Marketing on Thomas",
  description: "Thomasnet agency services for North American industrial suppliers: Thomas profile and catalog listings, category visibility, RFQ and inquiry management, and supplier marketing that engineers and procurement teams actually find.",
  alternates: { canonical: "https://dazzlecommerce.com/thomasnet-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/thomasnet-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Thomasnet B2B Agency | Industrial Supplier Marketing on Thomas",
    description: "Thomasnet agency services for North American industrial suppliers: Thomas profile and catalog listings, category visibility, RFQ and inquiry management, and supplier marketing that engineers and procurement teams actually find.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thomasnet B2B Agency | Industrial Supplier Marketing on Thomas",
    description: "Thomasnet agency services for North American industrial suppliers: Thomas profile and catalog listings, category visibility, RFQ and inquiry management, and supplier marketing that engineers and procurement teams actually find.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Thomasnet and who buys there?",
    "a": "Thomasnet is the online Thomas Register: a North American industrial sourcing platform where engineers, procurement managers and MRO buyers find suppliers of products, components, materials and services. Buyers research and shortlist there, then contact suppliers directly — there is no cart or checkout."
  },
  {
    "q": "How do Thomasnet listings and advertising cost?",
    "a": "Basic listings exist, with paid profile, catalog and advertising programmes that increase visibility in category search — pricing is quoted by category and programme rather than published. We model cost per qualified RFQ on the actual proposal before recommending spend."
  },
  {
    "q": "Will Thomasnet guarantee orders?",
    "a": "No directory can. Thomasnet delivers discovery and inquiries; orders depend on your capabilities, pricing, lead times, certifications and response speed. We improve each conversion factor and report inquiry quality honestly."
  },
  {
    "q": "Why are we listed but getting no inquiries?",
    "a": "Usually an incomplete profile: no catalog depth, missing capabilities or certifications, wrong category placement, or no service-area detail. Industrial buyers shortlist on evidence, and thin profiles are skipped."
  },
  {
    "q": "How fast must RFQs be answered?",
    "a": "Same business day, ideally within hours. Buyers typically contact several suppliers at once, and the first credible, complete quote often wins the conversation."
  },
  {
    "q": "What verification and credentials matter?",
    "a": "Expect company verification, with certifications (ISO, AS9100, ITAR where relevant), diversity status and capability statements strengthening your profile. We assemble the documentation before upgrading."
  },
  {
    "q": "Who owns the Thomasnet profile and leads?",
    "a": "You do, always. The profile, catalog, inquiry history and buyer contacts belong to your business; we operate with the access you grant."
  },
  {
    "q": "Can Thomasnet run alongside Xometry and Alibaba?",
    "a": "Yes — Thomas is part of Xometry, and one capability catalog can serve Thomasnet, Xometry's manufacturing marketplace and global B2B channels with listings tailored to each audience."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-industry",
    "value": "Industrial",
    "label": "Buyer audience"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Category",
    "label": "Search visibility"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Qualified",
    "label": "RFQs & inquiries"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Verified",
    "label": "Supplier profile"
  }
];

const heroChecks = [
  "Honest model first: Thomasnet is a supplier directory — it generates discovery and inquiries, not orders, and we optimize everything after the click",
  "Profile, catalog and category listings written for how engineers and procurement teams search: capabilities, certifications, materials and service areas up front",
  "Advertising and profile upgrades modelled against qualified RFQs, not profile views"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "Profile never completed", "body": "A bare company page with no verification, certifications or export history." },
  { "icon": "fa-solid fa-file-circle-exclamation", "title": "Specifications missing", "body": "Listings without dimensions, materials, standards or packaging detail." },
  { "icon": "fa-solid fa-magnifying-glass", "title": "Keywords buyers don't search", "body": "Internal product codes instead of the terms importers type." },
  { "icon": "fa-solid fa-camera", "title": "Photos below trade bar", "body": "Dark factory snapshots beside competitors' clean product imagery." },
  { "icon": "fa-solid fa-envelope", "title": "Inquiries answered late", "body": "Buying leads replied to days later, after competitors have quoted." },
  { "icon": "fa-solid fa-tags", "title": "No MOQ or trade terms", "body": "Buyers unable to judge fit, so they never inquire at all." },
  { "icon": "fa-solid fa-certificate", "title": "Certifications unproven", "body": "CE, ISO or test claims with no documents uploaded to back them." },
  { "icon": "fa-solid fa-globe", "title": "Wrong markets targeted", "body": "Listings aimed everywhere, converting nowhere in particular." },
  { "icon": "fa-solid fa-comments", "title": "Weak quote follow-up", "body": "One price sent, then silence while the buyer decides elsewhere." },
  { "icon": "fa-solid fa-box-open", "title": "Catalogue out of date", "body": "Discontinued lines listed, new products never added." },
  { "icon": "fa-solid fa-chart-pie", "title": "No lead-quality view", "body": "Inquiries counted, never qualified, so spend cannot be judged." },
  { "icon": "fa-solid fa-layer-group", "title": "Marketplaces in silos", "body": "Thomasnet, Alibaba and trade shows run separately with no shared pipeline." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "Thomasnet Account Management", "body": "Profile, membership and the weekly inquiry and listing rhythm.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Product Listing & Catalog Management", "body": "Specifications, MOQ, certifications and imagery completed to trade standard." },
  { "num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Thomasnet SEO & Buyer Discovery", "body": "Keyword research for how global buyers search products and suppliers.", "href": "/ecommerce-seo/" },
  { "num": "04", "icon": "fa-solid fa-envelope-open-text", "title": "RFQ & Inquiry Generation", "body": "Category visibility, inquiry qualification and quote follow-up systems." },
  { "num": "05", "icon": "fa-solid fa-rectangle-ad", "title": "Thomasnet Promotion & Visibility", "body": "Membership tiers and promotional placements modelled against qualified leads.", "href": "/ecommerce-ppc/" },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Photography & Creative", "body": "Product, factory and certification imagery that builds buyer trust.", "href": "/ecommerce-creative-content/" },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Inquiry Conversion Optimization", "body": "Response templates, quote structure and sample follow-up.", "href": "/conversion-rate-optimization/" },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & Export Expansion", "body": "Lead quality by market and category, plus routes across B2B channels.", "href": "/ecommerce-marketing/" }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Keyword research from global buyer search behaviour", "Competitor supplier and price-position analysis", "Certification and documentation requirements by market"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Titles with product, material and application clear", "Full specifications, MOQ, lead time and trade terms", "Certifications and test reports uploaded and referenced", "Copy written for importers comparing suppliers"] },
  { "icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Product groups matched to how buyers browse categories", "Variants by size, grade and specification", "Company profile with factory, capacity and export history", "Seasonal and new-line architecture kept current"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Inquiry tracking by listing, keyword and market", "Unqualified-lead analysis feeding listing fixes", "Slow listings re-written or retired on a cycle", "Continuous updates on a documented cadence"] }
];

const operationsLists: string[][] = [
  ["Account management — profile, verification and membership", "Catalogue maintenance and new-line additions included", "Competitor and market monitoring across B2B platforms"],
  ["Inquiry inbox coverage within one business day", "Quote, sample and follow-up coordination", "Buyer communication in professional trade English"],
  ["Promotion and featured-listing maintenance", "Reporting on inquiries, qualification rate and quote pipeline", "Weekly optimization queued by lead impact"]
];

const organicLists: string[][] = [
  ["Keyword research from buyer search behaviour", "Title optimization with product and application terms up front", "Attribute and specification completeness feeding search filters"],
  ["Category placement done properly", "Imagery quality as a click-through factor in results", "Verified profile and certifications as trust inputs"],
  ["MOQ and price position against comparable suppliers", "Listings refreshed ahead of trade seasons", "Competitor tracking across B2B marketplaces"]
];

const paidLists: string[][] = [
  ["Membership tier selection modelled on cost per qualified inquiry", "Featured and promotional listings tested by category", "Buying-lead targeting by market and product fit"],
  ["Campaign timing around trade fairs and sourcing seasons", "Trade-grade creative and copy for every placement", "Launch support separated from evergreen listings"],
  ["Spend split across Thomasnet, Alibaba and Made-in-China", "Promotion measured on qualified inquiries, not clicks", "Budget reallocated by lead quality each quarter"]
];

const healthLists: string[][] = [
  ["Profile verification and certification status monitoring", "Listing status — rejected or incomplete products", "Inquiry response-time tracking"],
  ["Quote and sample follow-up monitoring", "Lead qualification rate by market and category", "Competitor pricing and MOQ monitoring"],
  ["Documentation and compliance maintenance", "Trade-fair and sourcing-season calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "A modern factory floor with production lines",
    "title": "Factory capability"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Products arranged for a B2B catalogue photograph",
    "title": "Product catalogue"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "Certification documents and quality seals",
    "title": "Certifications & compliance"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "Quality inspection of finished products",
    "title": "Quality control"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "A team reviewing manufacturing capabilities",
    "title": "Supplier capabilities"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Charts showing global product demand",
    "title": "Global buyer demand"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Export packaging prepared for shipment",
    "title": "Export packaging"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Filming a factory tour video",
    "title": "Factory video tours"
  }
];

const creativeLists: string[][] = [
  ["Clean product photography on plain backgrounds", "Specification and dimension graphics buyers can forward internally", "Factory, line and QC imagery that proves capacity", "Certification documents presented clearly"],
  ["Company profile visuals matched to export markets", "Trade-fair and campaign creative", "Short factory and product videos for listings", "Catalogue PDFs buyers can download and share"]
];

const journeyLabels = [
  "Buyer search",
  "Supplier profile",
  "RFQ / inquiry",
  "Quote & order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["MOQ and price against comparable suppliers", "Target markets chosen, not everywhere at once", "Membership tier matched to category competition"] },
  { "title": "Presentation", "items": ["Imagery that survives supplier comparison", "Specification and certification clarity", "Lead times and trade terms stated up front"] },
  { "title": "Trust", "items": ["Verified company profile and documents", "Same-day inquiry responses", "Samples and references handled professionally"] },
  { "title": "Retention", "items": ["Follow-up rhythm until the buyer decides", "Reorder and range-extension offers", "Reliability that earns the second order"] }
];

const campaignTimeline = ["Plan", "Profile & verification", "Catalogue ready", "Lead launch", "Trade season", "Post-season"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "Trade Calendar", "items": ["Sourcing seasons and trade fairs planned ahead", "Ranges refreshed before buyer peaks", "Capacity and sample planning against inquiry spikes"] },
  { "icon": "fa-solid fa-tags", "title": "Promotion Mechanics", "items": ["Featured listings with modelled cost per lead", "Membership upgrades tied to proven categories", "Competitor monitoring during sourcing peaks"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Campaign Traffic", "items": ["Visibility scaled for trade-fair windows", "Listing refresh ahead of buyer seasons", "New-line support inside peak traffic"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["Cost per qualified inquiry by category", "Quote-to-order rate from campaign leads", "Learnings fed into the next season plan"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Audit", "body": "Profile completeness, catalogue quality, keywords, certifications and inquiry handling. You keep the document either way." },
  { "num": "02", "title": "Research", "body": "Buyer keyword and competitor research, plus a lead-economics model with membership costs in it." },
  { "num": "03", "title": "Build the Strategy", "body": "A twelve-month plan around sourcing seasons, with named owners and target metrics." },
  { "num": "04", "title": "Optimize & Implement", "body": "Fix profile, listings and response system before buying promotion." },
  { "num": "05", "title": "Promote & Grow", "body": "Membership and featured visibility timed to buyer demand." },
  { "num": "06", "title": "Monitor & Scale", "body": "Inquiries, qualification and quotes weekly, then scaling — more categories, or adjacent B2B channels." }
];

const fitRows = [
  { "goal": "Start generating export leads", "fit": "Profile, verification and catalogue built to trade standard." },
  { "goal": "Fix listings that get no inquiries", "fit": "Specifications, keywords, MOQ and imagery completed." },
  { "goal": "Improve buyer discovery", "fit": "Thomasnet SEO plus category placement and profile trust signals." },
  { "goal": "Qualify leads faster", "fit": "Inquiry triage, response templates and quote follow-up." },
  { "goal": "Win sourcing seasons", "fit": "Listings and promotion ready before trade peaks." },
  { "goal": "Prove credibility", "fit": "Certifications, factory imagery and verified documentation." },
  { "goal": "Judge membership ROI", "fit": "Cost per qualified inquiry by category and market." },
  { "goal": "Expand across B2B channels", "fit": "Thomasnet alongside Alibaba and Made-in-China on one catalogue plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-globe", "title": "Global B2B Focus", "body": "Thomasnet buyers shortlist on specification, MOQ and credibility; we build listings that win that comparison." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Leads", "body": "Thomasnet delivers inquiries, not orders; we say so and optimize everything after the inquiry." },
  { "icon": "fa-solid fa-list-check", "title": "Specification Discipline", "body": "Product data treated as conversion work, not admin." },
  { "icon": "fa-solid fa-envelope-open-text", "title": "Fast Inquiry Handling", "body": "Same-business-day responses, because the first credible quote usually wins." },
  { "icon": "fa-solid fa-calendar-days", "title": "Trade Calendar Discipline", "body": "Sourcing seasons planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Lead-Quality Data", "body": "Qualification rate and quote pipeline drive decisions, not raw inquiry counts." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Cost per qualified inquiry — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "Thomasnet alongside Alibaba and Made-in-China, with one catalogue and pipeline." }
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
    "name": "Hartwell Machining",
    "sub": "Thomasnet — precision CNC machining",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Hartwell capability profile rebuild",
    "gallery": "Hartwell capability profile rebuild",
    "challenge": "Strong shop, invisible profile: no catalog, no certifications shown, categories chosen by guesswork.",
    "services": "Profile, catalog and category placement.",
    "strategy": "Rebuild around buyer search terms with materials, tolerances, certifications and equipment listed.",
    "result": "RFQs from two new industries within two quarters.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified inquiries"
      },
      {
        "value": "Faster",
        "label": "Response time"
      },
      {
        "value": "Higher",
        "label": "Quote rate"
      }
    ]
  },
  {
    "name": "Meridian Fasteners",
    "sub": "Thomasnet — industrial fasteners",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Meridian catalog depth programme",
    "gallery": "Meridian catalog depth programme",
    "challenge": "Thousands of SKUs, none listed; buyers searching part numbers never found the company.",
    "services": "Catalog listings and search visibility.",
    "strategy": "Publish the catalog with specifications and standards, then target category advertising.",
    "result": "Part-number searches converting into quote requests.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified inquiries"
      },
      {
        "value": "Faster",
        "label": "Response time"
      },
      {
        "value": "Higher",
        "label": "Quote rate"
      }
    ]
  },
  {
    "name": "Allegheny Process Systems",
    "sub": "Thomasnet — process equipment",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Allegheny RFQ response system",
    "gallery": "Allegheny RFQ response system",
    "challenge": "Good inquiries answered in days, by which time competitors had quoted.",
    "services": "Inquiry handling and follow-up.",
    "strategy": "Same-day response templates, capability attachments and quote follow-up rhythm.",
    "result": "Quote rate up, first-response time down to hours.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified inquiries"
      },
      {
        "value": "Faster",
        "label": "Response time"
      },
      {
        "value": "Higher",
        "label": "Quote rate"
      }
    ]
  }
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
    <div className="thm-card-head">
      <span className="thm-tile thm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="thm-list-card">
      <div className="thm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ThomasnetB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero thm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Thomasnet B2B Agency</Pill>
              <h1>Thomasnet Agency for Industrial Suppliers</h1>
              <p className="lead">Thomasnet — the Thomas Register online — is where North American engineers, procurement teams and MRO buyers search for industrial suppliers, products and services. It is a sourcing directory, not a checkout marketplace: buyers compare supplier profiles, catalogs, certifications and capabilities, then contact you directly. We build and run Thomasnet presences that win that comparison, so category searches turn into RFQs and qualified conversations.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row thm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Thomasnet audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="thm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing export shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="thm-hero-stats">
                {heroStats.map((s) => (
                  <div className="thm-hero-stat" key={s.label}>
                    <span className="thm-hero-stat-icon">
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
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Thomasnet seller challenges we solve</h2>
            <p className="lead">Thomasnet rewards complete, capability-led profiles; a bare listing with no catalog, certifications or service area is invisible beside competitors who invested in theirs.</p>
          </div>
          <div className="thm-prob-grid">
            {problems.map((pr) => (
              <article className="thm-prob-card" key={pr.title}>
                <span className="thm-tile thm-tile-orange thm-tile-lg">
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
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Thomasnet services</h2>
            <p className="lead">Eight services covering the whole B2B lead operation. Profile credibility, listing completeness and inquiry handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="thm-services-grid">
            {services.map((sv) => (
              <article className="thm-service-card" key={sv.num}>
                <p className="thm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="thm-closing">Selling B2B elsewhere too? See <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Inquiry response speed and catalogue freshness are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="thm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Thomasnet.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because buyers shortlist suppliers from listings before any conversation starts.</p>
          </div>
          <div className="thm-ops-grid">
            {catalogCards.map((c) => (
              <article className="thm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="thm-closing">On the last few exporters we took on, listings had no MOQ or lead time. Adding both is usually free inquiry quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Thomasnet search &amp; organic visibility</h2>
            <p className="lead">Thomasnet discovery mixes category search, supplier profiles, catalogs and capability filters. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="thm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Thomasnet advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Thomasnet centre on membership tiers and featured visibility. Timing them to sourcing seasons matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="thm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in B2B comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="thm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="thm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="thm-bullets-card">
            <div className="thm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="thm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section thm-page thm-navy">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the buyer, so optimization means everything upstream — and on Thomasnet, specification clarity, credibility and response speed do much of the selling.</p>
          </div>
          <div className="thm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="thm-journey-item">
                <h4 className="thm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right thm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="thm-conv-grid">
            {conversionCards.map((c) => (
              <article className="thm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list thm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="thm-closing thm-closing-navy">A supplier that only chases inquiry volume drowns in unqualified leads. Building qualification into listings is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Verification status, response times and lead quality affect buyer trust and pipeline directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The trade calendar concentrates around sourcing seasons and major trade fairs. Planning listings and promotion around them decides a large share of the year.</p>
          </div>
          <div className="thm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="thm-timeline-item">
                <h4 className="thm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right thm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="thm-ops-grid">
            {campaignCards.map((c) => (
              <article className="thm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="thm-closing">Sourcing peaks are won on catalogue and documentation preparation, not last-minute upgrades. Treating trade season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Thomasnet growth process</h2>
            <p className="lead">Six steps. Profile credibility and catalogue completeness sit at the front, because nothing else can start until buyers can find and trust you.</p>
          </div>
          <div className="thm-steps-grid">
            {steps.map((st) => (
              <article className="thm-step-card" key={st.num}>
                <p className="thm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="thm-closing">Buying promotion for incomplete listings is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Thomasnet services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="thm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`thm-compare-row${i % 2 === 1 ? " thm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Thomasnet</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="thm-why-grid">
            {whyUs.map((w) => (
              <article className="thm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Thomasnet results &amp; case studies</h2>
            <p className="lead">Three exporters with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="thm-case-grid">
            {cases.map((c) => (
              <article className="thm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="thm-case-sub">{c.sub}</p>
                <Image className="thm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="thm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="thm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="thm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="thm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="thm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="thm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="thm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row thm-case-btns">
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
      <section className="section thm-page">
        <div className="container">
          <div className="thm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Thomasnet FAQs</h2>
            <p className="lead">Eight questions that come up in most Thomasnet conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section thm-page final-cta-blue thm-cta">
        <div className="container">
          <h2>Find out what your company could do on Thomasnet</h2>
          <p className="lead">Book an Thomasnet audit. We will review profile credibility, catalogue quality, keywords, certifications and inquiry handling, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row thm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Thomasnet audit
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
