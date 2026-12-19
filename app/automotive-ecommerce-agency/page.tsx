import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import FaqAccordion from "@/components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Automotive eCommerce Agency | Auto Parts Growth",
  description:
    "Automotive & parts eCommerce agency for fitment-first catalogs, vehicle-led acquisition, conversion and retention.",
  alternates: {
    canonical: "https://dazzlecommerce.com/automotive-ecommerce-agency/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Automotive eCommerce Agency | Auto Parts Growth",
    description:
      "Automotive & parts eCommerce agency for fitment-first catalogs, vehicle-led acquisition, conversion and retention.",
    url: "https://dazzlecommerce.com/automotive-ecommerce-agency/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-04T06:11:08-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "9 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Automotive eCommerce Agency | Auto Parts Growth",
    description: "Automotive & parts eCommerce agency for fitment-first catalogs, vehicle-led acquisition, conversion and retention.",
  },
};

const heroStats = [
  { icon: "fa-solid fa-chart-line", value: "+46%", label: "Parts revenue growth" },
  { icon: "fa-solid fa-rotate-left", value: "-38%", label: "Wrong-part returns" },
  { icon: "fa-solid fa-chart-simple", value: "+2.6x", label: "Non-brand sessions" },
  { icon: "fa-solid fa-magnifying-glass", value: "3.2x", label: "Blended ROAS" },
];

const heroChecks = [
  "Fitment and compatibility treated as the core of the store, not a plugin",
  "Product data governed at a scale where manual work stops being possible",
  "Wrong-part returns attacked as a margin problem, not a support queue",
];

const problems = [
  {
    icon: "fa-solid fa-car",
    title: "Fitment data that cannot be trusted",
    body: "If year, make, model and engine data is incomplete, every other part of the store is quietly built on sand.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Wrong-part returns",
    body: "The most expensive return in eCommerce: shipped, fitted or attempted, returned, restocked and rarely resold at full margin.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalogs with hundreds of thousands of SKUs",
    body: "At this scale, manual catalog work stops being slow and starts being impossible.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Complex product relationships",
    body: "Supersessions, kits, sub-assemblies and interchange numbers all have to be modelled or customers buy the wrong thing.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Vehicle-led search unserved",
    body: "People search by vehicle, not by part category, and most catalogs have no page that answers that query.",
  },
  {
    icon: "fa-solid fa-table-list",
    title: "Supplier data of wildly varying quality",
    body: "Every supplier sends a different format with different gaps, and somebody has to reconcile it into one usable model.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Price transparency on identical parts",
    body: "The same OEM part number sits on twenty sites, so anything other than price has to be argued explicitly.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Trade and retail in one store",
    body: "Workshops and consumers need different pricing, different quantities and different content from the same catalog.",
  },
];

const services = [
  {
    icon: "fa-solid fa-gears",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, fitment data, supplier feeds, pricing and store management.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across every channel you sell on.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Automotive SEO",
    href: "/ecommerce-seo/",
    body: "Vehicle, part and OEM-number pages, guides and product content.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping at catalog scale, search and margin-aware bidding.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Vehicle selectors, fitment confirmation, cart and checkout.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Service intervals, consumables, trade accounts and win-back.",
  },
  {
    icon: "fa-solid fa-code",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Fitment tooling, PIM and ERP integration, search and performance.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Part imagery, installation content and performance creative.",
  },
];

const journeySteps = ["Problem", "Identify", "Confirm fit", "Compare", "Purchase", "Fit", "Reorder"];

const journeyCards = [
  {
    icon: "fa-solid fa-triangle-exclamation",
    title: "Problem",
    body: "Something failed, needs servicing, or is being upgraded — and there is usually a car off the road.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Identify",
    body: "Vehicle-led search, part numbers and diagnostic content help the shopper name what they need.",
  },
  {
    icon: "fa-solid fa-car",
    title: "Confirm fit",
    body: "The vehicle selector and fitment confirmation remove the single biggest reason not to order.",
  },
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Compare",
    body: "Price, brand, quality tier and delivery speed are compared across sites and marketplaces.",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Purchase",
    body: "Availability, delivery certainty and a fast checkout convert an urgent need.",
  },
  {
    icon: "fa-solid fa-wrench",
    title: "Fit & reorder",
    body: "Installation content, service intervals and consumables bring the customer back.",
  },
];

