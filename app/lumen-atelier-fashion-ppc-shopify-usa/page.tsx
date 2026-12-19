import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Lumen Atelier Case Study | Shopify PPC, Fashion, USA",
  description:
    "How Lumen Atelier cut cost per acquisition by 31% and the return rate by 9 points by fixing creative supply: weekly production, margin-based bidding and fit guidance.",
  alternates: {
    canonical: "https://dazzlecommerce.com/lumen-atelier-fashion-ppc-shopify-usa/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Lumen Atelier Case Study | Shopify PPC, Fashion, USA",
    description:
      "How Lumen Atelier cut cost per acquisition by 31% and the return rate by 9 points by fixing creative supply: weekly production, margin-based bidding and fit guidance.",
    url: "https://dazzlecommerce.com/lumen-atelier-fashion-ppc-shopify-usa/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-11T10:36:22-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumen Atelier Case Study | Shopify PPC, Fashion, USA",
    description: "How Lumen Atelier cut cost per acquisition by 31% and the return rate by 9 points by fixing creative supply: weekly production, margin-based bidding and fit guidance.",
  },
};

const heroMeta: { label: string; links: { text: string; href: string }[] }[] = [
  {
    label: "SERVICE",
    links: [
      { text: "eCommerce PPC", href: "/ecommerce-ppc/" },
      { text: "Creative & Content", href: "/ecommerce-creative-content/" },
      { text: "CRO", href: "/conversion-rate-optimization/" },
      { text: "eCommerce Marketing", href: "/ecommerce-marketing/" },
    ],
  },
  {
    label: "PLATFORM",
    links: [{ text: "Shopify", href: "/shopify-agency/" }],
  },
  {
    label: "INDUSTRY",
    links: [{ text: "Fashion & Apparel", href: "/fashion-ecommerce-agency/" }],
  },
  {
    label: "MARKET",
    links: [{ text: "United States", href: "/ecommerce-agency-usa/" }],
  },
];

const snapshotStats = [
  { value: "-31%", label: "Cost per acquisition", caption: "Blended across paid search and social" },
  { value: "+24%", label: "New customer revenue", caption: "First-time buyers, not repeat" },
  { value: "-9pt", label: "Return rate", caption: "On the ranges driving most returns" },
  { value: "6 wks", label: "To payback", caption: "On the engagement fee" },
];

const clientBullets = [
  "Shopify storefront, direct to consumer only",
  "Four collections a year across roughly 120 active SKUs",
  "Paid social carrying the majority of new customer acquisition",
  "One seasonal shoot supplying a full quarter of advertising",
];

const challengeBullets = [
  "A creative library refreshed quarterly against a channel that consumes weekly",
  "Frequency climbing steadily on every core audience",
  "Reporting on gross revenue, with returns outside the numbers",
  "Budget flowing toward the ranges with the worst return rate",
];

const analysisBullets = [
  "Creative decaying predictably after eleven to fourteen days",
  "Roughly seventy per cent of spend running on assets past that window",
  "Return rates varying by more than twenty points between ranges",
  "The most profitable range receiving the least budget",
];

const strategyCards = [
  {
    icon: "fa-solid fa-camera",
    title: "Build a production rhythm, not a shoot",
    bullets: [
      "Creative output measured weekly rather than seasonally",
      "A repeatable format set instead of bespoke concepts",
      "Retirement rules so tired assets stop spending",
    ],
  },
  {
    icon: "fa-solid fa-calculator",
    title: "Optimise to margin after returns",
    bullets: [
      "Returns pulled into the performance reporting",
      "Budget re-weighted to profit rather than gross revenue",
      "Return rate treated as a campaign metric",
    ],
  },
  {
    icon: "fa-solid fa-ruler",
    title: "Reduce the returns at source",
    bullets: [
      "Fit guidance rebuilt on the product page",
      "Model measurements and garment detail made consistent",
      "Size confidence improved before the order, not after",
    ],
  },
];

