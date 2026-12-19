import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Walmart Marketplace SEO Services | Dazzle Commerce",
  description: "Walmart Marketplace SEO: listing quality, attributes, keywords and delivery signals optimised so your products surface in Walmart search.",
  alternates: { canonical: "https://dazzlecommerce.com/walmart-marketplace-seo/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/walmart-marketplace-seo/",
    siteName: "Dazzle Commerce",
    title: "Walmart Marketplace SEO Services | Dazzle Commerce",
    description: "Walmart Marketplace SEO: listing quality, attributes, keywords and delivery signals optimised so your products surface in Walmart search.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Walmart Marketplace SEO Services | Dazzle Commerce",
    description: "Walmart Marketplace SEO: listing quality, attributes, keywords and delivery signals optimised so your products surface in Walmart search.",
  },
};

const heroChecks = [
  "Listing quality worked field by field, not guessed at",
  "Attributes completed so filters stop removing you",
  "Delivery and price signals treated as ranking inputs, because they are",
];

const problems = [
  { title: "Copied feeds, wrong fields", body: "Amazon titles, bullets and backend habits pushed through a feed tool. Walmart reads different fields, prefers a different title shape and filters on attributes the feed never sent.", icon: "fa-solid fa-copy" },
  { title: "Attributes and product types wrong", body: "A product in the wrong product type, or missing size, material and compatibility attributes, disappears from filtered browsing however good the title is.", icon: "fa-solid fa-filter" },
  { title: "Images below the standard", body: "A single supplier image, text overlays where they do not belong, no scale or detail shots. Walmart buyers comparison-shop fast, and thin image sets lose that comparison.", icon: "fa-solid fa-images" },
  { title: "Delivery promises nobody accepts", body: "Slow, paid shipping next to fast, free alternatives. Walmart's buyers and its search both notice, and no keyword work outranks an uncompetitive offer for long.", icon: "fa-solid fa-truck-fast" },
  { title: "Price parity and suppression risk", body: "Prices drifting above other channels, stale stock, and listings suppressed for quality or compliance reasons nobody is monitoring. Invisible is invisible, whatever the cause.", icon: "fa-solid fa-tag" },
  { title: "No reviews, no plan for them", body: "New listings with no review history competing against established items, and no legitimate plan — product clarity, packaging, follow-up within policy — to earn the first ones.", icon: "fa-solid fa-star" },
];

const services = [
  { title: "Listing Quality Audit", body: "Every listing read against Walmart's quality expectations: title shape, key features, description, attributes, images, identifiers and offer. You get a prioritised fix list with the reasoning attached, including which listings are suppressed and why.", icon: "fa-solid fa-clipboard-check", img: "/images/ecommerce-audit-marketplace.webp", imgW: 1920, imgH: 1280, alt: "Walmart listings being audited for quality on a laptop" },
  { title: "Keyword & Title Optimisation", body: "Research into how Walmart buyers search your category — value-conscious, specification-led phrases — then titles and key features rebuilt in Walmart's preferred structure: brand, product, key attributes, count or size, readable at a glance.", icon: "fa-solid fa-key", img: "/images/walmart-tile-main.webp", imgW: 1920, imgH: 1280, alt: "Main product image prepared for a Walmart Marketplace listing" },
  { title: "Attributes, Categories & Variants", body: "Product types corrected, attributes populated completely, variant groups built so sizes and colours pool their reviews and history instead of scattering across duplicates that compete with each other in the same results.", icon: "fa-solid fa-sitemap", img: "/images/walmart-tile-comparison.webp", imgW: 1920, imgH: 1280, alt: "Product comparison content for a Walmart listing" },
  { title: "Images & Rich Content", body: "Compliant main images plus the supporting set Walmart rewards: detail, scale, lifestyle, infographics and, where eligible and worthwhile, richer media and video that answer the questions causing returns.", icon: "fa-solid fa-images", img: "/images/walmart-tile-infographics.webp", imgW: 1920, imgH: 1280, alt: "Infographic images designed for Walmart Marketplace products" },
  { title: "Offer, Shipping & WFS Guidance", body: "Price and shipping checked against the offers you compete with, stock and dispatch settings tightened, and Walmart Fulfillment Services assessed product by product — where faster delivery should earn its fees, and where it plainly would not.", icon: "fa-solid fa-truck-fast", img: "/images/usa-region-fulfilment.webp", imgW: 1920, imgH: 1280, alt: "Fulfilment centre operation supporting marketplace delivery" },
  { title: "Monitoring, Testing & Reporting", body: "Visibility, click-through, conversion, suppressions and listing quality tracked monthly, with tests run one variable at a time. Seasonal and event preparation included, because Walmart's calendar is not Amazon's.", icon: "fa-solid fa-chart-line", img: "/images/mpg-measure.webp", imgW: 1536, imgH: 1024, alt: "Marketplace performance data reviewed for Walmart SEO" },
];

