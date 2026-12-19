import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Shopify SEO Agency & Services | Dazzle Commerce",
  description: "A Shopify SEO agency for stores that want organic revenue: collection and product SEO, technical fixes, schema and content, done for you.",
  alternates: { canonical: "https://dazzlecommerce.com/shopify-seo-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopify-seo-agency/",
    siteName: "Dazzle Commerce",
    title: "Shopify SEO Agency & Services | Dazzle Commerce",
    description: "A Shopify SEO agency for stores that want organic revenue: collection and product SEO, technical fixes, schema and content, done for you.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify SEO Agency & Services | Dazzle Commerce",
    description: "A Shopify SEO agency for stores that want organic revenue: collection and product SEO, technical fixes, schema and content, done for you.",
  },
};

const heroChecks = [
  "Collections built around how people search, not how stock is filed",
  "Technical, content and internal linking shipped together, in your theme",
  "Reported against a pre-engagement baseline, by page group",
];

const problems = [
  { title: "Collections that mirror the warehouse", body: "Collections named for internal ranges and seasons rather than the phrases buyers type. The demand exists; there is simply no page on the store whose job is to meet it.", icon: "fa-solid fa-sitemap" },
  { title: "Duplicate product routes", body: "A product reachable at its own URL and through every collection it belongs to, plus tag, sort and filter variations. Signals split, crawl effort is wasted, and Google picks a version for you.", icon: "fa-solid fa-copy" },
  { title: "Thin collection pages", body: "A grid of products, a one-line description and nothing that answers sizing, material, use-case or comparison questions. Easy to publish, very hard to rank against a retailer who bothered.", icon: "fa-solid fa-file-lines" },
  { title: "Apps stacked on apps", body: "Reviews, popups, bundles, quizzes and tracking each injecting scripts sitewide. Mobile speed suffers first, then rankings and conversion follow it down together.", icon: "fa-solid fa-gauge-high" },
  { title: "Supplier copy on every product", body: "The same description as every other stockist, sometimes including the supplier's own typos. Nothing distinctive to rank on and nothing persuasive to convert with.", icon: "fa-solid fa-box-open" },
  { title: "Brand traffic hiding the problem", body: "Analytics looks healthy until it is segmented. If almost all organic sessions already contain your name, search is harvesting demand that paid media created, not creating any.", icon: "fa-solid fa-tag" },
];

const services = [
  { title: "Shopify SEO Audit & Roadmap", body: "A crawl of the store read against Search Console history: indexation, duplicate routes, template issues, speed, collection coverage and the competitors winning your clusters. You get a sequenced roadmap with the reasoning attached, not a tool export with a logo on it.", icon: "fa-solid fa-magnifying-glass-chart", img: "/images/ecs-technical.webp", imgW: 1536, imgH: 1024, alt: "Code and analytics on a laptop during a technical Shopify SEO audit" },
  { title: "Collection & Architecture SEO", body: "The highest-leverage work on most Shopify stores. We map commercial demand to collections that exist, should exist, or should be merged, then write the copy, headings and internal links that let each one rank and still read like a shop, not a keyword document.", icon: "fa-solid fa-folder-tree", img: "/images/ecs-category.webp", imgW: 1536, imgH: 1024, alt: "Product collection page on a laptop being optimised for Shopify SEO" },
  { title: "Product Page SEO", body: "Unique descriptions, specification depth, variant handling, image alt text and review signals, prioritised by margin and search demand rather than done alphabetically. Templates and metafields do the heavy lifting so quality survives catalog growth.", icon: "fa-solid fa-box-open", img: "/images/gdx-pdp.webp", imgW: 1792, imgH: 1344, alt: "Product page on a laptop being improved by a Shopify SEO agency" },
  { title: "Technical SEO Within Shopify", body: "Canonical behaviour, sitemap and robots review, redirect hygiene, structured data for products, offers, breadcrumbs and FAQs, and an app-and-script audit that removes weight instead of adding a speed app on top of the problem.", icon: "fa-solid fa-screwdriver-wrench", img: "/images/cmpseo-shopify.webp", imgW: 1920, imgH: 913, alt: "Storefront on a laptop during technical SEO work for Shopify" },
  { title: "Content That Earns Demand", body: "Buying guides, comparisons and care or sizing content aimed at the questions buyers ask before they are ready for a collection page — each piece internally linked to the products it should eventually sell, which is where most store blogs fail.", icon: "fa-solid fa-pen-nib", img: "/images/gdx-shopseo.webp", imgW: 1792, imgH: 1344, alt: "Marketer planning Shopify SEO content at a studio desk" },
  { title: "Digital PR & Authority", body: "Where the category genuinely needs authority, we earn coverage through data, expertise and supplier or partner relationships. No bought links and no private networks; if your gap is structural rather than authority, we will say so instead of selling links.", icon: "fa-solid fa-bullhorn", img: "/images/ecs-measure.webp", imgW: 1536, imgH: 1024, alt: "Organic growth charts reviewed as part of Shopify SEO services" },
];

