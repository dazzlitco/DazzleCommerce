import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Shopify Marketing Agency | Dazzle Commerce",
  description: "A Shopify marketing agency running paid, SEO, email and CRO as one plan, judged on profitable revenue rather than channel screenshots.",
  alternates: { canonical: "https://dazzlecommerce.com/shopify-marketing-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/shopify-marketing-agency/",
    siteName: "Dazzle Commerce",
    title: "Shopify Marketing Agency | Dazzle Commerce",
    description: "A Shopify marketing agency running paid, SEO, email and CRO as one plan, judged on profitable revenue rather than channel screenshots.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Marketing Agency | Dazzle Commerce",
    description: "A Shopify marketing agency running paid, SEO, email and CRO as one plan, judged on profitable revenue rather than channel screenshots.",
  },
};

const heroChecks = [
  "One roadmap across paid, SEO, email and CRO",
  "Targets set from margin and repeat rate, not vanity ROAS",
  "Creative, landing pages and offers tested together"
];

const problems = [
  { title: "ROAS targets invented in a meeting", body: "A return target with no relationship to margin, returns or repeat purchase. Campaigns get killed that were profitable and scaled that never were.", icon: "fa-solid fa-chart-line" },
  { title: "Channels bidding against each other", body: "Brand search, shopping, retargeting and email all claiming the same customer. Every dashboard looks heroic and total revenue barely moves.", icon: "fa-solid fa-arrows-split-up-and-left" },
  { title: "Creative treated as decoration", body: "One product shot, five audiences, and surprise that performance decays. On paid social the creative is the targeting, and it needs a production rhythm.", icon: "fa-solid fa-photo-film" },
  { title: "Traffic sent to weak templates", body: "Expensive clicks landing on product pages with no proof, no delivery clarity and a slow theme. Media gets blamed for a conversion problem.", icon: "fa-solid fa-cart-shopping" },
  { title: "Email as a discount cannon", body: "The whole list mailed the same offer whenever revenue dips. Margins train customers to wait, and the list quietly stops opening.", icon: "fa-solid fa-envelope" },
  { title: "No memory between campaigns", body: "Tests run, results live in someone's head, and next quarter repeats the experiment. Learning is the asset marketing is supposed to build.", icon: "fa-solid fa-brain" },
];

const services = [
  { title: "Paid Social & Creative", body: "Meta and TikTok prospecting and retargeting built around a creative pipeline: hooks, demonstrations, comparisons and proof, tested in structured rounds so winners are found on purpose rather than by accident.", icon: "fa-solid fa-bullhorn", img: "/images/gdx-mkt.webp", imgW: 1792, imgH: 1344, alt: "Paid social campaigns being planned for an online store" },
  { title: "Google Ads & Shopping", body: "Search and Shopping structured around margin and stock, feeds cleaned up properly, and brand bidding questioned rather than assumed. High-intent demand captured without paying twice for customers you already had.", icon: "fa-solid fa-magnifying-glass-dollar", img: "/images/ecommerce-ppc-hero.webp", imgW: 1920, imgH: 1280, alt: "Paid search specialist reviewing shopping campaigns" },
  { title: "Shopify SEO & Content", body: "Collections, products and guides that earn non-brand demand over time, planned with paid data so we chase searches proven to convert instead of keywords that merely look big.", icon: "fa-solid fa-magnifying-glass", img: "/images/gdx-shopseo.webp", imgW: 1792, imgH: 1344, alt: "SEO content planning for a Shopify marketing programme" },
  { title: "Email & SMS Retention", body: "Flows and campaigns in Klaviyo or your existing platform, segmented by behaviour and value. The cheapest revenue most stores own, usually the least systematically worked.", icon: "fa-solid fa-envelope-open-text", img: "/images/email-retention-marketing-hero.webp", imgW: 1920, imgH: 1280, alt: "Email retention campaign design for a Shopify brand" },
  { title: "Creative & Landing Pages", body: "Ad creative, advertorials, collection landers and offer pages designed as one journey, so the promise in the ad is the page the shopper meets. Message match is unglamorous and decisive.", icon: "fa-solid fa-pen-ruler", img: "/images/ecommerce-creative-content-hero.webp", imgW: 1920, imgH: 1280, alt: "Creative team producing campaign assets for a store" },
  { title: "CRO & Offer Testing", body: "Product page, cart and offer tests sequenced by expected value, with results logged whether they win or not. A better conversion rate makes every channel cheaper at once.", icon: "fa-solid fa-flask", img: "/images/aut-insight-cro.webp", imgW: 1920, imgH: 1280, alt: "Conversion insights reviewed during Shopify CRO testing" },
];