const workCards = [
  {
    img: "/images/ecommerce-creative-content-hero.webp",
    alt: "Photographer setting up studio lighting for product photography",
    eyebrow: "CREATIVE",
    title: "Replaced the seasonal shoot with a weekly rhythm",
    href: "/ecommerce-creative-content/",
    body: "A defined format set — product-in-use, detail, styling, founder-led and user-generated — produced continuously rather than commissioned per season.",
    bullets: [
      "A repeatable format set replacing bespoke concepts",
      "Weekly production instead of one seasonal shoot",
      "Retirement rules applied at fourteen days",
    ],
  },
  {
    img: "/images/ecommerce-ppc-hero.webp",
    alt: "Advertising performance dashboard on a laptop",
    eyebrow: "PAID MEDIA",
    title: "Rebuilt bidding around margin after returns",
    href: "/ecommerce-ppc/",
    body: "Return rates fed back into the campaign structure, so budget followed contribution rather than the ranges that merely sold well before refunds.",
    bullets: [
      "Returns data fed into campaign reporting",
      "Budget re-weighted by range profitability",
      "Testing budget ring-fenced for new creative",
    ],
  },
  {
    img: "/images/conversion-rate-optimization-hero.webp",
    alt: "Online checkout screen showing payment details and cart",
    eyebrow: "CONVERSION",
    title: "Attacked returns on the product page",
    href: "/conversion-rate-optimization/",
    body: "Most returns were fit-related. Consistent measurements, model context and honest sizing guidance did more for margin than any bid change could.",
    bullets: [
      "Garment measurements standardised across the catalogue",
      "Model height and size stated on every product",
      "Fit guidance tested and iterated on the highest-return ranges",
    ],
  },
  {
    img: "/images/ecommerce-marketing-hero.webp",
    alt: "Marketing team reviewing strategy at a whiteboard",
    eyebrow: "MARKETING",
    title: "Aligned the calendar to the collections",
    href: "/ecommerce-marketing/",
    body: "Launch, sustain and clearance phases given their own creative and budget plans, so each collection was supported through its whole life rather than only at launch.",
    bullets: [
      "Launch, sustain and clearance planned per collection",
      "Organic and paid working from one content calendar",
      "Clearance planned before the season, not in reaction to it",
    ],
  },
];

const implSteps = [
  {
    weeks: "WEEKS 1-2",
    title: "Rebuild the numbers",
    body: "Returns pulled into performance reporting by range and by campaign. The account leaderboard changed before anything else did.",
  },
  {
    weeks: "WEEKS 3-5",
    title: "Stand up production",
    body: "Format set defined and the first four weeks of assets produced before any campaign change, so the new structure had something to run.",
  },
  {
    weeks: "WEEKS 6-9",
    title: "Restructure the media",
    body: "Campaigns rebuilt around margin tiers, with ring-fenced testing budget and automatic retirement of tired assets.",
  },
  {
    weeks: "WEEKS 10-12",
    title: "Fix returns at source",
    body: "Product page fit work rolled out on the highest-return ranges first, then extended across the catalogue.",
  },
];

const kpiRows = [
  { metric: "Cost per acquisition (net of returns)", before: "$68", after: "$47", change: "-31%" },
  { metric: "New customer revenue", before: "baseline", after: "+24%", change: "+24%" },
  { metric: "Return rate (highest ranges)", before: "38%", after: "29%", change: "-9pt" },
  { metric: "Creative assets live per month", before: "9", after: "34", change: "+278%" },
  { metric: "Average creative age in market", before: "46 days", after: "13 days", change: "-72%" },
  { metric: "Frequency on core audiences", before: "4.8", after: "2.6", change: "-46%" },
  { metric: "Contribution margin per order", before: "$21", after: "$34", change: "+62%" },
];

const beforeBullets = [
  "One seasonal shoot supplying a full quarter of advertising",
  "Roughly seventy per cent of spend on creative past its effective window",
  "Performance reported on gross revenue, returns excluded",
  "Budget flowing to the ranges with the worst return rate",
  "Sizing guidance inconsistent across the catalogue",
];

const afterBullets = [
  "A weekly production rhythm against a defined format set",
  "Automatic retirement of assets at fourteen days",
  "Performance reported net of returns, by range and campaign",
  "Budget re-weighted to contribution margin per order",
  "Standardised measurements and model context on every product",
];

