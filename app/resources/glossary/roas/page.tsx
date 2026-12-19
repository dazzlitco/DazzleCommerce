import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "What Is ROAS? Formula, Example & Break-Even | Dazzle",
  description:
    "ROAS explained: the formula, a worked example, how to calculate break-even ROAS from your margin, and why a healthy ROAS can still lose money.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/glossary/roas/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/glossary/roas/",
    siteName: "Dazzle Commerce",
    title: "What Is ROAS? Formula, Example & Break-Even | Dazzle",
    description:
      "ROAS explained: the formula, a worked example, how to calculate break-even ROAS from your margin, and why a healthy ROAS can still lose money.",
    modifiedTime: "2026-09-11T11:51:43",
  },
  twitter: {
    card: "summary_large_image",
    title: "What Is ROAS? Formula, Example & Break-Even | Dazzle",
    description:
      "ROAS explained: the formula, a worked example, how to calculate break-even ROAS from your margin, and why a healthy ROAS can still lose money.",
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
    <div className="glroas-head">
      <p className="glroas-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="glroas-lead">{lead}</p>
    </div>
  );
}

const formulaCards = [
  {
    title: "Revenue from advertising",
    body: "Attributed revenue, which means the figure depends entirely on your attribution model. Last-click, data-driven and platform-reported figures will all give you a different answer from the same week of trading.",
  },
  {
    title: "Advertising cost",
    body: "Media spend at minimum. If you want the number to inform a decision rather than to report an activity, include agency fees, tools and creative production too.",
  },
  {
    title: "The result",
    body: "A ratio, not a margin and not a profit. A ROAS of 4 is excellent on a 60% contribution margin and loss-making on a 20% one.",
  },
];

const tableRows: [string, string, string][] = [
  ["Attributed revenue", "40,000", "40,000"],
  ["Ad spend", "10,000", "10,000"],
  ["ROAS", "4.0", "4.0"],
  ["Cost of goods (of revenue)", "45%", "68%"],
  ["Fulfilment and payment costs", "4,800", "6,400"],
  ["Returns", "2,000", "4,800"],
  ["Contribution after ad spend", "+5,200", "−8,400"],
  ["Verdict on the same ROAS", "Profitable", "Loss-making"],
];

const marginCards = [
  {
    title: "At 35% contribution margin",
    body: "Break-even ROAS is about 2.9. Below that, every additional pound of spend costs you money, however good the campaign looks in the platform.",
  },
  {
    title: "At 20% contribution margin",
    body: "Break-even ROAS is 5.0. A ROAS of 4 that another brand celebrates would be steadily losing you money.",
  },
  {
    title: "At 60% contribution margin",
    body: "Break-even ROAS is about 1.7, which is why high-margin categories can outbid everybody else and still profit.",
  },
];

const readingCards = [
  {
    icon: "fa-scale-unbalanced",
    title: "It ignores margin entirely",
    bullets: [
      "Two businesses with identical ROAS can have opposite outcomes",
      "A ROAS target set without a margin figure is arbitrary",
      "High-margin categories can sustain far lower ROAS",
      "Discounting lowers margin and therefore raises break-even ROAS",
    ],
  },
  {
    icon: "fa-copy",
    title: "Platform figures double-count",
    bullets: [
      "Each platform claims conversions the others also claim",
      "Summed platform revenue routinely exceeds actual revenue",
      "Blended ROAS, or MER, cannot double-count",
      "Use platform ROAS to optimise, blended ROAS to decide",
    ],
  },
  {
    icon: "fa-circle-question",
    title: "It says nothing about incrementality",
    bullets: [
      "Branded search shows excellent ROAS and often adds little",
      "Retargeting reaches people already likely to return",
      "The question is what would have happened without the ad",
      "Holdout tests answer this; attribution never will",
    ],
  },
  {
    icon: "fa-arrows-left-right",
    title: "It trades off against volume",
    bullets: [
      "Raising ROAS usually means spending less on broader audiences",
      "The highest-ROAS account is rarely the largest business",
      "Contribution in currency matters more than ROAS as a ratio",
      "Decide which you are optimising before you optimise",
    ],
  },
];

