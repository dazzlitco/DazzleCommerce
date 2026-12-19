import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import FaqAccordion from "@/components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "B2B & Wholesale eCommerce Agency | Growth",
  description:
    "B2B & wholesale eCommerce agency for customer-specific pricing, quoting, buyer acquisition and account growth.",
  alternates: {
    canonical: "https://dazzlecommerce.com/b2b-wholesale-ecommerce-agency/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "B2B & Wholesale eCommerce Agency | Growth",
    description:
      "B2B & wholesale eCommerce agency for customer-specific pricing, quoting, buyer acquisition and account growth.",
    url: "https://dazzlecommerce.com/b2b-wholesale-ecommerce-agency/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-04T06:14:54-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "9 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "B2B & Wholesale eCommerce Agency | Growth",
    description: "B2B & wholesale eCommerce agency for customer-specific pricing, quoting, buyer acquisition and account growth.",
  },
};

const heroStats = [
  { icon: "fa-solid fa-users", value: "+3.1x", label: "Qualified buyer enquiries" },
  { icon: "fa-solid fa-repeat", value: "+52%", label: "Repeat order rate" },
  { icon: "fa-solid fa-box", value: "+34%", label: "Average order value" },
  { icon: "fa-solid fa-chart-column", value: "-41%", label: "Manual order handling" },
];

const heroChecks = [
  "Customer-specific pricing, MOQs and terms handled properly, not approximated",
  "Quote and purchase-order workflows treated as core commerce, not an enquiry form",
  "Measured on qualified buyers and account growth rather than add-to-cart rate",
];

const problems = [
  {
    icon: "fa-solid fa-tags",
    title: "Pricing that is not customer-specific",
    body: "Every account has negotiated terms. A single public price list means the store cannot serve the customers who matter most.",
  },
  {
    icon: "fa-solid fa-file-signature",
    title: "Quotes handled outside the system",
    body: "Requests arrive by email, get answered in spreadsheets, and disappear from every report you own.",
  },
  {
    icon: "fa-solid fa-phone",
    title: "Orders that still go through a salesperson",
    body: "Manual order entry is expensive, slow and error-prone, and buyers increasingly do not want to phone anyone.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "MOQs, cases and pack sizes ignored",
    body: "Consumer cart logic breaks the moment a product is sold in cases of twelve with a minimum of four.",
  },
  {
    icon: "fa-solid fa-users",
    title: "No real account structure",
    body: "Multiple buyers, approval chains, cost centres and delivery addresses all belong to one account, and most stores model none of it.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Invisible to buyers researching suppliers",
    body: "B2B buyers research extensively before contacting anyone, and most wholesale sites are absent from that research entirely.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Reporting built for consumer metrics",
    body: "Conversion rate and cart abandonment say very little about a business with a three-month buying cycle.",
  },
  {
    icon: "fa-solid fa-shuffle",
    title: "Channel conflict with distributors",
    body: "Selling direct without a plan damages the relationships that carry most of the volume.",
  },
];

const services = [
  {
    icon: "fa-solid fa-gears",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Wholesale catalogs, price lists, account setup and store management.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated demand generation across every channel your buyers use.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "B2B SEO",
    href: "/ecommerce-seo/",
    body: "Product, application and supplier-research content that buyers actually read.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Search and paid social aimed at buyers, measured on qualified enquiries.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Bulk ordering, quoting, reordering, account and checkout experience.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Account nurture, reorder prompts, contract renewals and win-back.",
  },
  {
    icon: "fa-solid fa-code",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Pricing engines, ERP and PIM integration, quoting and punchout.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Technical content, specification assets and sales enablement material.",
  },
];

const journeySteps = ["Need", "Research", "Shortlist", "Quote", "Approve", "Order", "Reorder"];

