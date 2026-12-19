import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OrangeShine Agency | LA Wholesale Fashion Marketplace Services",
  description: "OrangeShine agency services: Los Angeles wholesale fashion catalogue, pack pricing, MOQs, buyer verification, credit terms and reorder operations for apparel vendors.",
  alternates: { canonical: "https://dazzlecommerce.com/orangeshine-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/orangeshine-b2b-agency/", siteName: "Dazzle Commerce",
    title: "OrangeShine Agency | LA Wholesale Fashion Marketplace Services", description: "OrangeShine agency services: Los Angeles wholesale fashion catalogue, pack pricing, MOQs, buyer verification, credit terms and reorder operations for apparel vendors.",
  },
  twitter: {
    card: "summary_large_image", title: "OrangeShine Agency | LA Wholesale Fashion Marketplace Services", description: "OrangeShine agency services: Los Angeles wholesale fashion catalogue, pack pricing, MOQs, buyer verification, credit terms and reorder operations for apparel vendors.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [{"q": "What is OrangeShine, exactly?", "a": "OrangeShine is a Los Angeles-based B2B wholesale fashion marketplace: apparel vendors, many from the LA Fashion District, list styles by the pack and verified boutiques and retailers order online. It is trade wholesale, not a consumer store."}, {"q": "What happened to LAShowroom?", "a": "LAShowroom closed in September 2024 and its business was folded into FashionGo. Vendors who relied on it have had to rebuild that reach on remaining platforms such as OrangeShine and FashionGo, which is exactly the migration and catalogue work we help with."}, {"q": "Can you guarantee boutique orders?", "a": "No. Boutiques commit on style, pack price, margin, ship date and how the last delivery sold. We make newness, imagery, packs and dates right and report style-level results; guaranteed fashion wholesale does not exist."}, {"q": "What does OrangeShine cost in general?", "a": "Vendor costs generally follow your current OrangeShine agreement — platform or commission terms, plus photography, promotions, freight and any credit you extend. We model your actual terms per pack before setting prices."}, {"q": "How do MOQs and pack ratios work?", "a": "Styles generally sell in pre-packed size ratios with a minimum per style or colour. Ratios that do not match boutique demand, or minimums a small store cannot finance, quietly kill first orders, so we set packs from the buyer's rail backwards."}, {"q": "How does buyer verification work?", "a": "Wholesale marketplaces generally verify that buyers are genuine retailers, typically with business and resale documentation, so pack pricing stays trade-only. We still check who is ordering on credit rather than treating verification as a credit decision."}, {"q": "What about credit terms and payment?", "a": "Terms vary by vendor and buyer history, from card payment to net terms for established accounts. Credit needs limits, ageing and follow-up; fashion wholesale has buried many vendors who shipped first and checked later."}, {"q": "Who owns the OrangeShine account?", "a": "Your company does, with its styles, imagery and buyer history. We work under granted access and document the catalogue and terms so your team can run it without us."}];

const heroStats = [{"icon": "fa-solid fa-location-dot", "value": "LA", "label": "Fashion District wholesale"}, {"icon": "fa-solid fa-shirt", "value": "Apparel", "label": "Women's fashion by the pack"}, {"icon": "fa-solid fa-user-check", "value": "Verified", "label": "Boutique buyers"}, {"icon": "fa-solid fa-boxes-stacked", "value": "Packs", "label": "MOQs & size ratios"}];

const heroChecks = ["Honest model first: OrangeShine is pack wholesale to verified boutiques — price, ship date and newness decide, not brand storytelling", "Styles built by colour, pack ratio, minimum and ship date, with imagery a boutique can buy a rail from", "Credit terms, damages and reorders managed so a first pack becomes a standing account"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [{"icon": "fa-solid fa-door-closed", "title": "Retail habits online", "body": "Single-unit thinking on a marketplace that buys packs."}, {"icon": "fa-solid fa-file-circle-exclamation", "title": "Pack ratios unclear", "body": "Size runs and minimums discovered in the cart."}, {"icon": "fa-solid fa-certificate", "title": "Ship dates fiction", "body": "Pre-orders dated by hope, boutiques burned once."}, {"icon": "fa-solid fa-gavel", "title": "Imagery that hides the garment", "body": "Filters and angles where buyers need fabric and fit."}, {"icon": "fa-solid fa-dollar-sign", "title": "Pack price unworked", "body": "Freight and promotions never in the margin."}, {"icon": "fa-solid fa-clock", "title": "New arrivals in bursts", "body": "Two hundred styles one week, silence for a month."}, {"icon": "fa-solid fa-file-invoice", "title": "Credit given loosely", "body": "Terms extended without verification or limits."}, {"icon": "fa-solid fa-truck-fast", "title": "Damages argued", "body": "Faulty pieces disputed instead of credited cleanly."}, {"icon": "fa-solid fa-shield-halved", "title": "Heroes out of stock", "body": "Proven styles gone while slow lines fill the page."}, {"icon": "fa-solid fa-box-open", "title": "Colours misrepresented", "body": "Returns created by the photograph, not the garment."}, {"icon": "fa-solid fa-chart-pie", "title": "No style-level read", "body": "Orders counted, sell-through by style never read."}, {"icon": "fa-solid fa-handshake", "title": "Showroom and online split", "body": "Two inventories, two prices, one confused buyer."}];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [{"num": "01", "icon": "fa-solid fa-gears", "title": "OrangeShine Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or partner configuration, and the weekly wholesale fashion catalogue rhythm."}, {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Catalogue And Pack Build", "body": "Structured by style, colour, pack ratio and ship date, with pack prices, minimums, ship dates and payment terms stated up front."}, {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which verified boutiques and apparel retailers actually need this range, at what margin."}, {"num": "04", "icon": "fa-solid fa-handshake", "title": "Boutique Reach & Reorders", "body": "New arrivals cadenced to boutique buying, proven styles kept in stock, reorders prompted before the rail empties."}, {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Margin, OrangeShine's vendor terms under your current agreement, photography, promotions, freight and credit modelled together."}, {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit budget from."}, {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Picking packs, shipping on date and handling damages cleanly, confirmations, changes and follow-up owned end to end."}, {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First orders, reorders and contribution by account, plus adjacent B2B routes."}];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [{"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among verified boutiques and apparel retailers", "Competitor ranges, packs and price positions reviewed", "Requirements by style, colour, pack ratio and ship date checked before upload"]}, {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and style, colour, pack ratio and ship date complete per item", "Pack prices, minimums, ship dates and payment terms stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]}, {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["The wholesale fashion catalogue in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, eligibility or verification respected", "New lines and discontinued items tracked"]}, {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]}];

const operationsLists: string[][] = [["Account management — wholesale fashion catalogue, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, RFQs or orders answered to a service level", "Samples, documents or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — picking packs, shipping on date and handling damages cleanly", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement verified boutiques and apparel retailers actually browse and filter by", "Completeness by style, colour, pack ratio and ship date against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on new-arrival velocity, clear pack imagery, price and a ship date boutiques can plan around", "Margin and availability as trust inputs", "Reviews, velocity or delivery evidence where genuine"], ["Territories, categories and capability stated accurately", "The wholesale fashion catalogue refreshed as ranges and rules change", "Competitor tracking across B2B channels"]];

const paidLists: string[][] = [["Real costs first: OrangeShine's vendor terms under your current agreement, photography, promotions, freight and credit", "No spend presented as guaranteed distribution or job flow", "Samples and promotions tied to named accounts"], ["Economics of first orders separated from reorders", "Discount floors agreed before promotions run", "Freight costed by zone and order size"], ["Working capital reserved for stock or materials before payment", "Spend judged on reorders and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — late ship dates, pack errors, damages and credit exposure", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Fashion seasons, market weeks and boutique replenishment cycles awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean photography per style, colour, pack ratio and ship date", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, delivery or range evidence where genuine", "Samples and documents tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [{"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"}, {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"}, {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"}, {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"}, {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Capability"}, {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"}, {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"}, {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Company video"}];

const journeyLabels = ["Style listed", "Boutique order", "Packs shipped", "Reorder"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [{"title": "Ready", "items": ["The wholesale fashion catalogue complete and accurate", "Pack prices, minimums, ship dates and payment terms stated", "Stock, capacity and dates buyers can trust"]}, {"title": "Chosen", "items": ["Margin and fit clear for verified boutiques and apparel retailers", "Imagery and data that answer questions", "Enquiries and samples followed up"]}, {"title": "Ordered", "items": ["Minimums and scope a first commitment can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]}, {"title": "Reordered", "items": ["Picking packs, shipping on date and handling damages cleanly on time", "Problems fixed without argument", "Replenishment or repeat work prompted on rhythm"]}];

const campaignTimeline = ["Plan", "Styles", "New arrivals", "Orders", "Shipping", "Review"];

const campaignCards: OpsCard[] = [{"icon": "fa-solid fa-calendar-days", "title": "B2B Calendar", "items": ["Fashion seasons, market weeks and boutique replenishment cycles planned ahead", "Catalogue, stock or capacity ready before buyers commit", "Capacity checked against likely demand"]}, {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts and jobs prioritised by fit and margin", "Outreach, quoting and follow-up with named owners", "Samples and terms never left dangling"]}, {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines and processes deepened first", "New lines entered with evidence", "Exclusives, territories and controls respected"]}, {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First orders and reorders by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]}];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [{"num": "01", "title": "Audit", "body": "Account, wholesale fashion catalogue, pricing, terms, fulfilment and past orders. You keep the document either way."}, {"num": "02", "title": "Research", "body": "Buyer and category demand among verified boutiques and apparel retailers, with unit economics and working capital in it."}, {"num": "03", "title": "Build the Strategy", "body": "Twelve months around fashion seasons, market weeks and boutique replenishment cycles, with target accounts and named owners."}, {"num": "04", "title": "Set Up Properly", "body": "The wholesale fashion catalogue, data, eligibility and terms before any buyer is chased."}, {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts and jobs only, priced to deliver, followed up on schedule."}, {"num": "06", "title": "Deliver & Scale", "body": "Reorders protected first, then adjacent categories or B2B channels."}];

const fitRows = [{"goal": "Set up OrangeShine correctly", "fit": "Account, wholesale fashion catalogue and terms in your legal name, configured once."}, {"goal": "Get the catalogue complete", "fit": "Data, imagery and style, colour, pack ratio and ship date fixed together, not piecemeal."}, {"goal": "Stop losing on terms", "fit": "Pack prices, minimums, ship dates and payment terms plain before the first commitment."}, {"goal": "Reach fitted buyers", "fit": "Focus on verified boutiques and apparel retailers who can actually buy the range."}, {"goal": "Price B2B safely", "fit": "Margin, platform costs, freight and credit in every price."}, {"goal": "Deliver without drama", "fit": "Picking packs, shipping on date and handling damages cleanly, tracked to the buyer."}, {"goal": "Turn tests into reorders", "fit": "Samples and first orders followed to repeat business."}, {"goal": "Expand B2B beyond OrangeShine", "fit": "FashionGo, Faire and your own showroom on one catalogue plan."}];

const whyUs = [{"icon": "fa-solid fa-store", "title": "B2B, Not Retail", "body": "OrangeShine buyers commit working capital; we work to buying logic, not consumer habits."}, {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing B2B orders or acceptance is selling something else. We say so plainly."}, {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the wholesale fashion catalogue long before the pitch."}, {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."}, {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Fashion seasons, market weeks and boutique replenishment cycles tracked, not remembered."}, {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First orders flatter; reorders and contribution decide."}, {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."}, {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "OrangeShine alongside FashionGo, Faire and your own showroom, one catalogue and pipeline."}];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [{"name": "Illustrative: LA Womenswear Vendor", "sub": "OrangeShine — womenswear, Fashion District", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Catalogue and pack rebuild", "challenge": "Showroom photos, unclear ratios and ship dates nobody trusted.", "services": "Packs, imagery and dates.", "strategy": "Ratios and minimums stated per style, pre-orders dated from production.", "result": "Boutiques could buy a rail without calling the showroom.", "metrics": [{"value": "Clear", "label": "Packs"}, {"value": "Real", "label": "Ship dates"}, {"value": "Stated", "label": "MOQs"}]}, {"name": "Illustrative: Vendor Consolidating Online Wholesale", "sub": "OrangeShine — catalogue migration", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Platform migration operations", "challenge": "Reach scattered across closed and ageing channels, catalogue trapped in old exports.", "services": "Catalogue rebuild and new-arrival cadence.", "strategy": "Proven styles first, newness weekly, heroes kept in stock.", "result": "A working online wholesale channel again, not an archive.", "metrics": [{"value": "Rebuilt", "label": "Catalogue"}, {"value": "Weekly", "label": "Newness"}, {"value": "In stock", "label": "Heroes"}]}, {"name": "Illustrative: Dresses and Occasion Label", "sub": "OrangeShine — dresses, boutique accounts", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Credit and reorder discipline", "challenge": "Net terms for everyone, damages argued, reorders left to chance.", "services": "Credit limits and reorder rhythm.", "strategy": "Verified accounts, limits by history, damages credited cleanly.", "result": "First packs that turned into standing accounts.", "metrics": [{"value": "Limited", "label": "Credit"}, {"value": "Clean", "label": "Damages"}, {"value": "Prompted", "label": "Reorders"}]}];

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
    <div className="org-card-head">
      <span className="org-tile org-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="org-list-card">
      <div className="org-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OrangeShineB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero org-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">OrangeShine B2B Agency</Pill>
              <h1>OrangeShine Agency for Vendors Selling LA Wholesale Fashion Online</h1>
              <p className="lead">OrangeShine is a Los Angeles wholesale fashion marketplace where apparel vendors sell by the pack to verified boutiques and retailers, alongside the Fashion District showrooms many of them still run. Vendors are consolidating their online wholesale on fewer platforms — and the catalogue has to earn its place on each one.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row org-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your OrangeShine audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="org-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="org-hero-stats">
                {heroStats.map((s) => (
                  <div className="org-hero-stat" key={s.label}>
                    <span className="org-hero-stat-icon">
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
      <section className="section org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OrangeShine challenges we solve</h2>
            <p className="lead">OrangeShine rewards a ready range, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for verified boutiques and apparel retailers to arrive uninvited.</p>
          </div>
          <div className="org-prob-grid">
            {problems.map((pr) => (
              <article className="org-prob-card" key={pr.title}>
                <span className="org-tile org-tile-orange org-tile-lg">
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
      <section className="section section-soft org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OrangeShine services</h2>
            <p className="lead">Eight services covering the whole B2B operation. The wholesale fashion catalogue and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="org-services-grid">
            {services.map((sv) => (
              <article className="org-service-card" key={sv.num}>
                <p className="org-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="org-closing">Selling wholesale fashion elsewhere too? See <Link href="/fashiongo-b2b-agency/">FashionGo</Link>, <Link href="/faire-wholesale-management/">Faire</Link> or <Link href="/platforms/">all 484 platforms we support</Link> — 76 storefronts, 371 consumer marketplaces and 37 B2B platforms.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>OrangeShine account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="org-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to B2B deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale fashion catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Verified boutiques and apparel retailers validate the style, colour, pack ratio and ship date, margin and terms before committing working capital.</p>
          </div>
          <div className="org-ops-grid">
            {catalogCards.map((c) => (
              <article className="org-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="org-closing">In most B2B accounts we audit, the blockers are data, eligibility and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>OrangeShine visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to B2B demand. Discovery comes from new-arrival velocity, clear pack imagery, price and a ship date boutiques can plan around, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="org-closing">B2B discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>OrangeShine costs, pricing &amp; B2B economics</h2>
            <p className="lead">Paid growth here means OrangeShine's vendor terms under your current agreement, photography, promotions, freight and credit — modelled per line or job, not discovered after the first commitment.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="org-closing">No agency can buy distribution, acceptance or guaranteed B2B orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in B2B. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="org-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="org-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="org-bullets-card">
            <div className="org-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="org-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section org-page org-navy">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the platform. You control readiness, terms, your floor price and whether delivery earns the repeat business.</p>
          </div>
          <div className="org-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="org-journey-item">
                <h4 className="org-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right org-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="org-conv-grid">
            {conversionCards.map((c) => (
              <article className="org-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list org-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="org-closing org-closing-navy">A business that chases every account drowns in unprofitable first orders. Fit and repeat discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>OrangeShine operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock or capacity, late ship dates, pack errors, damages and credit exposure, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>B2B seasons &amp; buying cycles</h2>
            <p className="lead">B2B follows fashion seasons, market weeks and boutique replenishment cycles. Catalogue, stock or capacity ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="org-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="org-timeline-item">
                <h4 className="org-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right org-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="org-ops-grid">
            {campaignCards.map((c) => (
              <article className="org-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="org-closing">Buying cycles are won on catalogue, stock and capacity preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OrangeShine growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="org-steps-grid">
            {steps.map((st) => (
              <article className="org-step-card" key={st.num}>
                <p className="org-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="org-closing">Chasing buyers with an incomplete wholesale fashion catalogue is the most common wasted effort on OrangeShine. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>OrangeShine services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most apparel vendors need catalogue and repeat discipline, not more listings.</p>
          </div>
          <div className="org-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`org-compare-row${i % 2 === 1 ? " org-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for OrangeShine</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="org-why-grid">
            {whyUs.map((w) => (
              <article className="org-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OrangeShine programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="org-case-grid">
            {cases.map((c) => (
              <article className="org-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="org-case-sub">{c.sub}</p>
                <Image className="org-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="org-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="org-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="org-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="org-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="org-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="org-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="org-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row org-case-btns">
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
      <section className="section org-page">
        <div className="container">
          <div className="org-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OrangeShine FAQs</h2>
            <p className="lead">Eight questions that come up in most OrangeShine conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section org-page final-cta-blue org-cta">
        <div className="container">
          <h2>Find out whether your range fits OrangeShine</h2>
          <p className="lead">Book a OrangeShine audit. We will review fit and eligibility, the wholesale fashion catalogue, pack prices, minimums, ship dates and payment terms, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row org-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your OrangeShine audit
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
