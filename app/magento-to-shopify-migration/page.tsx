import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Magento to Shopify Migration Service | Dazzle Commerce",
  description: "A Magento to Shopify migration service for Adobe Commerce stores: catalog, customers, redirects and B2B handled, with honest trade-offs.",
  alternates: { canonical: "https://dazzlecommerce.com/magento-to-shopify-migration/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/magento-to-shopify-migration/",
    siteName: "Dazzle Commerce",
    title: "Magento to Shopify Migration Service | Dazzle Commerce",
    description: "A Magento to Shopify migration service for Adobe Commerce stores: catalog, customers, redirects and B2B handled, with honest trade-offs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Magento to Shopify Migration Service | Dazzle Commerce",
    description: "A Magento to Shopify migration service for Adobe Commerce stores: catalog, customers, redirects and B2B handled, with honest trade-offs.",
  },
};

const heroChecks = [
  "Attribute sets redesigned, not dumped into tags",
  "Redirects built from traffic and backlinks, not the sitemap",
  "B2B, pricing and custom modules given verdicts up front"
];

const problems = [
  { title: "Attribute sets with no Shopify twin", body: "Years of attributes, some vital, some abandoned in 2019. Dumped into tags they become unusable; the model has to be redesigned into metafields, filters and variant options deliberately.", icon: "fa-solid fa-sitemap" },
  { title: "Product types that do not map one-to-one", body: "Configurable, bundle, grouped, downloadable and virtual products each need a Shopify pattern. Pretending they are all simple products breaks pricing, stock or both.", icon: "fa-solid fa-boxes-stacked" },
  { title: "Price rules nobody fully remembers", body: "Catalogue and cart rules, customer groups and tier pricing layered over years. Some are strategy, some are fossils still discounting orders. Both need finding before launch.", icon: "fa-solid fa-tags" },
  { title: "Multi-store views and currencies", body: "Separate store views for regions or brands meet Shopify Markets and its own opinions. The structure decision affects SEO, tax and operations, so it cannot be left to the build.", icon: "fa-solid fa-globe" },
  { title: "A decade of URLs and backlinks", body: "Category paths, rewritten URLs, old campaigns and links from sites that no longer exist. The redirect map is an archaeological dig, and the sitemap is only the top layer.", icon: "fa-solid fa-route" },
  { title: "Integrations wired into the core", body: "ERP, PIM, warehouse and accounting connections built against Magento APIs and cron jobs. Each needs a Shopify equivalent tested with real orders, not a connector installed and hoped about.", icon: "fa-solid fa-plug" },
];

const services = [
  { title: "Magento Audit & Feature Verdicts", body: "Extensions, custom modules, product types, price rules, store views and integrations inventoried, with a written verdict and cost implication for each. This document is where the project becomes predictable — or where we advise you to stay.", icon: "fa-solid fa-magnifying-glass-chart", img: "/images/ecommerce-audit-problem.webp", imgW: 1920, imgH: 1280, alt: "Audit findings reviewed for an enterprise Magento store" },
  { title: "Catalog & Data Migration", body: "Products, variants, images, categories, attributes, customers, orders and content extracted and transformed into a clean Shopify model, then reconciled by counts, totals and sampled records. Attribute cleanup happens here, once, properly.", icon: "fa-solid fa-database", img: "/images/gdx-feed.webp", imgW: 1408, imgH: 938, alt: "Large product catalog data being transformed for Shopify" },
  { title: "B2B, Pricing & Checkout", body: "Customer groups, tier pricing, quotes, payment terms and checkout rules mapped to Shopify Plus B2B, apps or custom functions where they genuinely fit — and flagged plainly where Shopify asks you to change how you trade.", icon: "fa-solid fa-briefcase", img: "/images/ecommerce-development-kitchenary-desktop.webp", imgW: 1920, imgH: 1280, alt: "Trade-ready storefront on a desktop screen after migration" },
  { title: "SEO & Redirect Preservation", body: "Every URL with traffic, rankings or backlinks mapped to its closest Shopify equivalent, layered-navigation indexation untangled, metadata and structured data rebuilt, and Search Console watched daily at first.", icon: "fa-solid fa-route", img: "/images/cmpseo-shopify.webp", imgW: 1920, imgH: 913, alt: "Storefront checked while preserving search equity in a migration" },
  { title: "Integrations & Operations", body: "ERP, warehouse, accounting, email, reviews and feeds reconnected through Shopify APIs and tested end to end, including the unglamorous paths: partial refunds, split shipments and stock corrections.", icon: "fa-solid fa-gears", img: "/images/ecommerce-growth-assessment-stock-check.webp", imgW: 1920, imgH: 1280, alt: "Stock and operations checked before a platform cutover" },
  { title: "Cutover & Stabilisation", body: "A freeze window agreed with operations, delta migration of orders and stock, DNS and redirects switched together, and a monitored stabilisation period with named thresholds for acting or rolling back.", icon: "fa-solid fa-rocket", img: "/images/ecs-measure.webp", imgW: 1536, imgH: 1024, alt: "Performance charts monitored after a Magento migration launch" },
];

