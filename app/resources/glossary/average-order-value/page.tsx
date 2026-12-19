import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "What Is Average Order Value? Formula & Examples | Dazzle",
  description:
    "Average order value explained: the formula, a worked example, the three levers that move it, and why raising AOV can reduce profit if you pick the wrong one.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/glossary/average-order-value/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/glossary/average-order-value/",
    siteName: "Dazzle Commerce",
    title: "What Is Average Order Value? Formula & Examples | Dazzle",
    description:
      "Average order value explained: the formula, a worked example, the three levers that move it, and why raising AOV can reduce profit if you pick the wrong one.",
    modifiedTime: "2026-09-11T11:54:45-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "What Is Average Order Value? Formula & Examples | Dazzle",
    description:
      "Average order value explained: the formula, a worked example, the three levers that move it, and why raising AOV can reduce profit if you pick the wrong one.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

function SectionHead({
  icon,
  eyebrow,
  h2,
  lead,
}: {
  icon: string;
  eyebrow: string;
  h2: string;
  lead: string;
}) {
  return (
    <div className="glaov-head">
      <p className="glaov-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="glaov-lead">{lead}</p>
    </div>
  );
}

const formulaCards = [
  {
    title: "Which revenue",
    body: "Net of returns and discounts if you want the figure to inform a decision. Gross revenue AOV looks better and is less useful, particularly in categories with heavy returns.",
  },
  {
    title: "Which orders",
    body: "Completed orders over the same period as the revenue. Include or exclude cancellations consistently, because switching between the two makes a trend look like a result.",
  },
  {
    title: "Which period",
    body: "Long enough to smooth promotions. A month is usually right; a week during a sale tells you about the sale rather than about the business.",
  },
];

const tableRows: [string, string, string, string][] = [
  ["Sessions", "100,000", "100,000", "100,000"],
  ["Conversion rate", "2.0%", "2.1%", "1.9%"],
  ["Orders", "2,000", "2,100", "1,900"],
  ["Average order value", "60.00", "72.00", "74.00"],
  ["Revenue", "120,000", "151,200", "140,600"],
  ["Contribution margin", "34%", "26%", "35%"],
  ["Contribution", "40,800", "39,312", "49,210"],
  ["Verdict", "Baseline", "Worse, despite higher AOV", "Better, despite lower conversion"],
];

const leverCards = [
  {
    icon: "fa-truck-fast",
    title: "Free delivery threshold",
    bullets: [
      "Set it against real carriage cost, by weight and zone",
      "Show progress toward it in the basket",
      "Test it: too high costs conversion, too low costs margin",
      "Usually the single highest-leverage number in the store",
    ],
  },
  {
    icon: "fa-layer-group",
    title: "Bundles and multibuys",
    bullets: [
      "Bundle things genuinely used together, not stock you want gone",
      "Watch the discount depth, because it comes straight off margin",
      "Compare contribution, not revenue, before and after",
      "Works best where the second item has a high margin",
    ],
  },
  {
    icon: "fa-arrow-up-right-dots",
    title: "Product mix and pricing",
    bullets: [
      "Merchandise higher-value lines above entry products",
      "Introduce a genuinely premium option, which lifts the mid-tier",
      "Review entry price points that anchor the whole catalogue low",
      "Slowest lever, and the one that does not decay",
    ],
  },
  {
    icon: "fa-cart-plus",
    title: "Cross-sell placement",
    bullets: [
      "Relevant recommendations at the basket, not the product page",
      "Small add-ons convert better than second full-price items",
      "Irrelevant suggestions delay a decision already made",
      "Measure the effect on conversion, not just attachment rate",
    ],
  },
];

const contextChecks = [
  "Your own trend, month over month, net of returns",
  "New versus returning customers — usually a large gap",
  "By channel: paid social AOV is often below organic",
  "By device: mobile AOV is typically lower, which is worth knowing before you optimise",
  "By category, which tells you what to merchandise harder",
];

