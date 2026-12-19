import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free eCommerce marketing plan template: a nine-section plan document plus a twelve-month channel budget workbook that calculates implied revenue.";
const DOWNLOAD_DOCX =
  "/downloads/dazzle-ecommerce-marketing-plan-template.docx";
const DOWNLOAD_XLSX =
  "/downloads/dazzle-ecommerce-marketing-budget.xlsx";

export const metadata: Metadata = {
  title: "eCommerce Marketing Plan Template (DOCX + XLSX)",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/ecommerce-marketing-plan-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/ecommerce-marketing-plan-template/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Marketing Plan Template (DOCX + XLSX)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Marketing Plan Template (DOCX + XLSX)",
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
    <div className="tplmkt-head">
      <p className="tplmkt-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplmkt-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplmkt-checks ${green ? "tplmkt-checks-green" : "tplmkt-checks-blue"}`}>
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
  ["FORMAT", "DOCX + XLSX"],
  ["CONTAINS", "9 sections, 3 tabs"],
  ["LAST UPDATED", "September 2026"],
  ["LICENCE", "Free, unrestricted"],
];

const whyChecks = [
  "Three objectives maximum, each with a baseline and a date",
  "Break-even ROAS before any channel target is written",
  "A section for what you are deliberately not doing",
  "Unknown is an allowed answer, and it counts as a finding",
  "Implied revenue calculated from your own targets, not forecast",
];

const files = [
  {
    icon: "fa-file-word",
    title: "The plan document",
    body: "Nine sections with prompts you delete as you answer them, five ready-made tables, and a checklist to run before you circulate it.",
    checks: [
      "Baseline table of thirteen measures, with a confidence column",
      "Segments, positioning and the uncomfortable questions under each",
      "Objectives, the commercial constraint, the channel plan",
      "Quarterly themes, what you are not doing, and the review rhythm",
    ],
  },
  {
    icon: "fa-table-cells-large",
    title: "The budget workbook",
    body: "Twelve channel rows across twelve months, with totals, share and implied revenue calculating themselves. Fifty working formulas on the budget tab alone.",
    checks: [
      "Channels typed as media, production, platform, people or reserve",
      "Total, share of budget and implied revenue per channel",
      "A summary that separates media spend from everything else",
      "A targets tab that calculates the change each objective asks for",
    ],
  },
];

const tableRows: [string, string, string][] = [
  [
    "1. Where you are now",
    "Thirteen measures with a source and a confidence rating against each",
    "Everything later is measured against these. Unknown is an allowed answer, and every unknown is a finding.",
  ],
  [
    "2. Who you are selling to",
    "Two or three segments, and what each compares you against",
    "A segment you cannot reach differently from another is a description, not a segment.",
  ],
  [
    "3. Why anyone chooses you",
    "One sentence a customer would repeat, and the evidence on the site today",
    "The section most plans skip by writing quality and service, both of which your competitors also claim.",
  ],
  [
    "4. Objectives",
    "Three at most, each with measure, baseline, target, date and owner",
    "Growing revenue is not an objective. Growing revenue while holding contribution above a stated figure is.",
  ],
  [
    "5. The commercial constraint",
    "Margin after returns, break-even ROAS, budget split, and what you would cut first",
    "Before the channel plan, because it decides what the channel plan is allowed to promise.",
  ],
  [
    "6. Channel plan",
    "One paragraph per channel: the job, the owner, the cost, the success measure, the stop condition",
    "Only for channels you will resource. Delete the rest.",
  ],
  [
    "7. The plan by quarter",
    "A theme per quarter, the trading moments, and what has to happen",
    "Planned backwards from peaks. Search content needs six to twelve weeks before the demand arrives.",
  ],
  [
    "8. What you are not doing",
    "Channels, markets, categories and last year work you are not repeating",
    "The section that makes the rest credible. Without it, everyone assumes their own priority is still in scope.",
  ],
  [
    "9. How you will know it worked",
    "The review rhythm, the one number, and what would make you abandon the plan",
    "Agreed now, while nobody is defensive about the numbers.",
  ],
];

const steps = [
  {
    num: "01",
    title: "Fill the baseline table first, honestly",
    body: "Thirteen measures, with a source and a confidence rating. Write unknown where you do not know, rather than an estimate that later gets quoted as fact. The unknowns usually turn out to be the most useful output of the exercise.",
  },
  {
    num: "02",
    title: "Work out break-even before you write any target",
    body: null,
  },
  {
    num: "03",
    title: "Cut the objectives down to three",
    body: "Nine objectives is no objectives. If everything on the list is a priority then the person doing the work will choose for you, and they will choose the easiest.",
  },
  {
    num: "04",
    title: "Build the budget before the channel paragraphs",
    body: "Put the numbers in the workbook and look at the implied revenue figure. If it is larger than anything the business has ever done, the plan needs changing now rather than in April.",
  },
  {
    num: "05",
    title: "Write section eight before you circulate it",
    body: "What you are not doing. This is the section people skip and the one that determines whether the plan actually constrains anything.",
  },
  {
    num: "06",
    title: "Run the pre-circulation checklist",
    body: "Five checks at the end of the document: every objective has a baseline and an owner, every channel has a budget line, section eight is not empty, and the workbook total matches section five.",
  },
];