const processSteps = [
  { num: "01", title: "Audit & Baseline", body: "Crawl, Search Console and analytics review, segmented into brand and non-brand, collections, products and content. This baseline is what every later report is measured against." },
  { num: "02", title: "Demand & Competitor Mapping", body: "Keyword research by intent, mapped to pages: which collections exist, which are missing, which cannibalise each other, and who currently wins each cluster and why." },
  { num: "03", title: "Roadmap You Approve", body: "A sequenced plan with effort and expected order of impact, including anything that needs theme development. Nothing is changed on the live store before you have seen it." },
  { num: "04", title: "Technical & Template Fixes", body: "Canonicals, redirects, schema, speed and app weight first, because content published on a leaking structure underperforms for reasons that look like content problems." },
  { num: "05", title: "Collections, Products & Content", body: "The revenue pages rebuilt in priority order, then supporting content and internal linking that routes authority to them instead of to the homepage by default." },
  { num: "06", title: "Measure, Report, Iterate", body: "Monthly reporting on non-brand sessions and revenue by page group, what shipped, what moved and what did not work — feeding the next round of priorities." },
];

const scopeGroups = [
  { title: "Collections", icon: "fa-solid fa-folder-tree", items: ["Titles, headings and intro copy", "New demand-led collections", "Merges and cannibalisation fixes", "Filter and tag indexation rules"] },
  { title: "Products", icon: "fa-solid fa-box-open", items: ["Unique descriptions and specs", "Variant and duplicate handling", "Image names and alt text", "Product and offer schema"] },
  { title: "Theme & Technical", icon: "fa-solid fa-code", items: ["Speed and app-script audit", "Redirects and 404 hygiene", "Sitemap and robots review", "Breadcrumb and FAQ markup"] },
  { title: "Content & Links", icon: "fa-solid fa-link", items: ["Buying guides and comparisons", "Internal linking architecture", "Digital PR where justified", "Search Console monitoring"] },
];

const whyUs = [
  { title: "We implement, not just advise", body: "Copy, templates, schema and redirects are shipped by our team in your store, with changes logged. Recommendations that sit in a document for two quarters help no one.", icon: "fa-solid fa-screwdriver-wrench" },
  { title: "Shopify-native judgement", body: "We know which SEO requests Shopify cannot grant, which it grants through metafields and templates, and which apps cause more harm than the problem they solve.", icon: "fa-solid fa-store" },
  { title: "Revenue reporting", body: "Non-brand sessions and sales by page group against a fixed baseline. Rankings appear as diagnostics, because a position without clicks or margin is trivia.", icon: "fa-solid fa-chart-line" },
  { title: "No bought links, ever", body: "Authority is earned through coverage and partnerships or not at all. Shortcuts that risk a manual action are not a growth strategy for a store you depend on.", icon: "fa-solid fa-shield-halved" },
  { title: "Commerce, not just search", body: "The same team runs paid, CRO and marketplaces, so SEO decisions account for margin, stock and seasonality instead of chasing traffic you cannot fulfil.", icon: "fa-solid fa-cart-shopping" },
  { title: "Honest scoping", body: "If your category is unwinnable at your budget, or paid will return money faster, we will tell you on the first call rather than after two invoices.", icon: "fa-solid fa-handshake" },
];

