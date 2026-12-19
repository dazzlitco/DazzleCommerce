import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon PPC Management Agency | Dazzle Commerce",
  description: "Amazon PPC management by a PPC agency that watches margin: Sponsored Products, Brands and Display structured, pruned and reported honestly.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-ppc-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-ppc-agency/",
    siteName: "Dazzle Commerce",
    title: "Amazon PPC Management Agency | Dazzle Commerce",
    description: "Amazon PPC management by a PPC agency that watches margin: Sponsored Products, Brands and Display structured, pruned and reported honestly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon PPC Management Agency | Dazzle Commerce",
    description: "Amazon PPC management by a PPC agency that watches margin: Sponsored Products, Brands and Display structured, pruned and reported honestly.",
  },
};

const heroChecks = [
  "Campaigns structured by intent, not by whatever auto created",
  "Bids set from margin and conversion, reviewed on a cadence",
  "Reported on TACoS and total sales, with the waste shown too",
];

const problems = [
  { title: "One auto campaign for everything", body: "Hero products and dead stock sharing a budget, Amazon spending where clicks are easy rather than where margin is. Structure is not bureaucracy; it is budget control.", icon: "fa-solid fa-diagram-project" },
  { title: "Bids set once, in a different market", body: "Competitors, seasonality and your own conversion rate moved months ago. The bids did not, so you overpay for some terms and vanish from others.", icon: "fa-solid fa-gauge-high" },
  { title: "Search terms never harvested", body: "Converting terms left inside auto and broad campaigns at uncontrolled bids, while irrelevant terms keep spending because nobody reads the report.", icon: "fa-solid fa-wheat-awn" },
  { title: "Branded terms flattering the numbers", body: "Cheap brand clicks blended into the account ACoS, hiding what non-brand growth really costs and whether it is growing at all.", icon: "fa-solid fa-tag" },
  { title: "Advertising listings that do not convert", body: "Traffic bought to weak images, thin bullets and uncompetitive prices. The campaign gets blamed for a listing problem it merely exposed.", icon: "fa-solid fa-cart-shopping" },
  { title: "Stock-outs mid-campaign", body: "Momentum, ranking and learning thrown away because advertising and inventory were managed in different rooms. Relaunching costs more than pacing would have.", icon: "fa-solid fa-boxes-stacked" },
];

const services = [
  { title: "Campaign Architecture", body: "Campaigns rebuilt by product role and intent — brand defence, category conquest, competitor targeting, long-tail harvesting — with budgets that reflect margin and stock. A structure you can read is a structure you can control, and ours comes with the naming logic documented.", icon: "fa-solid fa-diagram-project", img: "/images/ecommerce-audit-paid.webp", imgW: 1920, imgH: 1280, alt: "Analytics dashboard on a laptop during an Amazon PPC account audit" },
  { title: "Sponsored Products Management", body: "The workhorse, run properly: search-term harvesting into exact campaigns, negatives pruned on a cadence, placement adjustments tested rather than guessed, and bids moved from conversion and margin data instead of Amazon's suggested range.", icon: "fa-solid fa-bullseye", img: "/images/tli-roas.webp", imgW: 1920, imgH: 1280, alt: "Return on ad spend charts reviewed for Sponsored Products campaigns" },
  { title: "Sponsored Brands & Video", body: "Headline, storefront and video ads that earn their premium placement: creative briefed from the objections listings cannot answer alone, landing on store pages built for the query, and judged on new-to-brand sales as well as ACoS.", icon: "fa-solid fa-clapperboard", img: "/images/ecommerce-creative-content-ad-banners.webp", imgW: 1920, imgH: 1280, alt: "Creative work in progress for Sponsored Brands advertising" },
  { title: "Sponsored Display & Retargeting", body: "Product-page and audience targeting used with restraint: defending your own detail pages, cross-selling the range and re-engaging viewers, with frequency and spend capped so display does not quietly eat the search budget.", icon: "fa-solid fa-rectangle-ad", img: "/images/usa-acq-paid.webp", imgW: 1920, imgH: 1280, alt: "Growth chart on a laptop for Amazon display and retargeting campaigns" },
  { title: "Launches & Rank Support", body: "New products launched with a plan: listing ready first, terms sequenced from winnable to ambitious, budgets paced to stock, and a clear point at which launch spend must justify itself or stop. Hope is not a launch strategy.", icon: "fa-solid fa-rocket", img: "/images/tli-fba.webp", imgW: 1920, imgH: 1280, alt: "Fulfilment warehouse aisle, illustrating stock-paced Amazon product launches" },
  { title: "Reporting & Margin Analysis", body: "Monthly reporting on total sales, TACoS, non-brand growth and product-level profitability, with the wasted spend we found and cut shown plainly. If advertising is subsidising a product that should be repriced or retired, the report will say so.", icon: "fa-solid fa-chart-line", img: "/images/tli-margin.webp", imgW: 1920, imgH: 1280, alt: "Calculator and margin workings for Amazon PPC profitability analysis" },
];

