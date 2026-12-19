import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Shopify Web Design Agency | Dazzle Commerce",
  description: "A Shopify web design agency for stores that need to look credible and sell: UX, theme design, product and collection templates, built to convert.",
  alternates: { canonical: "https://dazzlecommerce.com/shopify-web-design-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopify-web-design-agency/",
    siteName: "Dazzle Commerce",
    title: "Shopify Web Design Agency | Dazzle Commerce",
    description: "A Shopify web design agency for stores that need to look credible and sell: UX, theme design, product and collection templates, built to convert.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Web Design Agency | Dazzle Commerce",
    description: "A Shopify web design agency for stores that need to look credible and sell: UX, theme design, product and collection templates, built to convert.",
  },
};

const heroChecks = [
  "Designed around buying tasks, not a mood board",
  "Sections and templates your team can edit in the theme editor",
  "Speed and accessibility treated as design constraints, not afterthoughts"
];

const problems = [
  { title: "A theme everyone recognises", body: "The same hero, the same product grid, the same announcement bar as three competitors. Shoppers cannot remember you a day later, and price becomes the only visible difference.", icon: "fa-solid fa-clone" },
  { title: "Desktop design, mobile shoppers", body: "Layouts approved on a large monitor, then squeezed onto the phone most customers use. Sticky elements collide, filters hide, and the buy button is a scroll away from the price.", icon: "fa-solid fa-mobile-screen" },
  { title: "Product pages that skip the decision", body: "Lovely photography, no sizing guidance, no delivery date, no returns terms, no comparison. The page answers what it looks like and nothing about whether it is right.", icon: "fa-solid fa-circle-question" },
  { title: "Navigation copied from the org chart", body: "Menus organised by supplier, season or internal range names instead of how customers think. People who cannot find a category in seconds assume you do not sell it.", icon: "fa-solid fa-sitemap" },
  { title: "Apps doing the design", body: "Popups, badges, review widgets, bundle boxes and chat bubbles each in their own font and colour. The page reads as a pile of plugins, and trust leaks out through every seam.", icon: "fa-solid fa-puzzle-piece" },
  { title: "A homepage that eats the budget", body: "Weeks spent on the one page most paid and search traffic never sees, while collections and product templates — where money changes hands — get the default treatment.", icon: "fa-solid fa-house" },
];

const services = [
  { title: "UX Research & Wireframes", body: "Analytics, search terms, support questions and competitor teardowns turned into page structures before anyone argues about colour. You approve what each template must do, in what order, and why — so design reviews stay about shoppers rather than preferences.", icon: "fa-solid fa-diagram-project", img: "/images/ecommerce-web-design-wireframes.webp", imgW: 1920, imgH: 1280, alt: "Storefront wireframes planned by a Shopify web design agency" },
  { title: "Brand-Led Theme Design", body: "Typography, colour, imagery direction and component styling that make the store unmistakably yours within a maintainable Shopify theme. We would rather customise a sound base properly than hand you a fragile one-off nobody dares update.", icon: "fa-solid fa-palette", img: "/images/ecommerce-web-design-design-system.webp", imgW: 1920, imgH: 1280, alt: "Design system components for a Shopify theme redesign" },
  { title: "Collection & Navigation Design", body: "Menus, filters, sorting, collection headers and merchandising blocks designed around how your catalog is really browsed. Large ranges get ways to narrow down fast; small ranges get story and guidance instead of empty filter rails.", icon: "fa-solid fa-folder-tree", img: "/images/ecommerce-web-design-category-template.webp", imgW: 1920, imgH: 1280, alt: "Collection page template designed for a Shopify store" },
  { title: "Product Page Design", body: "The template that pays for the project: media, variant selection, price and delivery clarity, proof, specifications, FAQs and cross-sell in a deliberate order, with metafield-driven content so quality survives new products being added.", icon: "fa-solid fa-box-open", img: "/images/ecommerce-web-design-product-template.webp", imgW: 1920, imgH: 1280, alt: "Product page template design for Shopify conversion" },
  { title: "Cart & Checkout Experience", body: "Cart drawer, thresholds, upsells that do not annoy, and checkout branding and extensibility where your plan allows it. Surprises about shipping and returns are designed out before they become abandonments.", icon: "fa-solid fa-cart-shopping", img: "/images/ecommerce-web-design-basket-checkout.webp", imgW: 1920, imgH: 1280, alt: "Basket and checkout experience design for an online store" },
  { title: "Accessibility & Speed by Design", body: "Contrast, focus states, touch targets, readable type and honest image budgets decided in design, not patched after launch. A store more people can use, loading quickly on ordinary phones, is a commercial decision as much as an ethical one.", icon: "fa-solid fa-universal-access", img: "/images/ecommerce-web-design-accessibility-annotations.webp", imgW: 1920, imgH: 1280, alt: "Accessibility annotations on a storefront design" },
];

