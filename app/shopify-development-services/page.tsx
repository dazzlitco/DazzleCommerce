import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Shopify Development Services | Dazzle Commerce",
  description: "Shopify development services from a development agency that also runs growth: themes, store builds, migrations, speed and integrations.",
  alternates: { canonical: "https://dazzlecommerce.com/shopify-development-services/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopify-development-services/",
    siteName: "Dazzle Commerce",
    title: "Shopify Development Services | Dazzle Commerce",
    description: "Shopify development services from a development agency that also runs growth: themes, store builds, migrations, speed and integrations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Development Services | Dazzle Commerce",
    description: "Shopify development services from a development agency that also runs growth: themes, store builds, migrations, speed and integrations.",
  },
};

const heroChecks = [
  "Custom sections your team can edit without calling a developer",
  "Fewer apps, less script weight, faster mobile templates",
  "Staged, tested and documented — nothing experimented on live",
];

const problems = [
  { title: "A theme nobody dares touch", body: "Years of edits by freelancers, apps and well-meaning staff. Every change risks breaking something unrelated, so improvements stop happening altogether.", icon: "fa-solid fa-triangle-exclamation" },
  { title: "Apps doing the theme's job", body: "Bundles, badges, FAQs, size guides and popups each rented monthly and each adding scripts. The store pays twice: in subscriptions and in speed.", icon: "fa-solid fa-layer-group" },
  { title: "Merchandising that needs a developer", body: "Changing a homepage banner or building a landing page means a ticket and a wait. Campaigns ship late, or not at all, in the weeks that matter most.", icon: "fa-solid fa-user-gear" },
  { title: "Slow mobile templates", body: "Hero video, unoptimised imagery, render-blocking scripts and sliders nobody swipes. Mobile is most of the traffic and the worst of the experience.", icon: "fa-solid fa-gauge-high" },
  { title: "A migration done in a hurry", body: "Products moved, redirects forgotten, customer accounts and order history handled as an afterthought, and organic traffic still recovering two quarters later.", icon: "fa-solid fa-truck-ramp-box" },
  { title: "Checkout and cart friction", body: "Surprise costs, confusing discount behaviour, bundles that break in the drawer cart. Small leaks at the exact point where traffic was most expensive to buy.", icon: "fa-solid fa-cart-shopping" },
];

const services = [
  { title: "Custom Theme Development", body: "A theme built around how you merchandise: flexible sections, sensible templates for collections, products, guides and landing pages, and design settings your team can change safely. Built on modern Shopify architecture so updates and new platform features do not strand you.", icon: "fa-solid fa-palette", img: "/images/ecommerce-web-design-design-system.webp", imgW: 1920, imgH: 1280, alt: "Design system on a laptop and phone for a custom Shopify theme build" },
  { title: "New Store Builds", body: "Shopify store development from catalog structure to launch: products, collections, navigation, payments, shipping, taxes, analytics and the operational settings people forget until the first real order. Launched with a checklist, not crossed fingers.", icon: "fa-solid fa-store", img: "/images/ecommerce-development-kitchenary-desktop.webp", imgW: 1920, imgH: 1280, alt: "New Shopify storefront for a kitchen brand shown on a laptop" },
  { title: "Replatforming & Migrations", body: "Moves from WooCommerce, Magento, BigCommerce and elsewhere with products, customers, content and — critically — a redirect map for every URL that has earned traffic or links. SEO is in the room from the first planning call, not consulted after launch.", icon: "fa-solid fa-truck-ramp-box", img: "/images/ecommerce-web-design-clickable-prototype.webp", imgW: 1920, imgH: 1280, alt: "Storefront prototypes on twin monitors during a Shopify migration" },
  { title: "Speed & App Reduction", body: "An audit of what every app and script costs in load time and money, then the work: native features replacing rented ones, image and font discipline, and template cleanup. Measured before and after on real mobile templates, not a homepage score alone.", icon: "fa-solid fa-gauge-high", img: "/images/ecommerce-development-northline-mobile.webp", imgW: 1920, imgH: 1280, alt: "Mobile storefront being checked during Shopify speed development" },
  { title: "Integrations & Custom Functionality", body: "ERP, warehouse, CRM, subscriptions, reviews, search and personalisation connected properly, plus custom functionality through Shopify's APIs, functions and app extensions where the platform genuinely needs extending rather than decorating.", icon: "fa-solid fa-plug", img: "/images/ecommerce-app-development-hero.webp", imgW: 1920, imgH: 1280, alt: "Shopper using a store app on a phone, illustrating Shopify integrations" },
  { title: "Ongoing Development & Support", body: "A retained development partner for the roadmap after launch: CRO test builds, new sections, seasonal landing pages, platform updates and fixes — prioritised with you monthly instead of quoted from scratch every time.", icon: "fa-solid fa-screwdriver-wrench", img: "/images/ecommerce-web-design-product-template.webp", imgW: 1920, imgH: 1280, alt: "Product template on a laptop during ongoing Shopify development" },
];

