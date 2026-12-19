import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Guides & Playbooks | Dazzle Commerce",
  description:
    "Evergreen eCommerce guides published in full: nine complete guides on growth, marketing, SEO, PPC, CRO, retention, marketplaces and international.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Guides & Playbooks | Dazzle Commerce",
    description:
      "Evergreen eCommerce guides published in full: nine complete guides on growth, marketing, SEO, PPC, CRO, retention, marketplaces and international.",
    modifiedTime: "2026-09-05T13:03:18-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Guides & Playbooks | Dazzle Commerce",
    description:
      "Evergreen eCommerce guides published in full: nine complete guides on growth, marketing, SEO, PPC, CRO, retention, marketplaces and international.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="gdx-head">
      <p className="gdx-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="gdx-lead">{lead}</p>
    </div>
  );
}

const heroStats = [
  { icon: "fa-store", num: "9", label: "complete guides" },
  { icon: "fa-boxes-stacked", num: "3", label: "short guides" },
  { icon: "fa-envelope", num: "2", label: "comparisons" },
];

const heroChecks = [
  "Written as procedures, not opinion pieces",
  "Every threshold stated, so you know what clears and what does not",
  "Runnable in-house with a spreadsheet and admin access",
];

const featuredChecks = [
  "Naming the binding constraint: traffic, conversion, margin or repeat rate",
  "Contribution margin, break-even CAC and what each channel is genuinely for",
  "Conversion, retention, creative, and measurement that survives attribution loss",
  "37 minutes, eight chapters, nothing gated",
];

type GuideCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  cat: string;
  title: string;
  href: string;
  body: string;
  output: string;
  best: string;
};

const completeGuides: GuideCard[] = [
  {
    img: "/images/gdx-grw.webp",
    width: 1792,
    height: 1344,
    alt: "Laptop showing performance graphs beside stacked cardboard boxes in a small eCommerce office",
    cat: "Growth · 37 min",
    title: "eCommerce Growth Guide",
    href: "/guides/ecommerce-growth/",
    body: "The growth equation, what matters at each stage, order value, cash and inventory, forecasting, cadence and team.",
    output: "Output: one named lever for the quarter",
    best: "Best used before writing a growth plan",
  },
  {
    img: "/images/gdx-ecs.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    cat: "Organic search · 38 min",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    body: "Demand mapping, category architecture, faceted navigation, product content at scale and honest measurement.",
    output: "Output: a ranked list of pages that should exist",
    best: "Best used before commissioning any SEO work",
  },
  {
    img: "/images/gdx-epp.webp",
    width: 1792,
    height: 1344,
    alt: "Marketer reviewing an eCommerce paid advertising performance dashboard on a laptop",
    cat: "Paid media · 38 min",
    title: "eCommerce PPC & Paid Advertising Guide",
    href: "/guides/ecommerce-ppc/",
    body: "Profit maths, account architecture, Shopping feeds, paid social, retail media, budget pacing and measurement.",
    output: "Output: break-even, target and growth ROAS written down",
    best: "Best used before raising a media budget",
  },
  {
    img: "/images/gdx-crg.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost",
    cat: "Conversion · 37 min",
    title: "eCommerce Conversion Rate Optimization Guide",
    href: "/guides/ecommerce-cro/",
    body: "What a point of conversion is worth, where funnels leak, the four template fixes, and testing at realistic traffic.",
    output: "Output: a named leaking step and a sized test plan",
    best: "Best used before buying more traffic",
  },
  {
    img: "/images/gdx-ret.webp",
    width: 1792,
    height: 1344,
    alt: "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
    cat: "Retention · 38 min",
    title: "eCommerce Customer Retention & Email Marketing Guide",
    href: "/guides/customer-retention/",
    body: "Customer value, cohort measurement, segmentation, the five flows, cadence, deliverability and honest reporting.",
    output: "Output: cohort repeat rates and a flow build order",
    best: "Best used before increasing send frequency",
  },
  {
    img: "/images/gdx-mpg.webp",
    width: 1792,
    height: 1344,
    alt: "Team packing marketplace orders together in a small eCommerce fulfilment workspace",
    cat: "Marketplaces · 38 min",
    title: "Marketplace Selling & Growth Guide",
    href: "/guides/marketplace-selling/",
    body: "Channel fit, fees and margin, listing quality, ranking, retail media, operations and contribution reporting.",
    output: "Output: which products should be listed at all",
    best: "Best used before opening a channel",
  },
  {
    img: "/images/gdx-iex.webp",
    width: 2288,
    height: 1088,
    alt: "Container ship docked under port cranes, the physical reality behind cross-border eCommerce",
    cat: "International · 38 min",
    title: "International eCommerce Expansion Guide",
    href: "/guides/international-expansion/",
    body: "Readiness, market selection, landed cost and duty, operating model, hreflang, localisation and logistics.",
    output: "Output: a scored market shortlist and a landed cost model",
    best: "Best used before committing to a country",
  },
  {
    img: "/images/gdx-shopseo.webp",
    width: 1792,
    height: 1344,
    alt: "Store owner managing orders and product data for an online Shopify store",
    cat: "Platform · 32 min",
    title: "The Complete Guide to Shopify SEO",
    href: "/guides/shopify-seo/",
    body: "The platform-specific version: URL prefixes, collection pages, product duplication, theme performance and app markup.",
    output: "Output: a facet decision table for your store",
    best: "Best used if you are already on Shopify",
  },
  {
    img: "/images/gdx-feed.webp",
    width: 1408,
    height: 938,
    alt: "Workspace with a laptop, camera and product materials used to prepare catalogue data",
    cat: "Platform · 24 min",
    title: "The Complete Guide to Etsy SEO",
    href: "/guides/etsy-seo/",
    body: "How Etsy search really ranks: relevance, listing quality score, shipping price and service record — and the thirteen-tag budget.",
    output: "Output: a tag allocation table and a listing triage",
    best: "Best used if Etsy is a real channel for you",
  },
];