const journeyCards = [
  {
    icon: "fa-solid fa-bullseye",
    title: "Need",
    body: "A requirement appears: new project, supplier change, stock shortfall or a contract coming up for renewal.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Research",
    body: "The buyer researches suppliers extensively and anonymously, long before contacting anybody.",
  },
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Shortlist",
    body: "Capability, specification, lead time, terms and credibility decide who gets asked to quote.",
  },
  {
    icon: "fa-solid fa-file-signature",
    title: "Quote",
    body: "Pricing, MOQs and lead times are formalised — and speed of response is frequently the deciding factor.",
  },
  {
    icon: "fa-solid fa-check-double",
    title: "Approve & order",
    body: "Approval chains, purchase orders and payment terms turn a decision into a transaction.",
  },
  {
    icon: "fa-solid fa-repeat",
    title: "Reorder",
    body: "Repeat ordering is where the value is, and where a good self-serve experience compounds for years.",
  },
];

const capabilityChecks = [
  "Wholesale catalogs separated cleanly from any consumer-facing range",
  "Customer-specific pricing and contract price lists per account",
  "Volume and tiered pricing that reflects real commercial agreements",
  "Minimum order quantities, case packs and multiples enforced properly",
  "Bulk ordering by SKU list, CSV upload and rapid reorder",
  "Business accounts with multiple users, roles and approval chains",
  "Quote requests handled inside the system and converted to orders",
  "Purchase orders, credit terms and account-based payment",
];

const demandChecks = [
  "Supplier-research content that ranks for the questions buyers ask first",
  "Product, application and specification pages built for technical evaluation",
  "Capability, capacity and certification presented as decision criteria",
  "Paid search aimed at buyers and measured on qualified enquiries",
  "LinkedIn and trade channels where your buyers genuinely are",
  "Quote and account-opening paths with as little friction as possible",
  "Lead qualification and routing so sales time goes to real opportunities",
  "Reporting on qualified enquiries and pipeline, not on sessions",
];

const acquisitionCards = [
  {
    icon: "fa-solid fa-seedling",
    title: "Organic",
    intro: "Technical and supplier-research queries are low volume, high intent and rarely contested properly.",
    bullets: [
      "Product and application category SEO",
      "Specification and technical documentation content",
      "Supplier-comparison and capability content",
      "Long-tail part and SKU visibility",
      "Visibility tracked by application and industry",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid",
    intro: "A single qualified enquiry can be worth years of revenue, so bidding is judged on pipeline rather than on cost per click.",
    bullets: [
      "Search on product, application and supplier terms",
      "Shopping where your catalog suits it",
      "LinkedIn and trade media targeting",
      "Remarketing across a long buying cycle",
      "Measured on qualified enquiries and closed value",
    ],
  },
  {
    icon: "fa-solid fa-globe",
    title: "B2B marketplaces",
    intro: "A significant share of wholesale sourcing begins on marketplaces built specifically for it.",
    bullets: [
      "Alibaba.com supplier presence and RFQ handling",
      "1688, Made-in-China and DHgate where relevant",
      "Listing and storefront quality on each platform",
      "Inquiry response speed as a ranking factor",
      "Blended reporting across store and marketplaces",
    ],
  },
];

const conversionCards = [
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Evaluation",
    intro: "Helping a technical buyer confirm you can actually supply what they need.",
    bullets: [
      "Specification depth and downloadable documentation",
      "Stock, lead time and capacity stated honestly",
      "Certifications, compliance and quality evidence",
      "Application and use-case guidance",
      "Search that understands part numbers and SKUs",
    ],
  },
  {
    icon: "fa-solid fa-file-signature",
    title: "Quote & approval",
    intro: "The stage where most B2B sites hand the buyer an email address and hope.",
    bullets: [
      "Quote requests raised and tracked in the system",
      "Fast, consistent quote turnaround",
      "Quotes converted to orders without re-keying",
      "Approval chains and multi-user accounts supported",
      "Purchase orders and credit terms at checkout",
    ],
  },
  {
    icon: "fa-solid fa-repeat",
    title: "Ordering & reordering",
    intro: "Where a good B2B experience quietly compounds for years.",
    bullets: [
      "Rapid reorder from history and saved lists",
      "Bulk order by SKU list or CSV upload",
      "Standing orders and scheduled deliveries",
      "Multiple delivery addresses per account",
      "Self-serve account and invoice management",
    ],
  },
];

const growthLoop = ["First order", "Onboarding", "Repeat order", "Share of wallet", "Renewal", "Expansion"];

