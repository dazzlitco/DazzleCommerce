import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free CRO testing template that sizes a test before you run it and judges the result with a real two-proportion z test. Working XLSX, no email required.";
const DOWNLOAD = "/downloads/dazzle-cro-testing-template.xlsx";

export const metadata: Metadata = {
  title: "CRO Testing Template: Sizing and Significance (XLSX)",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/templates/cro-testing-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/cro-testing-template/",
    siteName: "Dazzle Commerce",
    title: "CRO Testing Template: Sizing and Significance (XLSX)",
    description: DESC,
    modifiedTime: "2026-09-15T21:36:07",
  },
  twitter: {
    card: "summary_large_image",
    title: "CRO Testing Template: Sizing and Significance (XLSX)",
    description: DESC,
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
  lead?: string;
}) {
  return (
    <div className="tplcro-head">
      <p className="tplcro-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplcro-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplcro-checks ${green ? "tplcro-checks-green" : "tplcro-checks-blue"}`}>
      {items.map((c) => (
        <li key={c}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{c}</span>
        </li>
      ))}
    </ul>
  );
}

const heroMeta: [string, string][] = [
  ["FORMAT", "XLSX"],
  ["CONTAINS", "4 tabs"],
  ["LAST UPDATED", "September 2026"],
  ["LICENCE", "Free, unrestricted"],
];

const whyChecks = [
  "Required sample per variant, from your baseline and your MDE",
  "Estimated days, so you can commit to an end date in advance",
  "A real two-proportion z test, not a rule of thumb",
  "A verdict that outranks the p value when the test is too small",
  "A win rate counter, because a high one is a warning sign",
];

const whereCards = [
  {
    num: "01",
    label: "FIRST",
    title: "Fix what is already known",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "Forty-two checks across product page, basket and checkout. Most of what they find are known problems with known fixes, not hypotheses worth testing.",
    link: "CRO checklist →",
  },
  {
    num: "02",
    label: "SECOND",
    title: "Fix the product page properly",
    href: "/resources/checklists/product-page-optimization-checklist/",
    body: "The template where the decision is made, covering the buying decision, imagery, variants, reviews and search visibility.",
    link: "Product page checklist →",
  },
  {
    num: "03",
    label: "THIRD",
    title: "Then test what is genuinely uncertain",
    href: "/resources/templates/cro-testing-template/",
    body: "This log. For the questions where reasonable people disagree and the data is the only way to settle it.",
    link: "You are here →",
  },
  {
    num: "04",
    label: "WANT IT RUN",
    title: "Have us do it",
    href: "/conversion-rate-optimization/",
    body: "Research, hypotheses, build and analysis, with the sample size agreed before anything goes live.",
    link: "See CRO services →",
  },
];

const tabs = [
  {
    icon: "fa-book-open",
    title: "Read me",
    body: "Eight counters describing the health of the programme rather than the result of one test.",
    checks: [
      "Tests logged, running, won, lost and not conclusive",
      "Underpowered count, which should be the one you drive to zero",
      "Win rate, with a note on why a high one is a warning",
    ],
  },
  {
    icon: "fa-flask",
    title: "Tests",
    body: "Twenty rows and twenty-two columns, eight of which calculate. The hypothesis column asks for if, then and because.",
    checks: [
      "Sample per variant and estimated days, before you start",
      "Conversion rates, relative uplift, z score and p value",
      "A verdict that reads Underpowered when the sample was not reached",
      "A decision column for what you actually did, including not shipping a winner",
    ],
  },
  {
    icon: "fa-list-check",
    title: "Backlog",
    body: "Twenty-five idea rows with a priority score, so the next test is chosen rather than remembered.",
    checks: [
      "Evidence column, without which an idea gets no score",
      "Expected effect times confidence, divided by effort",
      "The same arithmetic as our audit workbook, so they sit side by side",
    ],
  },
  {
    icon: "fa-compass",
    title: "Method",
    body: "What every calculated column is, and the four things the sheet cannot protect you from.",
    checks: [
      "Peeking, and why it inflates false positives",
      "Multiple metrics, and why you name the primary one first",
      "Whole business weeks, and novelty effects on repeat traffic",
    ],
  },
];