const fitmentChecks = [
  "Year → make → model → engine or trim → compatible parts, modelled properly",
  "Fitment data reconciled from supplier feeds into one governed source",
  "Compatibility, interchange and OEM cross-references maintained",
  "Part numbers, SKUs and supersessions tracked as products change",
  "Product attributes structured so filtering actually works at scale",
  "Vehicle selector and my-garage functionality across the site",
  "Fitment confirmed again in cart and at checkout",
  "Product relationships: kits, sub-assemblies and required extras",
];

const dataChecks = [
  "Supplier feeds normalised into a single governed product model",
  "Attribute standards enforced so filtering and search stay reliable",
  "Content enrichment applied at scale rather than SKU by SKU",
  "Duplicate, obsolete and superseded parts identified and handled",
  "Pricing rules and margin logic applied consistently across channels",
  "Stock and availability accurate enough to advertise against",
  "PIM and ERP integration so the store is never the source of truth by accident",
  "Data quality monitored continuously, not audited once a year",
];

const acquisitionCards = [
  {
    icon: "fa-solid fa-seedling",
    title: "Organic",
    intro:
      "Vehicle, part and OEM-number queries exist in the tens of thousands. Serving them requires data, not copywriting.",
    bullets: [
      "Vehicle-led and part-category landing pages",
      "OEM and part-number search visibility",
      "Diagnostic, how-to and installation content",
      "Programmatic page generation from governed data",
      "Internal linking between vehicles, parts and guides",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid",
    intro:
      "Shopping at automotive catalog scale is a feed and structure problem before it is a bidding problem.",
    bullets: [
      "Google Shopping across very large catalogs",
      "Search on part, vehicle and OEM-number terms",
      "Feed quality driven from the fitment data model",
      "Margin-aware bidding on price-transparent parts",
      "Retargeting segmented by vehicle and part type",
    ],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Marketplace demand",
    intro:
      "eBay and Amazon carry an enormous share of parts demand, with their own fitment systems to satisfy.",
    bullets: [
      "eBay Motors fitment and listing quality",
      "Amazon parts listings and compatibility data",
      "Marketplace advertising on the same margin logic",
      "Pricing and stock synchronised across channels",
      "Blended reporting across store and marketplaces",
    ],
  },
];

const conversionCards = [
  {
    icon: "fa-solid fa-car",
    title: "Vehicle & fitment",
    intro:
      "Removing the doubt that stops most automotive orders.",
    bullets: [
      "Vehicle selector prominent on every entry point",
      "Saved garage so the vehicle persists across sessions",
      "Explicit fitment confirmation on the product page",
      "Registration or VIN lookup where available",
      "Fitment reconfirmed in cart and at checkout",
    ],
  },
  {
    icon: "fa-solid fa-table-list",
    title: "Part identification",
    intro:
      "Helping somebody who half-knows what they need.",
    bullets: [
      "OEM and interchange number search",
      "Diagrams and exploded views where available",
      "Quality tiers explained: OE, OEM, aftermarket",
      "Required extras and fitting kits surfaced",
      "Installation content and difficulty guidance",
    ],
  },
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Cart & checkout",
    intro:
      "Converting an urgent, price-compared purchase.",
    bullets: [
      "Stock and delivery speed stated clearly",
      "Trade accounts and pricing handled separately from retail",
      "Returns and warranty terms presented confidently",
      "Consumables and fitting extras attached sensibly",
      "Checkout tested on mobile before desktop",
    ],
  },
];

const retentionLoop = ["First order", "Fitting", "Service interval", "Consumables", "Next repair", "Trade account"];