const scenarios = [
  { label: "APPAREL · MID-SIZE CATALOG", title: "Collections named for seasons, not searches", situation: "A fashion store with strong paid sales and almost no non-brand organic traffic. Collections follow drops and internal range names, while buyers search by garment, fit, fabric and occasion.", approach: "Rebuild the collection architecture around those searches, keep the seasonal edits as merchandising, write copy that answers fit and fabric questions, and link guides and lookbooks into the new collections.", img: "/images/case-studies-lumen-atelier.webp", imgW: 1920, imgH: 1280, alt: "Clothing rail in a studio, illustrating Shopify SEO for an apparel store" },
  { label: "HOME & KITCHEN · LARGE CATALOG", title: "Thousands of products, supplier copy throughout", situation: "A broad catalog where every description came from a supplier feed, variants multiply URLs, and Google indexes a fraction of the range while paid carries the revenue.", approach: "Prioritise by margin and demand, fix duplicate routes and template schema, rewrite the products that can realistically rank, and use metafields so new stock arrives closer to publishable.", img: "/images/case-kitchenary.webp", imgW: 1920, imgH: 1280, alt: "Kitchen products on shelves, illustrating product SEO at catalog scale" },
  { label: "BEAUTY · SUBSCRIPTION-LED", title: "Great product, invisible for the problem it solves", situation: "A skincare brand ranking for its own name while competitors own the ingredient, routine and concern-led searches that happen weeks before a purchase.", approach: "Build concern and ingredient content tied tightly to collections, add the structured data and review signals products were missing, and earn coverage with expertise rather than discounts.", img: "/images/ecommerce-seo-verdant-skincare.webp", imgW: 1920, imgH: 1280, alt: "Skincare bottles with botanicals, illustrating Shopify SEO content for beauty" },
];

const engagements = [
  { title: "Audit & Roadmap", body: "A fixed-scope starting point if you want the diagnosis and sequence before committing to a retainer, or have an in-house team to implement.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Full crawl and Search Console review", "Prioritised, sequenced roadmap", "Walkthrough call with your team"] },
  { title: "Ongoing SEO Retainer", body: "The usual engagement: technical, collections, products and content shipped monthly, with reporting against the baseline we set together.", icon: "fa-solid fa-arrows-rotate", items: ["Implementation included", "Monthly revenue reporting", "Roadmap revised as data lands"] },
  { title: "Inside Full Management", body: "SEO run alongside paid, CRO and retention when you want one team accountable for the store's growth rather than channel silos.", icon: "fa-solid fa-layer-group", items: ["Shared targets across channels", "One roadmap, one report", "No competing brand bidding"] },
];