const tableRows: [string, string, string][] = [
  [
    "Sample per variant",
    "16 × p × (1−p) ÷ absolute effect squared",
    "The standard rule of thumb for 95 per cent confidence and 80 per cent power. Approximate, and close enough to plan with.",
  ],
  [
    "Estimated days",
    "Sample per variant ÷ daily visitors per variant",
    "Round up to whole business weeks. A test ending on a Wednesday has weighted your week wrongly.",
  ],
  ["CR A and CR B", "Conversions ÷ visitors, per variant", "Entered from the testing tool, not estimated."],
  [
    "Relative uplift",
    "(CR B − CR A) ÷ CR A",
    "The number everybody quotes. Meaningless without the p value beside it.",
  ],
  [
    "z score",
    "Two-proportion z test using the pooled rate",
    "Real arithmetic. It assumes independent visitors and a single metric.",
  ],
  [
    "p value",
    "Two-sided, from the z score",
    "The chance of a difference this large if there were no real difference. Below 0.05 is the usual line.",
  ],
  [
    "Verdict",
    "Underpowered, Winner, Loser or Not conclusive",
    "Underpowered outranks everything. Below the sample size, a p value is not evidence yet.",
  ],
  [
    "Priority, on the backlog",
    "(expected effect × confidence) ÷ effort",
    "So the next test is chosen on merit rather than on whoever asked most recently.",
  ],
];

const steps = [
  {
    num: "01",
    title: "Start on the Backlog tab, not the Tests tab",
    body: "Ideas arrive constantly and most are preferences. The evidence column is the filter: an idea with nothing in it gets no priority score and should never outrank something observed in analytics or in support tickets.",
  },
  {
    num: "02",
    title: "Write the hypothesis as if, then, because",
    body: "If we change X, then Y will move, because Z. The because is the part that makes a losing test useful, since it tells you which belief was wrong rather than just that the variant lost.",
  },
  {
    num: "03",
    title: "Enter the baseline and the MDE, and read the sample size",
    body: "Measure the baseline over a full business cycle. Then look honestly at the required sample. If it needs four months of traffic, this is not a test — it is a decision somebody has to make on judgement.",
  },
  {
    num: "04",
    title: "Commit to the end date before you launch",
    body: "Round the estimated days up to whole business weeks and write the date in the sheet. This is the single change that most improves a testing programme, and it costs nothing.",
  },
  {
    num: "05",
    title: "Do not look until you get there",
    body: "Checking daily and stopping when it looks significant is the fastest way to a portfolio of wins that do not replicate. The Method tab explains why in one paragraph.",
  },
  {
    num: "06",
    title: "Record the decision, including the ones against the data",
    body: "Sometimes you ship a losing variant for a commercial reason, or decline a winner because it breaks something else. Write that down. It is the most useful column in the sheet a year later.",
  },
];