const processSteps = [
  { num: "01", title: "Account & Margin Audit", body: "Campaigns, search terms, listings, prices and margins reviewed together. You see where spend leaks and what each hero product can afford to pay for a sale." },
  { num: "02", title: "Targets You Agree", body: "ACoS and TACoS guardrails by product role — launch, growth, profit — agreed before we touch bids, so optimisation has a definition to optimise toward." },
  { num: "03", title: "Restructure", body: "Campaigns rebuilt by intent with clean budgets and negatives, existing winners preserved carefully rather than demolished for tidiness." },
  { num: "04", title: "Listing Fixes First", body: "The worst conversion leaks on advertised listings fixed with the SEO and creative team, because cheaper clicks to a weak listing are still wasted clicks." },
  { num: "05", title: "Weekly Optimisation", body: "Search terms harvested and pruned, bids and placements adjusted, budgets paced to stock and seasonality, tests logged so learning accumulates." },
  { num: "06", title: "Monthly Reporting", body: "Total sales, TACoS, non-brand growth and product profitability, with decisions needed from you — price, stock, range — named clearly." },
];

const scopeGroups = [
  { title: "Campaigns", icon: "fa-solid fa-bullseye", items: ["Sponsored Products", "Sponsored Brands and video", "Sponsored Display", "Brand and competitor targeting"] },
  { title: "Optimisation", icon: "fa-solid fa-sliders", items: ["Search-term harvesting", "Negatives and pruning", "Bid and placement testing", "Budget pacing to stock"] },
  { title: "Creative & Listings", icon: "fa-solid fa-pen-nib", items: ["Ad creative briefs", "Store landing pages", "Listing conversion fixes", "Launch readiness checks"] },
  { title: "Reporting", icon: "fa-solid fa-chart-line", items: ["ACoS and TACoS by role", "Non-brand growth", "Product-level margin", "Waste found and cut"] },
];

const whyUs = [
  { title: "Do they ask about margin?", body: "We start there. A target ACoS without product margin, fees and returns is a number pulled from a blog post, and it will misprice every bid that follows.", icon: "fa-solid fa-scale-balanced" },
  { title: "Who owns the listings?", body: "The same team. Advertising, SEO and creative share data and accountability, so a conversion problem gets fixed rather than bid around.", icon: "fa-solid fa-users-gear" },
  { title: "What does reporting hide?", body: "Ours separates brand from non-brand, shows TACoS and total sales, and lists waste cut. Blended ACoS is where mediocre management goes to look good.", icon: "fa-solid fa-magnifying-glass-chart" },
  { title: "Is it software with a logo?", body: "Tools help with bids and alerts; judgement decides structure, launches and when to stop spending. You get named people who know your catalogue, not a dashboard login.", icon: "fa-solid fa-user-gear" },
  { title: "Will they tell you to spend less?", body: "Yes, when the maths says so — on products that cannot afford the auction, terms that never convert, or accounts too small to need us yet.", icon: "fa-solid fa-handshake" },
  { title: "Can you leave cleanly?", body: "Campaigns are documented and built in your account, always. If we part ways, the structure and learning stay with you, as they should.", icon: "fa-solid fa-door-open" },
];

const scenarios = [
  { label: "ESTABLISHED BRAND · BLOATED ACCOUNT", title: "Years of campaigns, no one sure what works", situation: "Hundreds of campaigns built by successive hands, overlapping targets bidding against each other, and a blended ACoS that looks acceptable while non-brand growth has stalled.", approach: "Audit by product role, preserve proven winners, consolidate the overlap, separate brand reporting, and rebuild budgets around margin and stock rather than history.", img: "/images/tli-stats.webp", imgW: 1920, imgH: 1280, alt: "Printed performance reports and calculator during an Amazon PPC audit" },
  { label: "NEW PRODUCT · LAUNCH", title: "A launch that must not burn the quarter", situation: "A new hero product in a competitive category, limited first shipment, and pressure to bid on the biggest terms from day one.", approach: "Listing and creative ready first, terms sequenced from winnable upward, spend paced to stock, and agreed stop-loss points if conversion does not arrive.", img: "/images/ecommerce-ppc-fitness-gear.webp", imgW: 1920, imgH: 1280, alt: "Athlete gripping dumbbells, illustrating a competitive Amazon product launch" },
  { label: "THIN MARGINS · PROFIT FOCUS", title: "Sales growing, profit not following", situation: "A range where advertising drives revenue the business celebrates and margin it cannot find, with fees, returns and discounts never loaded into the targets.", approach: "Product-level profitability first, targets reset by role, unaffordable terms cut, and spend concentrated where the auction price and the margin can coexist.", img: "/images/mkg-hero.webp", imgW: 1792, imgH: 1120, alt: "Performance overview chart reviewed for profit-focused Amazon PPC" },
];