const growthCards = [
  {
    icon: "fa-solid fa-envelope",
    title: "Account nurture",
    bullets: [
      "Onboarding that gets the account fully set up and self-serving",
      "Reorder prompts based on real consumption cycles",
      "Contract and renewal reminders ahead of the date",
      "Win-back for accounts that have gone quiet",
    ],
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Share of wallet",
    bullets: [
      "Category expansion into lines they buy elsewhere",
      "Volume tier prompts when the next break is close",
      "Substitutes and alternatives when stock is short",
      "New product introductions targeted by account type",
    ],
  },
  {
    icon: "fa-solid fa-user-gear",
    title: "Account service",
    bullets: [
      "Self-serve invoices, statements and order history",
      "Standing orders and scheduled replenishment",
      "Multiple users, roles and delivery addresses",
      "Sales time reserved for the accounts that need it",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Measurement",
    bullets: [
      "Repeat order rate and order frequency by account",
      "Share of wallet and category penetration",
      "Account lifetime value against acquisition cost",
      "Contribution margin after discounts and terms",
    ],
  },
];

const platformGroups = [
  {
    icon: "fa-solid fa-store",
    title: "B2B commerce platforms",
    intro: "Where account pricing, quoting and self-serve reordering all belong to you.",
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
    icon: "fa-solid fa-industry",
    title: "B2B marketplaces",
    intro: "Where wholesale sourcing and RFQ activity actually begins for many buyers.",
    links: [
      { label: "Alibaba.com", href: "/alibaba-b2b-agency/" },
      { label: "1688", href: "/1688-b2b-agency/" },
      { label: "Made-in-China", href: "/made-in-china-b2b-agency/" },
      { label: "DHgate", href: "/dhgate-b2b-agency/" },
    ],
  },
  {
    icon: "fa-solid fa-globe",
    title: "Consumer marketplaces",
    intro: "Where trade buyers also shop, particularly for smaller quantities and urgent needs.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "AliExpress", href: "/aliexpress-seller-management/" },
    ],
  },
];

const modelRows = [
  {
    model: "Wholesalers & distributors",
    focus: "Account pricing, self-serve reordering, large catalog management and share-of-wallet growth.",
  },
  {
    model: "Manufacturers selling direct",
    focus: "Demand generation, technical content, quote handling and channel-conflict management with existing distributors.",
  },
  {
    model: "Trade suppliers",
    focus: "Fast reordering, availability accuracy, account terms and the reliability that trade buying depends on.",
  },
  {
    model: "Hybrid B2B and B2C",
    focus: "One catalog serving two audiences, with pricing, content and reporting kept properly separate.",
  },
  {
    model: "Made-to-order & industrial",
    focus: "Quote-led selling, specification capture, lead-time communication and long approval cycles.",
  },
  {
    model: "Export & international trade",
    focus: "Incoterms, documentation, freight, currency and market-by-market compliance.",
  },
  {
    model: "Marketplace sourcing brands",
    focus: "Alibaba.com and B2B marketplace presence, RFQ handling and inquiry response speed.",
  },
  {
    model: "Franchise & multi-location",
    focus: "Account hierarchies, location-level ordering, approval chains and consolidated reporting.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your buyers, account structure, pricing agreements, sales process and margin structure.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store capability, pricing engine, quoting, catalog, marketing, technology and account performance.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise by expected contribution, starting with the capability gaps that block self-serve ordering.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, technology and content delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on quote conversion, reorder rate and account growth.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning segments, categories and markets, and stop funding what only looks good on a dashboard.",
  },
];

const whyUs = [
  {
    icon: "fa-solid fa-store",
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number, including account-based ones.",
  },
  {
    icon: "fa-solid fa-file-signature",
    title: "Procurement understood",
    body: "Quotes, purchase orders, approval chains and terms treated as core commerce rather than as exceptions.",
  },
  {
    icon: "fa-solid fa-tags",
    title: "Pricing complexity handled",
    body: "Customer-specific, volume and contract pricing implemented properly rather than approximated with discount codes.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Multi-channel growth",
    body: "Your store, B2B marketplaces and consumer marketplaces run by one team and reported together.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Management plus marketing",
    body: "The people running your catalog and the people generating demand sit in the same standup.",
  },
  {
    icon: "fa-solid fa-repeat",
    title: "Built for repeat ordering",
    body: "Self-serve reordering designed to compound, because that is where B2B value actually accumulates.",
  },
  {
    icon: "fa-solid fa-chart-simple",
    title: "Measured on pipeline",
    body: "Qualified enquiries, quote conversion and account growth, not sessions and add-to-cart rate.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Scalable systems",
    body: "ERP and PIM integration, pricing engines and reporting built to grow without adding headcount.",
  },
];