const retentionCards = [
  {
    icon: "fa-solid fa-envelope",
    title: "Lifecycle messaging",
    bullets: [
      "Installation and fitting support after purchase",
      "Service-interval reminders based on the saved vehicle",
      "Consumable replenishment: oil, filters, wipers, fluids",
      "Seasonal prompts for tyres, batteries and cooling",
    ],
  },
  {
    icon: "fa-solid fa-car",
    title: "Vehicle intelligence",
    bullets: [
      "Saved garage used to personalise every message",
      "Recommendations restricted to parts that actually fit",
      "Mileage and age-based part suggestions",
      "Common failure patterns surfaced by model",
    ],
  },
  {
    icon: "fa-solid fa-users",
    title: "Trade & workshop",
    bullets: [
      "Trade accounts with agreed pricing and terms",
      "Repeat and bulk ordering made fast",
      "Quote handling for larger jobs",
      "Account-based service for workshop customers",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Measurement",
    bullets: [
      "Repeat rate by vehicle, part type and cohort",
      "Trade versus retail contribution reported separately",
      "Lifetime value against acquisition cost by channel",
      "Contribution margin after returns and restocking",
    ],
  },
];

const platformGroups = [
  {
    icon: "fa-solid fa-store",
    title: "DTC commerce",
    intro:
      "Where the fitment experience, the trade account and the customer relationship belong to you.",
    links: [
      { label: "Shopify", href: "/shopify-agency/" },
      { label: "WooCommerce", href: "/woocommerce-agency/" },
      { label: "BigCommerce", href: "/bigcommerce-agency/" },
      { label: "Adobe Commerce", href: "/adobe-commerce-agency/" },
      { label: "Wix", href: "/wix-agency/" },
      { label: "Squarespace", href: "/squarespace-agency/" },
    ],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Marketplaces",
    intro:
      "Where a very large share of parts demand already searches, each with its own fitment rules.",
    links: [
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "AliExpress", href: "/aliexpress-seller-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
    ],
  },
  {
    icon: "fa-solid fa-industry",
    title: "Sourcing & B2B",
    intro:
      "The supply side of the same catalog, where trade buyers and manufacturers meet.",
    links: [
      { label: "Alibaba.com", href: "/alibaba-b2b-agency/" },
      { label: "1688", href: "/1688-b2b-agency/" },
      { label: "Made-in-China", href: "/made-in-china-b2b-agency/" },
      { label: "DHgate", href: "/dhgate-b2b-agency/" },
    ],
  },
];

const modelRows = [
  {
    model: "Parts retailers & factors",
    focus:
      "Fitment data governance, huge catalog management, vehicle-led SEO and trade plus retail served from one store.",
  },
  {
    model: "Performance & tuning",
    focus:
      "Application-led merchandising, technical content, community credibility and specification depth.",
  },
  {
    model: "Accessories & styling",
    focus:
      "Visual merchandising, vehicle-specific fitment, and faster fashion-like demand cycles.",
  },
  {
    model: "Tyres & wheels",
    focus:
      "Size-led search, fitment guarantees, seasonal demand and fitting-service integration.",
  },
  {
    model: "Motorcycle & powersports",
    focus:
      "Model-specific fitment, enthusiast content and community-led acquisition.",
  },
  {
    model: "Commercial vehicle & fleet",
    focus:
      "Account-based buying, downtime urgency, availability accuracy and bulk ordering.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "eBay Motors and Amazon fitment compliance, listing quality and marketplace advertising.",
  },
  {
    model: "Manufacturers & brands",
    focus:
      "Distributor support, technical content, D2C launch and channel-conflict management.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your catalog, suppliers, customer mix of trade and retail, margin structure and fitment sources.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Fitment data quality, catalog integrity, store, marketing, technology and performance including return reasons.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise by expected contribution, starting with the data problems that block everything else.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, feeds and campaigns that move margin.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning vehicle segments, part categories, channels and markets.",
  },
];

const whyUs = [
  {
    icon: "fa-solid fa-store",
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number in a price-transparent category.",
  },
  {
    icon: "fa-solid fa-car",
    title: "Fitment done properly",
    body: "Year, make, model, engine and trim modelled as governed data rather than bolted on as a widget.",
  },
  {
    icon: "fa-solid fa-table-list",
    title: "Catalog data at scale",
    body: "Supplier feeds normalised, enriched and monitored so a huge catalog stays reliable.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Multi-channel growth",
    body: "Store and marketplaces run by one team and reported as one blended contribution number.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Returns treated as margin",
    body: "Wrong-part returns attacked at the data and page level, where they are actually caused.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Trade and retail together",
    body: "One catalog serving workshops and consumers without compromising either experience.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Scalable systems",
    body: "PIM-friendly structures, feeds and reporting built for hundreds of thousands of SKUs.",
  },
];

const cases = [
  {
    title: "Aftermarket parts retailer",
    sub: "Two hundred and forty thousand SKUs, fitment data from six suppliers and a wrong-part return rate above 12%.",
    challenge:
      "Conflicting supplier fitment data meant the vehicle selector confidently recommended parts that did not fit.",
    strategy:
      "Reconciled fitment into one governed model, rebuilt the vehicle selector on top of it, and added fitment confirmation in cart.",
    services: "Store management, development, CRO, paid advertising.",
    metrics: [
      { value: "-38%", label: "Wrong-part returns" },
      { value: "+29%", label: "Conversion rate" },
      { value: "+46%", label: "Revenue" },
    ],
  },
  {
    title: "Performance parts brand",
    sub: "Ranked only on brand terms, invisible for the vehicle-led searches that drive the category.",
    challenge:
      "The site had no pages matching how enthusiasts search, which is always by vehicle and application.",
    strategy:
      "Generated vehicle-led landing pages from the fitment data, added application guides, and rebuilt internal linking.",
    services: "eCommerce SEO, development, store management, creative.",
    metrics: [
      { value: "+2.6x", label: "Non-brand sessions" },
      { value: "+58%", label: "Organic revenue" },
      { value: "3.2x", label: "Shopping ROAS" },
    ],
  },
  {
    title: "Tyre and wheel specialist",
    sub: "Strong marketplace sales on eBay, an own-site experience that could not compete with it.",
    challenge:
      "The marketplace listings had better fitment data than the brand’s own store, so customers bought at a worse margin.",
    strategy:
      "Brought the same fitment model onto the storefront, added size-led search, and ran both channels on one margin logic.",
    services: "Store management, marketplace management, CRO, paid advertising.",
    metrics: [
      { value: "+71%", label: "Own-site revenue" },
      { value: "+9pt", label: "Blended margin" },
      { value: "+34%", label: "Repeat rate" },
    ],
  },
];

const insights = [
  {
    img: "/images/aut-insight-seo.webp",
    alt: "A close-up of a car tyre",
    cat: "Data",
    title: "Fitment data is the whole automotive growth strategy",
    excerpt:
      "Search, filtering, feeds and returns all read from the same model. Fix it once and four problems improve together.",
  },
  {
    img: "/images/aut-insight-cro.webp",
    alt: "A close-up of a brake assembly on a vehicle",
    cat: "Conversion",
    title: "Cutting wrong-part returns without adding support staff",
    excerpt:
      "Where wrong-part orders are actually created, and which page-level changes prevent the most expensive returns in eCommerce.",
  },
  {
    img: "/images/aut-insight-retain.webp",
    alt: "A vehicle wheel and tyre viewed close up",
    cat: "SEO",
    title: "Building vehicle-led pages at the scale demand exists",
    excerpt:
      "Automotive search happens by vehicle. Serving it needs programmatic pages built from governed data, not a copywriter.",
  },
];

const faqs = [
  {
    q: "What makes automotive parts eCommerce different?",
    a: "Scale and compatibility. Catalogs run into hundreds of thousands of SKUs, supplier data arrives in incompatible formats, and every sale depends on one binary question: does this fit the customer’s exact vehicle. That makes data governance the growth strategy rather than a technical chore, because search, filtering, product feeds and return rates all depend on the same underlying model.",
  },
  {
    q: "Can you fix our fitment data?",
    a: "Usually, yes, and it is normally the first project. We reconcile fitment from your supplier feeds into one governed model covering year, make, model, engine and trim, handle supersessions and interchange references, and then rebuild the vehicle selector, filtering and product feed on top of it. Where source data is genuinely missing we will tell you rather than quietly guessing, because a confident wrong answer costs more than an honest gap.",
  },
  {
    q: "How do you reduce wrong-part returns?",
    a: "At the point they are created, which is the product page rather than the warehouse. Vehicle selector prominent throughout, saved garage so the vehicle persists, explicit fitment confirmation on the product page and again in the cart, required fitting extras surfaced, and quality tiers explained so nobody buys an aftermarket part expecting OE. Return reasons then feed back into the data model.",
  },
  {
    q: "Can you handle a catalog of several hundred thousand SKUs?",
    a: "Yes. At that scale the work is pipeline and governance rather than manual merchandising: supplier feeds normalised into one model, enrichment applied programmatically, duplicates and obsolete parts identified automatically, and data quality monitored continuously. PIM or ERP integration is usually part of it so the storefront is never accidentally the source of truth.",
  },
  {
    q: "Do you work with eBay Motors and Amazon fitment?",
    a: (
      <>
        Yes. Both marketplaces run their own compatibility systems, and both reward sellers whose fitment
        data is complete. We feed them from the same governed model as your own store so listings stay
        consistent, then run marketplace advertising on the same margin logic.{" "}
        <Link href="/ebay-store-management/">eBay store management</Link> and{" "}
        <Link href="/amazon-agency/">Amazon agency</Link> cover those channels in detail.
      </>
    ),
  },
  {
    q: "Can one store serve trade and retail customers?",
    a: "Yes, and it usually should. Trade buyers need account pricing, fast repeat ordering, bulk quantities and quote handling; retail customers need guidance, installation content and reassurance. We build both experiences from the same catalog and report their contribution separately, because blending them hides which side is actually profitable.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. Catalog size and fitment complexity weigh heavily in platform advice here — some platforms handle a quarter of a million SKUs comfortably and some genuinely do not.",
  },
  {
    q: "How long before we see results?",
    a: "Data and fitment work takes longer to start than most projects — usually six to twelve weeks depending on catalog size — and then improves everything at once. Conversion and returns improvements show almost immediately after it lands. Vehicle-led SEO compounds over three to six months as pages are indexed at scale.",
  },
];

export default function AutomotiveEcommerceAgencyPage() {
  return (
    <main>
        {/* §1 Hero */}
        <section className="section hero aut-page">
          <div className="container">
            <div className="aut-hero-grid">
              <div className="aut-hero-text">
                <Pill icon="fa-solid fa-flag-checkered">Automotive &amp; Parts</Pill>
                <h1>An Automotive &amp; Parts eCommerce Agency That Starts With Fitment</h1>
                <p className="aut-hero-lead">
                  Catalog, fitment data, acquisition, conversion and retention for automotive parts and
                  accessories sellers — run by one team, because in this category the entire business rests
                  on whether the part fits the car.
                </p>
                <ul className="check-list aut-hero-checks">
                  {heroChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="aut-hero-btns">
                  <Link href="/ecommerce-audit/" className="btn">
                    <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an automotive growth audit
                  </Link>
                  <Link href="/pricing/" className="btn btn-white">
                    See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="aut-hero-imgcol">
                <Image
                  src="/images/aut-hero.webp"
                  alt="A mechanic inspecting a car engine in a workshop"
                  width={1400}
                  height={1000}
                  className="aut-hero-img"
                  priority
                />
                <div className="aut-hero-stats">
                  {heroStats.map((s) => (
                    <div className="aut-hero-stat" key={s.label}>
                      <span className="aut-hero-stat-icon">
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

        {/* §2 Problem */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-triangle-exclamation" center>
                The problem
              </Pill>
              <h2>Automotive &amp; parts challenges we solve</h2>
              <p className="aut-lead">
                Automotive is the most data-dependent category in eCommerce. Enormous catalogs, complex
                compatibility and one unforgiving question: will this part fit my specific vehicle.
              </p>
            </div>
            <div className="aut-problem-grid">
              {problems.map((p) => (
                <article className="aut-problem-card" key={p.title}>
                  <span className="aut-icon-tile aut-tile-orange">
                    <i className={p.icon} aria-hidden="true" />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §3 Services */}
        <section className="section section-soft aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-store" center>
                What we run
              </Pill>
              <h2>Our eCommerce services for automotive &amp; parts sellers</h2>
              <p className="aut-lead">
                The same eight disciplines we run for every client, applied to the largest and most
                compatibility-driven catalogs in eCommerce. Each card links to the service page.
              </p>
            </div>
            <div className="aut-services-grid">
              {services.map((s, i) => (
                <article className="aut-service-card" key={s.title}>
                  <div className="aut-svc-title-row">
                    <span className="aut-icon-tile-sm aut-tile-blue">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <span className="aut-step-num">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
            <p className="aut-close">
              This page covers how those services change for automotive. The service pages hold the full
              methodology, deliverables and pricing.
            </p>
          </div>
        </section>

        {/* §4 Fitment */}
        <section className="section section-soft aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-box-open" center>
                Fitment
              </Pill>
              <h2>Vehicle fitment &amp; product compatibility</h2>
              <p className="aut-lead">
                Everything in automotive eCommerce depends on one relationship: this part fits that vehicle.
                Get the data right and search, filtering, feeds and returns all improve at once. Get it
                wrong and nothing else you do matters.
              </p>
            </div>
            <div className="aut-split">
              <div className="aut-split-text">
                <p className="aut-split-body">
                  We treat fitment as the foundation of the store rather than as a plugin bolted on
                  afterwards. That means a governed data model — year, make, model, engine and trim — that
                  the vehicle selector, the search, the filters and the product feed all read from.
                </p>
                <ul className="check-list aut-split-checks">
                  {fitmentChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="aut-split-btn">
                  <Link href="/ecommerce-development/" className="btn btn-outline">
                    See our development work <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="aut-split-img">
                <Image
                  src="/images/aut-fitment.webp"
                  alt="An open engine bay showing components and fittings"
                  width={800}
                  height={571}
                  loading="lazy"
                />
                <figcaption>
                  Year → make → model → engine → compatible parts. Everything else is built on this.
                </figcaption>
              </div>
            </div>
          </div>
        </section>

        {/* §5 Data */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-chart-simple" center>
                Data
              </Pill>
              <h2>Large catalog &amp; product data management</h2>
              <p className="aut-lead">
                A quarter of a million SKUs from forty suppliers, each sending a different file format, is
                not a merchandising problem. It is a data engineering problem wearing a merchandising hat.
              </p>
            </div>
            <div className="aut-split">
              <div className="aut-split-img">
                <Image
                  src="/images/aut-catalog.webp"
                  alt="A vehicle parked beside warehouse shelves stacked with boxes"
                  width={800}
                  height={571}
                  loading="lazy"
                />
                <figcaption>
                  At automotive catalog scale, data governance is the merchandising strategy.
                </figcaption>
              </div>
              <div className="aut-split-text">
                <p className="aut-split-body">
                  We build the pipeline and the governance that makes a catalog this size manageable:
                  supplier feeds normalised into one model, enrichment applied consistently, and changes
                  flowing through to the storefront, the marketplaces and the ad feeds without anybody
                  editing spreadsheets.
                </p>
                <ul className="check-list aut-split-checks">
                  {dataChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="aut-split-btn">
                  <Link href="/ecommerce-management/" className="btn btn-outline">
                    See how we run store management <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* §6 Journey */}
        <section className="section section-soft aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-user-group" center>
                The journey
              </Pill>
              <h2>The automotive customer journey</h2>
              <p className="aut-lead">
                Automotive buying starts with a problem and a specific vehicle. The shopper identifies the
                part, confirms it fits, compares price and availability, and buys from whoever removed the
                doubt fastest.
              </p>
            </div>
            <div className="aut-journey-steps">
              {journeySteps.map((step, i) => (
                <span className="aut-journey-step-wrap" key={step}>
                  <span className="aut-journey-step">{step}</span>
                  {i < journeySteps.length - 1 && (
                    <i className="fa-solid fa-arrow-right aut-journey-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="aut-journey-grid">
              {journeyCards.map((c) => (
                <article className="aut-journey-card" key={c.title}>
                  <span className="aut-icon-tile-sm aut-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §7 Acquisition */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-split-head">
              <div className="aut-split-head-text">
                <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
                <h2>SEO, paid media &amp; marketplace demand</h2>
                <p className="aut-lead">
                  Automotive search is enormous, specific and highly commercial. The brands that win it are
                  the ones whose data lets them build pages at the scale the demand exists.
                </p>
              </div>
              <div className="aut-split-head-img">
                <Image
                  src="/images/aut-acquisition.webp"
                  alt="A mechanic working on a car engine"
                  width={800}
                  height={571}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="aut-acq-grid">
              {acquisitionCards.map((c) => (
                <article className="aut-acq-card" key={c.title}>
                  <span className="aut-icon-tile-sm aut-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue aut-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="aut-close">
              The underlying method lives on{" "}
              <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
              <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
              <Link href="/ecommerce-ppc/">paid advertising</Link>.
            </p>
          </div>
        </section>

        {/* §8 Conversion */}
        <section className="section section-soft aut-page">
          <div className="container">
            <div className="aut-split-head">
              <div className="aut-split-head-img">
                <Image
                  src="/images/aut-conversion.webp"
                  alt="A close-up of a performance brake system on a wheel"
                  width={800}
                  height={571}
                  loading="lazy"
                />
              </div>
              <div className="aut-split-head-text">
                <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
                <h2>Conversion &amp; the automotive shopping experience</h2>
                <p className="aut-lead">
                  One question dominates: will this fit my vehicle. Everything else in the conversion
                  journey is secondary to answering it convincingly.
                </p>
              </div>
            </div>
            <div className="aut-acq-grid">
              {conversionCards.map((c) => (
                <article className="aut-acq-card" key={c.title}>
                  <span className="aut-icon-tile-sm aut-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue aut-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="aut-close">
              Every change is measured on conversion rate, wrong-part return rate and contribution together.
            </p>
          </div>
        </section>

        {/* §9 Platforms & Marketplaces */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-screwdriver-wrench" center>
                Platforms
              </Pill>
              <h2>Platforms &amp; marketplaces for automotive sellers</h2>
              <p className="aut-lead">
                Parts demand is split between your own store and the marketplaces that built fitment systems
                of their own. Both need the same governed data underneath.
              </p>
            </div>
            <div className="aut-platform-grid">
              {platformGroups.map((g) => (
                <article className="aut-platform-card" key={g.title}>
                  <span className="aut-icon-tile-sm aut-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.intro}</p>
                  <div className="aut-platform-links">
                    {g.links.map((l) => (
                      <Link key={l.label} href={l.href}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="aut-close">
              Selling on several at once?{" "}
              <Link href="/marketplace-management-marketing/">Marketplace management &amp; marketing</Link>{" "}
              covers the multi-channel side, and <Link href="/platforms/">platforms</Link> lists everything
              we support.
            </p>
          </div>
        </section>

        {/* §10 Retention */}
        <section className="section section-soft aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-envelope-open-text" center>
                Retention
              </Pill>
              <h2>Retention, service cycles &amp; customer lifetime value</h2>
              <p className="aut-lead">
                Vehicles need servicing on a schedule and wear out on a predictable curve. That makes
                automotive one of the easiest categories to build retention in, and one of the least likely
                to have done it.
              </p>
            </div>
            <div className="aut-loop">
              {retentionLoop.map((step, i) => (
                <span className="aut-loop-step-wrap" key={step}>
                  <span className="aut-loop-step">{step}</span>
                  {i < retentionLoop.length - 1 && (
                    <i className="fa-solid fa-arrow-right aut-loop-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="aut-retention-grid">
              {retentionCards.map((c) => (
                <article className="aut-retention-card" key={c.title}>
                  <span className="aut-icon-tile-sm aut-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <ul className="check-list check-list-blue aut-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §11 By business model */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-layer-group" center>
                By business model
              </Pill>
              <h2>Growth solutions by automotive business model</h2>
              <p className="aut-lead">
                A performance accessories brand and a factor supplying workshops are both selling car parts
                and running entirely different businesses.
              </p>
            </div>
            <div className="aut-model-rows">
              <div className="aut-model-row aut-model-row-head">
                <h4>Your business model</h4>
                <h4>Where we focus</h4>
              </div>
              {modelRows.map((r) => (
                <div className="aut-model-row" key={r.model}>
                  <h4>{r.model}</h4>
                  <p>{r.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* §12 Framework */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-diagram-project" center>
                How we work
              </Pill>
              <h2>Our automotive eCommerce growth framework</h2>
              <p className="aut-lead">
                The same six-stage method we run for every client, with fitment and data governance at the
                front where this category needs them.
              </p>
            </div>
            <div className="aut-framework-grid">
              {frameworkSteps.map((s) => (
                <article className="aut-step-card" key={s.num}>
                  <span className="aut-step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §13 Why Us */}
        <section className="section section-soft aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-award" center>
                Why us
              </Pill>
              <h2>Why automotive &amp; parts sellers choose us</h2>
              <p className="aut-lead">
                Because we start with the fitment and catalog data that every other improvement in this
                category depends on.
              </p>
            </div>
            <div className="aut-whyus-grid">
              {whyUs.map((w) => (
                <article className="aut-whyus-card" key={w.title}>
                  <span className="aut-icon-tile-sm aut-tile-blue">
                    <i className={w.icon} aria-hidden="true" />
                  </span>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §14 Results */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-chart-line" center>
                Results
              </Pill>
              <h2>Automotive &amp; parts results</h2>
              <p className="aut-lead">
                Three automotive engagements, written the way we report internally. Figures are rounded and
                named brands are withheld under NDA.
              </p>
            </div>
            <div className="aut-case-grid">
              {cases.map((c) => (
                <article className="aut-case-card" key={c.title}>
                  <h3>{c.title}</h3>
                  <p className="aut-case-sub">{c.sub}</p>
                  <div className="aut-case-block">
                    <h4 className="aut-case-label">Challenge</h4>
                    <p>{c.challenge}</p>
                  </div>
                  <div className="aut-case-block">
                    <h4 className="aut-case-label">Strategy</h4>
                    <p>{c.strategy}</p>
                  </div>
                  <div className="aut-case-block">
                    <h4 className="aut-case-label">Services</h4>
                    <p>{c.services}</p>
                  </div>
                  <div className="aut-case-metrics">
                    {c.metrics.map((m) => (
                      <div className="aut-metric" key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="aut-case-btns">
              <Link href="/case-studies/" className="btn">
                Read the full case studies
              </Link>
              <Link href="/portfolio/" className="btn btn-outline">
                See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <p className="aut-close">
              Closest matching case study —{" "}
              <Link href="/vac-vacuums-amazon-marketplace-europe/">Vac &amp; Vacuums</Link>, filed as{" "}
              <strong>Marketplace + Amazon + Electronics + Europe</strong>.{" "}
              <Link href="/case-studies/">See all six</Link>.
            </p>
          </div>
        </section>

        {/* §15 Insights */}
        <section className="section aut-page">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-book-open" center>
                Insights
              </Pill>
              <h2>Automotive &amp; parts insights</h2>
              <p className="aut-lead">
                Three pieces from The Margin Memo that come up in almost every automotive conversation we have.
              </p>
            </div>
            <div className="aut-insights-grid">
              {insights.map((a) => (
                <article className="aut-insight-card" key={a.title}>
                  <Link href="/blog/" aria-label={a.title}>
                    <Image src={a.img} alt={a.alt} width={800} height={571} loading="lazy" />
                  </Link>
                  <h4>{a.cat}</h4>
                  <h3>
                    <Link href="/blog/">{a.title}</Link>
                  </h3>
                  <p>{a.excerpt}</p>
                </article>
              ))}
            </div>
            <div className="aut-insights-btn">
              <Link href="/blog/" className="btn btn-outline">
                Read the blog <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* §16 FAQ */}
        <section className="section aut-page" id="faqs">
          <div className="container">
            <div className="aut-head">
              <Pill icon="fa-solid fa-circle-question" center>
                FAQs
              </Pill>
              <h2>Automotive eCommerce FAQs</h2>
              <p className="aut-lead">
                The questions automotive parts sellers ask us most often, answered properly.
              </p>
            </div>
            <FaqAccordion faqs={faqs} rotateIcon />
          </div>
        </section>

        {/* §17 CTA */}
        <section className="section final-cta-blue aut-page aut-cta">
          <div className="container">
            <div className="aut-head">
              <h2>Tell us about your catalog</h2>
              <p className="aut-lead">
                Send us your store, your fitment sources and the number you want to move. We will come back
                with where the data is failing and what it is costing you.
              </p>
            </div>
            <div className="aut-cta-btns">
              <Link href="/ecommerce-audit/" className="btn btn-light">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an automotive growth audit
              </Link>
              <Link href="/pricing/" className="btn">
                See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
  );
}
