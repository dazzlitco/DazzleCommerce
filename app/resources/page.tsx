import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Resources, Guides & Insights | Dazzle Commerce",
  description:
    "One library for everything we publish: ten insight articles, three runnable guides and six case studies, organised by discipline rather than by date.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Resources, Guides & Insights | Dazzle Commerce",
    description:
      "One library for everything we publish: ten insight articles, three runnable guides and six case studies, organised by discipline rather than by date.",
    modifiedTime: "2026-09-05T13:04:17-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Resources, Guides & Insights | Dazzle Commerce",
    description:
      "One library for everything we publish: ten insight articles, three runnable guides and six case studies, organised by discipline rather than by date.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="resx-head">
      <p className="resx-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="resx-lead">{lead}</p>
    </div>
  );
}

const heroStats = [
  { icon: "fa-chart-column", num: "10", label: "insight articles" },
  { icon: "fa-gauge-high", num: "12", label: "guides published" },
  { icon: "fa-arrow-up-right-dots", num: "6", label: "case studies" },
];

const heroChecks = [
  "No gated downloads, no email wall, no shortened versions",
  "Written by the team doing the work, not by a content agency",
  "Filed by discipline, platform, industry and market",
];

type LibCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  status: string;
  title: string;
  href?: string;
  body: string;
  browse?: string;
  checks?: string[];
};

const library: LibCard[] = [
  {
    img: "/images/resx-insights.webp",
    width: 1536,
    height: 1024,
    alt: "Writer making notes while drafting an eCommerce insight article",
    status: "Published · 10 articles",
    title: "Insights",
    href: "/blog/",
    body: "Articles that argue a position on operations, marketplaces, search, paid media, conversion, retention and AI discovery.",
    browse: "Browse insights",
  },
  {
    img: "/images/resx-guides.webp",
    width: 1536,
    height: 1024,
    alt: "Marking off a completed step on a written checklist with sticky notes",
    status: "Published · 12 guides, 2 comparisons",
    title: "Guides",
    href: "/guides/",
    body: "Nine chapter-length complete guides on growth, marketing, SEO, PPC, conversion, retention, marketplaces, international and Shopify, plus three short procedures with a defined output.",
    browse: "Browse guides",
  },
  {
    img: "/images/trk-team.webp",
    width: 1920,
    height: 1280,
    alt: "Team reviewing performance charts while presenting client results",
    status: "Published · 6 studies",
    title: "Case Studies",
    href: "/case-studies/",
    body: "What the work looked like in practice, with the constraint we found, what we changed and the numbers that moved.",
    browse: "Browse case studies",
  },
  {
    img: "/images/tli-checklists.webp",
    width: 1920,
    height: 1280,
    alt: "A written checklist on a clipboard beside a laptop during eCommerce planning",
    status: "Published · 9 checklists",
    title: "Checklists",
    href: "/resources/checklists/",
    body: "Working lists to run against a live store, where every check states the action and why it matters.",
    browse: "Browse checklists",
  },
  {
    img: "/images/tli-templates.webp",
    width: 1920,
    height: 1280,
    alt: "Workspace with folders and a laptop showing an eCommerce reporting template",
    status: "Published · 15 templates",
    title: "Templates",
    href: "/resources/templates/",
    body: "Real XLSX and DOCX files with working formulas, downloadable without an email address.",
    browse: "Browse templates",
  },
  {
    img: "/images/resx-glossary.webp",
    width: 1536,
    height: 1024,
    alt: "Turning the pages of a reference book at a desk",
    status: "Published · 104 terms",
    title: "Glossary",
    href: "/resources/glossary/",
    body: "An A to Z of eCommerce terms, with full pages on the metrics that carry a decision behind them.",
    browse: "Browse the glossary",
  },
  {
    img: "/images/tli-stats.webp",
    width: 1920,
    height: 1280,
    alt: "Printed performance charts and a laptop used to review eCommerce market data",
    status: "Published · 2 pages, 9 sources",
    title: "Statistics",
    href: "/resources/statistics/",
    body: "Sourced market data where every figure carries its publisher, year and sample, reviewed twice a year.",
    browse: "Browse statistics",
  },
  {
    img: "/images/tli-stats.webp",
    width: 1920,
    height: 1280,
    alt: "Printed performance charts and a laptop used to review eCommerce market data",
    status: "Published · 17 calculators",
    title: "Tools & Calculators",
    href: "/tools/",
    body: "Seventeen calculators covering Amazon FBA and Shopify profit, revenue, margin, discounts, order value, ROAS, TACoS, ROI, acquisition cost, lifetime value, conversion rate, cart abandonment and PPC budgets, each printing its own formula on the page and asking for no email.",
    checks: [
      "Break-even ROAS calculator",
      "Break-even ACoS calculator",
      "Cart abandonment recovery calculator",
    ],
  },
  {
    img: "/images/cmp-strategy.webp",
    width: 1600,
    height: 1067,
    alt: "Sticky notes on a whiteboard mapping tools and reports still in production",
    status: "In production",
    title: "Reports",
    body: "Benchmark reporting is still being built. Nothing is published yet, so nothing here is linked — this tile updates when the first report ships. The calculators that were once listed here are live and sit under Tools & Calculators above.",
    checks: [
      "Annual marketplace fee comparison",
      "Category conversion benchmarks",
      "Returns rate benchmarks by category",
    ],
  },
];

type PostCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  cat: string;
  title: string;
  href: string;
  body: string;
};

const latest: PostCard[] = [
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    cat: "Operations",
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    href: "/blog/why-roas-reports-hide-margin-problems/",
    body: "ROAS ignores returns, carriage and platform fees. How to rebuild the report around contribution margin.",
  },
  {
    img: "/images/how-we-work-hero.webp",
    width: 1920,
    height: 1280,
    alt: "eCommerce team discussing strategy and reporting around a meeting table",
    cat: "Operations",
    title: "When to Outsource eCommerce Management (and When Not To)",
    href: "/blog/when-to-outsource-ecommerce-management/",
    body: "When an in-house team is the right answer, when an agency is, and when neither will fix the problem.",
  },
  {
    img: "/images/resx-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    cat: "PPC & Paid Media",
    title: "Feed Optimisation Is the Highest-Leverage Work in Google Shopping",
    href: "/blog/feed-optimisation-google-shopping/",
    body: "Product feed quality decides more Shopping performance than bidding does. What to fix, in what order.",
  },
];

const featured: PostCard[] = [
  {
    img: "/images/mkg-hero.webp",
    width: 1792,
    height: 1120,
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    cat: "Complete guide · 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    body: "Eight chapters on naming the binding constraint, unit economics, what each channel is for, conversion, retention, creative and measurement.",
  },
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    cat: "Operations · 7 min",
    title: "eCommerce Growth Assessment: The 12-Point Framework",
    href: "/ecommerce-growth-assessment/",
    body: "Twelve points in sequence, each with a threshold. Output: one named constraint, ranked, with the evidence behind it.",
  },
  {
    img: "/images/gdx-mkt.webp",
    width: 1792,
    height: 1344,
    alt: "Warehouse team preparing marketplace orders for dispatch",
    cat: "Marketplaces · 8 min",
    title: "A Realistic Marketplace Launch Checklist",
    href: "/blog/marketplace-expansion-checklist/",
    body: "Five readiness gates with named owners, plus a ninety-day sequence. Output: a defensible go or no-go decision.",
  },
  {
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    cat: "Conversion · 8 min",
    title: "The Product Page Standard",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
    body: "Nine elements that move conversion and four that rarely do. Output: your top twenty pages scored against a written standard.",
  },
];

type CompCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  title: string;
  href: string;
  body: string;
};

const comparisons: CompCard[] = [
  {
    img: "/images/gdx-shopify.webp",
    width: 1792,
    height: 1344,
    alt: "Working on a laptop beside a cup of coffee",
    label: "Platforms",
    title: "Shopify vs WooCommerce",
    href: "/guides/comparisons/shopify-vs-woocommerce/",
    body: "Cost of ownership, maintenance, SEO control, checkout, apps, scale and what it costs to switch later.",
  },
  {
    img: "/images/gdx-amazon.webp",
    width: 1792,
    height: 1344,
    alt: "A warehouse of boxes and pallets",
    label: "Marketplaces",
    title: "Amazon vs Walmart Marketplace",
    href: "/guides/comparisons/amazon-vs-walmart-marketplace/",
    body: "Demand, fees, listing quality, advertising, fulfilment and the operational load each channel adds.",
  },
  {
    img: "/images/trk-report.webp",
    width: 1920,
    height: 1280,
    alt: "Comparing a printed report against a laptop",
    label: "Index",
    title: "All comparisons",
    href: "/guides/comparisons/",
    body: "The comparison index, including the platform and marketplace comparisons currently in production.",
  },
];

