import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Shopify Migration Services & Agency | Dazzle Commerce",
  description: "Shopify migration services from a migration agency that protects your data, SEO and customers: Magento, WooCommerce, BigCommerce and more.",
  alternates: { canonical: "https://dazzlecommerce.com/shopify-migration-services/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopify-migration-services/",
    siteName: "Dazzle Commerce",
    title: "Shopify Migration Services & Agency | Dazzle Commerce",
    description: "Shopify migration services from a migration agency that protects your data, SEO and customers: Magento, WooCommerce, BigCommerce and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Migration Services & Agency | Dazzle Commerce",
    description: "Shopify migration services from a migration agency that protects your data, SEO and customers: Magento, WooCommerce, BigCommerce and more.",
  },
};

const heroChecks = [
  "Every URL that earns traffic mapped to its new home",
  "Data reconciled in counts and samples, not assumed",
  "A launch plan with a freeze window and a way back"
];

const problems = [
  { title: "Redirects from the sitemap alone", body: "Old URLs that rank, carry backlinks or sit in customer bookmarks never appear in a current sitemap. Launch without them and organic traffic drops for reasons that look mysterious.", icon: "fa-solid fa-route" },
  { title: "Data imported, never reconciled", body: "Products arrive missing variants, images or metafields; orders lose line items; customers duplicate. Nobody counted, so nobody knows until a customer complains.", icon: "fa-solid fa-database" },
  { title: "Custom features discovered late", body: "The configurator, trade pricing or subscription logic the old platform handled quietly surfaces in week six, when the app or build decision should have been made in week one.", icon: "fa-solid fa-puzzle-piece" },
  { title: "Customers locked out", body: "Passwords cannot be migrated from most platforms, and nobody planned the account activation journey. Loyal customers meet a login that rejects them and assume the worst.", icon: "fa-solid fa-lock" },
  { title: "Integrations as an afterthought", body: "Accounting, warehouse, email, reviews and feeds each need reconnecting and testing. Left to launch week, they queue up behind each other while orders wait.", icon: "fa-solid fa-plug" },
  { title: "No freeze, no fallback", body: "Orders keep landing on the old store during cutover, stock drifts between two systems, and there is no agreed point at which you would roll back.", icon: "fa-solid fa-triangle-exclamation" },
];

const services = [
  { title: "Discovery & Migration Audit", body: "Catalog, customers, orders, content, custom features, integrations, traffic and backlinks inventoried before a quote hardens. You get a feature-by-feature verdict: native in Shopify, an app, a build, or something to retire.", icon: "fa-solid fa-magnifying-glass-chart", img: "/images/ecs-technical.webp", imgW: 1536, imgH: 1024, alt: "Code and data on a laptop during a migration audit" },
  { title: "Data Migration & Reconciliation", body: "Products, variants, images, collections, customers, orders, discounts, gift cards and content moved with scripts and imports we control, then reconciled by counts, totals and sampled records against the source.", icon: "fa-solid fa-database", img: "/images/gdx-feed.webp", imgW: 1408, imgH: 938, alt: "Product data feeds being prepared for a Shopify migration" },
  { title: "Store Build & Theme", body: "Theme, sections, metafields, tax, shipping, payments and settings configured for how you actually trade, with apps chosen deliberately rather than inherited one-for-one from the old platform's plugins.", icon: "fa-solid fa-store", img: "/images/gdx-shopify.webp", imgW: 1792, imgH: 1344, alt: "Shopify store being built and configured on a laptop" },
  { title: "SEO & Redirect Preservation", body: "Every URL with traffic, rankings or backlinks mapped to its closest new equivalent, metadata carried or improved, structured data rebuilt, and Search Console monitored closely after launch.", icon: "fa-solid fa-route", img: "/images/ecommerce-audit-seo.webp", imgW: 1920, imgH: 1280, alt: "Search results reviewed while planning migration redirects" },
  { title: "Integrations & Operations", body: "Email, reviews, accounting, fulfilment, feeds and analytics reconnected and tested with real test orders, so the first live order is not also the first test of your warehouse flow.", icon: "fa-solid fa-plug", img: "/images/gdx-pdp.webp", imgW: 1792, imgH: 1344, alt: "Product page and operations checked before migration launch" },
  { title: "Cutover & Post-Launch Support", body: "A timed freeze, final delta migration of orders and stock, DNS change, smoke tests and a monitored first fortnight with a named list of things we are watching and thresholds for acting.", icon: "fa-solid fa-rocket", img: "/images/ecs-measure.webp", imgW: 1536, imgH: 1024, alt: "Store performance charts monitored after a Shopify launch" },
];