const processSteps = [
  { num: "01", title: "Quality & Suppression Audit", body: "Listings scored against Walmart's standards, suppressions and compliance issues listed, competitors holding your searches examined. The baseline for every later report." },
  { num: "02", title: "Demand & Category Mapping", body: "Walmart buyer phrases, product types and filter attributes mapped to your catalog: what each product should surface for, and what currently removes it." },
  { num: "03", title: "Roadmap You Approve", body: "Listings sequenced by revenue potential, with operational decisions — shipping, stock, possible WFS candidates — separated from copy work and costed plainly." },
  { num: "04", title: "Rebuild in Rounds", body: "Titles, key features, attributes, variants and images shipped in prioritised rounds through Seller Center or your feed, changes logged and checked live." },
  { num: "05", title: "Offer & Conversion", body: "Price, delivery promise and image sets tested against click-through and conversion, because Walmart keeps showing what sells and stops showing what does not." },
  { num: "06", title: "Measure & Iterate", body: "Monthly reporting on visibility, quality, conversion and sales, suppressions watched continuously, and the next round prioritised from evidence." },
];

const scopeGroups = [
  { title: "Listing Quality", icon: "fa-solid fa-clipboard-check", items: ["Title structure and length", "Key features and description", "Identifiers and brand data", "Suppression fixes"] },
  { title: "Findability", icon: "fa-solid fa-filter", items: ["Product types and categories", "Complete attributes", "Variant grouping", "Buyer keyword coverage"] },
  { title: "Conversion", icon: "fa-solid fa-images", items: ["Compliant main images", "Detail, scale and lifestyle", "Infographics and video", "Review cause analysis"] },
  { title: "Offer", icon: "fa-solid fa-truck-fast", items: ["Price competitiveness", "Shipping and dispatch", "Stock reliability", "WFS suitability, honestly"] },
];

const whyUs = [
  { title: "Walmart-native judgement", body: "We work in Seller Center weekly and know which quality fields matter, how product types behave, and where feed tools quietly drop the attributes you need.", icon: "fa-solid fa-store" },
  { title: "Operations included", body: "Shipping, stock and fulfilment are ranking inputs here. We name operational blockers plainly instead of selling copy to cover them.", icon: "fa-solid fa-boxes-stacked" },
  { title: "Honest about WFS", body: "Walmart Fulfillment Services suits some products and not others. We assess it on fees, velocity and delivery gain, not as a slogan.", icon: "fa-solid fa-scale-balanced" },
  { title: "Suppression watched", body: "A suppressed listing earns nothing. Quality and compliance issues are monitored continuously, not discovered at quarter end.", icon: "fa-solid fa-shield-halved" },
  { title: "One catalog, two engines", body: "Amazon and Walmart share product truth and nothing else. No copied feeds, no price contradictions, no channel quietly sabotaging the other.", icon: "fa-solid fa-layer-group" },
  { title: "Revenue reporting", body: "Visibility and quality reported alongside conversion and sales against a baseline. Positions are diagnostics; orders are the point.", icon: "fa-solid fa-chart-line" },
];