const mistakeCards = [
  {
    icon: "fa-tags",
    title: "Buying AOV with discount",
    body: "Bundle and multibuy offers raise order value and reduce margin simultaneously. If the discount is deeper than the extra contribution, revenue rises while contribution falls, which is the most common way this metric misleads.",
  },
  {
    icon: "fa-eye-slash",
    title: "Watching AOV without conversion",
    body: "Raising a free delivery threshold will always raise AOV, because it removes small orders. Whether that is good depends entirely on how many of those orders you lost, which AOV alone will never show you.",
  },
  {
    icon: "fa-globe",
    title: "Comparing against a published benchmark",
    body: "Category, price point, traffic mix and device split all move AOV more than any optimisation will. Your own segmented trend is a better comparison than any industry average.",
  },
];

const termCards: { title: string; href: string | null; body: string }[] = [
  {
    title: "Conversion rate",
    href: null,
    body: "Orders divided by sessions. The lever AOV most often trades against, which is why they should be read together.",
  },
  {
    title: "Revenue per session",
    href: null,
    body: "Revenue divided by sessions. Catches changes that raise AOV by losing orders, which AOV alone cannot.",
  },
  {
    title: "Free shipping threshold",
    href: null,
    body: "The order value above which delivery is free. Usually the highest-leverage single number for moving AOV.",
  },
  {
    title: "Contribution margin",
    href: null,
    body: "What remains after goods, fulfilment and marketing. Tells you whether a higher AOV was actually worth having.",
  },
  {
    title: "Customer lifetime value",
    href: null,
    body: "Total contribution across the relationship. A lower AOV with high repeat purchase can be worth more than the reverse.",
  },
  {
    title: "ROAS",
    href: "/resources/glossary/roas/",
    body: "Return on ad spend. Rises with AOV at constant spend, which makes AOV the least painful way to improve it.",
  },
];

const faqs: Faq[] = [
  {
    q: "How do I calculate average order value?",
    a: "Divide revenue by the number of orders over the same period. Use revenue net of returns and discounts if the figure is going to inform a decision, and keep the treatment of cancellations consistent between periods so a definition change does not look like a result.",
  },
  {
    q: "What is a good average order value?",
    a: "There is no useful universal figure, because AOV is mostly a property of what you sell and at what price. A store selling consumables and one selling furniture have nothing to compare. Your own trend, segmented by channel, device and customer type, is the comparison worth making.",
  },
  {
    q: "What is the fastest way to raise it?",
    a: "For most stores, reviewing the free delivery threshold against real carriage cost, and showing progress toward it in the basket. It requires no new products, no discounting and no development work, and it is frequently the number that has never been deliberately set.",
  },
  {
    q: "Does raising AOV always increase profit?",
    a: "No. Bundles and multibuys raise AOV by discounting, and if the discount exceeds the extra contribution the business makes less money on higher revenue. Always check contribution margin and revenue per session alongside AOV.",
  },
  {
    q: "Should I measure AOV gross or net of returns?",
    a: "Net, in any category where returns are material. In apparel especially, gross AOV describes money that partly came back, which then flows into every marketing calculation built on top of it.",
  },
  {
    q: "Why is my mobile AOV lower than desktop?",
    a: "It usually is, across most categories. Mobile carries more discovery and impulse behaviour, and considered high-value purchases more often complete on a larger screen. It is a reason to optimise for the journey rather than to conclude mobile is worth less.",
  },
  {
    q: "How does AOV relate to ROAS?",
    a: (
      <>
        Directly. At constant advertising spend and conversion rate, raising AOV raises{" "}
        <Link href="/resources/glossary/roas/">ROAS</Link> proportionally. It is usually easier to
        move than conversion rate and far cheaper than buying more traffic. Discounting moves it
        the other way, and rarely by as little as it looks — the{" "}
        <Link href="/tools/discount-profit-calculator/">discount and profit calculator</Link>{" "}
        prices that trade.
      </>
    ),
  },
  {
    q: "Can you help us raise ours?",
    a: (
      <>
        Yes. Threshold modelling, basket merchandising and bundle economics are part of{" "}
        <Link href="/conversion-rate-optimization/">conversion work</Link>, and the{" "}
        <Link href="/ecommerce-audit/">free audit</Link> includes a look at whether your delivery
        threshold is set anywhere near the right level.
      </>
    ),
  },
];