type CaseCard = {
  img: string;
  alt: string;
  title: string;
  href: string;
  tax: string;
};

const cases: CaseCard[] = [
  {
    img: "/images/case-kitchenary.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    title: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    tax: "Management · Shopify · Home & Furniture · USA",
  },
  {
    img: "/images/cs-lumen-hero.webp",
    alt: "Fashion studio with a clothing rack and styled garments",
    title: "Lumen Atelier",
    href: "/lumen-atelier-fashion-ppc-shopify-usa/",
    tax: "PPC · Shopify · Fashion · USA",
  },
  {
    img: "/images/cs-vac-hero.webp",
    alt: "Vacuum cleaner being used in a living room",
    title: "VAC Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    tax: "Marketplace · Amazon · Electronics · Europe",
  },
  {
    img: "/images/cs-nutriblend-hero.webp",
    alt: "Supplement capsules and powder arranged for product photography",
    title: "Nutriblend",
    href: "/nutriblend-supplements-retention-uk/",
    tax: "Retention · WooCommerce · Health & Wellness · UK",
  },
  {
    img: "/images/cs-sabaa-hero.webp",
    alt: "Luxury skincare products arranged for a beauty campaign",
    title: "Sabaa Beauty",
    href: "/sabaa-beauty-noon-seo-gcc/",
    tax: "SEO · Noon · Beauty · Gulf",
  },
  {
    img: "/images/cs-verdano-hero.webp",
    alt: "Packaged food products displayed on a retail shelf",
    title: "Verdano Foods",
    href: "/verdano-foods-bigcommerce-cro-australia/",
    tax: "CRO · BigCommerce · Food & Beverage · Australia",
  },
];

type TopicCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  href: string;
  body: string;
};

const topics: TopicCard[] = [
  {
    img: "/images/how-we-work-audit-figure.webp",
    width: 1920,
    height: 1280,
    alt: "Hands pointing at printed data charts while a team works through audit findings",
    title: "Operations",
    href: "/category/operations/",
    body: "Audits, reporting, margin and how the work is organised.",
  },
  {
    img: "/images/trk-packing.webp",
    width: 1920,
    height: 1280,
    alt: "Seller packing marketplace orders beside a laptop showing account performance",
    title: "Marketplaces",
    href: "/category/marketplaces/",
    body: "Account structure, catalogue health and second-channel launches.",
  },
  {
    img: "/images/tpd-reading.webp",
    width: 1920,
    height: 1280,
    alt: "Customer reviewing a product page on a laptop next to delivered parcels",
    title: "Conversion Optimization",
    href: "/category/cro/",
    body: "Product pages, checkout and the testing programme behind them.",
  },
  {
    img: "/images/resx-category.webp",
    width: 1536,
    height: 1024,
    alt: "Close-up of a search results page showing related searches and refinement terms",
    title: "eCommerce SEO",
    href: "/category/ecommerce-seo/",
    body: "Category architecture, demand mapping and technical foundations.",
  },
  {
    img: "/images/resx-ai.webp",
    width: 1536,
    height: 1024,
    alt: "Smartphone displaying an AI chat assistant resting on a book about artificial intelligence",
    title: "AI Search",
    href: "/category/ai-search/",
    body: "How assistants choose sources, and what that asks of a catalogue.",
  },
  {
    img: "/images/resx-cart.webp",
    width: 1536,
    height: 1024,
    alt: "Shopper pausing mid-purchase with a payment card and laptop at home",
    title: "Retention",
    href: "/category/retention/",
    body: "Lifecycle flows, cart recovery and repeat purchase economics.",
  },
  {
    img: "/images/gdx-feed.webp",
    width: 1408,
    height: 938,
    alt: "Workspace with a laptop, camera and product materials used to prepare catalogue data",
    title: "PPC & Paid Media",
    href: "/category/ppc-paid-media/",
    body: "Feeds, campaign structure and spending against contribution.",
  },
];