const processSteps = [
  { num: "01", title: "Audit & Verdict", body: "Source platform, data, features, integrations and traffic inventoried. Sometimes the honest verdict is to stay and fix what you have; we will say so before selling a move." },
  { num: "02", title: "Plan & Map", body: "Data model, URL map, app and build decisions, design scope and a cutover plan with dates, owners and a freeze window your team can actually live with." },
  { num: "03", title: "Build & Migrate", body: "Store built in parallel with data migration into a staging store, so templates are tested against your real catalog, not sample products." },
  { num: "04", title: "Test Like a Customer", body: "Test orders through every payment, shipping and discount path, account activation, emails, feeds and fulfilment — checked on phones, not just in the admin." },
  { num: "05", title: "Cutover", body: "Freeze, delta migration of new orders and stock, DNS switch, redirects live, and smoke tests before anyone announces anything." },
  { num: "06", title: "Monitor & Improve", body: "Search Console, analytics, errors and customer contacts watched closely, fixes shipped fast, then a backlog of improvements the migration deliberately deferred." },
];

const scopeGroups = [
  { title: "Catalog", icon: "fa-solid fa-box-open", items: ["Products, variants and images", "Collections and attributes", "Metafields and specifications", "Stock, SKUs and barcodes"] },
  { title: "Customers & Orders", icon: "fa-solid fa-users", items: ["Customer records and tags", "Order history where supported", "Gift cards and discount codes", "Account activation journey"] },
  { title: "Content & Search", icon: "fa-solid fa-magnifying-glass", items: ["Pages, blog and guides", "Redirect map and metadata", "Structured data and sitemaps", "Analytics and Search Console"] },
  { title: "Operations", icon: "fa-solid fa-gears", items: ["Tax, shipping and payments", "Email, reviews and feeds", "Accounting and fulfilment", "Staff accounts and training"] },
];

const whyUs = [
  { title: "Traffic-led redirect maps", body: "Built from analytics, Search Console and backlink data, not just the current sitemap. The URLs that earn money are the ones we refuse to lose.", icon: "fa-solid fa-route" },
  { title: "Reconciliation, not hope", body: "Counts, totals and sampled records compared source to destination, with exceptions listed and explained. You sign off evidence, not assurances.", icon: "fa-solid fa-list-check" },
  { title: "Feature verdicts up front", body: "Every custom behaviour classified native, app, build or retire during discovery, priced before you commit. No week-six surprises dressed as change requests.", icon: "fa-solid fa-puzzle-piece" },
  { title: "One team, whole move", body: "Design, data, SEO, integrations and cutover under one plan. When something sits between disciplines, it is still ours.", icon: "fa-solid fa-layer-group" },
  { title: "Honest trade-offs", body: "Shopify will not do everything your old platform did, and some of that is a relief. We name what you lose as clearly as what you gain.", icon: "fa-solid fa-scale-balanced" },
  { title: "Life after launch", body: "Training, documentation and a monitored fortnight, then growth work if you want it. Launch day is the middle of the project, not the end.", icon: "fa-solid fa-handshake" },
];

const scenarios = [
  { label: "MAGENTO · LARGE CATALOG", title: "An enterprise store tired of maintenance bills", situation: "Years of custom modules, a big attribute-heavy catalog and upgrade quotes that rival a rebuild. The fear is losing trade pricing, layered navigation and a decade of search equity.", approach: "Feature-by-feature verdicts first, attribute model redesigned for Shopify metafields and filters, Plus evaluated for B2B, and a redirect map built from traffic and backlinks before any build starts.", img: "/images/adobe-commerce-hero.webp", imgW: 1920, imgH: 1280, alt: "Enterprise commerce dashboard, illustrating a Magento migration" },
  { label: "WOOCOMMERCE · PLUGIN-HEAVY", title: "A WordPress store that breaks on update day", situation: "Dozens of plugins, hosting that buckles under campaigns, and an owner who has become an unpaid sysadmin. Content and blog traffic, though, are genuinely valuable.", approach: "Plugin estate audited into native, app or retire, blog and guides migrated with URLs preserved, and hosting, security and updates handed to Shopify so the owner can go back to merchandising.", img: "/images/woocommerce-hero.webp", imgW: 1920, imgH: 1280, alt: "WooCommerce store on a laptop before migrating to Shopify" },
  { label: "WEBSITE BUILDER · OUTGROWN", title: "A growing brand hitting a builder's ceiling", situation: "A Wix or Squarespace store that proved the product, now limited on filters, discounts, feeds and checkout. Small catalog, loyal customers, and no appetite for downtime.", approach: "A lean migration: clean catalog and customer data, a proper theme, redirects for every indexed page, and the marketing stack connected properly for the first time.", img: "/images/wix-hero.webp", imgW: 1920, imgH: 1280, alt: "Small business website on a laptop, ready to move to Shopify" },
];