const processSteps = [
  { num: "01", title: "Economics & Audit", body: "Margins, repeat rate, returns, stock and current channel performance read together. Targets are derived from what a customer is worth, not copied from a case study." },
  { num: "02", title: "Mix & Roadmap", body: "Which channels, in what order, with what budget shape and what creative volume. Including what we advise against, and why." },
  { num: "03", title: "Fix the Landing", body: "Tracking, feeds, product templates and offers repaired before spend scales. Pouring traffic into a leaking store is the most expensive way to learn." },
  { num: "04", title: "Launch in Rounds", body: "Campaigns and creative released in structured tests with hypotheses written down, so results teach something either way." },
  { num: "05", title: "Scale What Proves Itself", body: "Budget follows evidence across channels, not last month's allocation. Winners get creative refreshes before fatigue, not after collapse." },
  { num: "06", title: "Report on Profit", body: "Revenue, margin contribution and repeat behaviour by channel and cohort, what shipped, what failed and what changes next month." },
];

const scopeGroups = [
  { title: "Acquisition", icon: "fa-solid fa-bullhorn", items: ["Meta and TikTok advertising", "Google Search and Shopping", "Feed management and cleanup", "Creative testing rounds"] },
  { title: "Organic", icon: "fa-solid fa-magnifying-glass", items: ["Collection and product SEO", "Guides and comparisons", "Digital PR where justified", "Search Console monitoring"] },
  { title: "Retention", icon: "fa-solid fa-envelope", items: ["Email flows and campaigns", "SMS where it earns its place", "Segmentation and list health", "Loyalty and subscription support"] },
  { title: "Conversion", icon: "fa-solid fa-flask", items: ["Landing and offer pages", "Product and cart tests", "Pricing and bundle experiments", "Analytics and tracking hygiene"] },
];

const whyUs = [
  { title: "Margin-aware targets", body: "We ask what a customer is worth before spending to acquire one. That single habit changes which campaigns live and which die.", icon: "fa-solid fa-piggy-bank" },
  { title: "No channel civil war", body: "Brand bidding, retargeting windows and email discounts set in one plan. Nobody here needs your other channel to look bad.", icon: "fa-solid fa-handshake" },
  { title: "Creative as a system", body: "Hooks, angles and formats produced in rounds and logged. Performance creative is a pipeline, not a photoshoot twice a year.", icon: "fa-solid fa-photo-film" },
  { title: "Store and marketing together", body: "The team that buys the traffic can fix the template it lands on. Conversion problems stop being somebody else's department.", icon: "fa-solid fa-store" },
  { title: "Honest attribution", body: "Platform dashboards flatter themselves. We triangulate with analytics, post-purchase signals and total revenue, and say what we cannot prove.", icon: "fa-solid fa-scale-balanced" },
  { title: "Learning you keep", body: "Test logs, creative results and audience insight documented in your accounts. If you leave, the knowledge leaves with you.", icon: "fa-solid fa-brain" },
];

const scenarios = [
  { label: "FITNESS · PAID-LED", title: "Strong product, creative fatigue, rising costs", situation: "A fitness brand whose winning ads are tiring, costs climbing, and every new campaign a variation of the same product shot. Email exists mostly for sales.", approach: "Build a creative pipeline around demonstrations and objections, structure tests properly, and turn email flows on so paid is not carrying repeat revenue alone.", img: "/images/ecommerce-ppc-fitness-gear.webp", imgW: 1920, imgH: 1280, alt: "Fitness gear, illustrating paid marketing for a Shopify brand" },
  { label: "BEAUTY · LOYAL LIST", title: "Customers who love the brand and hear from it rarely", situation: "A skincare store with genuine repeat purchase, thin flows, and prospecting spend doing work retention should do far more cheaply.", approach: "Rebuild flows and segmentation first, use the margin released to fund prospecting creative, and set targets from repeat value rather than first-order ROAS.", img: "/images/case-studies-sabaa-beauty.webp", imgW: 1920, imgH: 1280, alt: "Beauty products in a studio, illustrating retention-led marketing" },
  { label: "HOME · LARGE CATALOG", title: "Thousands of products, feed in a state", situation: "A broad home range where Shopping feeds carry missing attributes, SEO collections mirror the warehouse, and paid spend spreads thinly over everything.", approach: "Clean the feed, concentrate spend by margin and stock, rebuild demand-led collections, and let search and shopping data inform each other weekly.", img: "/images/case-kitchenary.webp", imgW: 1920, imgH: 1280, alt: "Kitchen products on shelves, illustrating catalog marketing" },
];