const editorial = [
  {
    icon: "fa-user-check",
    title: "Written by the people doing the work",
    body: "Every article comes from the team running the accounts. Nothing here is briefed out to a content agency or assembled from other people’s posts.",
  },
  {
    icon: "fa-chart-simple",
    title: "Numbers are labelled as ours",
    body: "Where we quote a figure it says plainly whether it reflects our engagements or a published source. We do not present the first as the second.",
  },
  {
    icon: "fa-scissors",
    title: "Nothing published to fill a calendar",
    body: "We publish when there is something worth saying. A short library of useful pages is worth more than a large one nobody finishes.",
  },
  {
    icon: "fa-arrows-rotate",
    title: "Updated when practice changes",
    body: "Every page carries an updated date and is revised when a platform, a fee or a measurement approach changes — not on a schedule.",
  },
];

const production = [
  {
    icon: "fa-calculator",
    title: "A/B test duration and confidence",
    body: "How long a test needs to run at your traffic before the result means anything.",
  },
  {
    icon: "fa-scale-balanced",
    title: "Contribution margin model",
    body: "A working spreadsheet structure for pricing to margin rather than shelf price across channels.",
  },
  {
    icon: "fa-receipt",
    title: "Marketplace fee comparison",
    body: "Referral, fulfilment and closing fees across the marketplaces we manage, updated annually.",
  },
  {
    icon: "fa-clipboard-list",
    title: "Lifecycle coverage map",
    body: "Which flows a store should have live at each stage of maturity, and the order to build them in.",
  },
];

const faqs: Faq[] = [
  {
    q: "What happened to the blog?",
    a: (
      <>
        Nothing — it is still there, at the same address. <Link href="/blog/">/blog/</Link> is
        now the Insights branch of this library rather than a separate hub, so the ten articles
        kept their URLs and the links to them still work. Resources is the parent index above it.
      </>
    ),
  },
  {
    q: "What is the difference between an insight and a guide?",
    a: "An insight argues a position; a guide gives you a procedure with a defined output. Guides are cross-listed under Insights, so you will find them in both places rather than having to guess which branch something is in.",
  },
  {
    q: "Is any of this gated?",
    a: "No. There is no download form, no email requirement and no shortened version. Every guide and article is published in full on the page.",
  },
  {
    q: "How do case studies relate to the rest?",
    a: (
      <>
        Case studies are filed on a four-axis taxonomy — service, platform, industry and market —
        so the same engagement appears on the relevant <Link href="/services/">service</Link>,{" "}
        <Link href="/platforms/">platform</Link>, <Link href="/industries/">industry</Link> and{" "}
        <Link href="/locations-we-serve/">location</Link> pages. The{" "}
        <Link href="/case-studies/">index</Link> lets you filter them directly.
      </>
    ),
  },
  {
    q: "When will the tools be available?",
    a: "When they are good enough to be useful without a caveat. We would rather ship a calculator that handles returns and carriage properly than one that produces a number you cannot act on. Nothing is linked until it exists.",
  },
  {
    q: "Can I republish or quote this material?",
    a: (
      <>
        Quote it freely with a link back. If you want to reproduce a guide in full — for an
        internal training deck, say — <Link href="/contact/">ask us</Link> and the answer is
        almost certainly yes.
      </>
    ),
  },
];