const mistakeCards = [
  {
    icon: "fa-plus",
    title: "Adding platform ROAS together",
    body: "Three platforms each reporting a 4.0 ROAS do not combine into a 4.0 blended ROAS. They are each claiming overlapping conversions, and the sum of their reported revenue frequently exceeds what the business actually took.",
  },
  {
    icon: "fa-bullseye",
    title: "Setting a target from an industry article",
    body: "A published ROAS benchmark averages businesses with different margins, price points and categories. Your break-even ROAS is a property of your own margin structure and takes two minutes to calculate.",
  },
  {
    icon: "fa-chart-simple",
    title: "Optimising ROAS instead of contribution",
    body: "The easiest way to raise ROAS is to spend only on branded search and retargeting. It produces a beautiful report and a shrinking business, because the spend that creates new demand is the spend that looks worst.",
  },
];

const termCards: { title: string; href: string | null; body: string }[] = [
  {
    title: "ACoS",
    href: "/resources/glossary/acos/",
    body: "The Amazon equivalent, expressed as a cost percentage rather than a revenue multiple. ACoS and ROAS are reciprocals of each other.",
  },
  {
    title: "MER",
    href: null,
    body: "Marketing efficiency ratio: total revenue divided by total marketing spend. The blended figure that cannot double-count across platforms.",
  },
  {
    title: "Contribution margin",
    href: null,
    body: "What remains from net revenue after goods, fulfilment and marketing. The number your break-even ROAS is calculated from.",
  },
  {
    title: "CAC",
    href: null,
    body: "Customer acquisition cost. ROAS per order, viewed from the cost side rather than the revenue side.",
  },
  {
    title: "Incrementality",
    href: null,
    body: "Whether advertising produced sales that would not otherwise have happened. The question ROAS cannot answer.",
  },
  {
    title: "Average order value",
    href: "/resources/glossary/average-order-value/",
    body: "Revenue per order. Raising it raises ROAS at constant spend, which is why it is the least painful lever available.",
  },
];

const faqs: Faq[] = [
  {
    q: "What is a good ROAS?",
    a: "There is no universal answer, and any article giving you one is averaging businesses that have nothing in common. A good ROAS is comfortably above your break-even ROAS, which is one divided by your contribution margin. At 35% contribution margin, break-even is about 2.9; at 20% it is 5.0.",
  },
  {
    q: "How do I calculate break-even ROAS?",
    a: "Divide one by your contribution margin expressed as a decimal. Contribution margin means net revenue after cost of goods, fulfilment, payment fees and returns — not gross margin, which produces a break-even figure that is too low and a target that quietly loses money.",
  },
  {
    q: "What is the difference between ROAS and ACoS?",
    a: (
      <>
        They are the same relationship inverted. ROAS is revenue divided by spend;{" "}
        <Link href="/resources/glossary/acos/">ACoS</Link> is spend divided by revenue, expressed
        as a percentage. A ROAS of 4 is an ACoS of 25%. Amazon uses ACoS; most other platforms use
        ROAS.
      </>
    ),
  },
  {
    q: "Why do my platform ROAS figures not match my actual revenue?",
    a: "Because each platform claims credit for conversions it can see, and several platforms can see the same conversion. Summed platform-reported revenue often exceeds what the business actually took. Blended ROAS, calculated from your real revenue and total spend, cannot have this problem.",
  },
  {
    q: "Should I include agency fees in ad spend?",
    a: "If you want the number to inform a decision, yes. Media spend alone understates what customer acquisition actually costs, sometimes by a third or more once agency, tooling and creative production are counted. Keep media-only ROAS for campaign optimisation.",
  },
  {
    q: "Is a very high ROAS always good?",
    a: "Not necessarily. Accounts with exceptional ROAS are often spending almost entirely on branded search and retargeting, which reaches people who were already going to buy. The report looks excellent and the business stops growing.",
  },
  {
    q: "How does discounting affect ROAS?",
    a: "It raises reported ROAS and lowers contribution margin at the same time, which also raises your break-even ROAS. A promotion can improve the ROAS number while making the campaign less profitable than it was before.",
  },
  {
    q: "Can you work out our break-even ROAS?",
    a: (
      <>
        Yes, and it is part of the <Link href="/ecommerce-audit/">free eCommerce audit</Link>. It
        requires your cost of goods, fulfilment costs and returns rate, and it usually takes
        longer to gather the numbers than to do the arithmetic.
      </>
    ),
  },
];