const faqs = [
  { q: "Is Shopify actually good for SEO?", a: "Yes, with known constraints. Shopify handles hosting, security, sitemaps and mobile templates well, and most stores lose far more traffic to weak collections and thin copy than to the platform. The real limits are fixed URL structures, limited control over some technical files, and duplicate product routes. A specialist agency plans around those from day one instead of discovering them mid-engagement." },
  { q: "How long does Shopify SEO take to show results?", a: "Technical and collection fixes can move impressions within weeks, but meaningful non-brand revenue usually takes several months, and competitive categories take longer. Anyone promising page one by a date is guessing or selling something risky. We agree a baseline and realistic milestones at the start, then report against them monthly, including the months that disappoint." },
  { q: "Do you make the changes, or just send recommendations?", a: "We implement. Copy, headings, internal links, schema, redirects and template-level fixes are shipped by our team in your store, with changes logged and anything risky staged or duplicated first. If a fix needs deeper theme development, it is scoped with our developers rather than left as a note for yours." },
  { q: "Can you fix duplicate product URLs on Shopify?", a: "We can manage them properly, which is the honest version of fixing them. Shopify's canonical behaviour, internal linking discipline, collection structure and template choices determine which URL Google treats as primary. The goal is one strong, consistently linked product URL — not pretending the other routes do not exist." },
  { q: "Will SEO apps do this for us instead?", a: "Apps can help with narrow tasks such as image compression or structured data, and we will keep the ones earning their place. No app decides which collections should exist, writes copy buyers trust, or resolves cannibalisation. Several popular SEO apps also add scripts that slow the store, so part of our audit is removing weight, not adding it." },
  { q: "What does a Shopify SEO agency cost?", a: "It depends on catalog size, category competitiveness and whether content production and implementation are in scope, so we quote after looking at the store rather than publishing a number that fits nobody. Our pricing page explains how engagements are scoped, and an audit-first start is available if you want the diagnosis before a retainer." },
  { q: "Do you work with Shopify Plus and international stores?", a: "Yes. Plus stores bring checkout and extensibility options, larger catalogs and often multiple markets, which makes architecture, hreflang behaviour through Shopify Markets, and localised collection copy more important, not less. We plan market structure before content so regions do not cannibalise each other." },
  { q: "How do you report on SEO performance?", a: "Monthly, on non-brand sessions and revenue segmented by collections, products and content, against the pre-engagement baseline. Rankings, impressions and indexation are included as diagnostics. The report also lists what shipped that month and what did not work, because a report that only contains good news is marketing, not reporting." },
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
      "@id": "https://dazzlecommerce.com/shopify-seo-agency/#service",
      name: "Shopify SEO Services",
      serviceType: "Shopify search engine optimisation",
      url: "https://dazzlecommerce.com/shopify-seo-agency/",
      description: "A Shopify SEO agency for stores that want organic revenue: collection and product SEO, technical fixes, schema and content, done for you.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Shopify SEO Services", item: "https://dazzlecommerce.com/shopify-seo-agency/" },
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