const processSteps = [
  { num: "01", title: "Audit the Estate", body: "Magento version, extensions, custom code, data quality, traffic and integrations. We also ask what the business would stop doing if the platform made it hard — the answers are revealing." },
  { num: "02", title: "Decide the Model", body: "Shopify or Plus, Markets structure, attribute and metafield model, B2B approach, app and build list. Priced and agreed before build, not discovered during it." },
  { num: "03", title: "Build With Real Data", body: "Theme and templates tested against your migrated catalog in staging, including the ugliest configurable products, not a curated sample." },
  { num: "04", title: "Reconcile & Test", body: "Counts and totals matched, test orders through pricing, tax, shipping and fulfilment, account activation rehearsed, and redirects validated in bulk." },
  { num: "05", title: "Cut Over Quietly", body: "Freeze, delta migration, DNS, redirects and smoke tests in your quietest window, with operations and support briefed before customers notice anything." },
  { num: "06", title: "Stabilise, Then Grow", body: "Search, errors, orders and customer contacts monitored closely, fossils and deferred wishes sorted into a backlog, then growth work on a platform that no longer eats the budget." },
];

const scopeGroups = [
  { title: "Catalog", icon: "fa-solid fa-boxes-stacked", items: ["Simple, configurable and bundle products", "Attributes into metafields and filters", "Categories into collections", "Images, documents and specifications"] },
  { title: "Customers & Trade", icon: "fa-solid fa-users", items: ["Customers, groups and addresses", "Order history and credit context", "Tier pricing and catalogues", "Account activation journey"] },
  { title: "Search & Content", icon: "fa-solid fa-magnifying-glass", items: ["Traffic-led redirect map", "CMS pages and blog content", "Metadata and structured data", "Analytics and Search Console"] },
  { title: "Operations", icon: "fa-solid fa-gears", items: ["ERP, warehouse and accounting", "Tax, shipping and payments", "Email, reviews and feeds", "Staff training and documentation"] },
];

const whyUs = [
  { title: "What you stop paying for", body: "Hosting, patching, upgrade projects and extension conflicts become Shopify's problem. Your budget moves from keeping the lights on to selling.", icon: "fa-solid fa-piggy-bank" },
  { title: "What you give up", body: "Deep checkout and database control, some pricing gymnastics, and the freedom to customise anything. For most stores that freedom was mostly used to create maintenance.", icon: "fa-solid fa-scale-balanced" },
  { title: "Where Plus matters", body: "B2B catalogues, checkout extensibility and higher limits live on Plus. We will show you which of your requirements actually need it, rather than selling it by default.", icon: "fa-solid fa-store" },
  { title: "Apps are not extensions", body: "Shopify apps are safer and narrower. A few Magento behaviours will need a small custom app or function; we scope those in discovery, not as surprises.", icon: "fa-solid fa-puzzle-piece" },
  { title: "Speed, usually", body: "Hosted infrastructure and a disciplined theme generally beat a tired Magento stack, but app bloat can recreate the problem. We migrate with an app budget.", icon: "fa-solid fa-gauge-high" },
  { title: "When we say stay", body: "If your custom logic is the business and Shopify would mangle it, we will tell you and price improving Adobe Commerce instead. A bad migration helps nobody.", icon: "fa-solid fa-handshake" },
];