const engagements = [
  { title: "PPC Audit", body: "A fixed-scope account and margin audit with a prioritised fix list, if you want the diagnosis before handing over the console.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Leak and waste analysis", "Structure and target review", "Prioritised action plan"] },
  { title: "PPC Management Retainer", body: "The usual engagement: structure, weekly optimisation and monthly reporting, with listing fixes coordinated alongside.", icon: "fa-solid fa-arrows-rotate", items: ["Weekly optimisation cadence", "Margin-based targets", "Transparent monthly reporting"] },
  { title: "Inside Amazon Management", body: "Advertising run with SEO, creative and operations, so stock, price and listings move with the campaigns instead of against them.", icon: "fa-solid fa-layer-group", items: ["One accountable team", "Shared search-term data", "Launch and seasonal planning"] },
];

const faqs = [
  { q: "What ACoS should we be targeting?", a: "It depends on margin after Amazon fees, returns and discounts, and on the product's job: a launch can rationally run hotter than a mature profit line. We set guardrails by product role and watch TACoS — ad spend against total sales — so advertising is judged on whether the whole account grows profitably, not on one ratio." },
  { q: "How quickly will PPC management show results?", a: "Waste cuts usually show within the first weeks, because irrelevant terms and overlapping campaigns stop spending immediately. Growth takes longer: structure, listing fixes and term harvesting compound over a quarter. We will show both honestly in reporting rather than claiming the easy savings as strategy." },
  { q: "Do you use automation software?", a: "Tools assist with bid adjustments, alerts and data handling, because no human should refresh bids by hand across thousands of targets. Structure, targets, launches, creative and the decision to stop spending are human judgement. You will know the people running your account by name." },
  { q: "Should we advertise on our own brand terms?", a: "Usually some defence is cheap insurance, especially where competitors target your listings, but brand spend must be reported separately. Blended into the account it flatters ACoS and hides what non-brand growth costs. We cap it deliberately and judge growth on non-brand terms." },
  { q: "Can PPC fix a listing that is not selling?", a: "It can buy the listing traffic and data, which is useful, but if images, copy, price or reviews lose the comparison on the shelf, advertising mainly accelerates the lesson. That is why listing fixes sit inside our management rather than in another supplier's queue." },
  { q: "What budget do we need to start?", a: "Enough to gather data on your priority products without spreading it across the whole catalogue — which depends on category click costs and range size. We would rather concentrate a modest budget on hero products than thin a large one across everything. If the budget cannot support management fees as well, we will tell you." },
  { q: "Do you manage Sponsored Brands, Display and video too?", a: "Yes, where they earn their place. Sponsored Products usually carries the account; Brands and video suit considered purchases and storefront strategies; Display defends detail pages and retargets. Each is judged against the same margin guardrails, and none is run just because the console offers it." },
  { q: "What happens to our campaigns if we leave?", a: "They stay yours. Everything is built in your advertising account with documented naming and logic, and reporting history is yours to keep. An agency that holds an account hostage is telling you something about how it expects the relationship to go." },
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
      "@id": "https://dazzlecommerce.com/amazon-ppc-agency/#service",
      name: "Amazon PPC Management",
      serviceType: "Amazon pay-per-click advertising management",
      url: "https://dazzlecommerce.com/amazon-ppc-agency/",
      description: "Amazon PPC management by a PPC agency that watches margin: Sponsored Products, Brands and Display structured, pruned and reported honestly.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon PPC Management", item: "https://dazzlecommerce.com/amazon-ppc-agency/" },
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

