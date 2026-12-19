import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "WooCommerce to Shopify Migration | Dazzle Commerce",
  description: "A WooCommerce to Shopify migration service that ends plugin and hosting headaches while protecting your products, blog traffic and customers.",
  alternates: { canonical: "https://dazzlecommerce.com/woocommerce-to-shopify-migration/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/woocommerce-to-shopify-migration/",
    siteName: "Dazzle Commerce",
    title: "WooCommerce to Shopify Migration | Dazzle Commerce",
    description: "A WooCommerce to Shopify migration service that ends plugin and hosting headaches while protecting your products, blog traffic and customers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "WooCommerce to Shopify Migration | Dazzle Commerce",
    description: "A WooCommerce to Shopify migration service that ends plugin and hosting headaches while protecting your products, blog traffic and customers.",
  },
};

const heroChecks = [
  "Every plugin given a verdict: native, app, or retire",
  "Blog and guide URLs protected, not treated as baggage",
  "Hosting, patching and update anxiety left behind"
];

const problems = [
  { title: "Plugin behaviour hidden everywhere", body: "Subscriptions, bookings, bundles, points, wholesale roles and checkout fields each live in a different plugin. Miss one in discovery and launch day becomes an archaeology lesson.", icon: "fa-solid fa-puzzle-piece" },
  { title: "A blog that pays the rent", body: "Years of posts and guides bringing in search traffic, with URLs, images and internal links. Treated as an afterthought, the migration quietly deletes your cheapest channel.", icon: "fa-solid fa-pen-nib" },
  { title: "Subscriptions and stored payments", body: "Recurring orders depend on gateway tokens and plugin logic. Whether they can move without customers re-entering cards depends on your exact setup, and must be answered first.", icon: "fa-solid fa-arrows-rotate" },
  { title: "Shortcodes and page builders", body: "Content built in Elementor, Divi or shortcodes does not export as clean pages. It exports as markup soup that needs rebuilding into Shopify sections and templates.", icon: "fa-solid fa-code" },
  { title: "Users who are not customers", body: "WordPress users mix customers, subscribers, admins and spam registrations. Migrating them unfiltered imports years of junk into a clean store.", icon: "fa-solid fa-users" },
  { title: "Hosting and email tangled together", body: "DNS, mailboxes, the blog and the store often share one hosting account. A careless cutover can take company email down with the old website.", icon: "fa-solid fa-server" },
];

const services = [
  { title: "Plugin & Store Audit", body: "Every plugin, extension and custom snippet classified native in Shopify, replaced by an app, rebuilt, or retired — with licence savings counted. Most owners are surprised how much of the stack was habit.", icon: "fa-solid fa-magnifying-glass-chart", img: "/images/gdx-all.webp", imgW: 1792, imgH: 1344, alt: "Commerce tools and channels reviewed during a plugin audit" },
  { title: "Products, Customers & Orders", body: "Products, variations, images, categories, customers, orders, coupons and reviews cleaned and migrated, then reconciled by counts and samples. Spam users and dead products stay behind, deliberately.", icon: "fa-solid fa-database", img: "/images/ecommerce-growth-assessment-checklist.webp", imgW: 1920, imgH: 1280, alt: "Migration checklist worked through for a WordPress store" },
  { title: "Content & Blog Migration", body: "Posts, guides and pages rebuilt cleanly in Shopify with images, headings and internal links intact, and URLs preserved or redirected by traffic. Your content keeps earning instead of starting again.", icon: "fa-solid fa-pen-nib", img: "/images/ecommerce-creative-content-category-content.webp", imgW: 1920, imgH: 1280, alt: "Category and guide content prepared for the new Shopify store" },
  { title: "Store Build Without the Bloat", body: "A fast theme, sections your team can edit, and a short app list chosen on purpose. The goal is a store you can run from the admin, not a new pile of subscriptions.", icon: "fa-solid fa-store", img: "/images/shopify-hero.webp", imgW: 1920, imgH: 1280, alt: "Clean Shopify storefront on a laptop after migration" },
  { title: "SEO & Redirect Preservation", body: "Product, category and blog URLs mapped from analytics and Search Console, metadata carried across, structured data rebuilt, and rankings watched closely while Google re-crawls.", icon: "fa-solid fa-route", img: "/images/ecommerce-audit-seo.webp", imgW: 1920, imgH: 1280, alt: "Search results checked while mapping WooCommerce redirects" },
  { title: "Cutover & Handover", body: "DNS changed without touching email, final orders and stock synced, test purchases through every path, and training so the admin feels like yours within a week.", icon: "fa-solid fa-rocket", img: "/images/email-retention-marketing-hero.webp", imgW: 1920, imgH: 1280, alt: "Customer email and retention reconnected after the move" },
];