const relatedCards = [
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "INSIGHT",
    title: "Why ROAS reports hide margin problems",
    href: "/blog/why-roas-reports-hide-margin-problems/",
    body: "The full argument, with the arithmetic, on why a healthy ROAS can sit on top of an unprofitable channel.",
  },
  {
    img: "/images/tlm-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    label: "TEMPLATE",
    title: "eCommerce KPI Dashboard Template",
    href: "/resources/templates/ecommerce-kpi-dashboard-template/",
    body: "A workbook that calculates blended ROAS and contribution margin from eight figures a month.",
  },
  {
    img: "/images/tpm-acos.webp",
    width: 1920,
    height: 1200,
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    label: "DEFINITION",
    title: "ACoS",
    href: "/resources/glossary/acos/",
    body: "The Amazon equivalent, and how break-even ACoS is calculated from the same margin figure.",
  },
];

export default function GlossaryRoasPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="glroas-page glroas-hero" id="glroas-hero">
        <div className="container">
          <p className="glroas-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/resources/glossary/">Glossary</Link> &nbsp;›&nbsp;{" "}
            <span>ROAS</span>
          </p>
          <div className="glroas-hero-pills">
            <Link href="/resources/glossary/" className="glroas-hero-pill">
              Definition
            </Link>
            <Link href="/ecommerce-ppc/" className="glroas-hero-pill">
              Paid media
            </Link>
          </div>
          <h1>What Is ROAS? Return on Ad Spend Explained</h1>
          <div className="glroas-definition">
            <p className="glroas-definition-label">DEFINITION</p>
            <p className="glroas-definition-body">
              So what is ROAS? Return on ad spend is the revenue attributed to advertising divided
              by the cost of that advertising. It is expressed as a ratio or a multiple: a ROAS of
              4 means four units of attributed revenue for every one spent.
            </p>
          </div>
          <p className="glroas-hero-support">
            ROAS is the most quoted number in eCommerce advertising and one of the easiest to
            misread. It says nothing about margin, nothing about whether the sale would have
            happened anyway, and when it is summed across platforms it routinely claims more
            revenue than the business actually took.
          </p>
          <div className="glroas-hero-btns">
            <a href="#glroas-formula" className="glroas-btn">
              <i className="fa-solid fa-square-root-variable" aria-hidden="true" /> See the
              formula
            </a>
            <a href="#glroas-breakeven" className="glroas-btn-outline">
              Break-even ROAS <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="glroas-hero-img-col">
            <Image
              src="/images/tbr-roas.webp"
              width={1600}
              height={1000}
              alt="Hands working through margin calculations with charts and a calculator"
              priority
            />
            <p className="glroas-caption">
              ROAS becomes useful the moment you know what your break-even figure is.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Formula */}
      <section className="section glroas-page glroas-formula" id="glroas-formula">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The formula"
            h2="How to calculate ROAS"
            lead="How to calculate ROAS is one division — with three decisions hidden inside it."
          />
          <div className="glroas-formula-panel">
            <p className="glroas-formula-label">FORMULA</p>
            <h2>ROAS = Revenue from advertising ÷ Advertising cost</h2>
          </div>
          <div className="glroas-card-grid">
            {formulaCards.map((c) => (
              <article className="glroas-mini-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glroas-note">
            ROAS is sometimes written as a percentage. A ROAS of 4 and a ROAS of 400% are the same
            number.
          </p>
        </div>
      </section>

      {/* §3 Worked example */}
      <section className="section glroas-page glroas-example" id="glroas-example">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Worked example"
            h2="The same ROAS, two different outcomes"
            lead="Two channels, identical ROAS, and only one of them is making money. The difference is contribution margin."
          />
          <div className="glroas-table-wrap">
            <div className="glroas-table">
              <div className="glroas-table-row glroas-table-head">
                <p>Line</p>
                <p>Channel A</p>
                <p>Channel B</p>
              </div>
              {tableRows.map((r, i) => (
                <div
                  className={`glroas-table-row${i % 2 === 1 ? " glroas-table-alt" : ""}${
                    i === tableRows.length - 1 ? " glroas-table-last" : ""
                  }`}
                  key={r[0]}
                >
                  <p className="glroas-table-line">{r[0]}</p>
                  <p>{r[1]}</p>
                  <p>{r[2]}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="glroas-note glroas-note-lg">
            Illustrative figures chosen to make the arithmetic visible, not a benchmark. The point
            is that ROAS alone cannot distinguish these two channels.
          </p>
        </div>
      </section>

      {/* §4 Break-even */}
      <section className="section glroas-page glroas-breakeven" id="glroas-breakeven">
        <div className="container">
          <SectionHead
            icon="fa-chart-simple"
            eyebrow="The number that matters"
            h2="Break-even ROAS"
            lead="This is the figure to calculate before you set any ROAS target. It comes from your own margin, not from an industry article."
          />
          <div className="glroas-formula-panel">
            <p className="glroas-formula-label">FORMULA</p>
            <h2>Break-even ROAS = 1 ÷ Contribution margin</h2>
          </div>
          <div className="glroas-card-grid">
            {marginCards.map((c) => (
              <article className="glroas-mini-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glroas-note">
            Contribution margin here means after cost of goods, fulfilment, payment fees and
            returns — not gross margin. Using gross margin produces a break-even figure that is
            comfortably too low.
          </p>
        </div>
      </section>

      {/* §5 Reading it properly */}
      <section className="section glroas-page glroas-reading" id="glroas-why">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Reading it properly"
            h2="ROAS meaning: what it does and does not tell you"
            lead="The ROAS meaning most teams carry into a meeting is narrower than they think. Four things worth holding in mind every time the number is quoted."
          />
          <div className="glroas-reading-grid">
            {readingCards.map((c) => (
              <article className="glroas-icon-card glroas-reading-card" key={c.title}>
                <span className="glroas-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <ul className="glroas-checks glroas-checks-blue">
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
          <p className="glroas-note glroas-note-lg">
            The question is almost never what our ROAS is. It is whether the last pound spent
            produced more than a pound of contribution.
          </p>
        </div>
      </section>

      {/* §6 Common mistakes */}
      <section className="section glroas-page glroas-mistakes" id="glroas-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="Three ways ROAS gets misread"
            lead="Each of these appears in accounts we take over more often than not."
          />
          <div className="glroas-mistake-grid">
            {mistakeCards.map((c) => (
              <article className="glroas-icon-card glroas-mistake-card" key={c.title}>
                <span className="glroas-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glroas-note">
            Our article on{" "}
            <Link href="/blog/why-roas-reports-hide-margin-problems/">
              why ROAS reports hide margin problems
            </Link>{" "}
            works through all three with the arithmetic.
          </p>
        </div>
      </section>

      {/* §7 Related terms */}
      <section className="section glroas-page glroas-terms" id="glroas-terms">
        <div className="container">
          <SectionHead
            icon="fa-signs-post"
            eyebrow="Related terms"
            h2="Terms that travel with this one"
            lead="ROAS only makes sense alongside these."
          />
          <div className="glroas-term-grid">
            {termCards.map((c) => (
              <article className="glroas-term-card" key={c.title}>
                <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
                <p>{c.body}</p>
                {c.href ? (
                  <p className="glroas-card-link">
                    <Link href={c.href}>Full definition →</Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <div className="glroas-centre-btn">
            <Link href="/resources/glossary/" className="glroas-btn-outline">
              The full glossary <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section glroas-page glroas-faq" id="glroas-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="ROAS FAQs"
            lead="The questions we are asked most often about this number."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related resources */}
      <section className="section glroas-page glroas-related" id="glroas-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go once you have your own break-even figure."
          />
          <div className="glroas-related-grid">
            {relatedCards.map((c) => (
              <article className="glroas-related-card" key={c.title}>
                <Image src={c.img} width={c.width} height={c.height} alt={c.alt} />
                <h3 className="glroas-related-label">{c.label}</h3>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="glroas-centre-btn">
            <Link href="/guides/" className="glroas-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue glroas-page glroas-cta" id="glossary-roas-cta">
        <div className="container">
          <div className="glroas-head">
            <h2>Do you know your break-even ROAS?</h2>
            <p className="glroas-lead">
              Most brands we speak to do not, which means their targets were set by convention
              rather than by arithmetic. A free eCommerce audit calculates it from your own margin
              and tells you what your current spend is really returning.
            </p>
            <div className="glroas-cta-btns">
              <Link href="/ecommerce-audit/" className="glroas-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/ecommerce-ppc/" className="glroas-cta-btn-ghost">
                See our PPC services <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