const engagements = [
  { title: "Marketing Audit", body: "A fixed-scope read of economics, channels and store, with a sequenced roadmap — useful even if your team runs it.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Channel and margin review", "Prioritised roadmap", "Walkthrough with your team"] },
  { title: "Growth Retainer", body: "The usual engagement: agreed channels run end to end, creative included, reported on profit monthly.", icon: "fa-solid fa-chart-line", items: ["One roadmap, one report", "Creative testing rounds", "Budget follows evidence"] },
  { title: "Full Store Management", body: "Marketing plus store operations when you want one team accountable for the whole P&L line.", icon: "fa-solid fa-layer-group", items: ["Shared targets throughout", "Store fixes included", "No supplier hand-offs"] },
];

const faqs = [
  { q: "Which channel should we start with?", a: "It depends on stage, margin and what already works. New brands usually need paid and creative to create demand; established stores often find email and search underworked and cheaper. The audit answers this from your numbers. Be wary of any agency whose answer is always the channel it sells." },
  { q: "What budget do we need?", a: "Enough to test properly in the channels chosen, which varies by price point and category. Too little spread across five channels teaches nothing; the same money concentrated can find a winner. We will tell you plainly if a budget cannot support the plan, rather than taking the fee and blaming the algorithm." },
  { q: "How do you set ROAS targets?", a: "From margin, returns, repeat rate and cash constraints, not from benchmarks. A store with strong repeat purchase can afford a first order that would sink a one-purchase brand. Targets are agreed with you and revisited as cohort data lands, because they are economics, not slogans." },
  { q: "Do you produce the creative?", a: "Yes — ad creative, short-form video direction, landing pages and email design are part of the work, produced in testing rounds. If you have strong in-house creative, we will brief and test it instead. What does not work is media buying starved of new creative, whoever makes it." },
  { q: "How fast will we see results?", a: "Paid tests teach within weeks; email flows usually show quickly once live; SEO compounds over months. Anyone promising a revenue figure by a date is guessing. We agree milestones and leading indicators at the start and report against them, including the tests that fail." },
  { q: "Will you work with our in-house team?", a: "Gladly. Common shapes are us running paid and creative while in-house owns brand and email, or us setting strategy and testing while your team executes. The roadmap names who owns what, so channels still add up to one plan." },
  { q: "What does a Shopify marketing agency cost?", a: "Channels, creative volume and how much store work is included decide it, so we quote after the audit. Our pricing page explains how engagements are scoped. Judge any fee against margin contribution, not against the cheapest freelancer quote." },
  { q: "How do you report performance?", a: "Monthly on revenue, margin contribution and repeat behaviour, with channel detail underneath and attribution limits stated. The report lists what shipped, what was tested, what failed and what changes next. A report containing only good news is marketing about marketing." },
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
      "@id": "https://dazzlecommerce.com/shopify-marketing-agency/#service",
      name: "Shopify Marketing",
      serviceType: "Shopify eCommerce marketing",
      url: "https://dazzlecommerce.com/shopify-marketing-agency/",
      description: "A Shopify marketing agency running paid, SEO, email and CRO as one plan, judged on profitable revenue rather than channel screenshots.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Shopify Marketing", item: "https://dazzlecommerce.com/shopify-marketing-agency/" },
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