const scenarios = [
  { label: "AMAZON BRAND · SECOND CHANNEL", title: "Launched on Walmart, then nothing", situation: "A brand with healthy Amazon sales syndicates its feed to Walmart and waits a quarter. Attributes are blank, shipping is slow and paid, and several listings sit suppressed without anyone noticing.", approach: "Fix suppressions first, rebuild the top listings to Walmart's quality standards, make the delivery offer competitive — assessing WFS for the fastest lines — and only then expand the catalog.", img: "/images/walmart-case-vac.webp", imgW: 1600, imgH: 1066, alt: "Home appliance products sold through Walmart Marketplace" },
  { label: "HOME & KITCHEN · BROAD RANGE", title: "Filters removing half the catalog", situation: "A broad home range where sizes, materials and counts live in titles but not in attributes. Buyers filtering by exactly those things never see products that match perfectly.", approach: "Attribute completion at catalog scale with templates by product type, variant groups rebuilt, and titles shortened into Walmart's preferred shape once the structured data carries its share.", img: "/images/walmart-case-harvest.webp", imgW: 1920, imgH: 1280, alt: "Home and kitchen products arranged for a Walmart listing" },
  { label: "VALUE CATEGORY · PRICE-LED", title: "Right product, uncompetitive offer", situation: "A value-led line priced fairly but shipped slowly with a fee, next to comparable items delivered fast and free. Visibility decays however often the title is rewritten.", approach: "Stop rewriting the title. Rework shipping settings, pack sizes and price architecture, test fulfilment options for the hero lines, and let a competitive offer do what keywords could not.", img: "/images/walmart-tile-seasonal.webp", imgW: 1920, imgH: 1280, alt: "Seasonal retail products promoted on Walmart Marketplace" },
];

const engagements = [
  { title: "Audit & Roadmap", body: "A fixed-scope listing quality and visibility diagnosis, suppressions included, for your team or ours to implement.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Quality and suppression audit", "Prioritised fix roadmap", "Walkthrough call"] },
  { title: "Ongoing Walmart SEO", body: "Listings rebuilt and tested in monthly rounds, quality and suppressions monitored, reported against your baseline.", icon: "fa-solid fa-arrows-rotate", items: ["Implementation included", "Continuous suppression watch", "Monthly reporting"] },
  { title: "Inside Walmart Management", body: "SEO with advertising, catalog and operations run together when you want one team accountable for the channel.", icon: "fa-solid fa-layer-group", items: ["Shared channel targets", "One roadmap, one report", "Ads and SEO aligned"] },
];

const faqs = [
  { q: "How does Walmart Marketplace search work?", a: "Walmart matches buyer queries against titles, attributes, product types and content, then ranks with heavy weight on listing quality, relevance, price and shipping competitiveness, stock, delivery speed and how listings actually perform. It is more explicit than most marketplaces about rewarding complete, accurate listings, which is good news: the work is knowable and doable." },
  { q: "Can we just copy our Amazon listings to Walmart?", a: "You can, and most sellers do — which is precisely the opportunity. Copied feeds miss Walmart's title structure, attributes, product types and image standards, and usually carry uncompetitive shipping. Rebuilding the expression of the catalog for Walmart, while keeping one product truth, is the core of this service." },
  { q: "What is listing quality and why does it matter?", a: "It is Walmart's assessment of how complete and accurate a listing is: title, key features, description, attributes, images, identifiers and offer details. Higher quality listings are eligible for better visibility and convert better when seen. We work it field by field rather than chasing a score with filler, because buyers read these fields too." },
  { q: "Do we need Walmart Fulfillment Services to rank?", a: "Not automatically. WFS can improve delivery speed and buyer confidence for suitable products, and delivery is a real ranking and conversion input. But fees, inventory placement and product velocity decide whether it pays. We assess it line by line and will happily conclude that tightened self-fulfilment is your better answer." },
  { q: "Why are some of our listings suppressed?", a: "Common causes include missing or invalid identifiers, image or content quality issues, pricing problems, and category or compliance requirements. Suppressions are often silent revenue loss because nobody is watching. Our audit lists them with causes, and ongoing engagements monitor them continuously." },
  { q: "How long does Walmart SEO take to show results?", a: "Suppression fixes and attribute completion can change visibility quickly; competitive positions build as conversion and sales history accumulate. We agree a baseline at the start and report monthly on quality, visibility, conversion and sales — including what did not move — rather than promising positions by a date." },
  { q: "Do you also run Walmart Connect advertising?", a: "Yes, within Walmart Marketplace management. Advertising and SEO inform each other: ad data shows what Walmart buyers search and buy, and listings that convert organically convert paid clicks more cheaply. If you want SEO only, we will still read your ad data where you share it." },
  { q: "What does Walmart Marketplace SEO cost?", a: "It depends on catalog size, category competition and whether operational work such as shipping or WFS preparation is in scope, so we quote after the audit. Our pricing page explains scoping, and an audit-first start is available if you want the diagnosis before a retainer." },
];