const processSteps = [
  { num: "01", title: "Discovery & Scope", body: "Catalog, operations, integrations, must-haves and nice-to-haves, written into a scope with exclusions named. Surprises later usually start as vagueness here." },
  { num: "02", title: "Architecture & Design", body: "Collection and navigation structure, template list, section library and design direction — reviewed as clickable pages, not static pictures of pages." },
  { num: "03", title: "Build in a Staging Theme", body: "Development happens away from the live store, in version-controlled code, with regular reviews you can click through on your own phone." },
  { num: "04", title: "Content, Data & Integrations", body: "Products, collections, redirects, analytics, payments, shipping and connected systems, loaded and checked against the source rather than eyeballed." },
  { num: "05", title: "Testing & Launch", body: "Devices, browsers, checkout paths, discount and bundle behaviour, speed and accessibility basics. Launch follows a checklist with a rollback plan." },
  { num: "06", title: "Handover & Roadmap", body: "Documentation and training for your team, an app list with reasons, and a prioritised list of what to build next based on early data." },
];

const scopeGroups = [
  { title: "Storefront", icon: "fa-solid fa-store", items: ["Sections and template library", "Collection and product templates", "Search, filters and navigation", "Guides and landing pages"] },
  { title: "Commerce", icon: "fa-solid fa-cart-shopping", items: ["Cart, checkout and discounts", "Bundles and subscriptions", "Payments, shipping and taxes", "Markets and currencies"] },
  { title: "Data & Systems", icon: "fa-solid fa-database", items: ["Product and customer migration", "Redirect map and SEO settings", "ERP, CRM and warehouse links", "Analytics and tracking"] },
  { title: "Quality", icon: "fa-solid fa-circle-check", items: ["Mobile speed budgets", "Accessibility basics", "Cross-device testing", "Documentation and training"] },
];

const whyUs = [
  { title: "Built for the channels that follow", body: "Templates leave room for SEO copy, schema, landing pages and tests, because our own teams will be asking for them within the quarter.", icon: "fa-solid fa-bullseye" },
  { title: "Fewer apps by default", body: "Native Shopify features and theme functionality first. Every app that survives the audit has a named job and a known cost in speed and fees.", icon: "fa-solid fa-feather" },
  { title: "Your team can run it", body: "Sections, metafields and settings designed for merchandisers, with documentation and training. A store only developers can edit is a retainer disguised as a build.", icon: "fa-solid fa-users-gear" },
  { title: "Nothing tested on live", body: "Staging themes, version control, checklists and rollback plans. Boring process is what makes launches uneventful, which is the goal.", icon: "fa-solid fa-shield-halved" },
  { title: "Honest build-versus-buy calls", body: "Sometimes the right answer is an existing app, a native feature or doing nothing. We will say so even when building would bill more.", icon: "fa-solid fa-scale-balanced" },
  { title: "One accountable team", body: "Design, development, SEO and CRO under one roof, so a slow template or a missing landing page is our problem to solve, not a dispute between suppliers.", icon: "fa-solid fa-handshake" },
];

const scenarios = [
  { label: "HOME & FURNITURE · REDESIGN", title: "A beautiful store the team cannot update", situation: "A furniture brand whose theme was built as fixed pages. Every campaign needs a developer, collection pages cannot carry buying advice, and mobile product pages are heavy with app scripts.", approach: "Rebuild around a section library and metafield-driven product templates, retire the apps the theme can replace, and train the merchandising team before launch rather than after.", img: "/images/ecommerce-development-luxury-comforts-desktop.webp", imgW: 1920, imgH: 1280, alt: "Furniture storefront on a desktop screen, illustrating a Shopify redesign" },
  { label: "FOOD & PANTRY · MIGRATION", title: "Moving platforms without losing search", situation: "A pantry brand leaving an ageing platform with years of recipes, guides and product URLs that earn steady organic traffic it cannot afford to reset to zero.", approach: "Inventory every URL, map redirects before design begins, preserve content structure where it earns traffic, and monitor Search Console closely through the first weeks after launch.", img: "/images/case-studies-verdano-foods.webp", imgW: 1920, imgH: 1280, alt: "Pantry products on shelves, illustrating a Shopify migration for a food brand" },
  { label: "APPAREL · ONGOING DEVELOPMENT", title: "A trading store with a long wishlist", situation: "An apparel store selling well, with size-guide, bundle, landing-page and speed requests piling up behind a freelancer who is booked out for months.", approach: "Prioritise the list by revenue impact with the trading team, ship in small tested releases, and fold CRO findings into the roadmap so development follows evidence.", img: "/images/ecommerce-web-design-category-template.webp", imgW: 1920, imgH: 1280, alt: "Collection template on a laptop during ongoing Shopify development" },
];