export default function ResourcesPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="resx-hero">
        <div className="container">
          <div className="resx-hero-row">
            <div className="resx-hero-text">
              <p className="resx-eyebrow">
                <i className="fa-solid fa-book-open" aria-hidden="true" />
                <span>Resources</span>
              </p>
              <h1>eCommerce Resources, Guides and Case Studies</h1>
              <p className="resx-hero-intro">
                Everything we publish, in one place. Insights argue a position, guides give you a
                procedure, and case studies show what happened when we ran it. All of it is free,
                none of it is gated, and it is organised by what you are trying to do rather than
                by the month it was written.
              </p>
              <ul className="resx-checks">
                {heroChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="resx-hero-btns">
                <Link href="/contact/" className="resx-btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Talk to our team
                </Link>
                <Link href="/pricing/" className="resx-btn-outline">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="resx-hero-img-col">
              <div className="resx-hero-img">
                <Image
                  src="/images/resx-hero.webp"
                  alt="eCommerce team planning a content and growth programme around a whiteboard"
                  width={1536}
                  height={1024}
                />
              </div>
              <div className="resx-stats">
                {heroStats.map((s) => (
                  <div className="resx-stat" key={s.label}>
                    <span className="resx-stat-icon">
                      <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                    </span>
                    <div className="resx-stat-text">
                      <h3 className="resx-stat-num">{s.num}</h3>
                      <p className="resx-stat-label">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* §2 The library */}
      <section className="section resx-page resx-library" id="resources-library">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The library" }}
            h2="Eight branches, one library"
            lead="We publish several kinds of thing. Knowing which one you want is usually the fastest way in."
          />
          <div className="resx-lib-grid">
            {library.map((c) => (
              <article className="resx-lib-card" key={c.title}>
                <Image src={c.img} alt={c.alt} width={c.width} height={c.height} />
                <h4>{c.status}</h4>
                <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
                <p>{c.body}</p>
                {c.browse && c.href ? (
                  <p className="resx-browse">
                    <Link href={c.href}>{c.browse}</Link>
                  </p>
                ) : null}
                {c.checks ? (
                  <ul className="resx-lib-checks">
                    {c.checks.map((item) => (
                      <li key={item}>
                        <i className="fa-solid fa-circle-check" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          <p className="resx-closing">
            Insights and Guides overlap deliberately: every guide is also filed as an insight, so
            nothing is hidden behind a category choice.
          </p>
        </div>
      </section>

      {/* §3 Latest insights */}
      <section className="section resx-page resx-latest" id="resources-latest">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-clock", text: "Newest first" }}
            h2="Latest insights"
            lead="The three most recent articles. The full index sits on the Insights page."
          />
          <div className="resx-post-grid">
            {latest.map((c) => (
              <article className="resx-post-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={c.width} height={c.height} />
                <h4>{c.cat}</h4>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="resx-read-blog">
            <Link href="/blog/" className="resx-btn-outline">
              Read the blog <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §4 Featured guides */}
      <section className="section resx-page resx-featured" id="resources-featured">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-hand-pointer", text: "Run these yourself" }}
            h2="Featured guides"
            lead="Nine complete guides and three short procedures, published in full so you can run them before speaking to anyone."
          />
          <div className="resx-feat-grid">
            {featured.map((c) => (
              <article className="resx-feat-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={c.width} height={c.height} />
                <h4>{c.cat}</h4>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="resx-closing">
            Nine complete guides are now published —{" "}
            <Link href="/guides/ecommerce-growth/">growth</Link>, marketing,{" "}
            <Link href="/guides/ecommerce-seo/">SEO</Link>,{" "}
            <Link href="/guides/ecommerce-ppc/">PPC</Link>,{" "}
            <Link href="/guides/ecommerce-cro/">conversion</Link>,{" "}
            <Link href="/guides/customer-retention/">retention</Link>,{" "}
            <Link href="/guides/marketplace-selling/">marketplaces</Link>,{" "}
            <Link href="/guides/international-expansion/">international</Link> and{" "}
            <Link href="/guides/shopify-seo/">Shopify SEO</Link> — alongside three short
            procedures. The <Link href="/guides/">Guides index</Link> has all twelve.
          </p>
        </div>
      </section>

      {/* §5 Comparisons */}
      <section className="section resx-page resx-comparisons" id="resources-comparisons">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Comparisons" }}
            h2="Comparison resources"
            lead="Head-to-head comparisons of the platforms and marketplaces we work in, for the moment when the question is which of two options to choose."
          />
          <div className="resx-comp-grid">
            {comparisons.map((c) => (
              <article className="resx-comp-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={c.width} height={c.height} />
                <div className="resx-comp-tagrow">
                  <p className="resx-comp-tag">{c.label}</p>
                </div>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
                <p className="resx-comp-link">
                  <Link href={c.href}>Read the comparison →</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §6 Case studies */}
      <section className="section resx-page resx-cases" id="resources-cases">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-chart-line", text: "Evidence" }}
            h2="Case studies"
            lead="Six engagements, each filed by service, platform, industry and market so you can find the one closest to your situation."
          />
          <div className="resx-case-grid">
            {cases.map((c) => (
              <article className="resx-case-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.tax}</p>
              </article>
            ))}
          </div>
          <p className="resx-closing">
            The <Link href="/case-studies/">case studies index</Link> lets you filter the same six
            by service, platform, industry and market.
          </p>
        </div>
      </section>

      {/* §7 Browse by topic */}
      <section className="section resx-page resx-topics" id="resources-topics">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-sitemap", text: "By discipline" }}
            h2="Browse by topic"
            lead="Seven topics, each an archive of everything we have published on it."
          />
          <div className="resx-topic-grid">
            {topics.map((c) => (
              <article className="resx-topic-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={c.width} height={c.height} />
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §8 Which should I read? */}
      <section className="section resx-page resx-which" id="resources-which">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-route", text: "Fastest route in" }}
            h2="Which should I read?"
            lead="If you know the situation you are in, this is the shortest path to the right page."
          />
          <div className="resx-table">
            <div className="resx-row resx-row-head">
              <div className="resx-cell resx-cell-a">
                <h4>Your situation</h4>
              </div>
              <div className="resx-cell resx-cell-b">
                <h4>Start here</h4>
              </div>
            </div>
            <div className="resx-row">
              <div className="resx-cell resx-cell-a">
                <h4>You are about to commit budget and are not sure where it should go</h4>
              </div>
              <div className="resx-cell resx-cell-b">
                <p>
                  Run the{" "}
                  <Link href="/ecommerce-growth-assessment/">12-point growth assessment</Link> and
                  name the constraint first
                </p>
              </div>
            </div>
            <div className="resx-row">
              <div className="resx-cell resx-cell-a">
                <h4>Your ROAS looks fine but the business does not feel profitable</h4>
              </div>
              <div className="resx-cell resx-cell-b">
                <p>
                  Read{" "}
                  <Link href="/blog/why-roas-reports-hide-margin-problems/">
                    Why your ROAS report is hiding a margin problem
                  </Link>
                </p>
              </div>
            </div>
            <div className="resx-row">
              <div className="resx-cell resx-cell-a">
                <h4>You are deciding between hiring and appointing an agency</h4>
              </div>
              <div className="resx-cell resx-cell-b">
                <p>
                  Read{" "}
                  <Link href="/blog/when-to-outsource-ecommerce-management/">
                    When to outsource eCommerce management
                  </Link>
                </p>
              </div>
            </div>
            <div className="resx-row">
              <div className="resx-cell resx-cell-a">
                <h4>You are planning a second marketplace</h4>
              </div>
              <div className="resx-cell resx-cell-b">
                <p>
                  Work through the{" "}
                  <Link href="/blog/marketplace-expansion-checklist/">
                    marketplace launch checklist
                  </Link>
                </p>
              </div>
            </div>
            <div className="resx-row">
              <div className="resx-cell resx-cell-a">
                <h4>Traffic is fine and conversion is not</h4>
              </div>
              <div className="resx-cell resx-cell-b">
                <p>
                  Score your pages against the{" "}
                  <Link href="/blog/nine-product-page-elements-that-move-conversion/">
                    product page standard
                  </Link>
                </p>
              </div>
            </div>
            <div className="resx-row">
              <div className="resx-cell resx-cell-a">
                <h4>You want to see the work rather than read about it</h4>
              </div>
              <div className="resx-cell resx-cell-b">
                <p>
                  Start with the <Link href="/case-studies/">case studies</Link> or the{" "}
                  <Link href="/portfolio/">portfolio</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* §9 Editorial standards */}
      <section className="section resx-page resx-editorial" id="resources-editorial">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-lightbulb", text: "Editorial standards" }}
            h2="How we decide what to publish"
            lead="Four rules that decide whether something goes on this site. They are why the library is small."
          />
          <div className="resx-icon-grid">
            {editorial.map((c) => (
              <article className="resx-icon-card" key={c.title}>
                <div className="resx-icon-head">
                  <span className="resx-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §10 Tools and reports in production */}
      <section className="section resx-page resx-production" id="resources-production">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Next" }}
            h2="Tools and reports in production"
            lead="Listed so the shape of the library is visible. None of these are published yet, so none of them are linked."
          />
          <div className="resx-icon-grid">
            {production.map((c) => (
              <article className="resx-icon-card" key={c.title}>
                <div className="resx-icon-head">
                  <span className="resx-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §11 FAQ */}
      <section className="section resx-page resx-faq" id="resources-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="About this library"
            lead="How it is organised, what it costs and what happened to the blog."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §12 Final CTA */}
      <section className="section final-cta-blue resx-page resx-cta" id="resources-cta">
        <div className="container">
          <div className="resx-head">
            <h2>Read first, then talk to us</h2>
            <p className="resx-lead">
              The most useful first conversation is one where you already know your constraint.
              Work through a guide, then bring us the sentence.
            </p>
            <div className="resx-cta-btns">
              <Link href="/contact/" className="resx-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a conversation
              </Link>
              <Link href="/guides/" className="resx-cta-btn-ghost">
                Start with the guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