const processSteps = [
  { num: "01", title: "Discover", body: "Analytics, heatmaps where available, support themes, catalog and competitor review. We agree what the redesign must change commercially, and record the baseline it will be judged against." },
  { num: "02", title: "Structure", body: "Sitemap, navigation and template list, then wireframes for the pages that matter most. Content requirements surface here, while there is still time to shoot or write them." },
  { num: "03", title: "Design", body: "Visual direction on real products and real copy lengths, not lorem ipsum. Mobile layouts are designed alongside desktop, because that is where most of your shoppers are." },
  { num: "04", title: "Prototype & Review", body: "Clickable key journeys you can put in front of staff and customers. Feedback at this stage costs hours; the same feedback after build costs weeks." },
  { num: "05", title: "Build & Merchandise", body: "Theme development, sections and metafields, app styling brought into line, and content loaded properly rather than left as a training exercise for launch week." },
  { num: "06", title: "Launch & Iterate", body: "Redirect and tracking checks, a monitored launch, then a short list of tests drawn from what shoppers actually do with the new templates." },
];

const scopeGroups = [
  { title: "Core Templates", icon: "fa-solid fa-layer-group", items: ["Homepage and landing pages", "Collections and search results", "Product pages and quick buy", "Cart, account and checkout branding"] },
  { title: "Navigation", icon: "fa-solid fa-sitemap", items: ["Header, mega menu and mobile drawer", "Filters, sorting and breadcrumbs", "Footer and help architecture", "Search behaviour and empty states"] },
  { title: "Content System", icon: "fa-solid fa-pen-nib", items: ["Reusable sections and blocks", "Metafield-driven product content", "Guides, lookbooks and blog templates", "Imagery and copy guidelines"] },
  { title: "Trust & Proof", icon: "fa-solid fa-shield-halved", items: ["Reviews and ratings placement", "Delivery and returns messaging", "Guarantees and payment reassurance", "FAQ and support entry points"] },
];

const whyUs = [
  { title: "Revenue templates first", body: "Collections and product pages get the senior attention, not the leftovers after a homepage epic. That is where paid and search traffic lands and decides.", icon: "fa-solid fa-chart-line" },
  { title: "Editable by your team", body: "Sections with sensible settings, named clearly and documented. If changing a banner needs a developer, we have designed you a dependency, not a store.", icon: "fa-solid fa-sliders" },
  { title: "Real content, early", body: "Your longest product name, your messiest variant set, your actual photography. Designs that only work with perfect assets collapse on contact with a real catalog.", icon: "fa-solid fa-box-open" },
  { title: "Apps brought into line", body: "We audit what is installed, style what stays, and remove what the theme can do natively. Fewer scripts, one visual language, faster pages.", icon: "fa-solid fa-puzzle-piece" },
  { title: "Search protected", body: "Headings, collection copy and internal links are designed in, and URL changes are mapped. A redesign should not be the month organic traffic falls off a cliff.", icon: "fa-solid fa-magnifying-glass" },
  { title: "Honest about scope", body: "Sometimes a theme refresh and two template rebuilds beat a full redesign. We will say so, because a smaller project that ships beats a grand one that stalls.", icon: "fa-solid fa-handshake" },
];

const scenarios = [
  { label: "APPAREL · RECOGNISABLE THEME", title: "A fashion store that looks like its competitors", situation: "Strong product and photography, but a lightly customised popular theme, seasonal navigation and product pages with no fit guidance. Returns and hesitation both trace back to unanswered sizing questions.", approach: "Rebuild navigation around garment and occasion, design fit and fabric content into the product template with metafields, and give the brand a typographic identity the theme cannot give anyone else.", img: "/images/case-studies-lumen-atelier.webp", imgW: 1920, imgH: 1280, alt: "Clothing studio rail, illustrating Shopify web design for apparel" },
  { label: "HOME · LARGE CATALOG", title: "Thousands of products, filters nobody can use", situation: "A broad home range where mobile filtering is painful, collection pages are bare grids, and shoppers resort to site search or leave for a marketplace with better narrowing tools.", approach: "Design filter architecture from real product attributes, add guidance and comparison content to key collections, and make delivery and returns visible before the cart rather than after it.", img: "/images/ecommerce-development-luxury-comforts-desktop.webp", imgW: 1920, imgH: 1280, alt: "Home goods storefront on a desktop screen after redesign work" },
  { label: "BEAUTY · SUBSCRIPTION-LED", title: "A brand story with no path to a routine", situation: "Beautiful editorial pages, but shoppers cannot tell which products go together, what order to use them in, or why subscribing helps. The design sells the mood and fumbles the basket.", approach: "Design routine-building templates, concern-led collections and a subscription choice that explains itself, keeping the editorial feel while making the next step always obvious.", img: "/images/case-studies-sabaa-beauty.webp", imgW: 1920, imgH: 1280, alt: "Beauty products arranged in a studio, illustrating store design" },
];