const engagements = [
  { title: "Fixed-Scope Build", body: "A new store, redesign or migration with a written scope, exclusions and launch checklist agreed before development starts.", icon: "fa-solid fa-file-contract", items: ["Scoped and priced in writing", "Staged reviews you can click", "Launch and handover included"] },
  { title: "Development Retainer", body: "Monthly capacity for fixes, features, CRO builds and seasonal work, prioritised with you rather than re-quoted every time.", icon: "fa-solid fa-arrows-rotate", items: ["Prioritised monthly roadmap", "Small, tested releases", "Direct access to the developers"] },
  { title: "Audit & Rescue", body: "For stores that have become fragile: a theme, app and speed audit with a costed plan to stabilise before bigger work.", icon: "fa-solid fa-life-ring", items: ["Theme and app audit", "Speed findings with evidence", "Sequenced fix plan"] },
];

const faqs = [
  { q: "Do we need a custom theme, or will a premium theme do?", a: "Often a well-chosen premium theme, properly configured and extended, is the right answer — faster to launch and cheaper to maintain. Custom development earns its cost when your merchandising, catalog or brand genuinely does not fit existing templates. We will recommend based on your requirements, not on which option bills more." },
  { q: "How long does a Shopify store build take?", a: "A focused redesign can take weeks; a large catalog, migration or integration-heavy build takes months. The honest answer depends on data quality, integrations and how quickly decisions and content arrive. You get a staged timeline with dependencies named at scoping, and we flag slippage when it starts, not at the deadline." },
  { q: "Can you migrate us without losing SEO traffic?", a: "No one can promise zero movement, but losses are usually self-inflicted: missing redirects, changed structures and dropped content. We inventory URLs, map redirects for everything that has earned traffic or links, keep what works, and monitor closely after launch so problems are caught in days, not quarters." },
  { q: "Will our team be able to edit the store afterwards?", a: "That is a design requirement, not a hope. Sections, templates and metafields are built for merchandisers, and handover includes documentation and training. If a routine campaign still needs a developer after launch, we have built the wrong thing." },
  { q: "How many apps will the store need?", a: "As few as possible. Shopify natively handles more every year, and theme functionality covers much of the rest. Apps remain right for genuine specialisms such as subscriptions or advanced search. Every app in the final list has a named job, a known fee and a known speed cost." },
  { q: "Do you build custom apps and integrations?", a: "Where the platform genuinely needs extending, yes — through Shopify's APIs, functions, checkout extensibility and app extensions, and integrations with ERP, warehouse, CRM and marketing systems. We will first check whether a maintained existing app does the job, because custom code is a liability you keep paying for." },
  { q: "What does Shopify development cost?", a: "It follows scope: catalog size, design ambition, integrations, migration complexity and content. Publishing a single number would be fiction, so we scope in writing first and explain how fees work on our pricing page. An audit is the low-commitment way to get a costed plan for an existing store." },
  { q: "What happens after launch?", a: "Monitoring through the first trading days, fixes for anything the checklist missed, training for your team, and a prioritised roadmap from early data. Many clients move to a development retainer; others take the documentation and run the store themselves. Both are fine outcomes." },
];