const engagements = [
  { title: "Migration Audit", body: "A fixed-scope discovery with feature verdicts, risks and a realistic plan — useful even if another team builds it.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Data and feature inventory", "SEO and redirect assessment", "Plan, risks and options"] },
  { title: "Full Migration", body: "The usual engagement: build, data, SEO, integrations, cutover and monitored launch under one accountable team.", icon: "fa-solid fa-truck-fast", items: ["Staging store with real data", "Timed cutover and fallback", "Post-launch monitoring"] },
  { title: "Migration Plus Growth", body: "The move followed by marketing and optimisation, so the new store is launched into demand rather than silence.", icon: "fa-solid fa-chart-line", items: ["Launch campaign planning", "SEO and email reconnected", "First-quarter roadmap"] },
];

const faqs = [
  { q: "Which platforms do you migrate from?", a: "Magento and Adobe Commerce, WooCommerce, BigCommerce, Wix, Squarespace and custom or legacy builds, among others. The method is the same; the data quirks differ. If your platform has no clean export, we will tell you in discovery what extraction involves rather than discovering it mid-project." },
  { q: "Will we lose our SEO rankings?", a: "Some movement is normal whenever URLs and templates change, and anyone guaranteeing otherwise is selling something. What protects you is a traffic-led redirect map, preserved content and metadata, sound new architecture and close monitoring. Handled properly, most stores recover and then benefit from the cleaner structure; handled casually, losses can be severe and slow to reverse." },
  { q: "Can customer passwords be migrated?", a: "Generally no — passwords are hashed in ways that should not be reversible, and that is a good thing. Customers are migrated and invited to activate their account and set a new password. We design that journey and the email around it so it reads as an upgrade, not a security incident." },
  { q: "How much downtime is involved?", a: "With a planned freeze and DNS prepared in advance, the visible gap is usually short and scheduled for your quietest hours. The old store stays intact until the new one is proven, and the cutover plan names the point at which we would roll back rather than push on." },
  { q: "How long does a Shopify migration take?", a: "A small, clean catalog can move in weeks; a large store with custom features, several markets and integrations is typically a few months. Discovery produces the honest version of that answer for your store, with the dependencies — content, app decisions, third parties — named rather than hidden." },
  { q: "What happens to our apps, plugins and integrations?", a: "Each one gets a verdict: native in Shopify, replaced by an app, rebuilt, or retired because nobody used it. Email, reviews, accounting, fulfilment and feeds are reconnected and tested with test orders. One-for-one plugin replacement is how stores arrive on Shopify carrying the old platform's bloat." },
  { q: "Should we redesign at the same time?", a: "Often yes, because templates are being rebuilt anyway and customers expect a move to look like progress. But a redesign adds decisions and time, and changing everything at once makes post-launch diagnosis harder. We will recommend based on how broken the current design is, not on project size." },
  { q: "What does a Shopify migration cost?", a: "Catalog size, custom features, markets, integrations and design scope decide it, so we quote after discovery rather than from a price list. Our pricing page explains how engagements are scoped, and the audit-first route exists precisely so the number you approve is based on your store." },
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
      "@id": "https://dazzlecommerce.com/shopify-migration-services/#service",
      name: "Shopify Migration Services",
      serviceType: "eCommerce platform migration to Shopify",
      url: "https://dazzlecommerce.com/shopify-migration-services/",
      description: "Shopify migration services from a migration agency that protects your data, SEO and customers: Magento, WooCommerce, BigCommerce and more.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Shopify Migration Services", item: "https://dazzlecommerce.com/shopify-migration-services/" },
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