const shortGuides: GuideCard[] = [
  {
    img: "/images/tpd-audit.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    cat: "Operations · 7 min",
    title: "eCommerce Growth Assessment: The 12-Point Framework",
    href: "/ecommerce-growth-assessment/",
    body: "The diagnosis we run before touching a budget. Twelve points in sequence, each with a threshold.",
    output: "Output: one named constraint, ranked, with evidence",
    best: "Best used before committing new budget",
  },
  {
    img: "/images/gdx-mkt.webp",
    width: 1792,
    height: 1344,
    alt: "Warehouse team preparing marketplace orders for dispatch",
    cat: "Marketplaces · 8 min",
    title: "A Realistic Marketplace Launch Checklist",
    href: "/blog/marketplace-expansion-checklist/",
    body: "What has to be true before you open a second marketplace, from catalogue readiness to pricing policy.",
    output: "Output: a go or no-go decision with five owned gates",
    best: "Best used four to six weeks before launch",
  },
  {
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    cat: "Conversion · 8 min",
    title: "The Product Page Standard",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
    body: "Nine elements that reliably move conversion, four that rarely do, and a test for telling them apart.",
    output: "Output: your top 20 pages scored against a standard",
    best: "Best used before a redesign, not after one",
  },
];

type ComparisonCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  title: string;
  href: string;
  body: string;
  bullets: string[];
};

const comparisons: ComparisonCard[] = [
  {
    img: "/images/gdx-shopify.webp",
    width: 1792,
    height: 1344,
    alt: "Working on a laptop beside a cup of coffee",
    label: "Platforms",
    title: "Shopify vs WooCommerce",
    href: "/guides/comparisons/shopify-vs-woocommerce/",
    body: "Hosted guardrails or open-source control, compared across cost of ownership, SEO, checkout, apps, scale and the cost of leaving.",
    bullets: [
      "Eight dimensions, each with a named winner",
      "A weighted decision framework",
      "Routes on to the platform and service pages",
    ],
  },
  {
    img: "/images/gdx-amazon.webp",
    width: 1792,
    height: 1344,
    alt: "A warehouse of boxes and pallets",
    label: "Marketplaces",
    title: "Amazon vs Walmart Marketplace",
    href: "/guides/comparisons/amazon-vs-walmart-marketplace/",
    body: "Where the demand actually is, what each channel really costs, and what running one or both asks of your team.",
    bullets: [
      "Demand, fees, listings, advertising, fulfilment",
      "Sequencing advice for running both",
      "Written from live seller accounts",
    ],
  },
  {
    img: "/images/gdx-all.webp",
    width: 1792,
    height: 1344,
    alt: "Comparing a printed report against a laptop",
    label: "Index",
    title: "All comparisons",
    href: "/guides/comparisons/",
    body: "The full comparison index, including the platform and marketplace comparisons currently in production.",
    bullets: [
      "One consistent method across every pair",
      "Planned comparisons listed, not linked",
      "Updated when pricing or policy changes",
    ],
  },
];