const scenarios = [
  { label: "B2B & D2C · INDUSTRIAL", title: "Trade pricing and a consumer store in one Magento", situation: "Customer groups, tier pricing and quote requests alongside a public store, all on an ageing Magento with an upgrade quote nobody wants to approve.", approach: "Evaluate Plus B2B against the real pricing rules, retire fossil discounts with finance in the room, and migrate trade accounts with an activation journey account managers can support.", img: "/images/case-vac-vacuums.webp", imgW: 1920, imgH: 1280, alt: "Industrial products, illustrating a B2B Magento migration" },
  { label: "HOME · ATTRIBUTE-HEAVY", title: "Layered navigation built on a decade of attributes", situation: "A large home catalog where filters genuinely sell, attributes have multiplied beyond anyone's memory, and search traffic lands deep in category paths.", approach: "Redesign the attribute model around filters customers use, map category and filtered URLs by traffic, and test templates against the messiest configurable products first.", img: "/images/case-kitchenary.webp", imgW: 1920, imgH: 1280, alt: "Kitchen products on shelves, illustrating a large catalog migration" },
  { label: "MULTI-REGION · RETAIL", title: "Store views for every region, costs to match", situation: "Separate Magento store views, currencies and content, maintained by a small team that spends its life patching instead of trading.", approach: "Consolidate onto Shopify Markets where the tax and fulfilment reality allows, keep separate stores only where it does not, and protect each region's search equity separately.", img: "/images/ecommerce-development-northline-desktop.webp", imgW: 1920, imgH: 1280, alt: "Regional storefront on a desktop screen after consolidation" },
];

const engagements = [
  { title: "Migration Feasibility Audit", body: "Feature verdicts, data and SEO assessment, Plus evaluation and a stay-or-move recommendation you can take to the board.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Extension and module inventory", "Trade-offs in writing", "Plan, risks and options"] },
  { title: "Full Magento Migration", body: "Build, data, B2B, SEO, integrations and cutover under one team, with reconciliation evidence at each gate.", icon: "fa-solid fa-truck-fast", items: ["Staging with real catalog", "Timed cutover and fallback", "Stabilisation period"] },
  { title: "Stay and Fix", body: "If the audit says Shopify is wrong for you, our Adobe Commerce team improves what you have instead.", icon: "fa-solid fa-screwdriver-wrench", items: ["Performance and upgrade plan", "Extension rationalisation", "Ongoing support options"] },
];

const faqs = [
  { q: "Can Shopify really handle our catalog size?", a: "For most Magento catalogs, yes — the harder question is model, not volume. Variant limits, attribute design and filter behaviour need planning, and very large or highly configurable ranges may need patterns such as combined listings or custom work. Discovery tests your actual catalog against those limits rather than quoting platform marketing at you." },
  { q: "What happens to configurable and bundle products?", a: "Configurables usually become Shopify products with variants, once options are cleaned up. Bundles and grouped products map to bundle apps, combined listings or custom patterns depending on stock and pricing behaviour. Each product type in your store gets a named pattern in discovery, tested in staging with real examples." },
  { q: "Will we lose our B2B and trade pricing?", a: "Not necessarily, but it will be rebuilt, not copied. Shopify Plus B2B covers companies, catalogues and price lists; quotes, credit and unusual rules may need apps or custom functions. If your trade logic is genuinely beyond that, we will say so in the audit — that is a legitimate reason to stay on Adobe Commerce." },
  { q: "How do you protect a decade of SEO?", a: "By mapping URLs from analytics, Search Console and backlink data, not the sitemap; preserving or improving the content that ranks; untangling layered-navigation indexation; and monitoring closely after launch. Some movement is normal when URL structures change. Casual migrations lose traffic for months; planned ones usually recover far faster." },
  { q: "Can customer passwords and order history move?", a: "Order history and customer records can be migrated, with the depth agreed in discovery. Passwords cannot, because they are hashed — customers activate their Shopify account and set a new one. For trade accounts we plan that journey with your account managers so nobody is surprised." },
  { q: "How long does a Magento to Shopify migration take?", a: "Longer than a small-store move, and anyone quoting a date before seeing your extensions is guessing. As a general guide, enterprise migrations are typically a few months, driven by custom features, integrations and decision speed. The audit produces a schedule with dependencies named." },
  { q: "Do we need Shopify Plus?", a: "Maybe. B2B, checkout extensibility, higher API limits and some automation live there, and many Magento stores need at least one of them. Others discover their complexity was mostly habit and trade happily on a standard plan. We map requirements to plans in writing, because Plus is a real recurring cost." },
  { q: "What does the migration cost, and what do we save?", a: "Cost depends on catalog, custom logic, markets and integrations, so we quote after the audit. Savings are equally specific: hosting, patching, upgrades and extension licences disappear, while Shopify plan and app fees appear. We will lay both sides out with your real numbers, not industry anecdotes." },
];