const engagements = [
  { title: "UX Audit & Design Roadmap", body: "A fixed-scope diagnosis if you want to know what is costing sales before committing to a redesign, or have designers in-house.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Template and journey review", "Prioritised design roadmap", "Walkthrough with your team"] },
  { title: "Template Redesign", body: "The common middle path: navigation, collections and product pages rebuilt inside a sound theme, without replatforming your whole identity.", icon: "fa-solid fa-pen-ruler", items: ["Revenue templates first", "Mobile designed alongside", "Build and launch included"] },
  { title: "Full Store Redesign", body: "Brand-led design system and every template, for stores whose look, structure and content model have all outgrown the original theme.", icon: "fa-solid fa-layer-group", items: ["Design system and guidelines", "All templates and sections", "Training for your team"] },
];

const faqs = [
  { q: "Should we customise a theme or build a custom one?", a: "Usually customise a well-built theme properly. You keep tested accessibility, performance and updates, and the budget goes into your templates and sections instead of reinventing a cart drawer. A fully custom theme earns its cost when your buying journey is genuinely unusual — configurators, trade pricing, complex bundles — and we will show you which case you are in." },
  { q: "How long does a Shopify redesign take?", a: "It depends on template count, content readiness and how fast decisions come back. As a general guide, a focused template redesign is a matter of weeks and a full store redesign a matter of a few months, with photography and copy the usual long poles. We agree a schedule with named dependencies before starting, rather than promising a date and hoping." },
  { q: "Will a redesign hurt our SEO?", a: "It can, if URLs change without redirects, collection copy is deleted for tidiness, or headings become decoration. We map existing URLs, keep or improve the content that ranks, and check indexation after launch. Handled that way, a redesign is often when search structure finally gets fixed rather than broken." },
  { q: "Can our team edit the store afterwards?", a: "That is a design requirement, not a hope. Sections have clear settings, product content runs on metafields, and we document and train on the templates you will touch weekly. If a layout can only be changed in code, we will tell you before building it and usually talk you out of it." },
  { q: "Do you write the copy and source imagery?", a: "We can. Product and collection copy, microcopy for delivery and returns, and art direction for photography are common parts of a project. Where you have strong in-house content, we design around it instead. What we will not do is design around placeholder text and act surprised when real copy does not fit." },
  { q: "What does Shopify web design cost?", a: "Template count, catalog complexity, app estate and content readiness move the number more than anything else, so we quote after looking at the store. Our pricing page explains how engagements are scoped, and an audit-first start exists if you want the diagnosis before the project." },
  { q: "Do you design for Shopify Plus and multiple markets?", a: "Yes. Plus brings checkout extensibility and often several markets, which adds language length, currency, local delivery messaging and market-specific merchandising to the design problem. We design with the longest language and the strictest market in mind, so localisation is not a retrofit." },
  { q: "How will we know the redesign worked?", a: "We record conversion, revenue per session, add-to-cart rate and key journey completion before launch, segmented by device and traffic source, then compare like with like afterwards. Seasonality and campaigns are noted rather than hidden. If a template underperforms, the data says where, and iteration is already in the plan." },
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
      "@id": "https://dazzlecommerce.com/shopify-web-design-agency/#service",
      name: "Shopify Web Design",
      serviceType: "Shopify web design and UX",
      url: "https://dazzlecommerce.com/shopify-web-design-agency/",
      description: "A Shopify web design agency for stores that need to look credible and sell: UX, theme design, product and collection templates, built to convert.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Shopify Web Design", item: "https://dazzlecommerce.com/shopify-web-design-agency/" },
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