const cases = [
  {
    title: "Industrial supplies distributor",
    sub: "Five hundred trade accounts, every order placed by phone or email, and a website that showed public prices only.",
    challenge: "The sales team spent most of its week entering routine reorders instead of developing accounts.",
    strategy: "Implemented customer-specific pricing, rapid reorder from history, CSV bulk ordering and self-serve invoices.",
    services: "Development, store management, CRO, email & retention.",
    metrics: [
      { value: "-41%", label: "Manual order handling" },
      { value: "+52%", label: "Repeat order rate" },
      { value: "+34%", label: "Order value" },
    ],
  },
  {
    title: "Manufacturer selling direct",
    sub: "Strong products, almost no visibility during the supplier-research phase, and quotes answered in three days.",
    challenge: "Buyers shortlisted competitors before the company was ever considered, and slow quotes lost the ones that got through.",
    strategy: "Built technical and capability content, brought quoting into the system, and set a same-day response standard.",
    services: "eCommerce SEO, creative & content, development, paid advertising.",
    metrics: [
      { value: "+3.1x", label: "Qualified enquiries" },
      { value: "+44%", label: "Quote conversion" },
      { value: "<4h", label: "Quote response" },
    ],
  },
  {
    title: "Wholesale consumer goods supplier",
    sub: "A consumer storefront serving trade buyers, with MOQs and case packs handled by a note in the product description.",
    challenge: "Buyers ordered the wrong quantities constantly, and every order needed manual correction before fulfilment.",
    strategy: "Separated the wholesale catalog, enforced MOQs and case multiples in the cart, and added tiered volume pricing.",
    services: "Store management, development, CRO, marketplace management.",
    metrics: [
      { value: "-63%", label: "Order corrections" },
      { value: "+29%", label: "Average order size" },
      { value: "+38%", label: "B2B revenue" },
    ],
  },
];

const insights = [
  {
    img: "/images/b2b-insight-capability.webp",
    alt: "A warehouse filled with boxes and pallets",
    cat: "Capability",
    title: "Why a trade discount is not a B2B store",
    excerpt:
      "The capabilities business buyers actually need, and what it costs you every week when the platform cannot provide them.",
  },
  {
    img: "/images/b2b-insight-demand.webp",
    alt: "Rows of open cardboard boxes ready for packing",
    cat: "Demand",
    title: "Being visible while buyers are still anonymous",
    excerpt:
      "Most B2B shortlisting happens before anyone fills in a form. Here is how to be present for it.",
  },
  {
    img: "/images/b2b-insight-growth.webp",
    alt: "A forklift parked inside a large warehouse",
    cat: "Growth",
    title: "Share of wallet beats new logos in wholesale",
    excerpt:
      "Why account expansion usually outperforms acquisition in B2B, and how to build a programme around it.",
  },
];

