import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "NuORDER Agency | B2B Wholesale Ordering & Catalogue Services",
  description: "NuORDER by Lightspeed agency services: B2B catalogues, retailer ordering, ERP integration and wholesale operations for brands — subscription software, no guaranteed orders.",
  alternates: { canonical: "https://dazzlecommerce.com/nuorder-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/nuorder-b2b-agency/", siteName: "Dazzle Commerce",
    title: "NuORDER Agency | B2B Wholesale Ordering & Catalogue Services", description: "NuORDER by Lightspeed agency services: B2B catalogues, retailer ordering, ERP integration and wholesale operations for brands — subscription software, no guaranteed orders.",
  },
  twitter: {
    card: "summary_large_image", title: "NuORDER Agency | B2B Wholesale Ordering & Catalogue Services", description: "NuORDER by Lightspeed agency services: B2B catalogues, retailer ordering, ERP integration and wholesale operations for brands — subscription software, no guaranteed orders.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {"q": "What is NuORDER?", "a": "NuORDER, part of Lightspeed, is B2B wholesale ordering software. Brands publish digital catalogues with customer-specific pricing, retailers and reps place prebooks and reorders, and orders and inventory sync with the brand's ERP or back office. It serves fashion, footwear, accessories and other wholesale categories."},
  {"q": "Is NuORDER a marketplace that finds us retailers?", "a": "Treat it as ordering infrastructure for accounts you have or win elsewhere. Any discovery or network features are a bonus, not a distribution strategy. Brands that buy it expecting inbound retailers are usually disappointed; brands drowning in email orders usually are not."},
  {"q": "Can you guarantee orders or adoption?", "a": "No. Orders depend on range, price, availability and your account relationships; adoption depends on onboarding reps and retailers properly. We implement, train and measure usage, and we say plainly if your order volume does not justify the subscription."},
  {"q": "What does NuORDER cost in general?", "a": "It is subscription software, generally priced by plan, users, brands or order volume under current Lightspeed terms, plus implementation and integration. We compare the real quote against manual order handling and error costs before recommending it."},
  {"q": "How does ERP integration actually work?", "a": "Products, prices, customers and inventory generally flow from the ERP into NuORDER, and orders flow back for allocation, invoicing and fulfilment. The detail depends on your ERP and connector. Bad item or customer data syncs beautifully and breaks everything, so data cleanup comes first."},
  {"q": "Can different retailers see different prices?", "a": "Yes, customer-specific catalogues and price lists are core to B2B ordering, along with minimums, promotions and credit or payment terms where configured. Permissions need designing around territories, key accounts and exclusives before launch."},
  {"q": "What about inventory and overselling?", "a": "Visibility is only as good as the sync and the warehouse behind it. We set availability rules, buffers and prebook versus at-once logic so retailers are not promised stock production has not made."},
  {"q": "Who owns the account and data?", "a": "Your business does: subscription, catalogues, customers and order history in your name. We document the integration and train your team so the system is not hostage to an agency."},
];

const heroStats = [
  {"icon": "fa-solid fa-boxes-stacked", "value": "Catalogues", "label": "B2B, by customer"},
  {"icon": "fa-solid fa-cart-shopping", "value": "Ordering", "label": "Retailer self-service"},
  {"icon": "fa-solid fa-plug", "value": "ERP", "label": "Inventory & order sync"},
  {"icon": "fa-solid fa-credit-card", "value": "Subscription", "label": "Lightspeed software"},
];