type DiffRow = { cells: React.ReactNode[] };

const diffRows: DiffRow[] = [
  {
    cells: [
      "Argues a position",
      "Gives one procedure",
      "Covers a whole subject in chapters",
    ],
  },
  {
    cells: [
      "You finish understanding something differently",
      "You finish holding a document or a decision",
      "You return to it as a reference",
    ],
  },
  {
    cells: ["7–8 minutes", "7–8 minutes", "30 minutes or more"],
  },
  {
    cells: [
      "Read once, when the topic comes up",
      "Worked through, then repeated",
      "Read in order once, then used as an index",
    ],
  },
  {
    cells: [
      <>
        Filed under <Link href="/blog/">Insights</Link>
      </>,
      "Filed here and under Insights",
      "Filed here, with its own URL under /guides/",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Diagnose first",
    body: "Run the twelve-point audit and name the binding constraint in one sentence. Most teams discover the work they were about to commission is not the work that matters.",
  },
  {
    num: "02",
    title: "Fix conversion before buying more traffic",
    body: "If the constraint sits on the storefront, the product page standard is the cheapest revenue in the account, because releasing it does not require buying anything.",
  },
  {
    num: "03",
    title: "Then earn the traffic",
    body: "If the constraint is demand rather than conversion, the eCommerce SEO guide is the long version: demand mapping, category architecture and indexation control, in priority order, with a Shopify-specific companion if that is your platform.",
  },
  {
    num: "04",
    title: "Expand only once the base is stable",
    body: "A second marketplace multiplies operational load immediately and revenue eventually. The launch checklist exists to stop that happening before you are ready.",
  },
];

const inProduction = [
  {
    title: "The Complete Guide to Amazon Account Management",
    body: "Catalogue, content, advertising and account health as one chapter-length reference.",
  },
  {
    title: "The lifecycle coverage map",
    body: "Which flows a store should have live at each stage of maturity, and the order to build them in.",
  },
  {
    title: "A contribution margin model",
    body: "A working spreadsheet structure for pricing to margin rather than shelf price across channels.",
  },
  {
    title: "A page speed budget for eCommerce",
    body: "Setting and holding a performance budget on the templates that carry your revenue.",
  },
];

const elsewhere = [
  {
    title: "Resources hub",
    href: "/resources/",
    body: "The parent index: insights, guides, case studies and what is coming, in one place.",
  },
  {
    title: "Insights",
    href: "/blog/",
    body: "Ten articles on operations, marketplaces, SEO, paid media, conversion, retention and AI search.",
  },
  {
    title: "Case studies",
    href: "/case-studies/",
    body: "Six engagements with the constraint we found, the work we did and the numbers that moved.",
  },
  {
    title: "Portfolio",
    href: "/portfolio/",
    body: "Twelve engagements in brief, across Shopify, Amazon, Walmart and BigCommerce.",
  },
];

const faqs: Faq[] = [
  {
    q: "What is the difference between a complete guide and a short guide?",
    a: "A complete guide covers a whole subject in chapters and is written to be returned to — each of the nine complete guides runs to eight chapters and thirty minutes or more. A short guide is one procedure with one output, worked through in an afternoon. Both are published in full; the difference is scope, not how much we held back.",
  },
  {
    q: "Are these gated? Do I have to give you my email?",
    a: "No. Every guide is a complete, published page. There is no download form, no email wall and no shortened version. If a guide is useful you are welcome to print it, share it or hand it to your team.",
  },
  {
    q: "Can I run these without hiring an agency?",
    a: "Yes, and each guide says so explicitly. The audit guide includes a six-step version you can run with a spreadsheet and admin access. We would rather you ran it yourself and came to us with a named constraint than appointed anyone blind.",
  },
  {
    q: "How often are they updated?",
    a: "Each guide carries an updated date. We revise them when the underlying practice changes — a platform policy shift, a fee change, a measurement change — rather than on a content calendar.",
  },
  {
    q: "Can you run a guide with us rather than for us?",
    a: (
      <>
        Yes. Several clients start with a working session where we run the audit
        alongside their team so the framework stays in the building afterwards.{" "}
        <Link href="/contact/">Get in touch</Link> if that is the shape you want.
      </>
    ),
  },
  {
    q: "Can I republish or quote a guide?",
    a: (
      <>
        Quote it freely with a link back. If you want to reproduce one in full — for
        an internal training deck, say — <Link href="/contact/">ask us</Link> and the
        answer is almost certainly yes.
      </>
    ),
  },
];

function GuideCardEl({ card }: { card: GuideCard }) {
  return (
    <article className="gdx-card">
      <Image src={card.img} alt={card.alt} width={card.width} height={card.height} />
      <h4>{card.cat}</h4>
      <h3>
        <Link href={card.href}>{card.title}</Link>
      </h3>
      <p>{card.body}</p>
      <ul className="gdx-out">
        <li>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{card.output}</span>
        </li>
        <li>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{card.best}</span>
        </li>
      </ul>
    </article>
  );
}

export default function GuidesIndexPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="gdx-page gdx-hero" id="guides-hero">
        <div className="container">
          <div className="gdx-hero-row">
            <div className="gdx-hero-text">
              <p className="gdx-eyebrow">
                <i className="fa-solid fa-map" aria-hidden="true" />
                <span>Resources</span>
              </p>
              <h1>eCommerce Guides You Can Actually Run</h1>
              <p className="gdx-hero-intro">
                Three kinds of resource, all published in full. Complete guides are
                evergreen, chapter-length references on one subject. Short guides are
                single procedures with a defined output. Comparisons settle a choice
                between two options. Nothing is gated, there are no email walls, and
                everything is written by the team running the accounts.
              </p>
              <ul className="gdx-checks">
                {heroChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="gdx-hero-btns">
                <Link href="/contact/" className="gdx-btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Talk to
                  us about your constraint
                </Link>
                <Link href="/pricing/" className="gdx-btn-outline">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gdx-hero-img-col">
              <div className="gdx-hero-img">
                <Image
                  src="/images/gdx-hero.webp"
                  alt="Hand working through a written checklist in a notebook while planning eCommerce work"
                  width={1408}
                  height={938}
                />
              </div>
              <div className="gdx-stats">
                {heroStats.map((s) => (
                  <div className="gdx-stat" key={s.label}>
                    <span className="gdx-stat-icon">
                      <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                    </span>
                    <div className="gdx-stat-text">
                      <h3 className="gdx-stat-num">{s.num}</h3>
                      <p className="gdx-stat-label">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Featured guide */}
      <section className="section gdx-page gdx-featured" id="guides-featured">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-star", text: "Featured guide" }}
            h2="The Complete Guide to eCommerce Marketing"
            lead="Chapter-length, evergreen, and the reference we hand to anyone deciding where the next quarter of budget goes."
          />
          <div className="gdx-split">
            <div className="gdx-split-text">
              <p>
                Most marketing advice is a list of channels. This one starts with the
                constraint that is actually holding the store back, works out what you
                can afford to pay for a customer, and only then decides where the
                budget goes.
              </p>
              <ul className="gdx-featured-checks">
                {featuredChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="gdx-hero-btns">
                <Link href="/guides/ecommerce-marketing/" className="gdx-btn">
                  <i className="fa-solid fa-book-open" aria-hidden="true" /> Read the
                  guide
                </Link>
                <Link
                  href="/guides/ecommerce-marketing/#mkg-checklists"
                  className="gdx-btn-outline"
                >
                  Jump to the checklists{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gdx-split-img">
              <Image
                src="/images/gdx-mkg.webp"
                alt="eCommerce marketing team reviewing channel performance charts in a planning meeting"
                width={1792}
                height={1344}
              />
              <p className="gdx-caption">
                Chapter one is the question most marketing plans skip: which of four
                things is actually limiting the business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Complete guides */}
      <section className="section gdx-page gdx-complete" id="guides-complete">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-book-open", text: "Complete guides" }}
            h2="Nine more, published in full"
            lead="Alongside the marketing guide above, nine chapter-length references covering growth, organic search, paid media, conversion, retention, marketplaces, international expansion, Shopify and Etsy. Each runs to eight chapters with its own checklists and frameworks, and none of them is gated."
          />
          <div className="gdx-grid">
            {completeGuides.map((c) => (
              <GuideCardEl card={c} key={c.href} />
            ))}
          </div>
        </div>
      </section>

      {/* §4 Short guides */}
      <section className="section gdx-page gdx-short" id="guides-short">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-book-open", text: "Short guides" }}
            h2="One procedure, one output"
            lead="Each of these is a single procedure you can work through in an afternoon. They are cross-listed under Insights, so you will find them in both places."
          />
          <div className="gdx-grid">
            {shortGuides.map((c) => (
              <GuideCardEl card={c} key={c.href} />
            ))}
          </div>
        </div>
      </section>

      {/* §5 Comparisons */}
      <section className="section gdx-page gdx-comparisons" id="guides-comparisons">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Comparisons" }}
            h2="Comparison resources"
            lead="When the question is which of two options to choose, a comparison answers it faster than a guide does. Each one ends with a decision and a route to the page that follows."
          />
          <div className="gdx-grid">
            {comparisons.map((c) => (
              <article className="gdx-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={c.width} height={c.height} />
                <p className="gdx-comp-label">{c.label}</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
                <ul className="gdx-comp-bullets">
                  {c.bullets.map((b) => (
                    <li key={b}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="gdx-comp-link">
                  <Link href={c.href}>Read the comparison →</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §6 How this differs */}
      <section className="section gdx-page gdx-differs" id="guides-vs-insights">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "How this differs" }}
            h2="Insight, short guide, complete guide"
            lead="Three kinds of writing, distinguished by what you are meant to do with them rather than by length."
          />
          <div className="gdx-diff">
            <div className="gdx-diff-row gdx-diff-head">
              <div className="gdx-diff-cell">
                <p className="gdx-diff-head-cell">Insight article</p>
              </div>
              <div className="gdx-diff-cell">
                <p className="gdx-diff-head-cell">Short guide</p>
              </div>
              <div className="gdx-diff-cell">
                <p className="gdx-diff-head-cell">Complete guide</p>
              </div>
            </div>
            {diffRows.map((r, i) => (
              <div className="gdx-diff-row" key={i}>
                {r.cells.map((cell, j) => (
                  <div className="gdx-diff-cell" key={j}>
                    <p className={j === 0 ? "gdx-diff-first" : undefined}>{cell}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="gdx-diff-closing">
            All three are published in full. The distinction is editorial, not
            commercial — nothing is held back for a longer version.
          </p>
        </div>
      </section>

      {/* §7 Suggested order */}
      <section className="section gdx-page gdx-order" id="guides-order">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-calendar-days", text: "Suggested order" }}
            h2="How they fit together"
            lead="They are independent, but run in this order they answer four questions in the sequence a business usually needs them."
          />
          <div className="gdx-steps">
            {steps.map((s) => (
              <article className="gdx-step" key={s.num}>
                <h6 className="gdx-step-num">{s.num}</h6>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="gdx-closing">
            Each guide names the point at which you should stop and do something else
            instead.
          </p>
        </div>
      </section>

      {/* §8 In production */}
      <section className="section gdx-page gdx-production" id="guides-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-box-open", text: "In production" }}
            h2="Guides we are writing next"
            lead="Listed so you know what is coming. None of these are published yet, so none of them are linked."
          />
          <div className="gdx-prod-grid">
            {inProduction.map((p) => (
              <article className="gdx-prod" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §9 Elsewhere in Resources */}
      <section className="section gdx-page gdx-elsewhere" id="guides-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-signs-post", text: "Elsewhere in Resources" }}
            h2="Where to go next"
            lead="Guides are one of four branches. The rest of the library is here."
          />
          <div className="gdx-else-grid">
            {elsewhere.map((e) => (
              <article className="gdx-else" key={e.href}>
                <h3>
                  <Link href={e.href}>{e.title}</Link>
                </h3>
                <p>{e.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §10 FAQ */}
      <section className="section gdx-page gdx-faq" id="guides-faqs">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="About these guides"
            lead="Short answers on how they are written, what they cost and what they are not."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue gdx-page gdx-cta" id="guides-cta">
        <div className="container">
          <div className="gdx-head">
            <h2>Run a guide, then talk to us</h2>
            <p className="gdx-lead">
              The most useful first conversation is one where you already know your
              constraint. Work through a guide, then bring us the sentence.
            </p>
          </div>
          <div className="gdx-cta-btns">
            <Link href="/contact/" className="gdx-cta-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              conversation
            </Link>
            <Link
              href="/guides/ecommerce-marketing/"
              className="gdx-cta-btn-ghost"
            >
              Read the marketing guide{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
