import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "FashionGo Agency | US Wholesale Fashion Marketplace Services",
  description: "FashionGo agency services: wholesale fashion catalog, pack and MOQ strategy, imagery, buyer outreach and order operations for verified US retailers — no guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/fashiongo-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/fashiongo-b2b-agency/", siteName: "Dazzle Commerce",
    title: "FashionGo Agency | US Wholesale Fashion Marketplace Services", description: "FashionGo agency services: wholesale fashion catalog, pack and MOQ strategy, imagery, buyer outreach and order operations for verified US retailers — no guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "FashionGo Agency | US Wholesale Fashion Marketplace Services", description: "FashionGo agency services: wholesale fashion catalog, pack and MOQ strategy, imagery, buyer outreach and order operations for verified US retailers — no guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {"q": "What is FashionGo, and who buys there?", "a": "FashionGo is a US B2B wholesale fashion marketplace with roots in the Los Angeles Fashion District. Wholesalers and brands list apparel, footwear and accessories; buyers are verified retailers — boutiques, online stores and chains — buying packs and size runs for resale. Prices and ordering sit behind retailer verification, so it behaves nothing like a consumer shop."},
  {"q": "Who can sell on FashionGo?", "a": "Generally a legitimate wholesale business with the business and tax documentation the platform asks for, real inventory or reliable production, and wholesale pricing that leaves a retailer margin. Category and brand rules change, so we check current seller requirements before building a catalog. Dropshipping a consumer catalogue at retail prices is not a fit."},
  {"q": "Can you guarantee wholesale orders?", "a": "No. Orders depend on trend, price, pack structure, imagery, stock, shipping speed and what a buyer already has on the rail. We improve everything you control and report buyer views, enquiries and reorders honestly. Anyone guaranteeing boutique orders is selling a promise, not a channel."},
  {"q": "What does selling on FashionGo cost in general?", "a": "Budget in general terms for any membership, listing or transaction costs under current platform policy, plus photography, samples, packaging, freight, returns and the working capital tied up in packs. We model your current terms per style rather than quoting a fixed fee here, because platform pricing changes."},
  {"q": "How should MOQs and prepacks be set?", "a": "Around how a small boutique actually buys: a pack price it can test, a size ratio that matches its customer, and a minimum that still covers your pick and freight. A cheap unit price inside an unusable size run is not cheap. We test pack structures against reorder behaviour, not against hope."},
  {"q": "What imagery do fashion buyers need?", "a": "On-model shots that show fit, clean flats, fabric and construction detail, every colourway, and honest colour. Buyers cannot handle the garment, so fabric content, sizing notes and pack contents do the work a rail would do in the Fashion District."},
  {"q": "How do terms, credit and shipping work?", "a": "Terms vary by seller, buyer and current platform options: payment timing, any Net or credit arrangements, freight responsibility, restock and return rules all need stating up front. Ambiguous terms are the fastest way to lose a reorder, so we write them plainly and price freight into the pack."},
  {"q": "Who owns the FashionGo account?", "a": "Your business does, in your legal name with your banking and tax details. We work under the access you grant, keep a record of changes, and never list your line under someone else's storefront."},
];

const heroStats = [
  {"icon": "fa-solid fa-shirt", "value": "Apparel", "label": "Wholesale fashion, by the pack"},
  {"icon": "fa-solid fa-store", "value": "Verified", "label": "Retailer accounts only"},
  {"icon": "fa-solid fa-layer-group", "value": "Packs", "label": "Size ratios & prepacks"},
  {"icon": "fa-solid fa-location-dot", "value": "LA roots", "label": "Fashion District heritage"},
];