const heroChecks = ["Honest model first: NuORDER is subscription ordering software for your accounts, not consumer traffic or guaranteed distribution", "Catalogues, price lists, inventory visibility and customer permissions synced with your ERP, not maintained twice", "Reps and retailers ordering from the same data, so reorders stop depending on who answers the phone"];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {"icon": "fa-solid fa-door-closed", "title": "Bought as a marketplace", "body": "Subscription signed for buyers software cannot deliver."},
  {"icon": "fa-solid fa-file-circle-exclamation", "title": "Dirty ERP data", "body": "Duplicate SKUs and customers synced into every catalogue."},
  {"icon": "fa-solid fa-certificate", "title": "Catalogue maintained twice", "body": "Prices edited in NuORDER and ERP, agreeing with neither."},
  {"icon": "fa-solid fa-gavel", "title": "Inventory nobody trusts", "body": "Retailers phoning to check stock the system already shows."},
  {"icon": "fa-solid fa-dollar-sign", "title": "Price lists exposed", "body": "Key-account terms visible beyond the key account."},
  {"icon": "fa-solid fa-clock", "title": "Reps not onboarded", "body": "Sales team still taking orders on paper at trade shows."},
  {"icon": "fa-solid fa-file-invoice", "title": "Retailers never invited", "body": "Accounts unaware self-service ordering exists."},
  {"icon": "fa-solid fa-truck-fast", "title": "Prebook and at-once mixed", "body": "Future stock sold as available today."},
  {"icon": "fa-solid fa-shield-halved", "title": "Credit holds as surprises", "body": "Terms and limits discovered after the order is placed."},
  {"icon": "fa-solid fa-box-open", "title": "Imagery missing per SKU", "body": "Catalogue rows buyers cannot identify or sell internally."},
  {"icon": "fa-solid fa-chart-pie", "title": "No adoption reporting", "body": "Logins counted, order shift and errors never measured."},
  {"icon": "fa-solid fa-handshake", "title": "Integration left half-done", "body": "Orders exported by hand, the old process with new software."},
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {"num": "01", "icon": "fa-solid fa-gears", "title": "NuORDER Account Management", "href": "/ecommerce-management/", "body": "Setup, verification or subscription configuration, and the weekly B2B catalogue rhythm."},
  {"num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "B2B Catalogue Build", "body": "Wholesale ranges across fashion, footwear and consumer goods structured by SKU, case and price list, with customer price lists, minimums, credit and payment terms stated up front."},
  {"num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Buyer & Category Research", "href": "/ecommerce-seo/", "body": "Which wholesale accounts, reps and retail buyers actually buy this range, at what margin."},
  {"num": "04", "icon": "fa-solid fa-handshake", "title": "Buyer Outreach & Adoption", "body": "Existing accounts onboarded, new buyers approached with evidence, not blasts."},
  {"num": "05", "icon": "fa-solid fa-calculator", "title": "Pricing & Terms", "body": "Wholesale margin, the NuORDER subscription under your current plan, freight and working capital modelled together."},
  {"num": "06", "icon": "fa-solid fa-camera", "title": "Product Content & Imagery", "href": "/ecommerce-creative-content/", "body": "Imagery and data a buyer can commit shelf or rail space from."},
  {"num": "07", "icon": "fa-solid fa-truck-fast", "title": "Order Operations", "body": "Allocation and shipment from your warehouse or 3pl, confirmations, changes and reorders owned end to end."},
  {"num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & B2B Expansion", "href": "/ecommerce-marketing/", "body": "First orders, reorders and contribution by account, plus adjacent B2B routes."},
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {"icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Category and buyer demand among wholesale accounts, reps and retail buyers", "Competitor ranges, packs and price positions reviewed", "Requirements by SKU, case and price list checked before upload"]},
  {"icon": "fa-solid fa-align-left", "title": "Catalog Content", "items": ["Titles, specifications and SKU, case and price list complete per item", "Customer price lists, minimums, credit and payment terms stated, not implied", "Compliance and product data buyers can verify", "Copy written for a buying decision, not consumers"]},
  {"icon": "fa-solid fa-sitemap", "title": "Catalog Structure", "items": ["Wholesale ranges across fashion, footwear and consumer goods in the categories buyers use", "Variants by real buying unit, not marketing names", "Permissions, price lists or verification respected", "New lines and discontinued items tracked"]},
  {"icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Rejected or incomplete items fixed at data level", "Margin and landed cost reviewed against the market", "Slow lines pruned, proven ones deepened", "Availability and dates maintained on a calendar"]},
];