/**
 * Service + breadcrumb + FAQ structured data, inline because the
 * sitewide StructuredData component only covers platform slugs and
 * FaqAccordion only emits FAQPage on those pages — so nothing here
 * duplicates. No prices, ratings or review counts are claimed.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/shopify-development-services/#service",
      name: "Shopify Development Services",
      serviceType: "Shopify store development",
      url: "https://dazzlecommerce.com/shopify-development-services/",
      description: "Shopify development services from a development agency that also runs growth: themes, store builds, migrations, speed and integrations.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Shopify Development Services", item: "https://dazzlecommerce.com/shopify-development-services/" },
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

export default function ShopifyDevelopmentServicesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero shdev-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-code">Shopify Development Agency</Pill>
              <h1>Shopify Development Services, Built to Sell and Easy to Run</h1>
              <p className="lead">Theme builds, store development, migrations and the unglamorous fixes in between — developed by a team that also has to market the store afterwards, so speed, SEO and merchandising are designed in, not bolted on.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row shdev-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Scope your Shopify build</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-development-hero.webp" alt="Code on a laptop during Shopify store development" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section shdev-page">
        <div className="container">
          <div className="shdev-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Development With Consequences</Pill>
              <h2 className="shdev-intro-h2">A Shopify development agency that lives with its code</h2>
              <p className="shdev-intro-p">Most Shopify development is judged at launch: does it look like the design, does checkout work. The bills arrive later — a homepage only a developer can edit, fourteen apps doing jobs the theme should do, collection templates that cannot carry SEO copy, and a product page so heavy that mobile shoppers leave before it paints. Because our <Link href="/shopify-agency/">Shopify agency</Link> team also runs SEO, paid media and CRO for stores, we build for the second year of a store's life, not the launch screenshot.</p>
              <p className="shdev-intro-p">That means sections and metafields your merchandisers can actually use, templates that leave room for the copy and structured data our <Link href="/shopify-seo-agency/">Shopify SEO agency</Link> work needs, and an app list we can defend line by line. It also means saying no sometimes: if a requested feature will slow the product page or duplicate something Shopify does natively, we will show you the trade-off before we build it.</p>
              <p className="shdev-intro-p">We take on new Shopify store development, redesigns, replatforms and ongoing development for existing stores, including larger catalogs through our <Link href="/shopify-plus-agency/">Shopify Plus agency</Link> work. Broader platform builds sit under <Link href="/ecommerce-development/">eCommerce development</Link>; this page is Shopify specifically, because the platform rewards people who know its grain.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-web-design-developer-handover.webp" alt="Developer working through a Shopify build handover on a laptop" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>What usually brings stores to us</h2>
          <p className="lead">Rarely a blank page. Usually a store that works, sells, and has quietly become expensive to change.</p>
          <div className="shdev-grid">
            {problems.map((it) => (
              <article className="shdev-card shdev-iconbox-card" key={it.title}>
                <span className="shdev-icon-tile shdev-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Build</Pill>
          <h2>Our Shopify development services</h2>
          <p className="lead">Six kinds of work, from a full store build to a focused fortnight of fixes. Scoped in writing before anything is built.</p>
          <div className="shdev-serv-grid">
            {services.map((it) => (
              <article className="shdev-card shdev-serv-card" key={it.title}>
                <Image className="shdev-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="shdev-serv-head">
                  <span className="shdev-icon-tile shdev-tile-blue shdev-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="shdev-serv-close">Development rarely travels alone: builds are usually paired with <Link href="/conversion-rate-optimization/">conversion rate optimisation</Link> so templates are tested rather than assumed, and with <Link href="/shopify-seo-agency/">Shopify SEO</Link> so the new store can be found.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Shopify build runs with us</h2>
          <p className="lead">Six stages, with the store you already trade on protected throughout.</p>
          <div className="shdev-process-grid">
            {processSteps.map((it) => (
              <article className="shdev-card shdev-step-card" key={it.num}>
                <span className="shdev-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What is included in the work</h2>
          <p className="lead">The details that separate a store that launched from a store that is ready to trade.</p>
          <div className="shdev-scope-grid">
            {scopeGroups.map((g) => (
              <article className="shdev-card shdev-scope-card" key={g.title}>
                <div className="shdev-scope-head">
                  <span className="shdev-icon-tile shdev-tile-blue shdev-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why develop with a growth agency</h2>
          <p className="lead">Because code decisions are marketing decisions, whether or not the developer realises it.</p>
          <div className="shdev-why-grid">
            {whyUs.map((it) => (
              <article className="shdev-card shdev-iconbox-card" key={it.title}>
                <span className="shdev-icon-tile shdev-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>Typical builds, and how we would approach them</h2>
          <p className="lead">Illustrative situations based on common briefs — no invented clients or launch numbers.</p>
          <div className="shdev-proof-grid">
            {scenarios.map((c) => (
              <article className="shdev-card shdev-case-card" key={c.title}>
                <Image className="shdev-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="shdev-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="shdev-case-label">THE SITUATION</h6>
                <p className="shdev-case-problem">{c.situation}</p>
                <h6 className="shdev-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="shdev-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="shdev-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Fixed scope where the work is knowable, retained capacity where it is not. Fees follow scope, so none are invented here.</p>
          <div className="shdev-grid">
            {engagements.map((e) => (
              <article className="shdev-card shdev-iconbox-card" key={e.title}>
                <span className="shdev-icon-tile shdev-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="shdev-serv-close">How we scope and price work is set out on our <Link href="/pricing/">pricing page</Link>. Bring the store and the wishlist to a <Link href="/book-a-strategy-call/">strategy call</Link> and we will tell you which shape fits — including if the answer is smaller than you expected.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section shdev-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Shopify development FAQs</h2>
          <p className="lead">Eight questions that come up before most builds, answered plainly.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="shdev-faq-guide">General questions about working with us are on <Link href="/faqs/">the full FAQ page</Link>, and the growth side of the store is covered by our <Link href="/shopify-agency/">Shopify agency</Link> team.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue shdev-page shdev-cta">
        <div className="container">
          <h2>Bring us the store, the wishlist and the frustrations</h2>
          <p className="lead">On a strategy call we will look at the theme, the app list and the roadmap, then tell you plainly what to build, what to buy, what to delete — and what it should take.</p>
          <div className="btn-row shdev-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