export default function ShopifySeoAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero shseo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-magnifying-glass">Shopify SEO Agency</Pill>
              <h1>Shopify SEO Agency for Stores That Want Organic Revenue</h1>
              <p className="lead">Done-for-you Shopify SEO services that work inside the platform's real constraints — fixed URL structures, duplicate product routes, app bloat and all — and are judged on non-brand sessions and sales, not a ranking screenshot.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row shseo-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a Shopify SEO review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecs-hero.webp" alt="Shopify SEO agency specialist reviewing an online store on a laptop" width={1792} height={1120} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section shseo-page">
        <div className="container">
          <div className="shseo-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Done For You, Not DIY</Pill>
              <h2 className="shseo-intro-h2">SEO services for Shopify, handled end to end</h2>
              <p className="shseo-intro-p">Shopify is a good platform for selling and an opinionated one for search. You cannot freely rewrite URL structures, the same product is reachable through several collection paths, tags and filters multiply near-identical pages, and every app you install can add scripts to every template. Generic SEO advice tends to either ignore those facts or treat them as fatal. Neither is useful. Our <Link href="/shopify-agency/">Shopify agency</Link> team works on the platform every week, so the plan starts from what Shopify actually allows — and from the considerable amount it does allow once collections, metafields, templates and internal links are used properly.</p>
              <p className="shseo-intro-p">This page is the done-for-you service: we audit, prioritise, implement and report. If you would rather learn the method first, our <Link href="/guides/shopify-seo/">Shopify SEO guide</Link> explains it in full, free and without a sales pitch. Many clients read it, recognise their own store in the problem sections, and then hand us the work because their developers are already booked out. That is the honest division of labour we are offering here.</p>
              <p className="shseo-intro-p">Shopify SEO also sits inside our wider <Link href="/ecommerce-seo/">eCommerce SEO</Link> practice, so a store selling on marketplaces as well does not end up with two teams competing for its own brand terms. Where the theme itself is the bottleneck, the fix is scoped with our <Link href="/shopify-development-services/">Shopify development services</Link> rather than papered over with another app.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-audit-seo.webp" alt="Search results page on a laptop during a Shopify SEO audit" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Shopify stores stall in search</h2>
          <p className="lead">The patterns we find in audit after audit. Usually two or three of these are doing most of the damage, which is good news: they can be sequenced.</p>
          <div className="shseo-grid">
            {problems.map((it) => (
              <article className="shseo-card shseo-iconbox-card" key={it.title}>
                <span className="shseo-icon-tile shseo-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Shopify SEO services</h2>
          <p className="lead">Six workstreams, scoped from the audit rather than sold as a fixed bundle. Most stores need the first three before the rest can pay off.</p>
          <div className="shseo-serv-grid">
            {services.map((it) => (
              <article className="shseo-card shseo-serv-card" key={it.title}>
                <Image className="shseo-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="shseo-serv-head">
                  <span className="shseo-icon-tile shseo-tile-blue shseo-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="shseo-serv-close">SEO usually compounds fastest alongside <Link href="/conversion-rate-optimization/">conversion rate optimisation</Link> and, for larger catalogs, our <Link href="/shopify-plus-agency/">Shopify Plus agency</Link> work. Paid demand can be tested in parallel through a <Link href="/google-shopping-agency/">Google Shopping agency</Link> programme so keyword decisions are informed by real click data.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Shopify SEO engagement runs</h2>
          <p className="lead">Six stages, with implementation inside the engagement rather than handed back as homework.</p>
          <div className="shseo-process-grid">
            {processSteps.map((it) => (
              <article className="shseo-card shseo-step-card" key={it.num}>
                <span className="shseo-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we actually optimise on your store</h2>
          <p className="lead">Concrete assets in your Shopify admin and theme, not abstract tactics.</p>
          <div className="shseo-scope-grid">
            {scopeGroups.map((g) => (
              <article className="shseo-card shseo-scope-card" key={g.title}>
                <div className="shseo-scope-head">
                  <span className="shseo-icon-tile shseo-tile-blue shseo-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why choose a specialist Shopify SEO agency</h2>
          <p className="lead">Because the platform's constraints are the job. An agency that has to discover them on your budget will bill you for the education.</p>
          <div className="shseo-why-grid">
            {whyUs.map((it) => (
              <article className="shseo-card shseo-iconbox-card" key={it.title}>
                <span className="shseo-icon-tile shseo-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="shseo-proof-grid">
            {scenarios.map((c) => (
              <article className="shseo-card shseo-case-card" key={c.title}>
                <Image className="shseo-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="shseo-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="shseo-case-label">THE SITUATION</h6>
                <p className="shseo-case-problem">{c.situation}</p>
                <h6 className="shseo-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="shseo-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="shseo-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">We scope to catalog size, competitiveness and how much implementation you want us to carry. No price is quoted here because a number without an audit would be invented.</p>
          <div className="shseo-grid">
            {engagements.map((e) => (
              <article className="shseo-card shseo-iconbox-card" key={e.title}>
                <span className="shseo-icon-tile shseo-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="shseo-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the store</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section shseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Shopify SEO FAQs</h2>
          <p className="lead">Eight questions store owners ask before handing SEO to an agency.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="shseo-faq-guide">Prefer to read first? Our <Link href="/guides/shopify-seo/">Shopify SEO guide</Link> covers the method in depth, and <Link href="/faqs/">the full FAQ page</Link> answers the general agency questions.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue shseo-page shseo-cta">
        <div className="container">
          <h2>Find out what is capping your Shopify store in search</h2>
          <p className="lead">Book a strategy call and we will look at the store, the Search Console picture and the competitors winning your searches — then tell you plainly whether SEO is your best next investment, and what we would do first.</p>
          <div className="btn-row shseo-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