const faqs = [
  {
    q: "Do you work with B2B as well as consumer brands?",
    a: "Yes, and we scope them very differently. B2B commerce is a procurement process: negotiated pricing, minimum quantities, quotes, purchase orders, approval chains and long relationships. Consumer conversion tactics do not transfer, and consumer metrics actively mislead. We measure B2B work on qualified enquiries, quote conversion, repeat order rate and account growth.",
  },
  {
    q: "Can you implement customer-specific pricing?",
    a: "Yes. Contract price lists per account, tiered volume pricing, currency and region variations, and rules that stay consistent between the storefront, quotes and your ERP. This is normally the first capability we build, because without it your best accounts cannot use the site at all — and those are exactly the accounts you least want on the phone.",
  },
  {
    q: "How do you handle quotes and purchase orders?",
    a: "By bringing them inside the system. Quote requests are raised on the site, tracked, responded to consistently and converted into orders without re-keying. Purchase orders, credit terms and account payment sit at checkout alongside card payment. Response speed matters enormously in B2B, so we usually set and measure a turnaround standard as part of the work.",
  },
  {
    q: "Will selling online damage our distributor relationships?",
    a: "It can, if you do it without a plan. We work through channel strategy explicitly: what is sold direct, at what price, in what quantities, and how distributors are supported rather than undercut. Sometimes the answer is a direct channel for small orders while distributors keep volume; sometimes it is lead referral. What does not work is launching and hoping nobody notices.",
  },
  {
    q: "Can one store serve both trade and retail customers?",
    a: "Yes, and many should. The requirement is that pricing, catalog visibility, content and reporting are properly separated, so trade buyers see their terms and consumers never see wholesale pricing. We also report the two contributions separately, because blending them hides which side of the business is actually making money.",
  },
  {
    q: "Do you work with B2B marketplaces like Alibaba.com?",
    a: (
      <>
        Yes. For many wholesale businesses a significant share of sourcing enquiries starts on{" "}
        <Link href="/alibaba-b2b-agency/">Alibaba.com</Link>, <Link href="/1688-b2b-agency/">1688</Link>,{" "}
        <Link href="/made-in-china-b2b-agency/">Made-in-China</Link> or <Link href="/dhgate-b2b-agency/">DHgate</Link>.
        We run those alongside your own store, because inquiry response speed and storefront quality are
        ranking factors on those platforms in a way that surprises most suppliers.
      </>
    ),
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace, plus the marketplaces listed above. B2B capability varies enormously between platforms and versions, so our recommendation depends on your pricing complexity, account structure and ERP rather than on a default preference.",
  },
  {
    q: "How long before we see results?",
    a: "Capability work — pricing, quoting, bulk ordering — typically takes eight to twelve weeks and changes the economics as soon as it lands. Demand generation runs on a longer cycle because B2B buying does: expect qualified enquiries to build over three to six months, and account growth to compound across a year.",
  },
];