/**
 * Service + breadcrumb + FAQ structured data, inline because the
 * sitewide StructuredData component only covers platform slugs and
 * FaqAccordion only emits FAQPage on those pages — so nothing here
 * duplicates. No phone, address, prices, ratings or partner claims.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/walmart-marketplace-seo/#service",
      name: "Walmart Marketplace SEO Services",
      serviceType: "Walmart Marketplace search engine optimisation",
      url: "https://dazzlecommerce.com/walmart-marketplace-seo/",
      description: "Walmart Marketplace SEO: listing quality, attributes, keywords and delivery signals optimised so your products surface in Walmart search.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Walmart Marketplace SEO Services", item: "https://dazzlecommerce.com/walmart-marketplace-seo/" },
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

export default function WalmartMarketplaceSeoPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero wmtseo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-magnifying-glass">Walmart Marketplace SEO</Pill>
              <h1>Walmart Marketplace SEO That Earns the Shelf</h1>
              <p className="lead">Walmart search rewards complete, accurate, competitively delivered listings — and quietly buries copied feeds. We rebuild your catalog for Walmart's listing quality standards, attributes and buyers, then keep it earning its place.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row wmtseo-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a Walmart SEO review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/walmart-hero.webp" alt="Large retail store representing Walmart Marketplace SEO services" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section wmtseo-page">
        <div className="container">
          <div className="wmtseo-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Built For Walmart, Not Copied</Pill>
              <h2 className="wmtseo-intro-h2">Why your Amazon feed is invisible on Walmart</h2>
              <p className="wmtseo-intro-p">Most Walmart Marketplace catalogs we audit began life as an Amazon export. The titles are long in the wrong places, the attributes Walmart filters on are blank or mapped to the wrong fields, images ignore Walmart's standards, and shipping settings promise a delivery date no Walmart buyer will accept when a comparable item arrives in two days. The products are fine. The listings, in Walmart's terms, are incomplete — and Walmart's search is unusually explicit about rewarding completeness, accuracy and a competitive offer through its listing quality expectations.</p>
              <p className="wmtseo-intro-p">Walmart Marketplace SEO is therefore less about clever keywords than about doing the whole job: the right category and product type, a clear title in Walmart's preferred shape, key features that answer real questions, every relevant attribute populated, compliant images including the supporting set, and an offer — price, shipping, stock — that deserves the click. Fulfilment belongs in that conversation too. Walmart Fulfillment Services can strengthen delivery promises for suitable products, but it is a commercial decision with fees and inventory implications, so we model it generally and honestly rather than treating WFS as a magic ranking switch.</p>
              <p className="wmtseo-intro-p">This service sits inside our <Link href="/marketplace-seo/">marketplace SEO</Link> practice, alongside <Link href="/amazon-seo-services/">Amazon SEO</Link>, so the two channels share one product truth without sharing one copied feed. When you want the account run end to end — catalog, advertising, operations — that is our <Link href="/walmart-marketplace-management/">Walmart Marketplace management</Link> service; this page is the search and listing-quality work on its own.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/usa-bigtwo-walmart.webp" alt="Retail aisle illustrating the Walmart Marketplace shelf" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Walmart listings underperform</h2>
          <p className="lead">Walmart tells sellers what it wants more plainly than most marketplaces. The gap is usually execution.</p>
          <div className="wmtseo-grid">
            {problems.map((it) => (
              <article className="wmtseo-card wmtseo-iconbox-card" key={it.title}>
                <span className="wmtseo-icon-tile wmtseo-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Walmart Marketplace SEO services</h2>
          <p className="lead">Six workstreams, sequenced by listing quality and revenue potential rather than catalog order.</p>
          <div className="wmtseo-serv-grid">
            {services.map((it) => (
              <article className="wmtseo-card wmtseo-serv-card" key={it.title}>
                <Image className="wmtseo-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="wmtseo-serv-head">
                  <span className="wmtseo-icon-tile wmtseo-tile-blue wmtseo-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="wmtseo-serv-close">Walmart rarely sits alone: we plan it with <Link href="/amazon-seo-services/">Amazon SEO</Link> and your own store's <Link href="/ecommerce-seo/">eCommerce SEO</Link> so pricing and brand demand reinforce rather than undermine each other.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Walmart SEO engagement runs</h2>
          <p className="lead">Six stages, starting with quality and suppression before anyone touches a keyword.</p>
          <div className="wmtseo-process-grid">
            {processSteps.map((it) => (
              <article className="wmtseo-card wmtseo-step-card" key={it.num}>
                <span className="wmtseo-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we actually optimise on Walmart</h2>
          <p className="lead">The fields and signals Walmart reads, in Seller Center terms.</p>
          <div className="wmtseo-scope-grid">
            {scopeGroups.map((g) => (
              <article className="wmtseo-card wmtseo-scope-card" key={g.title}>
                <div className="wmtseo-scope-head">
                  <span className="wmtseo-icon-tile wmtseo-tile-blue wmtseo-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why a specialist for Walmart search</h2>
          <p className="lead">Because Walmart is not a smaller Amazon. Its buyers, quality standards and delivery expectations differ, and copied habits show.</p>
          <div className="wmtseo-why-grid">
            {whyUs.map((it) => (
              <article className="wmtseo-card wmtseo-iconbox-card" key={it.title}>
                <span className="wmtseo-icon-tile wmtseo-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="wmtseo-proof-grid">
            {scenarios.map((c) => (
              <article className="wmtseo-card wmtseo-case-card" key={c.title}>
                <Image className="wmtseo-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="wmtseo-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="wmtseo-case-label">THE SITUATION</h6>
                <p className="wmtseo-case-problem">{c.situation}</p>
                <h6 className="wmtseo-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="wmtseo-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="wmtseo-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own business, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped by catalog size, category competitiveness and how much operational work is involved. No price is quoted here because a number without an audit would be invented.</p>
          <div className="wmtseo-grid">
            {engagements.map((e) => (
              <article className="wmtseo-card wmtseo-iconbox-card" key={e.title}>
                <span className="wmtseo-icon-tile wmtseo-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="wmtseo-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the business</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section wmtseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Walmart Marketplace SEO FAQs</h2>
          <p className="lead">Eight questions sellers ask before investing properly in Walmart search.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="wmtseo-faq-guide">Planning both big shelves? See <Link href="/marketplace-seo/">marketplace SEO</Link> and <Link href="/amazon-seo-services/">Amazon SEO services</Link>, plus <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue wmtseo-page wmtseo-cta">
        <div className="container">
          <h2>Find out why Walmart is not showing your products</h2>
          <p className="lead">Book a strategy call and we will look at listing quality, attributes, suppressions and the offers you compete with — then tell you plainly what to fix first, and whether WFS belongs in the conversation at all.</p>
          <div className="btn-row wmtseo-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