const operationsLists: string[][] = [["Account management — B2B catalogue, terms and buyer access", "Catalogue and data maintenance included", "Buyer, category and competitor monitoring"], ["Enquiries, appointments or orders answered to a service level", "Samples, linesheets or data requests tracked", "Changes and cancellations kept in the system of record"], ["Order coordination — allocation and shipment from your warehouse or 3PL", "Invoice, payment and credit follow-up", "Weekly pipeline reporting with owners and dates"]];

const organicLists: string[][] = [["Placement wholesale accounts, reps and retail buyers actually browse and filter by", "Completeness by SKU, case and price list against platform requirements", "Data that survives buyer and system validation"], ["Discovery built on account adoption, catalogue accuracy and rep usage", "Margin and availability as trust inputs", "Reviews, velocity or sell-through evidence where genuine"], ["Territories, categories and capability stated accurately", "B2B catalogue refreshed as ranges and rules change", "Competitor tracking across wholesale channels"]];

const paidLists: string[][] = [["Real costs first: the NuORDER subscription under your current plan, implementation, ERP integration, data cleanup and training", "No spend presented as guaranteed distribution", "Samples and promotions tied to named accounts"], ["First-order economics separated from reorder economics", "Discount floors agreed before promotions run", "Freight subsidies costed by zone and order size"], ["Working capital reserved for stock before payment", "Spend judged on reorders and contribution", "Quarterly review of lines that never convert"]];

const healthLists: string[][] = [["Account, data and document expiry monitoring", "Catalogue status — rejected, hidden or incomplete items", "Buyer enquiries, orders and deadlines tracked"], ["Delivery monitoring — inventory mismatch, overselling and credit holds", "Payment, credit and dispute exposure", "Competitor pricing in your categories"], ["Tax, label and authorisation validity where relevant", "Prebooks, in-season reorders and range launches awareness", "Exception reporting, not a data dump"]];

const creativeLists: string[][] = [["Clean product photography per SKU, case and price list", "Detail imagery buyers can judge quality from", "Production and QC imagery that proves capacity", "Certificates and compliance documents presented legibly"], ["Price lists, terms and sell sheets organised by account", "Velocity, sell-through or range evidence where genuine", "Samples and swatches tracked to outcome", "A versioned asset library, dated and owned"]];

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

const journeyLabels = ["Catalogue synced", "Account orders", "ERP confirms", "Shipped & reordered"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {"title": "Ready", "items": ["B2B catalogue complete and accurate", "Customer price lists, minimums, credit and payment terms stated", "Stock and dates buyers can trust"]},
  {"title": "Chosen", "items": ["Margin clear for wholesale accounts, reps and retail buyers", "Imagery and data that answer questions", "Samples or appointments followed up"]},
  {"title": "Ordered", "items": ["Minimums a first order can meet", "Landed cost known before commitment", "Credit and payment terms unambiguous"]},
  {"title": "Reordered", "items": ["Allocation and shipment from your warehouse or 3pl on time", "Problems fixed without argument", "Replenishment prompted on rhythm"]},
];

const campaignTimeline = ["Plan", "Integration", "Catalogue", "Prebook", "Reorders", "Review"];

