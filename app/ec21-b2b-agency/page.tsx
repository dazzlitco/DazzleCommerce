import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "EC21 B2B Agency | Global B2B Marketplace Lead Generation",
  description: "EC21 agency services for exporters and manufacturers: EC21 storefront and product listings, buying-lead generation, inquiry management and global B2B trade marketing from Korea's marketplace.",
  alternates: { canonical: "https://dazzlecommerce.com/ec21-b2b-agency/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ec21-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "EC21 B2B Agency | Global B2B Marketplace Lead Generation",
    description: "EC21 agency services for exporters and manufacturers: EC21 storefront and product listings, buying-lead generation, inquiry management and global B2B trade marketing from Korea's marketplace.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EC21 B2B Agency | Global B2B Marketplace Lead Generation",
    description: "EC21 agency services for exporters and manufacturers: EC21 storefront and product listings, buying-lead generation, inquiry management and global B2B trade marketing from Korea's marketplace.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { "q": "What is EC21 and who buys there?", "a": "EC21 is a Korea-founded global B2B marketplace where importers, distributors and sourcing agents search for products and suppliers and post buying leads. It suits manufacturers and exporters who can quote, sample and ship internationally." },
  { "q": "How do EC21 memberships and fees work?", "a": "Free listings exist, with paid membership tiers and promotional products that increase visibility and inquiry access — pricing varies by tier and term. We model cost per qualified inquiry on the actual package before recommending an upgrade." },
  { "q": "Will EC21 guarantee orders?", "a": "No marketplace can. EC21 delivers exposure and inquiries; orders depend on your pricing, MOQ, certifications, samples and response speed. We improve every one of those conversion factors and report inquiries honestly, qualified or not." },
  { "q": "Why are we listed but getting no inquiries?", "a": "Usually thin listings: missing specifications, no MOQ or trade terms, weak photos, or keywords buyers do not search. B2B buyers shortlist in minutes, and incomplete listings are skipped." },
  { "q": "How fast must inquiries be answered?", "a": "Same business day, ideally within hours. Buyers typically contact several suppliers at once, and the first credible quote often wins the conversation. We run the inbox to that standard." },
  { "q": "What company verification do we need?", "a": "Expect business registration and company detail verification, with certifications and export credentials strengthening your profile. We prepare the documentation file before applying." },
  { "q": "Who owns the EC21 account and leads?", "a": "You do, always. The account, listings, inquiry history and buyer contacts sit with your business. We operate with the access you grant, and documentation stays with you." },
  { "q": "Can EC21 run alongside Alibaba and Made-in-China?", "a": "Yes. One product catalogue and inquiry system can serve several B2B marketplaces, with listings tailored to each buyer audience so channels reinforce rather than duplicate each other." }
];

const heroStats = [
  { "icon": "fa-solid fa-globe", "value": "Global", "label": "Buyer reach" },
  { "icon": "fa-solid fa-envelope-open-text", "value": "Qualified", "label": "Buying leads" },
  { "icon": "fa-solid fa-chart-line", "value": "Faster", "label": "Inquiry response" },
  { "icon": "fa-solid fa-handshake", "value": "Trusted", "label": "Supplier profile" }
];