const mistakes = [
  {
    icon: "fa-eye",
    title: "Peeking and stopping early",
    body: "Checking daily and stopping when it looks good inflates false positives badly. The result is a set of wins that do not replicate and nobody can explain.",
  },
  {
    icon: "fa-circle-check",
    title: "Testing what is already known",
    body: "Hiding the delivery cost is not a hypothesis, it is a fault. Test the things where reasonable people disagree; fix the things the checklists already found.",
  },
  {
    icon: "fa-chart-column",
    title: "Judging on six metrics",
    body: "Test one change against enough metrics and one will come out significant by chance. Name the primary metric before the test starts.",
  },
  {
    icon: "fa-bullseye",
    title: "Setting an MDE nobody can reach",
    body: "A 2 per cent relative lift on a 3 per cent conversion rate needs traffic most stores do not have. The sheet will tell you, and the honest response is to test something bigger.",
  },
  {
    icon: "fa-calendar-days",
    title: "Running part-weeks",
    body: "Weekday and weekend shoppers differ. A five-day test has quietly weighted one of them out of your data.",
  },
  {
    icon: "fa-trophy",
    title: "Celebrating a high win rate",
    body: "One in five to one in three is healthy. Much above that and something is wrong with how tests are being called, not with how good the ideas are.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Tests, Backlog, Method"],
  ["FORMULAS", "193, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "How does it calculate sample size?",
    a: "Sixteen times p times one minus p, divided by the absolute effect squared. It is the standard rule of thumb for 95 per cent confidence and 80 per cent power, and the sixteen comes from twice the square of 1.96 plus 0.84. It is an approximation, it is stated as one on the Method tab, and it is close enough to plan a test with.",
  },
  {
    q: "Is the significance calculation real?",
    a: "Yes. It is a two-proportion z test using the pooled conversion rate, with a two-sided p value from NORMSDIST. Nothing is approximated there. It assumes independent visitors and one metric, which is the same assumption your testing tool makes.",
  },
  {
    q: "Why does a significant result sometimes read Underpowered?",
    a: "Because you stopped before the sample size was reached. A p value below 0.05 on half the required traffic is exactly the pattern that produces wins which do not replicate, so the verdict column refuses to call it. The first example row in the file is this case.",
  },
  {
    q: "What is a good win rate?",
    a: "One in five to one in three. If you are winning more than half your tests, the most likely explanation is that tests are being stopped when they look good rather than when they are finished.",
  },
  {
    q: "Does this replace a testing tool?",
    a: "No. It cannot split traffic or render variants. It does the thinking either side of the tool: what to test, how big the test needs to be, and whether the number at the end means anything.",
  },
  {
    q: "Should I test on low traffic?",
    a: (
      <>
        Mostly no. Below roughly a thousand conversions a month, nearly every test you can
        afford to run will come out inconclusive. Work through the{" "}
        <Link href="/resources/checklists/ecommerce-cro-checklist/">CRO checklist</Link> and
        the{" "}
        <Link href="/resources/checklists/product-page-optimization-checklist/">
          product page checklist
        </Link>{" "}
        instead, and test later.
      </>
    ),
  },
  {
    q: "Does it work in Google Sheets?",
    a: "Yes. NORMSDIST, SQRT, COUNTIF and COUNTA all behave identically in Sheets and Excel. Upload the XLSX to Drive and open it with Sheets.",
  },
  {
    q: "Can I use it commercially?",
    a: "Yes, with no attribution required. Rename it, restyle it, use it with clients.",
  },
];

const related = [
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "The work to do before you buy a testing tool: product page, basket and checkout, forty-two checks.",
  },
  {
    img: "/images/crg-browse.webp",
    width: 1536,
    height: 1024,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    label: "CHECKLIST",
    title: "Product page optimization checklist",
    href: "/resources/checklists/product-page-optimization-checklist/",
    body: "Where most of the known problems are, and where most test ideas come from once it is clean.",
  },
  {
    img: "/images/how-we-work-audit-figure.webp",
    width: 1920,
    height: 1280,
    alt: "Hands pointing at printed data charts while a team works through audit findings",
    label: "TEMPLATE",
    title: "eCommerce audit template",
    href: "/resources/templates/ecommerce-audit-template/",
    body: "Where audit findings go. Its priority arithmetic matches the backlog tab here, so the two work together.",
  },
];