export default function ShopifyMarketingAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero shmka-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bullhorn">Shopify Marketing Agency</Pill>
              <h1>Shopify Marketing Agency for Profitable Growth</h1>
              <p className="lead">Paid media, search, email and conversion run as one plan by people who can see your margins — so channels stop bidding against each other and start compounding, and reporting shows profit rather than applause.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row shmka-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a marketing review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-marketing-hero.webp" alt="Shopify marketing agency team planning campaigns around a table" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section shmka-page">
        <div className="container">
          <div className="shmka-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">One Plan, Not Five Suppliers</Pill>
              <h2 className="shmka-intro-h2">Shopify marketing that adds up</h2>
              <p className="shmka-intro-p">Most Shopify stores do not have a traffic problem so much as a coordination problem. The paid agency bids on brand terms SEO already wins. Email discounts products the ads just sold at full price. A landing page promises what the product template contradicts. Each supplier reports success in its own dashboard, and the bank account tells a quieter story. Our Shopify marketing agency work starts by putting every channel on one set of numbers: margin, repeat rate, stock and cash.</p>
              <p className="shmka-intro-p">From there the mix is chosen for your store rather than sold from a menu. A new brand with no list needs paid and creative before retention can matter. An established store with loyal customers may be leaving more in email and search than another dollar of prospecting will ever return. We will show you the reasoning, including the channels we think you should not buy yet, because an agency that recommends everything is recommending nothing.</p>
              <p className="shmka-intro-p">The specialists are real and in one team: our <Link href="/shopify-seo-agency/">Shopify SEO agency</Link> for organic demand, our <Link href="/klaviyo-agency/">Klaviyo agency</Link> team for email and SMS, designers from our <Link href="/shopify-web-design-agency/">Shopify web design agency</Link> for the pages traffic lands on, and the wider <Link href="/shopify-agency/">Shopify agency</Link> practice when the store itself needs work. One roadmap, one report, one argument about priorities instead of five.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/gdx-mkg.webp" alt="Marketer reviewing campaign performance for a Shopify store" width={1792} height={1344} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Shopify marketing spend leaks</h2>
          <p className="lead">The channels are usually running. It is the seams between them, and the numbers nobody agreed, that cost the money.</p>
          <div className="shmka-grid">
            {problems.map((it) => (
              <article className="shmka-card shmka-iconbox-card" key={it.title}>
                <span className="shmka-icon-tile shmka-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Shopify marketing services</h2>
          <p className="lead">Six workstreams, weighted to your stage and margins rather than sold as a fixed bundle.</p>
          <div className="shmka-serv-grid">
            {services.map((it) => (
              <article className="shmka-card shmka-serv-card" key={it.title}>
                <Image className="shmka-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="shmka-serv-head">
                  <span className="shmka-icon-tile shmka-tile-blue shmka-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="shmka-serv-close">Depth pages: <Link href="/shopify-seo-agency/">Shopify SEO agency</Link> for organic, <Link href="/klaviyo-agency/">Klaviyo agency</Link> for retention, <Link href="/conversion-rate-optimization/">conversion rate optimisation</Link> for testing, and <Link href="/google-shopping-agency/">Google Shopping agency</Link> for feeds and paid search. New to the platform? Start with <Link href="/shopify-migration-services/">Shopify migration services</Link>.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Shopify marketing engagement runs</h2>
          <p className="lead">Six stages, beginning with your economics rather than our channel list.</p>
          <div className="shmka-process-grid">
            {processSteps.map((it) => (
              <article className="shmka-card shmka-step-card" key={it.num}>
                <span className="shmka-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we run for your store</h2>
          <p className="lead">Concrete accounts, assets and rhythms, agreed in the roadmap.</p>
          <div className="shmka-scope-grid">
            {scopeGroups.map((g) => (
              <article className="shmka-card shmka-scope-card" key={g.title}>
                <div className="shmka-scope-head">
                  <span className="shmka-icon-tile shmka-tile-blue shmka-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why one Shopify marketing agency beats five suppliers</h2>
          <p className="lead">Because the interesting decisions live between channels, where single-channel suppliers cannot see.</p>
          <div className="shmka-why-grid">
            {whyUs.map((it) => (
              <article className="shmka-card shmka-iconbox-card" key={it.title}>
                <span className="shmka-icon-tile shmka-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="shmka-proof-grid">
            {scenarios.map((c) => (
              <article className="shmka-card shmka-case-card" key={c.title}>
                <Image className="shmka-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="shmka-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="shmka-case-label">THE SITUATION</h6>
                <p className="shmka-case-problem">{c.situation}</p>
                <h6 className="shmka-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="shmka-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="shmka-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">We scope to stage, channels and creative volume. No fee is quoted here because a number without your economics would be invented.</p>
          <div className="shmka-grid">
            {engagements.map((e) => (
              <article className="shmka-card shmka-iconbox-card" key={e.title}>
                <span className="shmka-icon-tile shmka-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="shmka-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the store</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section shmka-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Shopify marketing FAQs</h2>
          <p className="lead">Eight questions owners ask before handing marketing to an agency.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="shmka-faq-guide">Go deeper in <Link href="/shopify-seo-agency/">Shopify SEO</Link> and <Link href="/klaviyo-agency/">Klaviyo email</Link>, or see the wider <Link href="/services/">services</Link> list. General questions are on <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue shmka-page shmka-cta">
        <div className="container">
          <h2>Find out where your marketing money is leaking</h2>
          <p className="lead">Book a strategy call and we will look at your margins, channels and store together — then tell you plainly which channel deserves the next dollar, and which should stop getting it.</p>
          <div className="btn-row shmka-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