export default function ShopifyMigrationServicesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero shmig-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-truck-fast">Shopify Migration Agency</Pill>
              <h1>Shopify Migration Services That Protect Revenue</h1>
              <p className="lead">Moving platform is easy to start and easy to regret. We migrate products, customers, orders, content and search equity as one planned project — with redirects mapped before launch, not apologised for after it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row shmig-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Plan your migration</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/shopify-hero.webp" alt="Shopify storefront on a laptop, the destination of a platform migration" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section shmig-page">
        <div className="container">
          <div className="shmig-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Replatforming, Planned</Pill>
              <h2 className="shmig-intro-h2">A migration agency for the move you only want to make once</h2>
              <p className="shmig-intro-p">Platform migrations rarely fail on the visible parts. The new store looks good in the demo. They fail on the invisible ones: redirect maps built from a sitemap instead of real traffic, customer accounts that arrive without order history, gift cards and discount codes nobody inventoried, tax and shipping rules approximated, and integrations discovered on launch morning. Our Shopify migration services exist to surface all of that while it is still cheap to fix.</p>
              <p className="shmig-intro-p">Where you are coming from changes the work, which is why the two moves we handle most have their own pages: <Link href="/magento-to-shopify-migration/">Magento to Shopify migration</Link> for Adobe Commerce and Magento stores with enterprise catalogs and custom modules, and <Link href="/woocommerce-to-shopify-migration/">WooCommerce to Shopify migration</Link> for WordPress stores held together by plugins and hosting. BigCommerce, Wix, Squarespace and custom builds follow the same method with their own data quirks.</p>
              <p className="shmig-intro-p">Migration is also the one moment redesign, catalog cleanup and search structure can be fixed together without paying three times. Our <Link href="/shopify-web-design-agency/">Shopify web design agency</Link> and <Link href="/shopify-seo-agency/">Shopify SEO agency</Link> teams work inside the same plan, and our wider <Link href="/shopify-agency/">Shopify agency</Link> practice runs the store afterwards if you want one team accountable for the move and what follows.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-development-hero.webp" alt="Developers planning an eCommerce platform migration at their desks" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>How Shopify migrations go wrong</h2>
          <p className="lead">Almost every horror story traces to the same handful of shortcuts. All of them are visible in a proper discovery phase.</p>
          <div className="shmig-grid">
            {problems.map((it) => (
              <article className="shmig-card shmig-iconbox-card" key={it.title}>
                <span className="shmig-icon-tile shmig-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What our Shopify migration services cover</h2>
          <p className="lead">Six workstreams run as one project, because the gaps between suppliers are where migrations leak.</p>
          <div className="shmig-serv-grid">
            {services.map((it) => (
              <article className="shmig-card shmig-serv-card" key={it.title}>
                <Image className="shmig-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="shmig-serv-head">
                  <span className="shmig-icon-tile shmig-tile-blue shmig-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="shmig-serv-close">Coming from Adobe Commerce or Magento? Start with <Link href="/magento-to-shopify-migration/">Magento to Shopify migration</Link>. On WordPress? See <Link href="/woocommerce-to-shopify-migration/">WooCommerce to Shopify migration</Link>. Larger stores should also read our <Link href="/shopify-plus-agency/">Shopify Plus agency</Link> page before choosing a plan.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Shopify migration runs</h2>
          <p className="lead">Six stages, with the risky decisions forced into the first two.</p>
          <div className="shmig-process-grid">
            {processSteps.map((it) => (
              <article className="shmig-card shmig-step-card" key={it.num}>
                <span className="shmig-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What moves, and what gets rebuilt</h2>
          <p className="lead">An honest inventory, agreed in writing before the project starts.</p>
          <div className="shmig-scope-grid">
            {scopeGroups.map((g) => (
              <article className="shmig-card shmig-scope-card" key={g.title}>
                <div className="shmig-scope-head">
                  <span className="shmig-icon-tile shmig-tile-blue shmig-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why use a migration agency instead of an import app</h2>
          <p className="lead">Import tools move rows. Migrations are about everything the rows do not mention.</p>
          <div className="shmig-why-grid">
            {whyUs.map((it) => (
              <article className="shmig-card shmig-iconbox-card" key={it.title}>
                <span className="shmig-icon-tile shmig-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="shmig-proof-grid">
            {scenarios.map((c) => (
              <article className="shmig-card shmig-case-card" key={c.title}>
                <Image className="shmig-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="shmig-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="shmig-case-label">THE SITUATION</h6>
                <p className="shmig-case-problem">{c.situation}</p>
                <h6 className="shmig-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="shmig-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="shmig-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">We scope to catalog size, custom features and integrations. No price is quoted here because a number before discovery would be invented.</p>
          <div className="shmig-grid">
            {engagements.map((e) => (
              <article className="shmig-card shmig-iconbox-card" key={e.title}>
                <span className="shmig-icon-tile shmig-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="shmig-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the store</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section shmig-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Shopify migration FAQs</h2>
          <p className="lead">Eight questions owners ask before replatforming a trading store.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="shmig-faq-guide">Platform-specific detail lives in <Link href="/magento-to-shopify-migration/">Magento to Shopify migration</Link> and <Link href="/woocommerce-to-shopify-migration/">WooCommerce to Shopify migration</Link>; general questions are on <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue shmig-page shmig-cta">
        <div className="container">
          <h2>Find out what your move to Shopify really involves</h2>
          <p className="lead">Book a strategy call and we will look at your current platform, catalog and traffic — then tell you plainly what moves cleanly, what needs rebuilding, and whether migrating is even the right call.</p>
          <div className="btn-row shmig-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