const processSteps = [
  { num: "01", title: "Audit Plugins & Traffic", body: "What is installed, what it does, what ranks, what sells, and what the hosting and licence bills really add up to. Sometimes the answer is a leaner WordPress, and we will say so." },
  { num: "02", title: "Plan the Clean Store", body: "App list, theme, content model, URL map and subscription approach agreed and priced. Retiring things is a decision made with you, not for you." },
  { num: "03", title: "Build & Migrate", body: "Store built in staging with your real products and content, so you review your shop, not a demo with sample t-shirts." },
  { num: "04", title: "Test the Money Paths", body: "Checkout, discounts, subscriptions, emails, feeds and fulfilment tested with real test orders, on phones, including the awkward edge cases." },
  { num: "05", title: "Cut Over Carefully", body: "Quiet-hours freeze, final sync, DNS switched with email records protected, redirects live and smoke tests before announcement." },
  { num: "06", title: "Monitor & Simplify", body: "Search, orders and customer contacts watched, old hosting retired only when safe, and a short backlog of improvements for a store that finally stays up." },
];

const scopeGroups = [
  { title: "Catalog", icon: "fa-solid fa-box-open", items: ["Products and variations", "Categories into collections", "Images, attributes and reviews", "Coupons and sale pricing"] },
  { title: "Customers", icon: "fa-solid fa-users", items: ["Real customers, spam filtered", "Order history and addresses", "Subscriptions where transferable", "Account activation journey"] },
  { title: "Content & Search", icon: "fa-solid fa-magnifying-glass", items: ["Blog, guides and pages", "Traffic-led redirect map", "Metadata and structured data", "Analytics and Search Console"] },
  { title: "Operations", icon: "fa-solid fa-gears", items: ["Payments, tax and shipping", "Email, feeds and accounting", "DNS with email protected", "Training and documentation"] },
];

const whyUs = [
  { title: "Updates stop being your job", body: "Shopify patches, hosts and secures the platform. There is no update day, no staging ritual, and no plugin conflict taking checkout down on a Friday.", icon: "fa-solid fa-shield-halved" },
  { title: "Speed without a caching hobby", body: "Hosted infrastructure and a disciplined theme usually beat a plugin-heavy WordPress stack, provided we resist rebuilding the bloat in apps.", icon: "fa-solid fa-gauge-high" },
  { title: "Blogging gets simpler, and narrower", body: "Shopify's blog is perfectly serviceable and far less flexible than WordPress. If publishing is your core business, that trade deserves a real conversation.", icon: "fa-solid fa-pen-nib" },
  { title: "Fees change shape", body: "Hosting, premium plugins and developer fixes become a Shopify plan, transaction terms and a short app list. We lay out your real before-and-after, not a generic claim.", icon: "fa-solid fa-piggy-bank" },
  { title: "Checkout has rules", body: "Shopify checkout converts well and customises within limits. Exotic checkout fields from a plugin may need Plus, an app, or a rethink.", icon: "fa-solid fa-cart-shopping" },
  { title: "You can still leave", body: "Your data remains exportable and we document everything. Moving to Shopify should be a choice you keep making, not a trap we build.", icon: "fa-solid fa-handshake" },
];

const scenarios = [
  { label: "FOOD · CONTENT-LED", title: "A recipe blog with a shop attached", situation: "Years of recipes bringing in search traffic, a growing product range, and hosting that falls over whenever a post does well. The content is the asset and the risk.", approach: "Migrate content with URLs and internal links protected, design recipe-to-product paths Shopify can actually maintain, and let hosted infrastructure absorb the traffic spikes.", img: "/images/case-studies-verdano-foods.webp", imgW: 1920, imgH: 1280, alt: "Food products in a studio, illustrating a content-led migration" },
  { label: "SUPPLEMENTS · SUBSCRIPTIONS", title: "Recurring orders held together by plugins", situation: "Subscriptions, points and discount plugins layered over WooCommerce, with an owner frightened to update anything in case renewals stop.", approach: "Interrogate the gateway and tokens first, choose subscription and loyalty apps deliberately, and rehearse renewal and dunning paths before a single customer is moved.", img: "/images/case-nutriblend.webp", imgW: 1920, imgH: 1280, alt: "Supplement products, illustrating a subscription store migration" },
  { label: "SMALL BRAND · OWNER-OPERATED", title: "One person doing merchandising and server admin", situation: "A small, profitable store where the owner spends evenings on updates, security warnings and hosting tickets instead of products and customers.", approach: "A lean migration with a short app list, clean data, redirects for every indexed page, and training that hands the evenings back.", img: "/images/wix-case-thistle.webp", imgW: 1920, imgH: 1280, alt: "Small brand products arranged for an online store" },
];