export default function AmazonPpcAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amppc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bullseye">Amazon PPC Agency</Pill>
              <h1>Amazon PPC Management by an Agency That Watches the Margin</h1>
              <p className="lead">Sponsored Products, Brands and Display structured around what each product can afford to pay for a sale — harvested, pruned and reported against total account sales, not a flattering ACoS in isolation.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amppc-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get an Amazon PPC audit</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-ppc-hero.webp" alt="Advertising performance chart on a laptop during Amazon PPC management" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section amppc-page">
        <div className="container">
          <div className="amppc-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Paid Shelf Space</Pill>
              <h2 className="amppc-intro-h2">What a good Amazon PPC agency actually does</h2>
              <p className="amppc-intro-p">Search for the best Amazon PPC agency and you will mostly find agencies awarding the title to themselves. We would rather describe the work and let you judge. Amazon advertising is shelf space bought by auction: the same click can be a bargain on a high-margin hero product and a slow leak on a thin-margin variant, and the console will happily sell you both. Management is the discipline of knowing the difference — product by product, term by term — and structuring campaigns so budgets flow to the clicks that make money.</p>
              <p className="amppc-intro-p">Our <Link href="/amazon-agency/">Amazon agency</Link> team runs advertising alongside listings and operations for a reason. PPC cannot fix a listing that does not convert, a price the shelf rejects, or stock that runs out mid-campaign; it can only buy traffic to those problems faster. So <Link href="/amazon-seo-services/">Amazon SEO</Link> and <Link href="/amazon-listing-optimization/">listing optimisation</Link> are part of the same conversation, and search-term data from ads feeds the copy while stronger listings lower the cost of every click.</p>
              <p className="amppc-intro-p">If your account is small and simple, we will tell you that a tidy structure and a weekly hour may beat an agency fee. Where catalogues, competitors and budgets grow, the maths changes — and that is the point at which this page is written for you.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/tli-acos.webp" alt="Campaign dashboard on a laptop reviewed by an Amazon PPC agency" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Where Amazon ad spend usually leaks</h2>
          <p className="lead">The patterns we find when we open an account that feels busy but not profitable.</p>
          <div className="amppc-grid">
            {problems.map((it) => (
              <article className="amppc-card amppc-iconbox-card" key={it.title}>
                <span className="amppc-icon-tile amppc-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Amazon PPC management services</h2>
          <p className="lead">Six workstreams across Sponsored Products, Brands and Display, run as one account rather than three consoles.</p>
          <div className="amppc-serv-grid">
            {services.map((it) => (
              <article className="amppc-card amppc-serv-card" key={it.title}>
                <Image className="amppc-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="amppc-serv-head">
                  <span className="amppc-icon-tile amppc-tile-blue amppc-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="amppc-serv-close">Amazon rarely stands alone: the same discipline runs across <Link href="/ecommerce-ppc/">eCommerce PPC</Link> and a <Link href="/google-shopping-agency/">Google Shopping agency</Link> programme for your own store, so channels stop bidding against each other for your brand.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How Amazon PPC management runs with us</h2>
          <p className="lead">Six stages, then a weekly cadence that keeps the account honest.</p>
          <div className="amppc-process-grid">
            {processSteps.map((it) => (
              <article className="amppc-card amppc-step-card" key={it.num}>
                <span className="amppc-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What management covers</h2>
          <p className="lead">The console work, and the commercial judgement around it.</p>
          <div className="amppc-scope-grid">
            {scopeGroups.map((g) => (
              <article className="amppc-card amppc-scope-card" key={g.title}>
                <div className="amppc-scope-head">
                  <span className="amppc-icon-tile amppc-tile-blue amppc-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>How to judge an Amazon PPC agency — including us</h2>
          <p className="lead">If you are comparing agencies, these are the questions worth asking. Our answers are beside them.</p>
          <div className="amppc-why-grid">
            {whyUs.map((it) => (
              <article className="amppc-card amppc-iconbox-card" key={it.title}>
                <span className="amppc-icon-tile amppc-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Common account situations and our approach, without invented ACoS miracles.</p>
          <div className="amppc-proof-grid">
            {scenarios.map((c) => (
              <article className="amppc-card amppc-case-card" key={c.title}>
                <Image className="amppc-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="amppc-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="amppc-case-label">THE SITUATION</h6>
                <p className="amppc-case-problem">{c.situation}</p>
                <h6 className="amppc-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="amppc-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="amppc-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped by catalogue, marketplaces and spend complexity. We do not quote a percentage of spend here, because that rewards us for spending more of your money.</p>
          <div className="amppc-grid">
            {engagements.map((e) => (
              <article className="amppc-card amppc-iconbox-card" key={e.title}>
                <span className="amppc-icon-tile amppc-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amppc-serv-close">How fees are scoped is set out on our <Link href="/pricing/">pricing page</Link>. If the account is too small to justify management yet, <Link href="/contact/">ask us anyway</Link> — we will say so and point you at the tidy-up worth doing first.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section amppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon PPC FAQs</h2>
          <p className="lead">Eight questions sellers ask before handing over the ad console.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="amppc-faq-guide">The organic half of the shelf is covered by <Link href="/amazon-seo-services/">Amazon SEO services</Link>, and general questions live on <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue amppc-page amppc-cta">
        <div className="container">
          <h2>Find out what your Amazon ads are really buying</h2>
          <p className="lead">Book a strategy call and we will talk through the account structure, the margins behind the targets and where spend is most likely leaking — then tell you plainly whether management would pay for itself.</p>
          <div className="btn-row amppc-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