const relatedCards = [
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO Checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "Forty checks on product page, basket and checkout, including the basket work most AOV gains come from.",
  },
  {
    img: "/images/tlm-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    label: "TEMPLATE",
    title: "eCommerce KPI Dashboard Template",
    href: "/resources/templates/ecommerce-kpi-dashboard-template/",
    body: "A workbook that tracks AOV alongside contribution margin, so you can see the trade-off rather than one side of it.",
  },
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "DEFINITION",
    title: "ROAS",
    href: "/resources/glossary/roas/",
    body: "Why raising average order value is the least painful way to improve return on ad spend.",
  },
];

export default function GlossaryAverageOrderValuePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="glaov-page glaov-hero" id="glossary-aov-hero">
        <div className="container">
          <p className="glaov-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/resources/glossary/">Glossary</Link> &nbsp;›&nbsp;{" "}
            <span>Average Order Value</span>
          </p>
          <div className="glaov-hero-pills">
            <Link href="/resources/glossary/" className="glaov-hero-pill">
              Definition
            </Link>
            <Link href="/conversion-rate-optimization/" className="glaov-hero-pill">
              Conversion
            </Link>
          </div>
          <h1>What Is Average Order Value (AOV)?</h1>
          <div className="glaov-definition">
            <p className="glaov-definition-label">DEFINITION</p>
            <p className="glaov-definition-body">
              Average order value is total revenue divided by the number of orders over the same
              period. It is one of the three levers on eCommerce revenue, alongside traffic and
              conversion rate, and usually the cheapest of the three to move.
            </p>
          </div>
          <p className="glaov-hero-support">
            AOV is simple to calculate and easy to move in the wrong direction. Every common tactic
            for raising it — bundles, thresholds, upsells — trades against either conversion rate
            or margin, which means the number on its own cannot tell you whether the change was a
            good idea.
          </p>
          <div className="glaov-hero-btns">
            <a href="#glaov-formula" className="glaov-btn">
              <i className="fa-solid fa-square-root-variable" aria-hidden="true" /> See the
              formula
            </a>
            <a href="#glaov-levers" className="glaov-btn-outline">
              The three levers <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="glaov-hero-img-col">
            <Image
              src="/images/gls-aov.webp"
              width={1920}
              height={1280}
              alt="Calculator, glasses and folders on a desk used for order value calculations"
              priority
            />
            <p className="glaov-caption">
              Raising average order value is usually cheaper than buying more traffic — if margin
              holds.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Formula */}
      <section className="section glaov-page glaov-formula" id="glaov-formula">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The formula"
            h2="How average order value is calculated"
            lead="One division, and three decisions about what goes into it."
          />
          <div className="glaov-formula-panel">
            <p className="glaov-formula-label">FORMULA</p>
            <h2>AOV = Total revenue ÷ Number of orders</h2>
          </div>
          <div className="glaov-card-grid">
            {formulaCards.map((c) => (
              <article className="glaov-mini-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glaov-note">
            Segment it before acting on it. New and returning customers, and each acquisition
            channel, usually have materially different order values. Our{" "}
            <Link href="/tools/average-order-value-calculator/">
              average order value calculator
            </Link>{" "}
            does the arithmetic and prices what a lift would be worth at your margin.
          </p>
        </div>
      </section>

      {/* §3 Worked example */}
      <section className="section glaov-page glaov-worked" id="glossary-aov-worked">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Worked example"
            h2="When raising AOV makes you less money"
            lead="Two interventions, both of which raise average order value. Only one of them improves the business."
          />
          <div className="glaov-table-wrap">
            <div className="glaov-table">
              <div className="glaov-table-row glaov-table-head">
                <p>Line</p>
                <p>Baseline</p>
                <p>Bundle discount</p>
                <p>Higher free-ship threshold</p>
              </div>
              {tableRows.map((r, i) => (
                <div
                  className={`glaov-table-row${i % 2 === 1 ? " glaov-table-alt" : ""}${
                    i === tableRows.length - 1 ? " glaov-table-last" : ""
                  }`}
                  key={r[0]}
                >
                  <p className="glaov-table-line">{r[0]}</p>
                  <p>{r[1]}</p>
                  <p>{r[2]}</p>
                  <p>{r[3]}</p>
                </div>
              ))}
            </div>
            <p className="glaov-caption">
              Illustrative figures chosen so the trade-off is visible. The bundle raised AOV and
              revenue while discounting away more margin than it gained; the threshold lost
              conversions worth less than the carriage it saved.
            </p>
          </div>
        </div>
      </section>

      {/* §4 Levers */}
      <section className="section glaov-page glaov-levers" id="glaov-levers">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The three levers"
            h2="Ways to actually move it"
            lead="In rough order of how often they work without damaging something else."
          />
          <div className="glaov-levers-grid">
            {leverCards.map((c) => (
              <article className="glaov-icon-card glaov-levers-card" key={c.title}>
                <span className="glaov-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <ul className="glaov-checks glaov-checks-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="glaov-note glaov-note-lg">
            Every one of these trades against conversion or margin. Measure revenue per session and
            contribution alongside AOV, or you cannot tell a win from a shuffle.
          </p>
        </div>
      </section>

      {/* §5 Context */}
      <section className="section glaov-page glaov-context" id="glossary-aov-context">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Context"
            h2="A benchmark for AOV is almost always useless"
            lead="Published average order values combine businesses selling nine-pound consumables with businesses selling sofas. There is no meaningful comparison there."
          />
          <div className="glaov-context-row">
            <div className="glaov-context-text">
              <p className="glaov-context-body">
                The useful comparisons are internal: your own AOV over time, by channel, by device
                and by new versus returning customer. Those splits tell you something you can act
                on, and they are free to produce.
              </p>
              <ul className="glaov-checks glaov-checks-green">
                {contextChecks.map((t) => (
                  <li key={t}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="glaov-context-closing">
                If an external number is genuinely needed, use one from your own category and price
                band, and treat it as context rather than a target.
              </p>
            </div>
            <div className="glaov-context-img-col">
              <Image
                src="/images/usa-channel-store.webp"
                width={1920}
                height={1280}
                alt="Miniature shopping cart beside a laptop representing a direct-to-consumer online store"
              />
              <p className="glaov-caption">
                The basket is where most AOV work happens, and where most stores have never made a
                deliberate decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 Common mistakes */}
      <section className="section glaov-page glaov-mistakes" id="glossary-aov-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="Three ways AOV gets misused"
            lead="All three produce a rising chart and a flat bank balance."
          />
          <div className="glaov-mistake-grid">
            {mistakeCards.map((c) => (
              <article className="glaov-icon-card glaov-mistake-card" key={c.title}>
                <span className="glaov-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glaov-note">
            Watch revenue per session alongside AOV. It catches every change that raises order
            value by losing orders.
          </p>
        </div>
      </section>

      {/* §7 Related terms */}
      <section className="section glaov-page glaov-terms" id="glossary-aov-terms">
        <div className="container">
          <SectionHead
            icon="fa-signs-post"
            eyebrow="Related terms"
            h2="Terms that travel with this one"
            lead="AOV is one of three levers, and it interacts with all of these."
          />
          <div className="glaov-term-grid">
            {termCards.map((c) => (
              <article className="glaov-term-card" key={c.title}>
                <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
                <p>{c.body}</p>
                {c.href ? (
                  <p className="glaov-card-link">
                    <Link href={c.href}>Full definition →</Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <div className="glaov-centre-btn">
            <Link href="/resources/glossary/" className="glaov-btn-outline">
              The full glossary <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section glaov-page glaov-faq" id="glossary-aov-faq">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Average order value FAQs"
            lead="What people ask most often about the metric."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related resources */}
      <section className="section glaov-page glaov-related" id="glossary-aov-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go once you know which lever to pull."
          />
          <div className="glaov-related-grid">
            {relatedCards.map((c) => (
              <article className="glaov-related-card" key={c.title}>
                <Image src={c.img} width={c.width} height={c.height} alt={c.alt} />
                <h3 className="glaov-related-label">{c.label}</h3>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="glaov-centre-btn">
            <Link href="/guides/" className="glaov-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue glaov-page glaov-cta" id="glossary-aov-cta">
        <div className="container">
          <div className="glaov-head">
            <h2>When did you last review your delivery threshold?</h2>
            <p className="glaov-lead">
              For most stores it was set at launch and never checked against carriage cost. A free
              eCommerce audit models it properly, alongside the rest of the conversion and margin
              picture.
            </p>
            <div className="glaov-cta-btns">
              <Link href="/ecommerce-audit/" className="glaov-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/conversion-rate-optimization/" className="glaov-cta-btn-ghost">
                See our CRO services <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
