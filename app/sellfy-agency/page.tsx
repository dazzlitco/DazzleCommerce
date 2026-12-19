import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sellfy Agency | Sellfy Creator Store Management & Growth",
  description: "Sellfy agency for creators selling digital and physical products: store setup, print-on-demand and downloads, email, ads and CRO — with honest Shopify ceiling advice.",
  alternates: { canonical: "https://dazzlecommerce.com/sellfy-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/sellfy-agency/", siteName: "Dazzle Commerce",
    title: "Sellfy Agency | Sellfy Creator Store Management & Growth", description: "Sellfy agency for creators selling digital and physical products: store setup, print-on-demand and downloads, email, ads and CRO — with honest Shopify ceiling advice.",
  },
  twitter: {
    card: "summary_large_image", title: "Sellfy Agency | Sellfy Creator Store Management & Growth", description: "Sellfy agency for creators selling digital and physical products: store setup, print-on-demand and downloads, email, ads and CRO — with honest Shopify ceiling advice.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Sellfy, and who is it for?", a: "Sellfy is a simple hosted creator store for digital downloads, subscriptions and physical goods, including print-on-demand style merchandise in some arrangements. It suits creators, authors, designers and small sellers who want a store running quickly without assembling a Shopify stack. It is a store, not a marketplace: the audience is yours to bring." },
  { q: "How much does Sellfy cost in general?", a: "Generally a subscription plan, plus payment-processor charges and, where relevant, product and fulfilment costs, a domain, email tools and advertising. Plans and included limits have changed before, so we total the current published subscription, processor and fulfilment costs at your volume rather than quoting a price here." },
  { q: "Sellfy or Shopify?", a: "Sellfy is faster to open, simpler to run and often cheaper at small scale, with downloads close to the surface. Shopify has a far larger app and partner ecosystem, deeper storefront and checkout control, stronger inventory, shipping, discount and reporting tools, and better international machinery. Validate on Sellfy if simplicity is the point; if physical goods, variants and fulfilment are already complex, Shopify may save a migration." },
  { q: "Does Sellfy bring traffic?", a: "No — not in any way to budget for. Sales come from your channels, list, search content, affiliates where available, partnerships and ads. We say this at the start because the commonest Sellfy disappointment is a tidy store nobody visits." },
  { q: "Can Sellfy handle physical products properly?", a: "Straightforward physical and print-on-demand offers, yes, within its shipping and variant controls. Multi-warehouse stock, complex shipping rules, returns at volume, B2B pricing or marketplace inventory sync are where the simple ceiling shows. We test your real catalogue against it before recommending it." },
  { q: "What about taxes on digital sales?", a: "Tax handling for downloads varies by platform, product and buyer location, and it is not something to assume from a feature page. We check what your plan and processor actually collect or report, and configure around the position your tax adviser confirms." },
  { q: "What are Sellfy’s honest limits?", a: "Bounded design and checkout customisation, lighter SEO and content controls than a full website, a small integration ecosystem, and reporting and merchandising that a growing store will outgrow. For a creator those are often a fair trade for speed — provided the exit path stays open." },
  { q: "Can you migrate us to or from Sellfy?", a: "Yes — from link-in-bio selling, Gumroad, Payhip or a marketplace-only operation, and onward to Shopify or WooCommerce if you outgrow it. Products, files, customers where consent allows, URLs, payments, shipping and tracking are planned before the move." },
];

const heroStats = [
  { icon: "fa-solid fa-file-arrow-down", value: "Digital", label: "Downloads first" },
  { icon: "fa-solid fa-shirt", value: "Physical", label: "Merch where it fits" },
  { icon: "fa-solid fa-bolt", value: "Simple", label: "Open without a stack" },
  { icon: "fa-solid fa-users", value: "Your list", label: "Traffic you bring" },
];