const heroChecks = [
  "Honest model first: EC21 generates inquiries, not orders — we build the listings and response system that turn leads into quotes",
  "Product listings written for how global buyers search: specifications, MOQ, certifications and trade terms up front",
  "Membership and promotion spend modelled against qualified inquiries, not vanity traffic"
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
  { "icon": "fa-solid fa-layer-group", "title": "Marketplaces in silos", "body": "EC21, Alibaba and trade shows run separately with no shared pipeline." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "EC21 Account Management", "body": "Profile, membership and the weekly inquiry and listing rhythm.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Product Listing & Catalog Management", "body": "Specifications, MOQ, certifications and imagery completed to trade standard." },
  { "num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "EC21 SEO & Buyer Discovery", "body": "Keyword research for how global buyers search products and suppliers.", "href": "/ecommerce-seo/" },
  { "num": "04", "icon": "fa-solid fa-envelope-open-text", "title": "Buying-Lead Generation", "body": "Lead targeting, inquiry qualification and quote follow-up systems." },
  { "num": "05", "icon": "fa-solid fa-rectangle-ad", "title": "EC21 Promotion & Visibility", "body": "Membership tiers and promotional placements modelled against qualified leads.", "href": "/ecommerce-ppc/" },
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
  ["Spend split across EC21, Alibaba and Made-in-China", "Promotion measured on qualified inquiries, not clicks", "Budget reallocated by lead quality each quarter"]
];

const healthLists: string[][] = [
  ["Profile verification and certification status monitoring", "Listing status — rejected or incomplete products", "Inquiry response-time tracking"],
  ["Quote and sample follow-up monitoring", "Lead qualification rate by market and category", "Competitor pricing and MOQ monitoring"],
  ["Documentation and compliance maintenance", "Trade-fair and sourcing-season calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/mic-tile-factory.webp", "alt": "A modern factory floor with production lines", "title": "Factory capability" },
  { "img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Product catalogue" },
  { "img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Certifications & compliance" },
  { "img": "/images/mic-tile-quality.webp", "alt": "Quality inspection of finished products", "title": "Quality control" },
  { "img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Supplier capabilities" },
  { "img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Global buyer demand" },
  { "img": "/images/mic-tile-packaging.webp", "alt": "Export packaging prepared for shipment", "title": "Export packaging" },
  { "img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Factory video tours" }
];

const creativeLists: string[][] = [
  ["Clean product photography on plain backgrounds", "Specification and dimension graphics buyers can forward internally", "Factory, line and QC imagery that proves capacity", "Certification documents presented clearly"],
  ["Company profile visuals matched to export markets", "Trade-fair and campaign creative", "Short factory and product videos for listings", "Catalogue PDFs buyers can download and share"]
];

const journeyLabels = ["Buyer search", "Product listing", "Inquiry", "Quote & sample"];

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
  { "goal": "Improve buyer discovery", "fit": "EC21 SEO plus category placement and profile trust signals." },
  { "goal": "Qualify leads faster", "fit": "Inquiry triage, response templates and quote follow-up." },
  { "goal": "Win sourcing seasons", "fit": "Listings and promotion ready before trade peaks." },
  { "goal": "Prove credibility", "fit": "Certifications, factory imagery and verified documentation." },
  { "goal": "Judge membership ROI", "fit": "Cost per qualified inquiry by category and market." },
  { "goal": "Expand across B2B channels", "fit": "EC21 alongside Alibaba and Made-in-China on one catalogue plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-globe", "title": "Global B2B Focus", "body": "EC21 buyers shortlist on specification, MOQ and credibility; we build listings that win that comparison." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Leads", "body": "EC21 delivers inquiries, not orders; we say so and optimize everything after the inquiry." },
  { "icon": "fa-solid fa-list-check", "title": "Specification Discipline", "body": "Product data treated as conversion work, not admin." },
  { "icon": "fa-solid fa-envelope-open-text", "title": "Fast Inquiry Handling", "body": "Same-business-day responses, because the first credible quote usually wins." },
  { "icon": "fa-solid fa-calendar-days", "title": "Trade Calendar Discipline", "body": "Sourcing seasons planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Lead-Quality Data", "body": "Qualification rate and quote pipeline drive decisions, not raw inquiry counts." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Cost per qualified inquiry — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "EC21 alongside Alibaba and Made-in-China, with one catalogue and pipeline." }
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
  { "name": "Kaisen Industrial", "sub": "EC21 — industrial components", "img": "/images/mic-case-kaisen.webp", "alt": "Industrial components arranged on a workbench", "gallery": "Kaisen specification rebuild", "challenge": "Capable factory, invisible listings: internal product codes as titles and no MOQ or certifications shown.", "services": "Catalogue, keywords and profile verification.", "strategy": "Rewrite listings around buyer search terms with full specifications and uploaded test reports.", "result": "Qualified inquiries from three new markets within two sourcing seasons.", "metrics": [{ "value": "More", "label": "Qualified inquiries" }, { "value": "Faster", "label": "Response time" }, { "value": "Higher", "label": "Quote rate" }] },
  { "name": "Nordray Lighting", "sub": "EC21 — LED lighting", "img": "/images/mic-case-nordray.webp", "alt": "LED lighting products in a bright showroom", "gallery": "Nordray buyer-market targeting", "challenge": "Inquiries from markets the company could not certify for, wasting weeks of quoting.", "services": "Lead targeting, compliance and follow-up.", "strategy": "Target listings and leads to certifiable markets, with documentation ready before quoting.", "result": "Wasted quotes down, sample requests from serious distributors up.", "metrics": [{ "value": "Fewer", "label": "Unqualified leads" }, { "value": "More", "label": "Sample requests" }, { "value": "Higher", "label": "Quote-to-order" }] },
  { "name": "Weiland Packaging", "sub": "EC21 — packaging machinery", "img": "/images/mic-case-weiland.webp", "alt": "Packaging machinery on a production line", "gallery": "Weiland factory video listings", "challenge": "High-value machinery sold on text alone, beside competitors with factory video and QC imagery.", "services": "Creative, listings and promotion.", "strategy": "Add factory video, capacity proof and dimension graphics, then feature proven lines in sourcing season.", "result": "Larger buyers inquiring, with shorter first-quote cycles.", "metrics": [{ "value": "Larger", "label": "Buyer size" }, { "value": "Shorter", "label": "Quote cycle" }, { "value": "More", "label": "Trade-fair meetings" }] }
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
    <div className="ec2-card-head">
      <span className="ec2-tile ec2-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ec2-list-card">
      <div className="ec2-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Ec21B2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ec2-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">EC21 B2B Agency</Pill>
              <h1>EC21 Agency for Global B2B Exporters</h1>
              <p className="lead">EC21 is one of the original global B2B marketplaces — founded in Korea, connecting manufacturers and exporters with buyers searching for products, suppliers and trade leads across Asia, the Middle East, Europe and the Americas. On EC21, visibility is earned through complete product listings, a credible company profile and fast, professional inquiry handling. We build and run that presence for exporters, so buying leads become quoted, qualified conversations.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ec2-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your EC21 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ec2-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing export shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ec2-hero-stats">
                {heroStats.map((s) => (
                  <div className="ec2-hero-stat" key={s.label}>
                    <span className="ec2-hero-stat-icon">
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
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>EC21 seller challenges we solve</h2>
            <p className="lead">EC21 rewards exporters who look credible and answer fast. Most stalled suppliers have a listing, documentation or response problem long before price is the issue.</p>
          </div>
          <div className="ec2-prob-grid">
            {problems.map((pr) => (
              <article className="ec2-prob-card" key={pr.title}>
                <span className="ec2-tile ec2-tile-orange ec2-tile-lg">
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
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our EC21 services</h2>
            <p className="lead">Eight services covering the whole B2B lead operation. Profile credibility, listing completeness and inquiry handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ec2-services-grid">
            {services.map((sv) => (
              <article className="ec2-service-card" key={sv.num}>
                <p className="ec2-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ec2-closing">Selling B2B elsewhere too? See <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Inquiry response speed and catalogue freshness are the two things that most often hold a supplier back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ec2-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to EC21.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because buyers shortlist suppliers from listings before any conversation starts.</p>
          </div>
          <div className="ec2-ops-grid">
            {catalogCards.map((c) => (
              <article className="ec2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ec2-closing">On the last few exporters we took on, listings had no MOQ or lead time. Adding both is usually free inquiry quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>EC21 search &amp; organic visibility</h2>
            <p className="lead">EC21 discovery mixes product search, category browsing, buying leads and supplier profiles. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ec2-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>EC21 advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on EC21 centre on membership tiers and featured visibility. Timing them to sourcing seasons matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ec2-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in B2B comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ec2-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ec2-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ec2-bullets-card">
            <div className="ec2-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ec2-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ec2-page ec2-navy">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the buyer, so optimization means everything upstream — and on EC21, specification clarity, credibility and response speed do much of the selling.</p>
          </div>
          <div className="ec2-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ec2-journey-item">
                <h4 className="ec2-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ec2-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ec2-conv-grid">
            {conversionCards.map((c) => (
              <article className="ec2-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ec2-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ec2-closing ec2-closing-navy">A supplier that only chases inquiry volume drowns in unqualified leads. Building qualification into listings is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ec2-page">
        <div className="container">
          <div className="ec2-head">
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
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The trade calendar concentrates around sourcing seasons and major trade fairs. Planning listings and promotion around them decides a large share of the year.</p>
          </div>
          <div className="ec2-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ec2-timeline-item">
                <h4 className="ec2-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ec2-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ec2-ops-grid">
            {campaignCards.map((c) => (
              <article className="ec2-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ec2-closing">Sourcing peaks are won on catalogue and documentation preparation, not last-minute upgrades. Treating trade season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our EC21 growth process</h2>
            <p className="lead">Six steps. Profile credibility and catalogue completeness sit at the front, because nothing else can start until buyers can find and trust you.</p>
          </div>
          <div className="ec2-steps-grid">
            {steps.map((st) => (
              <article className="ec2-step-card" key={st.num}>
                <p className="ec2-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ec2-closing">Buying promotion for incomplete listings is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>EC21 services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ec2-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ec2-compare-row${i % 2 === 1 ? " ec2-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for EC21</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ec2-why-grid">
            {whyUs.map((w) => (
              <article className="ec2-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>EC21 results &amp; case studies</h2>
            <p className="lead">Three exporters with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ec2-case-grid">
            {cases.map((c) => (
              <article className="ec2-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ec2-case-sub">{c.sub}</p>
                <Image className="ec2-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ec2-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ec2-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ec2-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ec2-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ec2-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ec2-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ec2-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ec2-case-btns">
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
      <section className="section ec2-page">
        <div className="container">
          <div className="ec2-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>EC21 FAQs</h2>
            <p className="lead">Eight questions that come up in most EC21 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ec2-page final-cta-blue ec2-cta">
        <div className="container">
          <h2>Find out what your company could do on EC21</h2>
          <p className="lead">Book an EC21 audit. We will review profile credibility, catalogue quality, keywords, certifications and inquiry handling, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ec2-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your EC21 audit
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