const heroChecks = ["Honest model first: verified-retailer traffic is not consumer traffic, and a listing guarantees no pack orders, ever", "Prepacks, size ratios, MOQs, restock dates and shipping terms stated before a buyer has to ask", "Imagery that sells a rail: on-model, flat, fabric detail and colourways, refreshed with every drop"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {"icon": "fa-solid fa-door-closed", "title": "Retail catalogue, wholesale prices", "body": "Consumer copy and single-unit thinking in a pack-buying marketplace."},
  {"icon": "fa-solid fa-file-circle-exclamation", "title": "Size runs buyers refuse", "body": "Prepacks weighted to sizes boutiques cannot sell through."},
  {"icon": "fa-solid fa-certificate", "title": "MOQ set by warehouse", "body": "Minimums that suit the stockroom and kill the first test order."},
  {"icon": "fa-solid fa-gavel", "title": "Imagery that hides fit", "body": "Flats only, no on-model, no fabric detail, colours that lie."},
  {"icon": "fa-solid fa-dollar-sign", "title": "Stale new arrivals", "body": "Last season still leading the storefront while drops go unlisted."},
  {"icon": "fa-solid fa-clock", "title": "Stock that is not stock", "body": "Sold-out colourways listed, restock dates nobody updates."},
  {"icon": "fa-solid fa-file-invoice", "title": "Terms left vague", "body": "Freight, returns and payment timing discovered after the order."},
  {"icon": "fa-solid fa-truck-fast", "title": "Slow buyer replies", "body": "Enquiries answered days later, after the open-to-buy is spent."},
  {"icon": "fa-solid fa-shield-halved", "title": "Trend without margin", "body": "Styles copied at prices that leave the retailer nothing."},
  {"icon": "fa-solid fa-box-open", "title": "No reorder system", "body": "First orders celebrated, restock and reorder prompts absent."},
  {"icon": "fa-solid fa-chart-pie", "title": "Shipping surprises", "body": "Freight eating the pack margin on small first orders."},
  {"icon": "fa-solid fa-handshake", "title": "Guaranteed-order agents", "body": "Fees charged against boutique orders nobody can promise."},
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {"num": "01", "icon": "fa-solid fa-gears", "title": "FashionGo Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or subscription configuration, and the weekly wholesale catalog rhythm."},
  {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Wholesale Catalog Build", "body": "Apparel, footwear and accessories structured by prepack and size run, with pack MOQs, size ratios, restock dates and freight stated up front."},
  {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which boutique and independent retail buyers actually buy this range, at what margin."},
  {"num": "04", "icon": "fa-solid fa-handshake", "title": "Buyer Outreach & Adoption", "body": "Existing accounts onboarded, new buyers approached with evidence, not blasts."},
  {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Wholesale margin, membership or listing costs where they apply, freight and working capital modelled together."},
  {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit shelf or rail space from."},
  {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Pick, pack and ship from your own warehouse, confirmations, changes and reorders owned end to end."},
  {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First orders, reorders and contribution by account, plus adjacent B2B routes."},
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among boutique and independent retail buyers", "Competitor ranges, packs and price positions reviewed", "Requirements by prepack and size run checked before upload"]},
  {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and prepack and size run complete per item", "Pack moqs, size ratios, restock dates and freight stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]},
  {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Apparel, footwear and accessories in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, price lists or verification respected", "New lines and discontinued items tracked"]},
  {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]},
];

const operationsLists: string[][] = [["Account management — wholesale catalog, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, appointments or orders answered to a service level", "Samples, linesheets or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — pick, pack and ship from your own warehouse", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement boutique and independent retail buyers actually browse and filter by", "Completeness by prepack and size run against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on category placement, new-arrival freshness, imagery and response speed", "Margin and availability as trust inputs", "Reviews, velocity or sell-through evidence where genuine"], ["Territories, categories and capability stated accurately", "Wholesale catalog refreshed as ranges and rules change", "Competitor tracking across wholesale channels"]];

const paidLists: string[][] = [["Real costs first: membership or listing costs where they apply, commissions or transaction terms under current platform policy, samples, imagery and freight", "No spend presented as guaranteed distribution", "Samples and promotions tied to named accounts"], ["First-order economics separated from reorder economics", "Discount floors agreed before promotions run", "Freight subsidies costed by zone and order size"], ["Working capital reserved for stock before payment", "Spend judged on reorders and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — returns, damaged packs and size-run stockouts", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Market weeks, seasonal drops and reorder windows awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per prepack and size run", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, sell-through or range evidence where genuine", "Samples and swatches tracked to outcome", "A versioned asset library, dated and owned"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {"img": "/images/mic-tile-factory.webp", "alt": "Products moving along a factory conveyor", "title": "Production & supply"},
  {"img": "/images/mic-tile-main.webp", "alt": "Products arranged for a B2B catalogue photograph", "title": "Catalogue imagery"},
  {"img": "/images/mic-tile-cert.webp", "alt": "Certification documents and quality seals", "title": "Compliance & documents"},
  {"img": "/images/mic-tile-quality.webp", "alt": "A worker folding and inspecting fabric in a factory", "title": "Quality control"},
  {"img": "/images/b2b-capabilities.webp", "alt": "A team reviewing manufacturing capabilities", "title": "Brand capability"},
  {"img": "/images/b2b-demand.webp", "alt": "Charts showing global product demand", "title": "Buyer demand"},
  {"img": "/images/mic-tile-packaging.webp", "alt": "Rows of pallets in a distribution warehouse", "title": "Packing & dispatch"},
  {"img": "/images/mic-tile-video.webp", "alt": "Filming a factory tour video", "title": "Brand video"},
];

const journeyLabels = ["Buyer browses", "Pack & terms checked", "Order placed", "Shipped & reordered"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {"title": "Ready", "items": ["Wholesale catalog complete and accurate", "Pack moqs, size ratios, restock dates and freight stated", "Stock and dates buyers can trust"]},
  {"title": "Chosen", "items": ["Margin clear for boutique and independent retail buyers", "Imagery and data that answer questions", "Samples or appointments followed up"]},
  {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]},
  {"title": "Reordered", "items": ["Pick, pack and ship from your own warehouse on time", "Problems fixed without argument", "Replenishment prompted on rhythm"]},
];

const campaignTimeline = ["Plan", "Catalog", "New drop", "Market week", "Reorders", "Review"];

const campaignCards: OpsCard[] = [
  {"icon": "fa-solid fa-calendar-days", "title": "Wholesale Calendar", "items": ["Market weeks, seasonal drops and reorder windows planned ahead", "Catalogue and stock ready before buyers commit", "Capacity checked against likely orders"]},
  {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts prioritised by fit and margin", "Outreach and appointments with named owners", "Samples and terms never left dangling"]},
  {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Exclusives and territories respected"]},
  {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First orders and reorders by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]},
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {"num": "01", "title": "Audit", "body": "Account, wholesale catalog, pricing, terms, fulfilment and past orders. You keep the document either way."},
  {"num": "02", "title": "Research", "body": "Buyer and category demand among boutique and independent retail buyers, with unit economics and working capital in it."},
  {"num": "03", "title": "Build the Strategy", "body": "Twelve months around market weeks, seasonal drops and reorder windows, with target accounts and named owners."},
  {"num": "04", "title": "Set Up Properly", "body": "Wholesale catalog, data, permissions and terms before any buyer is chased."},
  {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts only, priced to deliver, followed up on schedule."},
  {"num": "06", "title": "Deliver & Scale", "body": "Reorders protected first, then adjacent categories or B2B channels."},
];

const fitRows = [
  {"goal": "Set up FashionGo correctly", "fit": "Account, wholesale catalog and terms in your legal name, configured once."},
  {"goal": "Get the catalogue complete", "fit": "Data, imagery and prepack and size run fixed together, not piecemeal."},
  {"goal": "Stop losing on terms", "fit": "Pack moqs, size ratios, restock dates and freight plain before the first order."},
  {"goal": "Reach fitted buyers", "fit": "Outreach to boutique and independent retail buyers who can actually buy the range."},
  {"goal": "Price wholesale safely", "fit": "Margin, platform costs, freight and credit in every price."},
  {"goal": "Deliver without drama", "fit": "Pick, pack and ship from your own warehouse, tracked to the buyer."},
  {"goal": "Turn tests into reorders", "fit": "Samples and first orders followed to replenishment."},
  {"goal": "Expand B2B beyond FashionGo", "fit": "Faire, Alibaba and direct wholesale on one catalogue plan."},
];

const whyUs = [
  {"icon": "fa-solid fa-store", "title": "Wholesale, Not Retail", "body": "FashionGo buyers commit working capital; we work to buying logic, not consumer habits."},
  {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing wholesale orders is selling something else. We say so plainly."},
  {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the wholesale catalog long before the pitch."},
  {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."},
  {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Market weeks, seasonal drops and reorder windows tracked, not remembered."},
  {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First orders flatter; reorders and contribution decide."},
  {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."},
  {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "FashionGo alongside Faire and direct wholesale, one catalogue and pipeline."},
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {"name": "Illustrative: LA Womenswear Wholesaler", "sub": "FashionGo — contemporary womenswear, California", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "Catalog and pack restructure", "challenge": "Strong line, consumer-style listings, size runs boutiques kept rejecting.", "services": "Catalog, imagery and pack strategy.", "strategy": "Rebuild prepacks around boutique size curves, shoot on-model, lead with new drops.", "result": "A storefront buyers can order from without messaging first.", "metrics": [{"value": "Packs", "label": "Rebuilt"}, {"value": "On-model", "label": "Imagery"}, {"value": "Fresh", "label": "Drops"}]},
  {"name": "Illustrative: Texas Accessories Brand", "sub": "FashionGo — bags and accessories", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "MOQ and terms programme", "challenge": "Minimums set for chains while the buyers arriving were small boutiques.", "services": "MOQ, freight and terms modelling.", "strategy": "Test-order packs, freight priced in, return rules stated plainly.", "result": "First orders became affordable without giving away margin.", "metrics": [{"value": "Testable", "label": "MOQ"}, {"value": "Clear", "label": "Terms"}, {"value": "Priced", "label": "Freight"}]},
  {"name": "Illustrative: New York Footwear Line", "sub": "FashionGo — footwear, seasonal drops", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Seasonal drop calendar", "challenge": "Good sell-through in person, listings uploaded after market weeks ended.", "services": "Drop calendar and buyer outreach.", "strategy": "Catalog ready before the season, restock dates maintained weekly.", "result": "Buyers saw the line while open-to-buy still existed.", "metrics": [{"value": "Ready", "label": "Pre-season"}, {"value": "Current", "label": "Stock"}, {"value": "Reorders", "label": "Tracked"}]},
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
    <div className="fgo-card-head">
      <span className="fgo-tile fgo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fgo-list-card">
      <div className="fgo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FashionGoB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fgo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">FashionGo B2B Agency</Pill>
              <h1>FashionGo Agency for Wholesale Fashion Brands Selling to US Boutiques</h1>
              <p className="lead">FashionGo grew out of the LA Fashion District and puts apparel, footwear and accessories wholesalers in front of verified retailers who buy by the pack, not by the piece. We build the catalog, imagery, size runs and terms a boutique buyer needs to commit — and we never guarantee orders.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fgo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your FashionGo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fgo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fgo-hero-stats">
                {heroStats.map((s) => (
                  <div className="fgo-hero-stat" key={s.label}>
                    <span className="fgo-hero-stat-icon">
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
      <section className="section fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>FashionGo challenges we solve</h2>
            <p className="lead">FashionGo rewards ready ranges, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for boutique and independent retail buyers to arrive uninvited.</p>
          </div>
          <div className="fgo-prob-grid">
            {problems.map((pr) => (
              <article className="fgo-prob-card" key={pr.title}>
                <span className="fgo-tile fgo-tile-orange fgo-tile-lg">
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
      <section className="section section-soft fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our FashionGo services</h2>
            <p className="lead">Eight services covering the whole wholesale operation. The wholesale catalog and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="fgo-services-grid">
            {services.map((sv) => (
              <article className="fgo-service-card" key={sv.num}>
                <p className="fgo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fgo-closing">Selling wholesale elsewhere too? See <Link href="/faire-wholesale-management/">Faire</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>FashionGo account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fgo-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to wholesale deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Wholesale catalog, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Boutique and independent retail buyers validate the prepack and size run, margin and terms before committing working capital.</p>
          </div>
          <div className="fgo-ops-grid">
            {catalogCards.map((c) => (
              <article className="fgo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fgo-closing">In most wholesale accounts we audit, the blockers are data, pack and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>FashionGo visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to wholesale demand. Discovery comes from category placement, new-arrival freshness, imagery and response speed, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fgo-closing">Wholesale discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>FashionGo costs, pricing &amp; wholesale economics</h2>
            <p className="lead">Paid growth here means membership or listing costs where they apply, commissions or transaction terms under current platform policy, samples, imagery and freight — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fgo-closing">No agency can buy distribution or guarantee wholesale orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in wholesale. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="fgo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fgo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fgo-bullets-card">
            <div className="fgo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fgo-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fgo-page fgo-navy">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the shelf. You control readiness, terms, your floor price and whether delivery earns the reorder.</p>
          </div>
          <div className="fgo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fgo-journey-item">
                <h4 className="fgo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fgo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fgo-conv-grid">
            {conversionCards.map((c) => (
              <article className="fgo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fgo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fgo-closing fgo-closing-navy">A brand that chases every account drowns in unprofitable first orders. Fit and reorder discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>FashionGo operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock, returns, damaged packs and size-run stockouts, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Wholesale seasons &amp; buying cycles</h2>
            <p className="lead">Wholesale follows market weeks, seasonal drops and reorder windows. Catalogue and stock ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="fgo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fgo-timeline-item">
                <h4 className="fgo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fgo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fgo-ops-grid">
            {campaignCards.map((c) => (
              <article className="fgo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fgo-closing">Buying seasons are won on catalogue and stock preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our FashionGo growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="fgo-steps-grid">
            {steps.map((st) => (
              <article className="fgo-step-card" key={st.num}>
                <p className="fgo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fgo-closing">Chasing buyers with an incomplete catalogue is the most common wasted effort on FashionGo. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>FashionGo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need catalogue and reorder discipline, not more listings.</p>
          </div>
          <div className="fgo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fgo-compare-row${i % 2 === 1 ? " fgo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for FashionGo</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fgo-why-grid">
            {whyUs.map((w) => (
              <article className="fgo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>FashionGo programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="fgo-case-grid">
            {cases.map((c) => (
              <article className="fgo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fgo-case-sub">{c.sub}</p>
                <Image className="fgo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fgo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fgo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fgo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fgo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fgo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fgo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fgo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fgo-case-btns">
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
      <section className="section fgo-page">
        <div className="container">
          <div className="fgo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>FashionGo FAQs</h2>
            <p className="lead">Eight questions that come up in most FashionGo conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fgo-page final-cta-blue fgo-cta">
        <div className="container">
          <h2>Find out whether your range fits FashionGo</h2>
          <p className="lead">Book a FashionGo audit. We will review fit, the wholesale catalog, pack MOQs, size ratios, restock dates and freight, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fgo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your FashionGo audit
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