const whySubs = [
  {
    title: "Creative became a supply line, not an event",
    body: "Assets decayed on a consistent curve: strong for eleven to fourteen days, then falling. One shoot per quarter meant the account spent most of its life running creative past the point where it worked. A weekly production rhythm kept assets inside their effective window.",
  },
  {
    title: "Budget followed margin after returns",
    body: "Reporting on gross revenue had been sending spend to the ranges with the highest return rate, because they looked like the best performers. Recalculating net of returns reordered the account and moved budget to a mid-price range nobody had prioritised.",
  },
  {
    title: "Returns were attacked at the source",
    body: "Most returns were fit-related, which is a product page problem rather than a logistics one. Consistent measurements, model context and honest sizing guidance did more for contribution margin than any bid adjustment could have.",
  },
];

const servicesUsed = [
  {
    icon: "fa-solid fa-rectangle-ad",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    body: "Campaign structure, bidding and budget allocation, rebuilt around margin after returns.",
  },
  {
    icon: "fa-solid fa-palette",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "The production rhythm that replaced the seasonal shoot — the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    body: "Fit guidance and product page work that cut returns at source rather than after the fact.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "A trading calendar covering each collection from launch through clearance.",
  },
];

const taxonomyGroups = [
  {
    title: "Platforms & marketplaces",
    desc: "Where the store and the listings actually live.",
    label: "PLATFORM",
    links: [{ text: "Shopify", href: "/shopify-agency/" }],
  },
  {
    title: "Industry",
    desc: "The category practice whose economics apply here.",
    label: "INDUSTRY",
    links: [{ text: "Fashion & Apparel", href: "/fashion-ecommerce-agency/" }],
  },
  {
    title: "Market",
    desc: "The geography this engagement was run for.",
    label: "MARKET",
    links: [{ text: "United States", href: "/ecommerce-agency-usa/" }],
  },
];

const relatedCards = [
  {
    img: "/images/cs-kit-hero.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    shares: "SHARES: SHOPIFY + USA",
    title: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    stat: "+38%",
    statLabel: "contribution margin",
  },
  {
    img: "/images/cs-sabaa-hero.webp",
    alt: "Luxury skincare products arranged for a beauty campaign",
    shares: "SHARES: CREATIVE & CONTENT",
    title: "Sabaa Beauty",
    href: "/sabaa-beauty-noon-seo-gcc/",
    stat: "+2.4x",
    statLabel: "organic revenue",
  },
  {
    img: "/images/cs-vac-hero.webp",
    alt: "Vacuum cleaner being used in a living room",
    shares: "SHARES: RETURNS WORK",
    title: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    stat: "-17%",
    statLabel: "return rate",
  },
];

export default function LumenAtelierCaseStudyPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section hero csl-page" id="cs-lum-hero">
        <div className="container">
          <div className="csl-hero-grid">
            <div className="csl-hero-text">
              <Pill icon="fa-solid fa-chart-line">Case study · Fashion &amp; Apparel</Pill>
              <h1>Lumen Atelier: when the paid account was fine and the creative was the constraint</h1>
              <p className="csl-hero-lead">
                A US apparel brand whose paid performance had been declining for three quarters. The account
                structure was competent, the bids were sensible, and none of that was the problem.
              </p>
              <div className="csl-hero-meta">
                {heroMeta.map((group) => (
                  <div className="csl-meta-group" key={group.label}>
                    <p className="csl-meta-label">
                      <strong>{group.label}</strong>
                    </p>
                    <div className="csl-meta-chips">
                      {group.links.map((link) => (
                        <span className="csl-meta-chip" key={link.href}>
                          <Link href={link.href}>{link.text}</Link>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="csl-hero-btns">
                <Link href="/contact/" className="btn">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
                </Link>
                <Link href="/case-studies/" className="btn btn-white">
                  All case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csl-hero-imgcol">
              <Image
                src="/images/cs-lumen-hero.webp"
                alt="Fashion studio with a clothing rack and styled garments"
                width={1920}
                height={1280}
                className="csl-hero-img"
                priority
              />
              <p className="csl-hero-caption">
                Lumen Atelier&rsquo;s seasonal range — four collections a year, and a creative pipeline
                built for one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Results snapshot */}
      <section className="section csl-page" id="cs-lum-snapshot">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results snapshot
            </Pill>
            <h2>What changed in two quarters</h2>
            <p className="csl-lead">
              The account structure barely moved. What changed was how much creative reached it, and what
              the bids were optimising toward.
            </p>
          </div>
          <div className="csl-stat-grid">
            {snapshotStats.map((s) => (
              <div className="csl-stat-card" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.caption}</p>
              </div>
            ))}
          </div>
          <p className="csl-close">
            Cost per acquisition here is net of returns. On a fashion account, a gross figure flatters
            every campaign that sells the wrong size.
          </p>
        </div>
      </section>

      {/* §3 About the client */}
      <section className="section section-soft csl-page" id="cs-lum-client">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-users" center>
              About the client
            </Pill>
            <h2>A seasonal apparel brand on Shopify</h2>
          </div>
          <div className="csl-split">
            <div className="csl-split-text">
              <p className="csl-split-body">
                Lumen Atelier sells womenswear direct to consumers across the United States, releasing four
                collections a year.
              </p>
              <p className="csl-split-body">
                Lumen Atelier had grown quickly on the strength of a distinctive design point of view and a
                founder with a genuine audience. Paid social did most of the acquisition work, and for two
                years it did it cheaply.
              </p>
              <p className="csl-split-body">
                The brand had scaled its product operation to four collections a year without scaling
                anything else. Creative was still produced the way it had been at launch: one shoot per
                season, a handful of assets, and whatever the founder posted organically.
              </p>
              <ul className="check-list check-list-blue csl-split-checks">
                {clientBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csl-split-img">
              <Image
                src="/images/cs-lum-client.webp"
                alt="Collection of dresses on hangers in a boutique"
                width={1920}
                height={1280}
                className="csl-split-img-el"
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 The challenge */}
      <section className="section csl-page" id="cs-lum-challenge">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The challenge
            </Pill>
            <h2>Performance decaying on a well-run account</h2>
            <p className="csl-lead">
              Three quarters of steady decline, and an account that looked fine under audit.
            </p>
          </div>
          <div className="csl-split">
            <div className="csl-split-img">
              <Image
                src="/images/cs-lum-challenge.webp"
                alt="Overhead view of a laptop showing paid media performance charts"
                width={1920}
                height={1280}
                className="csl-split-img-el"
              />
            </div>
            <div className="csl-split-text">
              <p className="csl-split-body">
                The agency before us had done sensible work. Campaign structure was clean, audiences were
                reasonable, bidding was appropriate. Performance had still fallen every quarter, and the
                obvious levers had all been pulled.
              </p>
              <p className="csl-split-body">
                Underneath that, returns were quietly making the numbers worse than they read. The brand
                reported on gross revenue, so campaigns selling the ranges with the highest return rate
                looked like the best performers — and got more budget for it.
              </p>
              <ul className="check-list csl-checks-orange csl-split-checks">
                {challengeBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* §5 Our analysis */}
      <section className="section section-soft csl-page" id="cs-lum-analysis">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our analysis
            </Pill>
            <h2>A creative supply problem, not a media problem</h2>
            <p className="csl-lead">The account was healthy. The thing feeding it was not.</p>
          </div>
          <div className="csl-split">
            <div className="csl-split-text">
              <p className="csl-split-body">
                Plotting performance against creative age made the pattern unmistakable. Every asset decayed
                on roughly the same curve: strong for eleven to fourteen days, then a steady fall. With one
                shoot per quarter, the account spent most of its life running assets past the point where
                they worked.
              </p>
              <p className="csl-split-body">
                Recalculating performance net of returns reordered the account completely. Two ranges that
                looked like the best performers on gross revenue were among the worst once returns were
                counted, and a mid-price range nobody had prioritised was the most profitable thing the
                brand sold.
              </p>
              <ul className="check-list check-list-blue csl-split-checks">
                {analysisBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="csl-split-img">
              <Image
                src="/images/cs-lum-analysis.webp"
                alt="Team collaborating on paid media analysis at a whiteboard"
                width={1920}
                height={1280}
                className="csl-split-img-el"
              />
            </div>
          </div>
          <p className="csl-close">
            No bid strategy recovers a channel that has run out of things to say.
          </p>
        </div>
      </section>

      {/* §6 Strategy */}
      <section className="section csl-page" id="cs-lum-strategy">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-lightbulb" center>
              Strategy
            </Pill>
            <h2>Feed the channel, then aim it properly</h2>
            <p className="csl-lead">Three commitments, in the order they had to happen.</p>
          </div>
          <div className="csl-strategy-grid">
            {strategyCards.map((card) => (
              <div className="csl-strategy-col" key={card.title}>
                <span className="csl-icon-tile-sm csl-tile-blue">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <ul className="check-list check-list-blue csl-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="csl-close">
            The creative fix raised volume. The returns fix is what made that volume worth having.
          </p>
        </div>
      </section>

      {/* §7 What we did */}
      <section className="section section-soft csl-page" id="cs-lum-work">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we did
            </Pill>
            <h2>The work, service by service</h2>
            <p className="csl-lead">Four service lines, one team, one shared plan.</p>
          </div>
          <div className="csl-work-grid">
            {workCards.map((card) => (
              <div className="csl-work-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csl-work-img"
                />
                <h4>{card.eyebrow}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
                <ul className="check-list check-list-blue csl-card-checks">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §8 Implementation */}
      <section className="section csl-page" id="cs-lum-execution">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Implementation
            </Pill>
            <h2>How it was sequenced</h2>
            <p className="csl-lead">
              Twelve weeks, ordered so creative supply was solved before the media plan depended on it.
            </p>
          </div>
          <div className="csl-impl-grid">
            {implSteps.map((step) => (
              <div className="csl-impl-card" key={step.title}>
                <p className="csl-weeks">{step.weeks}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <p className="csl-close">
            Building four weeks of creative before touching the campaigns felt slow. It is the reason the
            restructure did not stall in week seven.
          </p>
        </div>
      </section>

      {/* §9 Results */}
      <section className="section section-soft csl-page" id="cs-lum-kpis">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>The KPI breakdown</h2>
            <p className="csl-lead">Measured over 90 days, against the same period a year earlier.</p>
          </div>
          <div className="csl-kpi-table">
            <div className="csl-kpi-row csl-kpi-head">
              <h4>Metric</h4>
              <h4>Before</h4>
              <h4>After</h4>
              <h4>Change</h4>
            </div>
            {kpiRows.map((row) => (
              <div className="csl-kpi-row" key={row.metric}>
                <h4>{row.metric}</h4>
                <p>{row.before}</p>
                <p>{row.after}</p>
                <p className="csl-kpi-change">{row.change}</p>
              </div>
            ))}
          </div>
          <p className="csl-close">
            Creative volume is the input, not the result. It is listed here because it is the variable
            that moved everything else.
          </p>
        </div>
      </section>

      {/* §10 Supporting evidence */}
      <section className="section csl-page" id="cs-lum-evidence">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-headset" center>
              Supporting evidence
            </Pill>
            <h2>Before and after, side by side</h2>
            <p className="csl-lead">The operating changes behind the numbers above.</p>
          </div>
          <div className="csl-evidence-row">
            <div className="csl-evidence-cols">
              <div className="csl-evidence-card">
                <h3 className="csl-before">BEFORE</h3>
                {beforeBullets.map((b) => (
                  <p className="csl-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
              <div className="csl-evidence-card">
                <h3 className="csl-after">AFTER</h3>
                {afterBullets.map((b) => (
                  <p className="csl-dot-bullet" key={b}>
                    &bull;&nbsp;&nbsp;{b}
                  </p>
                ))}
              </div>
            </div>
            <div className="csl-evidence-imgcol">
              <Image
                src="/images/cs-lum-evidence.webp"
                alt="Minimalist knitwear photographed on hangers in a studio"
                width={1920}
                height={1280}
                className="csl-evidence-img"
              />
            </div>
          </div>
          <p className="csl-close">
            Nothing here required a bigger media budget. The same spend simply stopped running against
            assets the audience had already seen.
          </p>
        </div>
      </section>

      {/* §11 Why it worked */}
      <section className="section csl-page" id="cs-lum-why">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-award" center>
              Why it worked
            </Pill>
            <h2>Why the answer was not in the ad account</h2>
            <p className="csl-lead">
              The media was already well run. What changed was what fed it, and what it was pointed at.
            </p>
          </div>
          <div className="csl-why-grid">
            {whySubs.map((sub) => (
              <div className="csl-why-sub" key={sub.title}>
                <h3>{sub.title}</h3>
                <p>{sub.body}</p>
              </div>
            ))}
          </div>
          <div className="csl-wwnhw-callout">
            <p className="csl-wwnhw-label">WHAT WOULD NOT HAVE WORKED</p>
            <p>
              Another restructure of the account, which is where this normally goes. The previous agency
              had already built a clean structure with reasonable audiences and appropriate bidding, and
              performance still fell every quarter. No bid strategy recovers an asset that has aged out of
              its window, and no audience change fixes budget being pointed at the ranges customers send
              back.
            </p>
          </div>
        </div>
      </section>

      {/* §12 Testimonial */}
      <section className="section section-soft csl-page" id="cs-lum-testimonial">
        <div className="container">
          <div className="csl-quote-band">
            <span className="csl-quote-icon">
              <i className="fa-solid fa-quote-left" aria-hidden="true" />
            </span>
            <h2>
              Three agencies had told us the account needed restructuring. The account was fine. We were
              asking it to sell four collections a year with one shoot behind it.
            </h2>
            <p className="csl-quote-attr">
              <strong>Head of Growth</strong>
              <br />
              Lumen Atelier
            </p>
            <p className="csl-quote-link">
              <Link href="/testimonials/lumen-atelier-review/">
                Read Violet Hina&rsquo;s full review of this engagement
              </Link>{" "}
              — why they went looking for an agency, what they had already tried, and what they would
              change.
            </p>
          </div>
        </div>
      </section>

      {/* §13 Services used */}
      <section className="section csl-page" id="cs-lum-services">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Services used
            </Pill>
            <h2>The service lines behind this engagement</h2>
            <p className="csl-lead">
              Four of our nine service lines worked on this account, under a single plan and a single
              owner.
            </p>
          </div>
          <div className="csl-svc-grid">
            {servicesUsed.map((svc) => (
              <div className="csl-svc-card" key={svc.title}>
                <span className="csl-icon-tile-sm csl-tile-blue">
                  <i className={svc.icon} aria-hidden="true" />
                </span>
                <h3>
                  <Link href={svc.href}>{svc.title}</Link>
                </h3>
                <p>{svc.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §14 Classification */}
      <section className="section section-soft csl-page" id="cs-lum-taxonomy">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Classification
            </Pill>
            <h2>Platform, industry and market</h2>
            <p className="csl-lead">
              Every case study on this site is classified on four axes so you can find the one that
              matches your situation.
            </p>
          </div>
          <div className="csl-tax-grid">
            {taxonomyGroups.map((group) => (
              <div className="csl-tax-col" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <p className="csl-meta-label">
                  <strong>{group.label}</strong>
                </p>
                <div className="csl-meta-chips">
                  {group.links.map((link) => (
                    <span className="csl-meta-chip" key={link.href}>
                      <Link href={link.href}>{link.text}</Link>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="csl-close">
            This engagement is filed as{" "}
            <strong>PPC + Shopify + Fashion &amp; Apparel + USA</strong>. It appears on each of those
            four pages.
          </p>
        </div>
      </section>

      {/* §15 Related work */}
      <section className="section csl-page" id="cs-lum-related">
        <div className="container">
          <div className="csl-head">
            <Pill icon="fa-solid fa-signs-post" center>
              Related work
            </Pill>
            <h2>Other case studies worth reading</h2>
            <p className="csl-lead">Matched on shared services, platform or market.</p>
          </div>
          <div className="csl-related-grid">
            {relatedCards.map((card) => (
              <div className="csl-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="csl-related-img"
                />
                <h4>{card.shares}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>
                  <strong>{card.stat}</strong>&nbsp;{card.statLabel}
                </p>
              </div>
            ))}
          </div>
          <div className="csl-related-btns">
            <Link href="/case-studies/" className="btn">
              See all case studies <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link href="/portfolio/" className="btn btn-outline">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §16 Final CTA */}
      <section className="section final-cta-blue csl-page csl-cta">
        <div className="container">
          <div className="csl-head">
            <h2>Is your paid account underperforming, or under-supplied?</h2>
            <p className="csl-lead">
              On most apparel accounts we audit, the media is competent and the creative pipeline is the
              bottleneck. Tell us how often you produce, and we will tell you which one you have.
            </p>
          </div>
          <div className="csl-cta-btns">
            <Link href="/contact/" className="btn btn-light">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a growth call
            </Link>
            <Link href="/pricing/" className="btn">
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