export default function ShopifyWebDesignAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero shwda-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-pen-ruler">Shopify Web Design Agency</Pill>
              <h1>Shopify Web Design Agency for Stores Built to Sell</h1>
              <p className="lead">A storefront that looks like your brand and behaves like a good salesperson — clear navigation, product pages that answer the awkward questions, and templates your team can actually run without a developer on call.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row shwda-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Discuss your redesign</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-web-design-hero.webp" alt="Shopify web design agency team reviewing storefront designs on screens" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section shwda-page">
        <div className="container">
          <div className="shwda-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Design With a Job to Do</Pill>
              <h2 className="shwda-intro-h2">Shopify web design that earns its keep</h2>
              <p className="shwda-intro-p">Most Shopify redesigns fail in one of two directions. Either a beautiful theme is bought, the logo swapped, and the store still looks like every competitor using it — or a bespoke design is drawn without regard for how Shopify sections, variants, filters and checkout actually work, and half of it is quietly abandoned in build. Our <Link href="/shopify-agency/">Shopify agency</Link> designers work inside the platform every week, so the design you approve is the design that can be built, edited and merchandised afterwards.</p>
              <p className="shwda-intro-p">We start with evidence rather than taste: where shoppers drop out, which collections carry the revenue, what support keeps being asked, and which objections your product pages never answer. That decides the navigation, the collection filters, the order of information on a product page and where proof belongs. Brand expression comes on top of a structure that already makes commercial sense, which is why the result can be both distinctive and easier to buy from.</p>
              <p className="shwda-intro-p">Design and build sit in one team. The people drawing the templates talk daily to our <Link href="/shopify-development-services/">Shopify development services</Link> developers, search structure is protected with our <Link href="/shopify-seo-agency/">Shopify SEO agency</Link> colleagues, and if you are arriving from another platform the redesign can be planned inside our <Link href="/shopify-migration-services/">Shopify migration services</Link> instead of as a separate, conflicting project.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-web-design-ux-research-findings.webp" alt="UX research findings being reviewed before a Shopify store redesign" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Shopify stores look fine and convert poorly</h2>
          <p className="lead">The store is rarely ugly. It is usually generic, hard to shop on a phone, and silent on exactly the questions that decide the purchase.</p>
          <div className="shwda-grid">
            {problems.map((it) => (
              <article className="shwda-card shwda-iconbox-card" key={it.title}>
                <span className="shwda-icon-tile shwda-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Shopify web design services</h2>
          <p className="lead">Six workstreams, weighted toward the templates that carry revenue. A full redesign uses all of them; a targeted fix may need only two.</p>
          <div className="shwda-serv-grid">
            {services.map((it) => (
              <article className="shwda-card shwda-serv-card" key={it.title}>
                <Image className="shwda-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="shwda-serv-head">
                  <span className="shwda-icon-tile shwda-tile-blue shwda-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="shwda-serv-close">Design usually pays back fastest when it is tested afterwards through <Link href="/conversion-rate-optimization/">conversion rate optimisation</Link>, and larger or multi-market stores can fold it into our <Link href="/shopify-plus-agency/">Shopify Plus agency</Link> work. Traffic to the new templates is the job of our <Link href="/shopify-marketing-agency/">Shopify marketing agency</Link> team.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Shopify design project runs</h2>
          <p className="lead">Six stages, with something clickable to react to long before launch day.</p>
          <div className="shwda-process-grid">
            {processSteps.map((it) => (
              <article className="shwda-card shwda-step-card" key={it.num}>
                <span className="shwda-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we design on your store</h2>
          <p className="lead">Templates and components in your theme, documented so your team can run them.</p>
          <div className="shwda-scope-grid">
            {scopeGroups.map((g) => (
              <article className="shwda-card shwda-scope-card" key={g.title}>
                <div className="shwda-scope-head">
                  <span className="shwda-icon-tile shwda-tile-blue shwda-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why choose a specialist Shopify design agency</h2>
          <p className="lead">Because the platform's sections, variants and checkout are the canvas. Designers who learn them on your project charge you for the lesson.</p>
          <div className="shwda-why-grid">
            {whyUs.map((it) => (
              <article className="shwda-card shwda-iconbox-card" key={it.title}>
                <span className="shwda-icon-tile shwda-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="shwda-proof-grid">
            {scenarios.map((c) => (
              <article className="shwda-card shwda-case-card" key={c.title}>
                <Image className="shwda-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="shwda-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="shwda-case-label">THE SITUATION</h6>
                <p className="shwda-case-problem">{c.situation}</p>
                <h6 className="shwda-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="shwda-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="shwda-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">We scope to catalog size, template count and how much content exists already. No price is quoted here because a number without seeing the store would be invented.</p>
          <div className="shwda-grid">
            {engagements.map((e) => (
              <article className="shwda-card shwda-iconbox-card" key={e.title}>
                <span className="shwda-icon-tile shwda-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="shwda-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the store</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section shwda-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Shopify web design FAQs</h2>
          <p className="lead">Eight questions owners ask before redesigning a store that is already trading.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="shwda-faq-guide">See how design sits inside the wider <Link href="/services/">services</Link> we run, or read <Link href="/faqs/">the full FAQ page</Link> for general agency questions.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue shwda-page shwda-cta">
        <div className="container">
          <h2>Find out what your store design is costing you</h2>
          <p className="lead">Book a strategy call and we will walk your store as a shopper would — phone first — then tell you plainly which templates are leaking sales, and whether you need a redesign or something smaller.</p>
          <div className="btn-row shwda-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