const heroChecks = [
  "Digital, subscription and physical offers priced after subscription, processor and fulfilment costs",
  "Your channels and list treated as the engine, because a Sellfy store brings no marketplace footfall",
  "A plain ceiling assessment against Shopify, so simplicity is a choice rather than a trap",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-store", title: "Store open, street empty", body: "A storefront launched with no traffic plan behind it." },
  { icon: "fa-solid fa-layer-group", title: "Everything, no ladder", body: "Downloads, merch and subscriptions listed side by side with no order to buy them in." },
  { icon: "fa-solid fa-shirt", title: "Merch margins guessed", body: "Print, shipping and returns never subtracted from the cheerful price." },
  { icon: "fa-solid fa-file-arrow-down", title: "Downloads under-sold", body: "No preview, contents or licence, so buyers hesitate over a file." },
  { icon: "fa-solid fa-magnifying-glass", title: "Search left to chance", body: "Thin pages while buyers’ questions are answered on other sites." },
  { icon: "fa-solid fa-envelope", title: "No email after delivery", body: "Buyers hear nothing until the next launch begs." },
  { icon: "fa-solid fa-mobile-screen", title: "Social traffic lost", body: "Phone visitors meeting slow images and vague totals." },
  { icon: "fa-solid fa-truck-fast", title: "Shipping promises vague", body: "Delivery times and costs discovered by the customer, angrily." },
  { icon: "fa-solid fa-rotate-right", title: "Returns improvised", body: "No policy a buyer can find and no process behind it." },
  { icon: "fa-solid fa-tags", title: "Discounts without margin", body: "Codes stacked on thin print-on-demand margins." },
  { icon: "fa-solid fa-file-invoice", title: "Tax assumed", body: "Digital VAT and sales tax left to hope and a feature page." },
  { icon: "fa-solid fa-chart-pie", title: "Profit per order unknown", body: "Ads, fees, fulfilment and refunds never in one number." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Sellfy Management", href: "/ecommerce-management/", body: "Products, files, orders, subscriptions, coupons and support run weekly, digital and physical kept in one tidy operation." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Sellfy Marketing", href: "/ecommerce-marketing/", body: "Launches, content, social and partnerships planned around your audience, not imagined platform traffic." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Sellfy SEO", href: "/ecommerce-seo/", body: "Store and product pages within Sellfy’s real controls, plus search content on your own site where ranking power belongs." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Meta, Google and creator-channel campaigns judged on net orders and list growth, small budgets protected." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Sellfy CRO", href: "/conversion-rate-optimization/", body: "Product pages, previews, bundles, shipping clarity and price presentation tested against real objections." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Welcome, delivery, cross-sell, restock and win-back flows for buyers of files and physical goods alike." },
  { num: "07", icon: "fa-solid fa-code", title: "Sellfy Configuration", href: "/ecommerce-development/", body: "Storefront, domain, payments, shipping, taxes, tracking and integrations inside hosted limits." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Covers, product photography, mockups checked against real samples, and launch creative." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Downloads", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Previews, contents and licences stated plainly", "Variants and sizes a buyer can actually choose", "Bundles across digital and physical where sensible", "Images light enough for phone traffic"] },
  { icon: "fa-solid fa-sliders", title: "Store Operations", img: "/images/ecommerce-creative-content-product-images.webp", alt: "Studio product photography setup with white background for Amazon main image", items: ["Payments, coupons and subscription terms checked", "Shipping zones, times and costs kept honest", "Policies and contact details kept current"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Fulfilment", img: "/images/ind-channel-store.webp", alt: "Seller packing customer orders into cardboard boxes at home", items: ["Download access problems answered fast", "Print and shipping exceptions followed up", "Returns and refunds reviewed for patterns"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ret-report.webp", alt: "Laptop showing a cohort retention dashboard with repeat purchase data", items: ["Net revenue after fees and fulfilment", "Sales by source and product type", "Repeat purchase and refund rates tracked"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Content", "Social", "SEO", "Ads"], title: "Traffic", img: "/images/ecommerce-ppc-hero.webp", alt: "Advertising performance dashboard on a laptop", body: "Demand you own, because Sellfy supplies a checkout, not customers. Each channel given a job and a budget it must justify." },
  { labels: ["Previews", "Bundles", "CRO"], title: "Conversion", img: "/images/fsh-conversion.webp", alt: "Two shoppers comparing a fashion product on a phone with a payment card in hand", body: "Tangible previews for files, honest shipping for physical goods, and a ladder that makes the second item obvious." },
  { labels: ["Email", "Subscriptions", "Retention"], title: "Repeat Revenue", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Delivery sequences, new-drop lists and subscriptions that stop every month starting from zero." },
];

const buildItemsA = [
  "New Sellfy setup — plan, storefront, domain, payments and tax settings reviewed",
  "Digital catalogue with previews, licences and file-version discipline",
  "Physical and print-on-demand offers sampled before they are sold",
  "Shipping, returns, coupons and subscription terms written plainly",
  "Store and buy links connected to your website, videos and profiles",
];

const buildItemsB = [
  "Email platform, analytics and ad tracking tested end to end",
  "Integrations available on your plan, without tool sprawl",
  "Files, product data and customer exports backed up outside Sellfy",
  "Support, refund and fulfilment-exception processes documented",
  "A Shopify migration path kept ready for when the ceiling arrives",
];

const journeyLabels = [
  "Your content",
  "Store",
  "Product",
  "Checkout",
  "Delivery",
  "Next drop",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Content and channels you own", "Samples that earn the email", "Launch lists built before the drop"] },
  { title: "Product", items: ["Preview or real sample photography", "Format, size and licence up front", "Reviews and creator proof where real"] },
  { title: "Cart & Checkout", items: ["Shipping and taxes no surprise", "Bundle saving stated plainly", "Phone checkout tested by buying"] },
  { title: "Delivery & After", items: ["Instant access that works", "Tracking and honest delivery dates", "Next offer when it genuinely helps"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email platform", "Social and launch tools", "Referrals where available"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["GA4 and ad tracking", "Source reporting", "Net-of-costs revenue"] },
  { icon: "fa-solid fa-truck-fast", title: "Fulfilment", items: ["Print-on-demand", "Shipping and tracking", "Returns process"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Support inbox", "Access help", "Order updates"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting exports", "Tax records", "List and file backups"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, catalogue, files, fulfilment, fees, traffic, list and net margin per order. You keep the document." },
  { num: "02", title: "Size the Opportunities", body: "Findings ranked by money and effort, so merch margin is fixed before new designs." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of drops and evergreen demand, ninety days detailed, owners named." },
  { num: "04", title: "Implement", body: "Weekly delivery; we buy the download and order the sample before customers do." },
  { num: "05", title: "Measure & Optimize", body: "Net revenue, conversion by source, refunds, delivery times and repeat rate, monthly." },
  { num: "06", title: "Scale or Migrate", body: "Grow what proved out — or move to Shopify before the simple ceiling costs more." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Open a creator store fast", fit: "Downloads and merch selling without assembling a stack." },
  { goal: "Sell digital and physical together", fit: "One catalogue with honest margins on both sides." },
  { goal: "Launch merch to an audience", fit: "Samples, drop list, pricing and fulfilment ready first." },
  { goal: "Raise average order value", fit: "Bundles and a ladder above the entry product." },
  { goal: "Make ads pay", fit: "Campaigns judged on net orders after every cost." },
  { goal: "Build repeat revenue", fit: "Email, subscriptions and drops buyers wait for." },
  { goal: "Cut refunds and support", fit: "Clearer pages, previews and delivery promises." },
  { goal: "Decide Sellfy or Shopify", fit: "A plain ceiling and total-cost assessment." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-bolt", title: "Simplicity Respected", items: [] },
  { icon: "fa-solid fa-users", title: "Audience First", items: [] },
  { icon: "fa-solid fa-shirt", title: "Samples Before Sales", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Ceiling Advice", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Net Margin Reporting", items: [] },
  { icon: "fa-solid fa-envelope", title: "List Building", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We keep the store simple instead of rebuilding Shopify badly.",
  "Demand you own, never imaginary platform traffic.",
  "Merch is ordered and checked before your audience is asked.",
  "If Shopify is cheaper long-term, we say so early.",
  "Subscription, processor, print, shipping and ads together.",
  "Every drop grows the asset you keep.",
  "One lead coordinating store, marketing and creative.",
  "Your store and data, with a plain account of what moved.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Preset Seller", sub: "Sellfy — photo presets and guides", img: "/images/ecommerce-creative-content-short-form-videos.webp", alt: "Short-form product demo video filmed on a phone tripod", challenge: "Presets sold from video descriptions, no bundle, no email, support questions repeated daily.", services: "Store rebuild, bundles and delivery email.", strategy: "Video stays discovery; the store carries the ladder and the answers.", execution: "Before-and-after previews, compatibility clarity, collections and install guides.", result: "Illustrative outcome: fewer support tickets and more collection sales.", metrics: [{"value": "Bundles", "label": "Ladder built"}, {"value": "Support", "label": "Answers on page"}, {"value": "Email", "label": "List growing"}] },
  { name: "Illustrative: The Small Merch Drop", sub: "Sellfy — creator merchandise", img: "/images/fsh-merchandising.webp", alt: "Flat lay of apparel and accessories styled for a product shoot", challenge: "Designs listed from mockups alone, shipping times vague, margins guessed.", services: "Merch launch, pricing and fulfilment process.", strategy: "Fewer products, sampled properly, sold to a list built before the drop.", execution: "Sample checks, honest delivery copy, drop email and returns process.", result: "Illustrative outcome: a drop that made money after print and shipping, not before.", metrics: [{"value": "Samples", "label": "Checked first"}, {"value": "Margin", "label": "Net, not gross"}, {"value": "Drops", "label": "List-led"}] },
  { name: "Illustrative: The Maker’s Downloads", sub: "Sellfy — patterns and kits", img: "/images/etsy-hero.webp", alt: "Hands shaping clay on a pottery wheel in a maker workshop", challenge: "Marketplace pattern sales with no customer list and fees set by someone else.", services: "Direct store, SEO content and retention.", strategy: "Marketplace for discovery, Sellfy for bundles, kits and repeat buyers.", execution: "Pattern collections, licence clarity, search content and new-pattern email.", result: "Illustrative outcome: repeat buyers arriving direct.", metrics: [{"value": "Direct", "label": "Own list"}, {"value": "Kits", "label": "Higher baskets"}, {"value": "Licences", "label": "Clear"}] },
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
    <div className="slf-card-head">
      <span className="slf-tile slf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SellfyAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero slf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sellfy Agency</Pill>
              <h1>A Sellfy Agency for Creators Selling Digital and Physical</h1>
              <p className="lead">Setup, management, marketing and creative for Sellfy stores — downloads, subscriptions and merchandise sold to an audience you bring, with simple-platform limits and Shopify comparisons stated honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row slf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sellfy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="slf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopify-hero.webp"
                  alt="Person shopping online with a laptop and payment card"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="slf-hero-stats">
                {heroStats.map((s) => (
                  <div className="slf-hero-stat" key={s.label}>
                    <span className="slf-hero-stat-icon">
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
      <section className="section slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Sellfy challenges we solve</h2>
            <p className="lead">Sellfy makes opening a creator store easy. It does not bring traffic, sample your merch, price your margins or email your buyers. Those are the problems we are hired for.</p>
          </div>
          <div className="slf-prob-grid">
            {problems.map((p) => (
              <article className="slf-prob-card" key={p.title}>
                <span className="slf-tile slf-tile-orange slf-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Sellfy services</h2>
            <p className="lead">Eight services across the whole store. Each links to the specialist page; this page is about how they behave on a deliberately simple hosted platform.</p>
          </div>
          <div className="slf-services-grid">
            {services.map((s) => (
              <article className="slf-service-card" key={s.num}>
                <p className="slf-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="slf-closing">Comparing platforms? See <Link href="/payhip-agency/">Payhip</Link>, <Link href="/gumroad-agency/">Gumroad</Link>, <Link href="/shopify-agency/">Shopify</Link> or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Sellfy store management</h2>
            <p className="lead">Downloads, orders, fulfilment, subscriptions and support — documented weekly work, not launch-week heroics.</p>
          </div>
          <div className="slf-ops-grid">
            {opsCards.map((c) => (
              <article className="slf-ops-card" key={c.title}>
                <Image
                  className="slf-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="slf-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, sized for creators and small sellers.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Sellfy marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. A Sellfy store has no footfall of its own, so traffic must be built, files and merch must both be made trustworthy, and buyers must be kept.</p>
          </div>
          <div className="slf-lanes-grid">
            {lanes.map((lane) => (
              <article className="slf-lane-card" key={lane.title}>
                <Image
                  className="slf-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="slf-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="slf-lane-label-item">
                      <h4 className="slf-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right slf-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down slf-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="slf-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Sellfy setup &amp; configuration</h2>
            <p className="lead">Hosted and bounded: limited design control, a small integration set, no app marketplace to hide in. We configure what exists well and keep the Shopify exit documented.</p>
          </div>
          <Image
            className="slf-build-img"
            src="/images/ecommerce-web-design-wireframes.webp"
            alt="Wooden desk with a monitor and keyboard in a design workspace"
            width={1920}
            height={960}
          />
          <p className="slf-build-intro">Ten areas we work in on Sellfy. Margins, samples, shipping and delivery come first, because a store that loses money per hoodie does not need more ads.</p>
          <div className="slf-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="slf-closing">Where custom work belongs — your own site and tracking — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section slf-page slf-navy">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Sellfy CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in creator ways: mockups nobody sampled, files with no preview, shipping revealed late, a download email in spam. We measure net orders, not clicks.</p>
          </div>
          <div className="slf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="slf-journey-item">
                <h4 className="slf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right slf-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="slf-conv-grid">
            {conversionCards.map((c) => (
              <article className="slf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list slf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="slf-closing slf-closing-navy">Checkout control is bounded, which makes product pages and honest totals before it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Sellfy integrations &amp; tools</h2>
            <p className="lead">A small ecosystem by design, so email, analytics and fulfilment discipline carry the weight.</p>
          </div>
          <div className="slf-stack-grid">
            {stackCards.map((c) => (
              <article className="slf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="slf-closing">Every engagement starts with a tool audit: email, analytics, accounting and fulfilment checked for overlap, cost and whether data actually arrives.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Sellfy growth process</h2>
            <p className="lead">Six steps. Net margin per order sits at the front, because print-on-demand growth can lose money cheerfully.</p>
          </div>
          <div className="slf-steps-grid">
            {steps.map((s) => (
              <article className="slf-step-card" key={s.num}>
                <p className="slf-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="slf-closing">The constraint is as often the offer and the list as the store. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Sellfy services by creator goal</h2>
            <p className="lead">Start from the outcome you need this quarter — profitable drops beat a longer catalogue.</p>
          </div>
          <div className="slf-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`slf-compare-row${i % 2 === 1 ? " slf-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Sellfy agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with the margin arithmetic.</p>
          </div>
          <div className="slf-why-grid">
            {whyUs.map((w, i) => (
              <article className="slf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Sellfy results &amp; case studies</h2>
            <p className="lead">Three illustrative creator engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="slf-case-grid">
            {cases.map((c) => (
              <article className="slf-case-card" key={c.name}>
                <Image
                  className="slf-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="slf-case-sub">{c.sub}</p>
                <div>
                  <p className="slf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="slf-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="slf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="slf-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="slf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="slf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="slf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row slf-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="section slf-page">
        <div className="container">
          <div className="slf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Sellfy FAQs</h2>
            <p className="lead">Eight questions that come up in most Sellfy conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section slf-page final-cta-blue slf-cta">
        <div className="container">
          <h2>Find out what your creator store is really making</h2>
          <p className="lead">Book a Sellfy audit. We will review products, margins, fulfilment, traffic, email and the Shopify question, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row slf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sellfy audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