const engagements = [
  { title: "Migration Audit", body: "Plugin verdicts, content and traffic assessment, subscription feasibility and a stay-or-move recommendation.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Plugin and licence inventory", "SEO and content assessment", "Plan, risks and options"] },
  { title: "Full WooCommerce Migration", body: "Build, data, content, SEO, integrations and cutover under one team, reconciled at each gate.", icon: "fa-solid fa-truck-fast", items: ["Staging with real content", "Careful DNS and cutover", "Training and handover"] },
  { title: "Stay and Fix WordPress", body: "If Shopify is wrong for you, our WooCommerce team leans out plugins, hosting and speed instead.", icon: "fa-solid fa-screwdriver-wrench", items: ["Plugin rationalisation", "Hosting and speed plan", "Ongoing care options"] },
];

const faqs = [
  { q: "Will we lose our blog traffic?", a: "Not if the content is treated as an asset. We migrate posts and guides with headings, images and internal links, preserve or redirect URLs by traffic, and monitor Search Console afterwards. Some movement while Google re-crawls is normal; wholesale loss usually means somebody imported products and forgot the blog existed." },
  { q: "Can subscriptions be migrated without customers re-entering cards?", a: "Sometimes. It depends on your gateway, how tokens are stored and which subscription app you move to. This is the first feasibility question we answer, in writing, because a subscription store should never discover the answer at cutover. Where re-entry is unavoidable, we plan the customer journey and incentives honestly." },
  { q: "What happens to our plugins?", a: "Each gets a verdict: native in Shopify, an app, a small rebuild, or retirement. In our experience a good share of a typical stack is doing nothing anyone can name. The aim is a short, deliberate app list, not recreating thirty plugins as thirty subscriptions." },
  { q: "Can customer passwords move?", a: "No — WordPress passwords are hashed and should stay that way. Customers and order history migrate, and people activate their Shopify account with a new password. We design the email and journey so it feels like a store upgrade rather than a problem." },
  { q: "How long does a WooCommerce to Shopify migration take?", a: "A clean small store can move in weeks; heavy content, subscriptions, memberships or custom checkout logic take longer. The audit gives you a schedule based on your plugin list and content volume, with the dependencies named rather than a date plucked from a sales page." },
  { q: "Is Shopify more expensive than WooCommerce?", a: "Sometimes on paper, often not in total. Hosting, premium plugins, security, backups and developer fixes are real WooCommerce costs that rarely sit in one invoice. We compare your actual spend, including your time, against plan, apps and transaction terms before recommending anything." },
  { q: "What about our email and domain?", a: "Protected explicitly. DNS records for mail are inventoried before cutover and left untouched while the website records change. Taking company email down with the old hosting is a classic migration accident, and it is entirely avoidable with a checklist." },
  { q: "Should we keep WordPress for the blog?", a: "Occasionally, if publishing is complex and central — but a split setup means two systems, two designs and ongoing WordPress maintenance, which is what most owners are escaping. We will weigh your content operation honestly rather than defaulting either way." },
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
      "@id": "https://dazzlecommerce.com/woocommerce-to-shopify-migration/#service",
      name: "WooCommerce to Shopify Migration",
      serviceType: "WooCommerce and WordPress to Shopify migration",
      url: "https://dazzlecommerce.com/woocommerce-to-shopify-migration/",
      description: "A WooCommerce to Shopify migration service that ends plugin and hosting headaches while protecting your products, blog traffic and customers.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "WooCommerce to Shopify Migration", item: "https://dazzlecommerce.com/woocommerce-to-shopify-migration/" },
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

export default function WoocommerceToShopifyMigrationPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero w2shp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-truck-fast">WooCommerce to Shopify Migration</Pill>
              <h1>WooCommerce to Shopify Migration, Minus the Plugins</h1>
              <p className="lead">For WordPress store owners who have become unpaid sysadmins — updates, hosting, security and plugin conflicts handed to Shopify, while your products, customers and hard-won blog traffic come with you.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row w2shp-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Assess your WooCommerce store</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/woocommerce-hero.webp" alt="WooCommerce store on a laptop before a migration to Shopify" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section w2shp-page">
        <div className="container">
          <div className="w2shp-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Stop Maintaining, Start Trading</Pill>
              <h2 className="w2shp-intro-h2">A WooCommerce to Shopify migration service for tired owners</h2>
              <p className="w2shp-intro-p">WooCommerce is a fine way to start and a demanding way to grow. The store that began as WordPress and a theme now runs dozens of plugins, each with its own updates, licences and opinions. Hosting that was adequate buckles under a campaign. A routine update breaks checkout on a Friday. Somewhere along the way you stopped being a merchant and became the person who knows what a staging site is. That, more than any feature list, is why most owners ask us about Shopify.</p>
              <p className="w2shp-intro-p">The catch is that your WordPress store also holds things worth protecting: a blog that genuinely ranks, guides customers bookmark, product URLs with years of history, subscriptions or memberships, and a plugin stack where three tools do real work and thirty do very little. Our job is to tell those apart. We audit the plugin estate, the content and the traffic before anything moves, so the Shopify store inherits your assets and not your accidents. Our <Link href="/woocommerce-agency/">WooCommerce agency</Link> colleagues know the platform you are leaving, which keeps the advice honest.</p>
              <p className="w2shp-intro-p">This is the WordPress-specific route inside our wider <Link href="/shopify-migration-services/">Shopify migration services</Link>. Search preservation sits with our <Link href="/shopify-seo-agency/">Shopify SEO agency</Link>, the new storefront with our <Link href="/shopify-web-design-agency/">Shopify web design agency</Link>, and if subscriptions or email are central, our <Link href="/klaviyo-agency/">Klaviyo agency</Link> team reconnects retention properly rather than leaving it to launch week.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-audit-ux.webp" alt="Online store experience being audited before leaving WooCommerce" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>What actually hurts in a WooCommerce move</h2>
          <p className="lead">Rarely the products. Usually the plugins nobody inventoried, the content nobody valued, and the subscriptions nobody mentioned.</p>
          <div className="w2shp-grid">
            {problems.map((it) => (
              <article className="w2shp-card w2shp-iconbox-card" key={it.title}>
                <span className="w2shp-icon-tile w2shp-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What the migration service covers</h2>
          <p className="lead">Six workstreams, starting with the plugin and content audit most import apps skip.</p>
          <div className="w2shp-serv-grid">
            {services.map((it) => (
              <article className="w2shp-card w2shp-serv-card" key={it.title}>
                <Image className="w2shp-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="w2shp-serv-head">
                  <span className="w2shp-icon-tile w2shp-tile-blue w2shp-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="w2shp-serv-close">Unsure whether to move at all? Our <Link href="/woocommerce-agency/">WooCommerce agency</Link> team will price fixing WordPress instead. On Magento, see <Link href="/magento-to-shopify-migration/">Magento to Shopify migration</Link>; the general method lives in <Link href="/shopify-migration-services/">Shopify migration services</Link>.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a WooCommerce migration runs</h2>
          <p className="lead">Six stages, with subscriptions and plugins interrogated before any promises.</p>
          <div className="w2shp-process-grid">
            {processSteps.map((it) => (
              <article className="w2shp-card w2shp-step-card" key={it.num}>
                <span className="w2shp-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What moves from WooCommerce, and what stays behind</h2>
          <p className="lead">Assets move. Accidents, spam and plugin bloat do not.</p>
          <div className="w2shp-scope-grid">
            {scopeGroups.map((g) => (
              <article className="w2shp-card w2shp-scope-card" key={g.title}>
                <div className="w2shp-scope-head">
                  <span className="w2shp-icon-tile w2shp-tile-blue w2shp-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>What changes when you leave WordPress</h2>
          <p className="lead">Mostly relief, with a few honest losses worth knowing about first.</p>
          <div className="w2shp-why-grid">
            {whyUs.map((it) => (
              <article className="w2shp-card w2shp-iconbox-card" key={it.title}>
                <span className="w2shp-icon-tile w2shp-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="w2shp-proof-grid">
            {scenarios.map((c) => (
              <article className="w2shp-card w2shp-case-card" key={c.title}>
                <Image className="w2shp-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="w2shp-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="w2shp-case-label">THE SITUATION</h6>
                <p className="w2shp-case-problem">{c.situation}</p>
                <h6 className="w2shp-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="w2shp-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="w2shp-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">We scope to catalog, content volume, subscriptions and integrations. No price is quoted here because a number before the audit would be invented.</p>
          <div className="w2shp-grid">
            {engagements.map((e) => (
              <article className="w2shp-card w2shp-iconbox-card" key={e.title}>
                <span className="w2shp-icon-tile w2shp-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="w2shp-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the store</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section w2shp-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>WooCommerce to Shopify FAQs</h2>
          <p className="lead">Eight questions WordPress store owners ask before moving.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="w2shp-faq-guide">See the general method in <Link href="/shopify-migration-services/">Shopify migration services</Link>, or talk to our <Link href="/woocommerce-agency/">WooCommerce agency</Link> team about staying. General questions are on <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue w2shp-page w2shp-cta">
        <div className="container">
          <h2>Find out what leaving WooCommerce would really involve</h2>
          <p className="lead">Book a strategy call and we will look at your plugins, content and traffic — then tell you plainly what moves cleanly, what subscriptions allow, and whether Shopify beats a leaner WordPress.</p>
          <div className="btn-row w2shp-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