const campaignCards: OpsCard[] = [
  {"icon": "fa-solid fa-calendar-days", "title": "Wholesale Calendar", "items": ["Prebooks, in-season reorders and range launches planned ahead", "Catalogue and stock ready before buyers commit", "Capacity checked against likely orders"]},
  {"icon": "fa-solid fa-handshake", "title": "Buyer Mechanics", "items": ["Accounts prioritised by fit and margin", "Outreach and appointments with named owners", "Samples and terms never left dangling"]},
  {"icon": "fa-solid fa-bullhorn", "title": "Range Focus", "items": ["Proven lines deepened first", "New lines entered with evidence", "Exclusives and territories respected"]},
  {"icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["First orders and reorders by account", "Contribution after freight and promotions", "Learnings fed into the next cycle"]},
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {"num": "01", "title": "Audit", "body": "Account, B2B catalogue, pricing, terms, fulfilment and past orders. You keep the document either way."},
  {"num": "02", "title": "Research", "body": "Buyer and category demand among wholesale accounts, reps and retail buyers, with unit economics and working capital in it."},
  {"num": "03", "title": "Build the Strategy", "body": "Twelve months around prebooks, in-season reorders and range launches, with target accounts and named owners."},
  {"num": "04", "title": "Set Up Properly", "body": "B2B catalogue, data, permissions and terms before any buyer is chased."},
  {"num": "05", "title": "Sell with Discipline", "body": "Fitted accounts only, priced to deliver, followed up on schedule."},
  {"num": "06", "title": "Deliver & Scale", "body": "Reorders protected first, then adjacent categories or B2B channels."},
];

const fitRows = [
  {"goal": "Set up NuORDER correctly", "fit": "Account, B2B catalogue and terms in your legal name, configured once."},
  {"goal": "Get the catalogue complete", "fit": "Data, imagery and SKU, case and price list fixed together, not piecemeal."},
  {"goal": "Stop losing on terms", "fit": "Customer price lists, minimums, credit and payment terms plain before the first order."},
  {"goal": "Reach fitted buyers", "fit": "Outreach to wholesale accounts, reps and retail buyers who can actually buy the range."},
  {"goal": "Price wholesale safely", "fit": "Margin, platform costs, freight and credit in every price."},
  {"goal": "Deliver without drama", "fit": "Allocation and shipment from your warehouse or 3pl, tracked to the buyer."},
  {"goal": "Turn tests into reorders", "fit": "Samples and first orders followed to replenishment."},
  {"goal": "Expand B2B beyond NuORDER", "fit": "Faire, Alibaba and direct wholesale on one catalogue plan."},
];

const whyUs = [
  {"icon": "fa-solid fa-store", "title": "Wholesale, Not Retail", "body": "NuORDER buyers commit working capital; we work to buying logic, not consumer habits."},
  {"icon": "fa-solid fa-handshake", "title": "No Order Guarantees", "body": "Anyone guaranteeing wholesale orders is selling something else. We say so plainly."},
  {"icon": "fa-solid fa-file-invoice", "title": "Data Discipline", "body": "Buying decisions are won in the B2B catalogue long before the pitch."},
  {"icon": "fa-solid fa-calculator", "title": "Unit Economics", "body": "Platform costs, freight, credit and returns in every price."},
  {"icon": "fa-solid fa-calendar-days", "title": "Season Systems", "body": "Prebooks, in-season reorders and range launches tracked, not remembered."},
  {"icon": "fa-solid fa-chart-line", "title": "Reorder Data", "body": "First orders flatter; reorders and contribution decide."},
  {"icon": "fa-solid fa-shield-halved", "title": "Your Account", "body": "Your business, your data, an audit trail on every change."},
  {"icon": "fa-solid fa-layer-group", "title": "Multi-Channel B2B", "body": "NuORDER alongside Faire and direct wholesale, one catalogue and pipeline."},
];

type CaseStudy = {
  name: string; href?: string; sub: string; img: string; alt: string; gallery: string;
  challenge: string; services: string; strategy: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {"name": "Illustrative: Footwear Brand", "sub": "NuORDER — prebooks and reorders", "img": "/images/mic-case-kaisen.webp", "alt": "Wholesale supplier catalog programme", "gallery": "ERP integration programme", "challenge": "Email orders, retyped lines, inventory promised twice.", "services": "Data cleanup, integration and catalogue setup.", "strategy": "ERP as source of truth, availability rules, rep training.", "result": "Orders arriving clean enough for the warehouse to trust.", "metrics": [{"value": "Synced", "label": "ERP"}, {"value": "Clean", "label": "Orders"}, {"value": "Trusted", "label": "Stock"}]},
  {"name": "Illustrative: Apparel Wholesaler", "sub": "NuORDER — seasonal catalogues", "img": "/images/mic-case-nordray.webp", "alt": "Wholesale supplier operations", "gallery": "Account adoption programme", "challenge": "Software live for a year, retailers still phoning orders in.", "services": "Catalogue, invitations and rep onboarding.", "strategy": "Customer price lists checked, accounts onboarded by rep.", "result": "Self-service reorders instead of phone tag.", "metrics": [{"value": "Adopted", "label": "Accounts"}, {"value": "Self-serve", "label": "Reorders"}, {"value": "Checked", "label": "Pricing"}]},
  {"name": "Illustrative: Accessories Label", "sub": "NuORDER — key accounts", "img": "/images/mic-case-weiland.webp", "alt": "A wholesale team at work", "gallery": "Price-list restructure", "challenge": "One catalogue for everyone, exclusives handled by apology.", "services": "Permissions, minimums and terms.", "strategy": "Territories and key accounts designed before relaunch.", "result": "Each retailer seeing its own range and terms.", "metrics": [{"value": "Private", "label": "Lists"}, {"value": "Clear", "label": "Minimums"}, {"value": "Fewer", "label": "Errors"}]},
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
    <div className="nuo-card-head">
      <span className="nuo-tile nuo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nuo-list-card">
      <div className="nuo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NuorderB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nuo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">NuORDER B2B Agency</Pill>
              <h1>NuORDER Agency for Brands Running B2B Wholesale Ordering</h1>
              <p className="lead">NuORDER, part of Lightspeed, is B2B ordering software: digital catalogues, retailer self-service ordering, rep tools and ERP integration for brands that already have wholesale accounts. We implement and run it as operations infrastructure — not as a promise of new buyers.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nuo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your NuORDER audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nuo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A warehouse team preparing shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nuo-hero-stats">
                {heroStats.map((s) => (
                  <div className="nuo-hero-stat" key={s.label}>
                    <span className="nuo-hero-stat-icon">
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
      <section className="section nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>NuORDER challenges we solve</h2>
            <p className="lead">NuORDER rewards ready ranges, clear terms and reliable delivery. Most accounts we inherit are listed but incomplete, priced without freight, or waiting for wholesale accounts, reps and retail buyers to arrive uninvited.</p>
          </div>
          <div className="nuo-prob-grid">
            {problems.map((pr) => (
              <article className="nuo-prob-card" key={pr.title}>
                <span className="nuo-tile nuo-tile-orange nuo-tile-lg">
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
      <section className="section section-soft nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our NuORDER services</h2>
            <p className="lead">Eight services covering the whole wholesale operation. The B2B catalogue and terms gate everything else, so that is where the work starts.</p>
          </div>
          <div className="nuo-services-grid">
            {services.map((sv) => (
              <article className="nuo-service-card" key={sv.num}>
                <p className="nuo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="nuo-closing">Selling B2B elsewhere too? See <Link href="/faire-wholesale-management/">Faire</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>NuORDER account &amp; order management</h2>
            <p className="lead">The daily work: buyer enquiries, catalogue accuracy, order changes and dispatch. Response speed is part of the product here.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nuo-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to wholesale deadlines.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>B2B catalogue, data &amp; terms</h2>
            <p className="lead">Catalogue work is buying work. Wholesale accounts, reps and retail buyers validate the SKU, case and price list, margin and terms before committing working capital.</p>
          </div>
          <div className="nuo-ops-grid">
            {catalogCards.map((c) => (
              <article className="nuo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nuo-closing">In most wholesale accounts we audit, the blockers are data, pack and terms problems, not product problems. Fixing them together is the work.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>NuORDER visibility &amp; buyer discovery</h2>
            <p className="lead">There is no shortcut to wholesale demand. Discovery comes from account adoption, catalogue accuracy and rep usage, and a price buyers can justify.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nuo-closing">Wholesale discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>NuORDER costs, pricing &amp; wholesale economics</h2>
            <p className="lead">Paid growth here means the NuORDER subscription under your current plan, implementation, ERP integration, data cleanup and training — modelled per line, not discovered after the first order.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nuo-closing">No agency can buy distribution or guarantee wholesale orders. Our wider paid media work, where ads do exist, is on the <Link href="/ecommerce-ppc/">PPC page</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; buyer documents</h2>
            <p className="lead">Presentation is evidence in wholesale. Eight asset types below, in the order buyers usually need them.</p>
          </div>
          <div className="nuo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nuo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nuo-bullets-card">
            <div className="nuo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nuo-closing">Full creative process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nuo-page nuo-navy">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From catalogue to reordered account</h2>
            <p className="lead">You do not control the buyer or the shelf. You control readiness, terms, your floor price and whether delivery earns the reorder.</p>
          </div>
          <div className="nuo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nuo-journey-item">
                <h4 className="nuo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nuo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nuo-conv-grid">
            {conversionCards.map((c) => (
              <article className="nuo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nuo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nuo-closing nuo-closing-navy">A brand that chases every account drowns in unprofitable first orders. Fit and reorder discipline are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>NuORDER operations, delivery &amp; compliance</h2>
            <p className="lead">The monitoring layer: data expiry, stock, inventory mismatch, overselling and credit holds, credit and dispute exposure.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Wholesale seasons &amp; buying cycles</h2>
            <p className="lead">Wholesale follows prebooks, in-season reorders and range launches. Catalogue and stock ready before buyers commit decide how much of it you can win.</p>
          </div>
          <div className="nuo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nuo-timeline-item">
                <h4 className="nuo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nuo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nuo-ops-grid">
            {campaignCards.map((c) => (
              <article className="nuo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nuo-closing">Buying seasons are won on catalogue and stock preparation, not last-minute uploads.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our NuORDER growth process</h2>
            <p className="lead">Six steps. Setup and catalogue sit at the front, because no outreach survives unclear terms.</p>
          </div>
          <div className="nuo-steps-grid">
            {steps.map((st) => (
              <article className="nuo-step-card" key={st.num}>
                <p className="nuo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="nuo-closing">Chasing buyers with an incomplete catalogue is the most common wasted effort on NuORDER. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>NuORDER services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need catalogue and reorder discipline, not more listings.</p>
          </div>
          <div className="nuo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`nuo-compare-row${i % 2 === 1 ? " nuo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for NuORDER</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="nuo-why-grid">
            {whyUs.map((w) => (
              <article className="nuo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>NuORDER programmes &amp; illustrative cases</h2>
            <p className="lead">Three illustrative programmes with the baseline, the work and the outcome — reported without invented statistics or order guarantees.</p>
          </div>
          <div className="nuo-case-grid">
            {cases.map((c) => (
              <article className="nuo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="nuo-case-sub">{c.sub}</p>
                <Image className="nuo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="nuo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nuo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nuo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nuo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nuo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nuo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nuo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nuo-case-btns">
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
      <section className="section nuo-page">
        <div className="container">
          <div className="nuo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>NuORDER FAQs</h2>
            <p className="lead">Eight questions that come up in most NuORDER conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nuo-page final-cta-blue nuo-cta">
        <div className="container">
          <h2>Find out whether your range fits NuORDER</h2>
          <p className="lead">Book a NuORDER audit. We will review fit, the B2B catalogue, customer price lists, minimums, credit and payment terms, fulfilment and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row nuo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your NuORDER audit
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