export default function B2BWholesaleEcommerceAgencyPage() {
  return (
    <main>
        {/* §1 Hero */}
        <section className="section hero b2b-page">
          <div className="container">
            <div className="b2b-hero-grid">
              <div className="b2b-hero-text">
                <Pill icon="fa-solid fa-users">B2B &amp; Wholesale</Pill>
                <h1>A B2B &amp; Wholesale eCommerce Agency Built Around How Businesses Actually Buy</h1>
                <p className="b2b-hero-lead">
                  Wholesale catalogs, customer-specific pricing, quoting, buyer acquisition and account
                  growth — run by one team, because B2B commerce is a procurement process with a storefront
                  attached, not a consumer store with bigger quantities.
                </p>
                <ul className="check-list b2b-hero-checks">
                  {heroChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="b2b-hero-btns">
                  <Link href="/ecommerce-audit/" className="btn">
                    <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a B2B growth audit
                  </Link>
                  <Link href="/pricing/" className="btn btn-white">
                    See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="b2b-hero-imgcol">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A forklift moving pallets through a distribution warehouse"
                  width={1400}
                  height={1000}
                  className="b2b-hero-img"
                  priority
                />
                <div className="b2b-hero-stats">
                  {heroStats.map((s) => (
                    <div className="b2b-hero-stat" key={s.label}>
                      <span className="b2b-hero-stat-icon">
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
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-triangle-exclamation" center>
                The problem
              </Pill>
              <h2>B2B &amp; wholesale challenges we solve</h2>
              <p className="b2b-lead">
                Most B2B stores are consumer stores with a trade discount bolted on. That works right up
                until a buyer needs their contract price, a quote, a purchase order and forty units of one SKU.
              </p>
            </div>
            <div className="b2b-problem-grid">
              {problems.map((p) => (
                <article className="b2b-problem-card" key={p.title}>
                  <span className="b2b-icon-tile b2b-tile-orange">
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
        <section className="section section-soft b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-layer-group" center>
                What we run
              </Pill>
              <h2>Our eCommerce services for B2B &amp; wholesale</h2>
              <p className="b2b-lead">
                The same eight disciplines we run for every client, applied to account-based buying,
                negotiated pricing and long procurement cycles. Each card links to the service page.
              </p>
            </div>
            <div className="b2b-services-grid">
              {services.map((s, i) => (
                <article className="b2b-service-card" key={s.title}>
                  <div className="b2b-svc-title-row">
                    <span className="b2b-icon-tile-sm b2b-tile-blue">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <span className="b2b-step-num">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
            <p className="b2b-close">
              This page covers how those services change for B2B and wholesale. The service pages hold the
              full methodology, deliverables and pricing.
            </p>
          </div>
        </section>

        {/* §4 Journey */}
        <section className="section section-soft b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-user-group" center>
                The journey
              </Pill>
              <h2>The B2B buyer journey</h2>
              <p className="b2b-lead">
                A business purchase is a process with several people in it. Somebody identifies a need,
                researches suppliers, requests a quote, gets approval, raises a purchase order, and then —
                the part that actually matters — reorders for years.
              </p>
            </div>
            <div className="b2b-journey-steps">
              {journeySteps.map((step, i) => (
                <span className="b2b-journey-step-wrap" key={step}>
                  <span className="b2b-journey-step">{step}</span>
                  {i < journeySteps.length - 1 && (
                    <i className="fa-solid fa-arrow-right b2b-journey-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="b2b-journey-grid">
              {journeyCards.map((c) => (
                <article className="b2b-journey-card" key={c.title}>
                  <span className="b2b-icon-tile-sm b2b-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §5 Capabilities */}
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-compass" center>
                Capabilities
              </Pill>
              <h2>B2B &amp; wholesale commerce capabilities</h2>
              <p className="b2b-lead">
                This is the section that separates a real B2B store from a consumer store with a trade
                discount. If the platform cannot do these things, no amount of marketing fixes it — which is
                why we work as a B2B eCommerce development agency as well as a marketing one, and will say
                so when the honest answer is that the build has to change before the spend does.
              </p>
            </div>
            <div className="b2b-split">
              <div className="b2b-split-text">
                <p className="b2b-split-body">
                  We build the commerce capabilities that business buying actually requires, then make them
                  work without a salesperson in the loop for routine orders — which is what frees your team
                  to work on the ones that need them.
                </p>
                <ul className="check-list b2b-split-checks">
                  {capabilityChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="b2b-split-btn">
                  <Link href="/ecommerce-development/" className="btn btn-outline">
                    See our development work <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="b2b-split-img">
                <Image
                  src="/images/b2b-capabilities.webp"
                  alt="Cardboard boxes and packaging supplies stacked in a warehouse"
                  width={800}
                  height={571}
                  loading="lazy"
                />
                <figcaption>
                  Account pricing, MOQs, quotes and purchase orders are commerce features — not enquiry forms.
                </figcaption>
              </div>
            </div>
          </div>
        </section>

        {/* §6 Demand */}
        <section className="section section-soft b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-map-location-dot" center>
                Demand
              </Pill>
              <h2>Lead generation &amp; buyer acquisition</h2>
              <p className="b2b-lead">
                B2B buyers do most of their research before they ever identify themselves. If you are not
                present in that research, you are not on the shortlist — and you will never know you were
                considered.
              </p>
            </div>
            <div className="b2b-split">
              <div className="b2b-split-img">
                <Image
                  src="/images/b2b-demand.webp"
                  alt="Two business buyers discussing documents over coffee"
                  width={800}
                  height={571}
                  loading="lazy"
                />
                <figcaption>
                  Buyers shortlist suppliers before they contact any of them. Visibility during research is
                  the whole game.
                </figcaption>
              </div>
              <div className="b2b-split-text">
                <p className="b2b-split-body">
                  We build demand generation around how procurement actually works: earn visibility during
                  anonymous research, make the capability obvious, then make it trivially easy to request a
                  quote or open an account when the buyer is ready.
                </p>
                <ul className="check-list b2b-split-checks">
                  {demandChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="b2b-split-btn">
                  <Link href="/ecommerce-marketing/" className="btn btn-outline">
                    See our marketing work <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* §7 Acquisition */}
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-split-head">
              <div className="b2b-split-head-text">
                <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
                <h2>SEO, paid media &amp; trade channels</h2>
                <p className="b2b-lead">
                  B2B demand is smaller in volume and far higher in value than consumer demand, which
                  changes what a click is worth and how patient the measurement has to be.
                </p>
              </div>
              <div className="b2b-split-head-img">
                <Image
                  src="/images/b2b-acquisition.webp"
                  alt="A procurement team meeting around a desk"
                  width={800}
                  height={571}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="b2b-acq-grid">
              {acquisitionCards.map((c) => (
                <article className="b2b-acq-card" key={c.title}>
                  <span className="b2b-icon-tile-sm b2b-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue b2b-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="b2b-close">
              The underlying method lives on{" "}
              <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
              <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
              <Link href="/ecommerce-ppc/">paid advertising</Link>.
            </p>
          </div>
        </section>

        {/* §8 Conversion */}
        <section className="section section-soft b2b-page">
          <div className="container">
            <div className="b2b-split-head">
              <div className="b2b-split-head-img">
                <Image
                  src="/images/b2b-conversion.webp"
                  alt="Business people signing a supply agreement at a table"
                  width={800}
                  height={571}
                  loading="lazy"
                />
              </div>
              <div className="b2b-split-head-text">
                <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
                <h2>Conversion &amp; the B2B buying experience</h2>
                <p className="b2b-lead">
                  B2B conversion is not one moment. It is the quote arriving quickly, the approval going
                  through cleanly, and the reorder taking ninety seconds next month.
                </p>
              </div>
            </div>
            <div className="b2b-acq-grid">
              {conversionCards.map((c) => (
                <article className="b2b-acq-card" key={c.title}>
                  <span className="b2b-icon-tile-sm b2b-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue b2b-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="b2b-close">
              Every change is measured on qualified enquiries, quote conversion and repeat order rate.
            </p>
          </div>
        </section>

        {/* §9 Account growth */}
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-calendar-days" center>
                Account growth
              </Pill>
              <h2>Account growth &amp; repeat ordering</h2>
              <p className="b2b-lead">
                In B2B, the first order is the beginning of the relationship rather than the point of it.
                Growth comes from ordering more often, ordering more lines, and staying when the contract
                comes up.
              </p>
            </div>
            <div className="b2b-loop">
              {growthLoop.map((step, i) => (
                <span className="b2b-loop-step-wrap" key={step}>
                  <span className="b2b-loop-step">{step}</span>
                  {i < growthLoop.length - 1 && (
                    <i className="fa-solid fa-arrow-right b2b-loop-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="b2b-retention-grid">
              {growthCards.map((c) => (
                <article className="b2b-retention-card" key={c.title}>
                  <span className="b2b-icon-tile-sm b2b-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <ul className="check-list check-list-blue b2b-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §10 Platforms & Marketplaces */}
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-screwdriver-wrench" center>
                Platforms
              </Pill>
              <h2>Platforms &amp; marketplaces for B2B &amp; wholesale</h2>
              <p className="b2b-lead">
                B2B sourcing happens on your own store, on B2B marketplaces, and increasingly on consumer
                marketplaces where trade buyers shop too.
              </p>
            </div>
            <div className="b2b-platform-grid">
              {platformGroups.map((g) => (
                <article className="b2b-platform-card" key={g.title}>
                  <span className="b2b-icon-tile-sm b2b-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.intro}</p>
                  <div className="b2b-platform-links">
                    {g.links.map((l) => (
                      <Link key={l.label} href={l.href}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="b2b-close">
              Selling on several at once?{" "}
              <Link href="/marketplace-management-marketing/">Marketplace management &amp; marketing</Link>{" "}
              covers the multi-channel side, and <Link href="/platforms/">platforms</Link> lists everything
              we support.
            </p>
          </div>
        </section>

        {/* §11 By business model */}
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-cubes-stacked" center>
                By business model
              </Pill>
              <h2>Growth solutions by B2B business model</h2>
              <p className="b2b-lead">
                A manufacturer selling direct and a distributor serving five hundred trade accounts have
                opposite problems and opposite risks.
              </p>
            </div>
            <div className="b2b-model-rows">
              <div className="b2b-model-row b2b-model-row-head">
                <h4>Your business model</h4>
                <h4>Where we focus</h4>
              </div>
              {modelRows.map((r) => (
                <div className="b2b-model-row" key={r.model}>
                  <h4>{r.model}</h4>
                  <p>{r.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* §12 Framework */}
        <section className="section section-soft b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-diagram-project" center>
                How we work
              </Pill>
              <h2>Our B2B eCommerce growth framework</h2>
              <p className="b2b-lead">
                The same six-stage method we run for every client, with procurement realities and account
                economics built into each stage.
              </p>
            </div>
            <div className="b2b-framework-grid">
              {frameworkSteps.map((s) => (
                <article className="b2b-step-card" key={s.num}>
                  <span className="b2b-step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §13 Why Us */}
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-award" center>
                Why us
              </Pill>
              <h2>Why B2B &amp; wholesale businesses choose our B2B eCommerce agency</h2>
              <p className="b2b-lead">
                Because we build for procurement rather than retrofitting a consumer store and hoping the
                trade buyers cope. That is the only test worth applying to a B2B eCommerce agency.
              </p>
            </div>
            <div className="b2b-whyus-grid">
              {whyUs.map((w) => (
                <article className="b2b-whyus-card" key={w.title}>
                  <span className="b2b-icon-tile-sm b2b-tile-blue">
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
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-chart-line" center>
                Results
              </Pill>
              <h2>B2B &amp; wholesale results</h2>
              <p className="b2b-lead">
                Three B2B engagements, written the way we report internally. Figures are rounded and named
                businesses are withheld under NDA.
              </p>
            </div>
            <div className="b2b-case-grid">
              {cases.map((c) => (
                <article className="b2b-case-card" key={c.title}>
                  <h3>{c.title}</h3>
                  <p className="b2b-case-sub">{c.sub}</p>
                  <div className="b2b-case-block">
                    <h4 className="b2b-case-label">Challenge</h4>
                    <p>{c.challenge}</p>
                  </div>
                  <div className="b2b-case-block">
                    <h4 className="b2b-case-label">Strategy</h4>
                    <p>{c.strategy}</p>
                  </div>
                  <div className="b2b-case-block">
                    <h4 className="b2b-case-label">Services</h4>
                    <p>{c.services}</p>
                  </div>
                  <div className="b2b-case-metrics">
                    {c.metrics.map((m) => (
                      <div className="b2b-metric" key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="b2b-case-btns">
              <Link href="/case-studies/" className="btn">
                Read the full case studies
              </Link>
              <Link href="/portfolio/" className="btn btn-outline">
                See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <p className="b2b-close">
              Closest matching case study —{" "}
              <Link href="/kitchenary-home-kitchen-shopify-usa/">Kitchenary</Link>, filed as{" "}
              <strong>Management + Shopify + Home + USA</strong>.{" "}
              <Link href="/case-studies/">See all six</Link>.
            </p>
          </div>
        </section>

        {/* §15 Insights */}
        <section className="section b2b-page">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-book-open" center>
                Insights
              </Pill>
              <h2>B2B &amp; wholesale insights</h2>
              <p className="b2b-lead">
                Three pieces from The Margin Memo that come up in almost every B2B conversation we have.
              </p>
            </div>
            <div className="b2b-insights-grid">
              {insights.map((a) => (
                <article className="b2b-insight-card" key={a.title}>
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
            <div className="b2b-insights-btn">
              <Link href="/blog/" className="btn btn-outline">
                Read the blog <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* §16 FAQ */}
        <section className="section b2b-page" id="faqs">
          <div className="container">
            <div className="b2b-head">
              <Pill icon="fa-solid fa-circle-question" center>
                FAQs
              </Pill>
              <h2>B2B &amp; wholesale eCommerce FAQs</h2>
              <p className="b2b-lead">
                The questions B2B and wholesale businesses ask us most often, answered properly.
              </p>
            </div>
            <FaqAccordion faqs={faqs} rotateIcon />
          </div>
        </section>

        {/* §17 CTA */}
        <section className="section final-cta-blue b2b-page b2b-cta">
          <div className="container">
            <div className="b2b-head">
              <h2>Tell us about your accounts</h2>
              <p className="b2b-lead">
                Send us your store, your pricing structure and the number you want to move. We will come back
                with the capability gaps that are costing you orders and sales time.
              </p>
            </div>
            <div className="b2b-cta-btns">
              <Link href="/ecommerce-audit/" className="btn btn-light">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a B2B growth audit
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