/**
 * Service + breadcrumb + FAQ structured data, inline because the
 * sitewide StructuredData component only covers platform slugs and
 * FaqAccordion only emits FAQPage on those pages — so nothing here
 * duplicates. No prices, ratings, partner status or review counts
 * are claimed.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/magento-to-shopify-migration/#service",
      name: "Magento to Shopify Migration",
      serviceType: "Magento and Adobe Commerce to Shopify migration",
      url: "https://dazzlecommerce.com/magento-to-shopify-migration/",
      description: "A Magento to Shopify migration service for Adobe Commerce stores: catalog, customers, redirects and B2B handled, with honest trade-offs.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Magento to Shopify Migration", item: "https://dazzlecommerce.com/magento-to-shopify-migration/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function MagentoToShopifyMigrationPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero m2shp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-truck-fast">Magento to Shopify Migration</Pill>
              <h1>Magento to Shopify Migration, Without the Regret</h1>
              <p className="lead">For Adobe Commerce and Magento Open Source stores whose maintenance, hosting and upgrade bills have stopped making sense — moved with catalog, customers, search equity and trade logic intact, and the losses named honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row m2shp-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Assess your Magento store</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/adobe-commerce-hero.webp" alt="Enterprise Adobe Commerce storefront before a Magento to Shopify migration" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section m2shp-page">
        <div className="container">
          <div className="m2shp-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Enterprise Catalog, Simpler Platform</Pill>
              <h2 className="m2shp-intro-h2">A Magento to Shopify migration service that respects what you built</h2>
              <p className="m2shp-intro-p">Nobody ends up on Magento by accident. You chose it, or inherited it, because the catalog was complex, the pricing rules were real, or the business needed control a hosted platform would not give. A decade later the bill for that control arrives as security patches, extension conflicts, hosting tuned by specialists, and upgrade quotes that sound like a second build. The question is not whether Shopify is simpler — it is — but whether your specific complexity survives the simplification.</p>
              <p className="m2shp-intro-p">That is what our discovery answers, feature by feature. Configurable and bundle products, attribute sets, customer groups, tier and catalogue price rules, multi-store views, ERP and warehouse integrations, and every extension still earning its licence: each gets a verdict of native in Shopify, Shopify Plus, an app, a custom build, or a genuine loss you should weigh. Our <Link href="/adobe-commerce-agency/">Adobe Commerce agency</Link> colleagues know the platform you are leaving, which matters; agencies that only know the destination underestimate what your store quietly does.</p>
              <p className="m2shp-intro-p">This page is the Magento-specific route inside our wider <Link href="/shopify-migration-services/">Shopify migration services</Link>. Larger stores usually evaluate Plus with our <Link href="/shopify-plus-agency/">Shopify Plus agency</Link> team, search preservation sits with our <Link href="/shopify-seo-agency/">Shopify SEO agency</Link>, and the new storefront is designed by our <Link href="/shopify-web-design-agency/">Shopify web design agency</Link> rather than cloned from a theme your customers already tolerate.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/cmpseo-headless.webp" alt="Complex commerce architecture being mapped before replatforming" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>What makes Magento migrations harder than the brochure</h2>
          <p className="lead">The data model is richer, the customisations deeper and the search equity older. None of that is fatal; all of it punishes shortcuts.</p>
          <div className="m2shp-grid">
            {problems.map((it) => (
              <article className="m2shp-card m2shp-iconbox-card" key={it.title}>
                <span className="m2shp-icon-tile m2shp-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What the migration service covers</h2>
          <p className="lead">Six workstreams shaped by enterprise catalogs, not adapted from a small-store checklist.</p>
          <div className="m2shp-serv-grid">
            {services.map((it) => (
              <article className="m2shp-card m2shp-serv-card" key={it.title}>
                <Image className="m2shp-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="m2shp-serv-head">
                  <span className="m2shp-icon-tile m2shp-tile-blue m2shp-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="m2shp-serv-close">Not sure Shopify is the answer? Our <Link href="/adobe-commerce-agency/">Adobe Commerce agency</Link> team will also price staying and fixing. Coming from WordPress instead, see <Link href="/woocommerce-to-shopify-migration/">WooCommerce to Shopify migration</Link>; for the general method, start at <Link href="/shopify-migration-services/">Shopify migration services</Link>.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Magento migration runs</h2>
          <p className="lead">Six stages, with the enterprise decisions forced into discovery where they belong.</p>
          <div className="m2shp-process-grid">
            {processSteps.map((it) => (
              <article className="m2shp-card m2shp-step-card" key={it.num}>
                <span className="m2shp-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What moves from Magento, and how</h2>
          <p className="lead">Agreed in writing during discovery, including the things that will not move.</p>
          <div className="m2shp-scope-grid">
            {scopeGroups.map((g) => (
              <article className="m2shp-card m2shp-scope-card" key={g.title}>
                <div className="m2shp-scope-head">
                  <span className="m2shp-icon-tile m2shp-tile-blue m2shp-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Honest trade-offs, stated before you sign</h2>
          <p className="lead">Shopify removes a class of problems and introduces constraints. A migration partner should name both.</p>
          <div className="m2shp-why-grid">
            {whyUs.map((it) => (
              <article className="m2shp-card m2shp-iconbox-card" key={it.title}>
                <span className="m2shp-icon-tile m2shp-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="m2shp-proof-grid">
            {scenarios.map((c) => (
              <article className="m2shp-card m2shp-case-card" key={c.title}>
                <Image className="m2shp-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="m2shp-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="m2shp-case-label">THE SITUATION</h6>
                <p className="m2shp-case-problem">{c.situation}</p>
                <h6 className="m2shp-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="m2shp-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="m2shp-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">We scope to catalog complexity, custom modules, markets and integrations. No price is quoted here because a number before the audit would be invented.</p>
          <div className="m2shp-grid">
            {engagements.map((e) => (
              <article className="m2shp-card m2shp-iconbox-card" key={e.title}>
                <span className="m2shp-icon-tile m2shp-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="m2shp-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the store</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section m2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Magento to Shopify FAQs</h2>
          <p className="lead">Eight questions enterprise teams ask before leaving Magento or Adobe Commerce.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="m2shp-faq-guide">Compare the general method in <Link href="/shopify-migration-services/">Shopify migration services</Link>, or talk to our <Link href="/adobe-commerce-agency/">Adobe Commerce agency</Link> team about staying. General questions are on <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue m2shp-page m2shp-cta">
        <div className="container">
          <h2>Find out whether Shopify can carry your Magento store</h2>
          <p className="lead">Book a strategy call and we will look at your extensions, catalog and traffic — then tell you plainly what moves, what changes, what you would lose, and whether moving beats fixing.</p>
          <div className="btn-row m2shp-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