const mistakes = [
  {
    icon: "fa-list-ul",
    title: "A channel list with adjectives",
    body: "Every channel included, each described enthusiastically, none owned or costed. It reads as thorough and commits to nothing.",
  },
  {
    icon: "fa-bullseye",
    title: "Nine objectives",
    body: "If everything is a priority, whoever does the work chooses, and they choose the easiest. Three is the working maximum and two is often better.",
  },
  {
    icon: "fa-percent",
    title: "Targets set before break-even is known",
    body: "A ROAS target chosen because it sounds ambitious is a decision to buy revenue at an unknown margin. Break-even is one divided by gross margin, after returns.",
  },
  {
    icon: "fa-ban",
    title: "No section on what you are not doing",
    body: "Without it every stakeholder assumes their own priority survived, and the first quarter is spent discovering otherwise.",
  },
  {
    icon: "fa-chart-line",
    title: "Forecasts presented as plans",
    body: "A number built from assumptions nobody wrote down cannot be reviewed. State the arithmetic, or state that you do not know.",
  },
  {
    icon: "fa-calendar-xmark",
    title: "Written once, never reviewed",
    body: "A plan with no review rhythm is a document. Section nine exists to fix that before anyone is defensive about the numbers.",
  },
];

const downloadDocxMeta: [string, string][] = [
  ["FORMAT", "DOCX document"],
  ["SECTIONS", "9, plus a final check"],
  ["TABLES", "5, ready to fill"],
  ["LICENCE", "Free, commercial use"],
];

const downloadXlsxMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Budget, Targets"],
  ["FORMULAS", "64, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "Why are there two files?",
    a: "Because a plan and a budget are different jobs. Nobody enjoys writing a positioning statement inside a spreadsheet cell, and totalling a media budget by hand in Word is how errors get circulated. The document refers to the workbook in section five; the workbook has nothing to say about positioning.",
  },
  {
    q: "How long should an eCommerce marketing plan be?",
    a: "About eight pages. A thirty-page plan is one nobody has read to the end of, including the person who wrote it. If a section needs more room it is probably a separate document, not a longer plan.",
  },
  {
    q: "What goes in the section on what you are not doing?",
    a: "Channels you are deliberately not opening and why, markets you are not entering yet, categories you will stop supporting with media, and work you did last year that you are not repeating. It is the section that makes everything else credible.",
  },
  {
    q: "What if I do not have the baseline numbers?",
    a: "Write unknown. It is an allowed answer and it is more useful than an estimate, because estimates get quoted back as facts six months later. The list of unknowns is often the most valuable output of a first plan.",
  },
  {
    q: "Is implied revenue a forecast?",
    a: "No, and the workbook says so. It is your media spend multiplied by the ROAS targets you entered, which makes it a consequence of your own numbers rather than a prediction. It is useful because it is often larger than anyone in the room expected.",
  },
  {
    q: "How many objectives should I set?",
    a: "Three at most, and two is often better. Nine objectives is no objectives: whoever does the work will choose which ones matter, and they will choose the easiest.",
  },
  {
    q: "Does this work for a marketplace-first business?",
    a: "Yes. The baseline, constraint and quarterly sections apply unchanged. In the channel plan you will delete more rows than a direct-to-consumer store would and write more under marketplace advertising.",
  },
  {
    q: "Can I use it for a client?",
    a: "Yes, commercially, with no attribution required and nothing to accept. Rename it, strip our wording, put your own logo on it.",
  },
];

const related = [
  {
    img: "/images/tlm-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    label: "TEMPLATE",
    title: "eCommerce KPI dashboard template",
    href: "/resources/templates/ecommerce-kpi-dashboard-template/",
    body: "Where the baseline table in section one gets its numbers, calculated through to contribution margin.",
  },
  {
    img: "/images/how-we-work-strategy-board.webp",
    width: 1920,
    height: 1280,
    alt: "Planning board covered in notes during an eCommerce growth strategy session",
    label: "TEMPLATE",
    title: "eCommerce content calendar",
    href: "/resources/templates/ecommerce-content-calendar/",
    body: "What section seven turns into once the quarterly themes are agreed: 52 dated weeks with the trading dates in.",
  },
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "TOOL",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "The number section five will not let you skip, from your own margin and return rate.",
  },
];

export default function EcommerceMarketingPlanTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplmkt-page tplmkt-hero" id="tplmkt-hero">
        <div className="container">
          <p className="tplmkt-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>eCommerce Marketing Plan Template</span>
          </p>
          <div className="tplmkt-hero-pills">
            <Link href="/resources/templates/" className="tplmkt-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-marketing/" className="tplmkt-hero-pill">
              Strategy
            </Link>
          </div>
          <h1>eCommerce Marketing Plan Template</h1>
          <p className="tplmkt-hero-intro">
            Most marketing plans are a list of channels with adjectives attached. This one
            starts with the numbers you already have, forces three objectives rather than
            nine, asks what the commercial maths actually allows, and contains a section for
            what you are deliberately not doing. Two files, because a plan and a budget are
            different jobs.
          </p>
          <div className="tplmkt-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplmkt-meta-cell" key={label}>
                <p className="tplmkt-meta-label">{label}</p>
                <p className="tplmkt-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplmkt-hero-btns">
            <a href={DOWNLOAD_DOCX} className="tplmkt-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the plan
              (DOCX)
            </a>
            <a href="#tplmkt-contents" className="tplmkt-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplmkt-hero-media">
            <Image
              src="/images/ecommerce-marketing-hero.webp"
              width={1920}
              height={1280}
              alt="eCommerce team discussing strategy and reporting around a meeting table"
              priority
            />
            <p className="tplmkt-caption">
              A plan that excludes nothing has chosen nothing.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplmkt-page tplmkt-section tplmkt-pale" id="tplmkt-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Two files, because a plan and a budget are different jobs"
            lead="Nobody enjoys writing a positioning statement inside a spreadsheet cell, and nobody should total a media budget by hand in Word."
          />
          <div className="tplmkt-why-row">
            <div className="tplmkt-why-media">
              <Image
                src="/images/tnr-hero.webp"
                width={1920}
                height={1280}
                alt="Two colleagues reviewing performance data on a laptop at a shared desk"
              />
              <p className="tplmkt-caption">
                A plan is a set of decisions about what not to do. The rest is a channel
                list.
              </p>
            </div>
            <div className="tplmkt-why-text">
              <p className="tplmkt-body">
                The plan is a document: baseline, segments, positioning, objectives, the
                commercial constraint, the channel plan, the quarters, what you are not
                doing, and how you will know it worked. The budget is a workbook: twelve
                months by channel, with totals, share and implied revenue calculating
                themselves.
              </p>
              <p className="tplmkt-body">
                The order matters more than the format. Section one is the baseline, and
                section five is the commercial constraint, and both come before the channel
                plan — because what the maths allows decides what the channel plan is
                permitted to say. Most templates put channels first, which is why most plans
                are a wish list with a budget attached afterwards.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplmkt-closing-left">
                The workbook deliberately calculates implied revenue rather than predicting
                it. It tells you what your own ROAS targets commit you to, which is useful
                precisely because it is often larger than anyone in the room expected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Two files */}
      <section className="section tplmkt-page tplmkt-section tplmkt-white" id="tplmkt-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Two files"
            lead="One to write in, one to calculate in. Both free, neither gated."
          />
          <div className="tplmkt-tabs-grid">
            {files.map((f) => (
              <article className="tplmkt-tab-card" key={f.title}>
                <div className="tplmkt-icon-head">
                  <span className="tplmkt-icon-tile">
                    <i className={`fa-solid ${f.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{f.title}</h3>
                </div>
                <p>{f.body}</p>
                <Checks items={f.checks} />
              </article>
            ))}
          </div>
          <p className="tplmkt-footer-line">
            Delete every channel row you are not resourcing. A shorter budget is a better
            plan, and an unresourced channel on a page makes the plan look fuller than it is.
          </p>
        </div>
      </section>

      {/* §4 The document */}
      <section className="section tplmkt-page tplmkt-section tplmkt-white" id="tplmkt-sections">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The document"
            h2="Nine sections, in this order"
            lead="The order is the argument. Channels come sixth because what the maths allows decides what the channel plan can say."
          />
          <div className="tplmkt-table">
            <div className="tplmkt-table-row tplmkt-table-head">
              <div className="tplmkt-table-cell tplmkt-cell-first">Section</div>
              <div className="tplmkt-table-cell">What it asks for</div>
              <div className="tplmkt-table-cell">Why it is here</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplmkt-table-row" key={a}>
                <div className="tplmkt-table-cell tplmkt-cell-first">{a}</div>
                <div className="tplmkt-table-cell">{b}</div>
                <div className="tplmkt-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplmkt-table-note">
            Aim for eight pages. A thirty-page plan is a plan nobody has read to the end of,
            including the person who wrote it.
          </p>
        </div>
      </section>

      {/* §5 How to use it */}
      <section className="section tplmkt-page tplmkt-section tplmkt-pale" id="tplmkt-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Writing it in the right order"
            lead="A day for the first draft if the baseline numbers exist. A week if they do not, and that week is the most valuable part."
          />
          <div className="tplmkt-steps-grid">
            {steps.map((s) => (
              <article className="tplmkt-step-card" key={s.num}>
                <p className="tplmkt-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                {s.body ? (
                  <p>{s.body}</p>
                ) : (
                  <p>
                    Gross margin after returns, then one divided by that. The{" "}
                    <Link href="/tools/break-even-roas-calculator/">
                      break-even ROAS calculator
                    </Link>{" "}
                    does it in a few seconds. Every channel target in the plan is a guess
                    until this number exists.
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="tplmkt-footer-line">
            Review quarterly against section nine rather than rewriting annually. A plan
            rewritten from scratch each year teaches you nothing about the last one.
          </p>
        </div>
      </section>

      {/* §6 Getting it wrong */}
      <section className="section tplmkt-page tplmkt-section tplmkt-white" id="tplmkt-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways marketing plans fail"
            lead="None of these are failures of ambition. They are failures of subtraction."
          />
          <div className="tplmkt-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplmkt-mistake-card" key={m.title}>
                <div className="tplmkt-icon-head">
                  <span className="tplmkt-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplmkt-footer-line">
            If the plan you have now has no section eight and no review rhythm, those two
            additions are worth more than a rewrite.
          </p>
        </div>
      </section>

      {/* §7 Download DOCX */}
      <section className="section tplmkt-page tplmkt-section tplmkt-white" id="tplmkt-download">
        <div className="container">
          <div className="tplmkt-download-panel">
            <p className="tplmkt-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplmkt-download-h2">eCommerce Marketing Plan — DOCX</h2>
            <p className="tplmkt-download-body">
              Nine sections with prompts you delete as you answer them, five tables to fill
              in, and a pre-circulation checklist. Written to produce eight pages rather than
              thirty.
            </p>
            <div className="tplmkt-download-meta">
              {downloadDocxMeta.map(([label, value]) => (
                <div className="tplmkt-meta-cell" key={label}>
                  <p className="tplmkt-meta-label">{label}</p>
                  <p className="tplmkt-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD_DOCX} className="tplmkt-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the plan
                (DOCX)
              </a>
            </div>
            <p className="tplmkt-download-note">
              No email address, no sign-up and no watermark. The prompts are meant to be
              deleted as you answer them.
            </p>
          </div>
        </div>
      </section>

      {/* §8 Download XLSX */}
      <section className="section tplmkt-page tplmkt-section tplmkt-white" id="tplmkt-budget">
        <div className="container">
          <div className="tplmkt-download-panel">
            <p className="tplmkt-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplmkt-download-h2">eCommerce Marketing Budget — XLSX</h2>
            <p className="tplmkt-download-body">
              Twelve channel rows across twelve months. Totals, share of budget and implied
              revenue calculate themselves, and the summary separates media spend from
              production, platforms and people.
            </p>
            <div className="tplmkt-download-meta">
              {downloadXlsxMeta.map(([label, value]) => (
                <div className="tplmkt-meta-cell" key={label}>
                  <p className="tplmkt-meta-label">{label}</p>
                  <p className="tplmkt-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD_XLSX} className="tplmkt-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the budget
                (XLSX)
              </a>
            </div>
            <p className="tplmkt-download-note">
              Enter a target ROAS only against media rows. Implied revenue is spend
              multiplied by that target, so a ROAS against a tools line would be
              meaningless.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section className="section tplmkt-page tplmkt-section tplmkt-white tplmkt-faq" id="tplmkt-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Marketing plan FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplmkt-page tplmkt-section tplmkt-white" id="tplmkt-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related templates and tools" />
          <div className="tplmkt-related-grid">
            {related.map((r) => (
              <article className="tplmkt-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplmkt-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplmkt-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplmkt-related-btn">
            <Link href="/guides/" className="tplmkt-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplmkt-page tplmkt-section tplmkt-cta">
        <div className="container">
          <div className="tplmkt-head tplmkt-cta-head">
            <h2>Written the plan and want it pressure-tested?</h2>
            <p className="tplmkt-lead tplmkt-cta-lead">
              A strategy call is an hour with the people who would run it, spent on whether
              the objectives are achievable with the budget rather than on whether the
              document is well written.
            </p>
            <div className="tplmkt-cta-btns">
              <Link href="/book-a-strategy-call/" className="tplmkt-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Strategy
                Call
              </Link>
              <Link href="/request-a-proposal/" className="tplmkt-cta-btn-ghost">
                Request a Proposal{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