export default function CroTestingTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplcro-page tplcro-hero" id="tplcro-hero">
        <div className="container">
          <p className="tplcro-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>CRO Testing Template</span>
          </p>
          <div className="tplcro-hero-pills">
            <Link href="/resources/templates/" className="tplcro-hero-pill">
              Template
            </Link>
            <Link href="/conversion-rate-optimization/" className="tplcro-hero-pill">
              Conversion
            </Link>
          </div>
          <h1>CRO Testing Template</h1>
          <p className="tplcro-hero-intro">
            Testing programmes fail in two arithmetic ways: tests that were never large
            enough to detect anything, and tests called as winners because somebody looked
            on a good day. Both are solvable with a spreadsheet, and both are solved before
            the test starts rather than after it finishes.
          </p>
          <div className="tplcro-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplcro-meta-cell" key={label}>
                <p className="tplcro-meta-label">{label}</p>
                <p className="tplcro-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplcro-hero-btns">
            <a href={DOWNLOAD} className="tplcro-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplcro-contents" className="tplcro-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplcro-hero-media">
            <Image
              src="/images/ecommerce-audit-ux.webp"
              width={1920}
              height={1280}
              alt="Shopper using a store on a laptop while a merchandiser reviews the experience"
              priority
            />
            <p className="tplcro-caption">
              A high win rate is usually bad news. It normally means tests are stopped when
              they look good.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplcro-page tplcro-section tplcro-pale" id="tplcro-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Most test results are not results"
            lead="They are observations taken before the test had enough traffic to say anything."
          />
          <div className="tplcro-why-row">
            <div className="tplcro-why-media">
              <Image
                src="/images/crg-test.webp"
                width={1536}
                height={1024}
                alt="Two specialists reviewing a conversion chart on a whiteboard"
              />
              <p className="tplcro-caption">
                Deciding the sample size in advance is the only defence against deciding the
                result in hindsight.
              </p>
            </div>
            <div className="tplcro-why-text">
              <p className="tplcro-body">
                The arithmetic is unforgiving. Detecting a 10 per cent relative lift on a 6
                per cent conversion rate needs roughly twenty-four thousand visitors per
                variant. Most stores run that test for a fortnight, reach twelve thousand,
                see a p value under 0.05 on a good week, and ship it. The change then does
                nothing, and the programme slowly loses the confidence of whoever funds it.
              </p>
              <p className="tplcro-body">
                So this sheet does two things a test log usually does not. It tells you the
                sample size before you start, and it refuses to call a winner until you have
                reached it — the verdict column reads Underpowered no matter how good the p
                value looks.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplcro-closing-left">
                The first worked example in the file is deliberately awkward: it has a p
                value of 0.04 and still reads Underpowered. That is the whole point of the
                sheet in one row.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Where this sits */}
      <section className="section tplcro-page tplcro-section tplcro-white" id="tplcro-where">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Where this sits"
            h2="Testing comes third, not first"
            lead="Buying a testing tool before the obvious work is done is the most expensive order to do this in."
          />
          <div className="tplcro-where-grid">
            {whereCards.map((c) => (
              <article className="tplcro-where-card" key={c.num}>
                <p className="tplcro-step-num">{c.num}</p>
                <p className="tplcro-where-label">{c.label}</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p className="tplcro-where-body">{c.body}</p>
                <Link href={c.href} className="tplcro-where-link">
                  {c.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 Four tabs */}
      <section className="section tplcro-page tplcro-section tplcro-white" id="tplcro-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="One of them does arithmetic you would otherwise do wrong."
          />
          <div className="tplcro-tabs-grid">
            {tabs.map((t) => (
              <article className="tplcro-tab-card" key={t.title}>
                <div className="tplcro-icon-head">
                  <span className="tplcro-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplcro-footer-line">
            It is a log and a calculator. It cannot split your traffic, and the Method tab
            says so plainly.
          </p>
        </div>
      </section>

      {/* §5 The arithmetic */}
      <section className="section tplcro-page tplcro-section tplcro-white" id="tplcro-structure">
        <div className="container">
          <SectionHead
            icon="fa-calculator"
            eyebrow="The arithmetic"
            h2="Eight calculated columns"
            lead="Two of them decide whether the other six mean anything."
          />
          <div className="tplcro-table">
            <div className="tplcro-table-row tplcro-table-head">
              <div className="tplcro-table-cell tplcro-cell-first">Column</div>
              <div className="tplcro-table-cell">How it is worked out</div>
              <div className="tplcro-table-cell">What it is for</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplcro-table-row" key={a}>
                <div className="tplcro-table-cell tplcro-cell-first">{a}</div>
                <div className="tplcro-table-cell">{b}</div>
                <div className="tplcro-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplcro-table-note">
            Most tests come out Not conclusive. That is what a functioning programme looks
            like, and it is not a reason to lower the threshold.
          </p>
        </div>
      </section>

      {/* §6 How to use it */}
      <section className="section tplcro-page tplcro-section tplcro-pale" id="tplcro-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="One test, start to finish"
            lead="Ten minutes of arithmetic that decides whether the next fortnight produces anything."
          />
          <div className="tplcro-steps-grid">
            {steps.map((s) => (
              <article className="tplcro-step-card" key={s.num}>
                <p className="tplcro-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplcro-footer-line tplcro-footer-line-lg">
            Review the programme monthly rather than reviewing tests weekly. The counters on
            the Read me tab are the review.
          </p>
        </div>
      </section>

      {/* §7 Getting it wrong */}
      <section className="section tplcro-page tplcro-section tplcro-white" id="tplcro-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways testing programmes waste a year"
            lead="None of these are about the tool. All six are about what happens either side of the test."
          />
          <div className="tplcro-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplcro-mistake-card" key={m.title}>
                <div className="tplcro-icon-head">
                  <span className="tplcro-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplcro-footer-line">
            If you recognise the first one, the fix is the end-date column and nothing else.
          </p>
        </div>
      </section>

      {/* §8 Download */}
      <section className="section tplcro-page tplcro-section tplcro-white" id="tplcro-download">
        <div className="container">
          <div className="tplcro-download-panel">
            <p className="tplcro-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplcro-download-h2">CRO Testing Log — XLSX</h2>
            <p className="tplcro-download-body">
              Twenty test rows with eight calculated columns each: required sample size,
              estimated days, both conversion rates, relative uplift, a two-proportion z
              score, a two-sided p value, and a verdict that reads Underpowered when the
              sample size was not reached. Plus a prioritised backlog and a method tab.
            </p>
            <div className="tplcro-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplcro-meta-cell" key={label}>
                  <p className="tplcro-meta-label">{label}</p>
                  <p className="tplcro-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplcro-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplcro-download-note">
              No email address, no sign-up and no watermark. Three worked example tests sit
              at the top of the Tests tab, each labelled. The first one is deliberately
              instructive.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section className="section tplcro-page tplcro-section tplcro-white tplcro-faq" id="tplcro-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="CRO testing FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplcro-page tplcro-section tplcro-white" id="tplcro-related">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep going"
            h2="Related checklists and templates"
          />
          <div className="tplcro-related-grid">
            {related.map((r) => (
              <article className="tplcro-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplcro-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplcro-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplcro-related-btn">
            <Link href="/guides/" className="tplcro-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplcro-page tplcro-section tplcro-cta">
        <div className="container">
          <div className="tplcro-head tplcro-cta-head">
            <h2>Not enough traffic to test your way out?</h2>
            <p className="tplcro-lead tplcro-cta-lead">
              Most stores are in that position, and the answer is to fix what is known
              rather than to test what is not. The free audit finds which of those you are
              actually looking at.
            </p>
            <div className="tplcro-cta-btns">
              <Link href="/ecommerce-audit/" className="tplcro-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request the
                Free Audit
              </Link>
              <Link href="/conversion-rate-optimization/" className="tplcro-cta-btn-ghost">
                See CRO Services <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
