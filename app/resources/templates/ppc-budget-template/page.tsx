import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free PPC budget template with campaign-level pacing: expected spend to date, projected month end and variance, from two inputs you update weekly.";
const DOWNLOAD = "/downloads/dazzle-ppc-budget-template.xlsx";

export const metadata: Metadata = {
  title: "PPC Budget Template: Pacing and Forecast (XLSX)",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/templates/ppc-budget-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/ppc-budget-template/",
    siteName: "Dazzle Commerce",
    title: "PPC Budget Template: Pacing and Forecast (XLSX)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "PPC Budget Template: Pacing and Forecast (XLSX)",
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
    <div className="tplppb-head">
      <p className="tplppb-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplppb-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplppb-checks${green ? " tplppb-checks-green" : ""}`}>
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

const where = [
  {
    num: "01",
    label: "EVERY WEEK",
    title: "Control the spend",
    href: "/resources/templates/ppc-budget-template/",
    body: "Campaign-level pacing inside a single month. One input a week, and a projected landing point you can act on.",
    link: "You are here →",
  },
  {
    num: "02",
    label: "ONCE A YEAR",
    title: "Plan the whole budget",
    href: "/resources/templates/ecommerce-marketing-plan-template/",
    body: "Channel-level annual budgeting across media, production, platforms and people, with implied revenue from your own targets.",
    link: "Marketing plan and budget →",
  },
  {
    num: "03",
    label: "WHEN REBUILDING",
    title: "Decide the structure",
    href: "/resources/templates/google-shopping-campaign-template/",
    body: "Six structures with the trade-off stated, a build sheet, a naming convention and the negative lists to create first.",
    link: "Shopping campaign template →",
  },
  {
    num: "04",
    label: "TWICE A YEAR",
    title: "Audit the account",
    href: "/resources/checklists/ecommerce-ppc-checklist/",
    body: "Forty-two checks starting with whether the conversion numbers are true, because every judgement after that inherits the answer.",
    link: "PPC checklist →",
  },
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "Nine counters that summarise the month in one screen, including the two you take into the weekly meeting.",
    checks: [
      "Total budget, spend to date, expected to date, overall pacing",
      "How many campaigns are over and how many are under",
      "Projected month-end spend and projected variance",
    ],
  },
  {
    icon: "fa-gauge-high",
    title: "Pacing",
    body: "Twenty campaign rows and thirteen columns, six of which calculate. Set days in month and day of month once at the top.",
    checks: [
      "Expected to date, variance, pacing and status",
      "Projected month end and projected variance, per campaign",
      "Target ROAS beside break-even ROAS on the same row",
      "A status that reads Over, Under or On track rather than a bare number",
    ],
  },
  {
    icon: "fa-calendar",
    title: "Annual",
    body: "The twelve-month plan each campaign is pacing against, with year totals and share of budget per campaign.",
    checks: [
      "Twenty campaigns across twelve months",
      "Year total and share of total, calculated",
      "Monthly totals, so seasonality is visible on one row",
    ],
  },
  {
    icon: "fa-book",
    title: "Definitions",
    body: "What each calculated column is, how to read it, and three cautions about when it will mislead you.",
    checks: [
      "Why underspending is not automatically good news",
      "Why flat pacing suits a flat month and November is not one",
      "Why the projection is noise before day five",
    ],
  },
];

const tableRows: [string, string, string][] = [
  [
    "Expected to date",
    "Monthly budget ÷ days in month × day of month",
    "Flat pacing. If your category has a weekly or seasonal shape, adjust the expectation rather than the budget.",
  ],
  [
    "Variance",
    "Spend to date − expected to date",
    "History. Money already spent or not spent, and not recoverable later in the month without changing something.",
  ],
  [
    "Pacing",
    "Spend to date ÷ expected to date",
    "Above 1.0 is ahead. A ratio is easier to compare across campaigns of different sizes than a currency figure.",
  ],
  [
    "Status",
    "Over above 1.1, Under below 0.9, On track between",
    "Whether it needs attention this week. It says nothing about whether the spend was worthwhile.",
  ],
  [
    "Projected month end",
    "Spend to date ÷ day of month × days in month",
    "Where it lands if nothing changes. Noisy before day five; directionally reliable after it.",
  ],
  [
    "Projected variance",
    "Projected month end − monthly budget",
    "The number to act on, and the one to take into the weekly meeting.",
  ],
];

const steps = [
  {
    num: "01",
    title: "Set the two cells at the top of the Pacing tab",
    body: "Days in month and day of month. Every calculated column in the sheet runs off those two cells, so changing the day is how you refresh the whole thing.",
  },
  {
    num: "02",
    title: "Enter one row per campaign, with its monthly budget",
    body: "Delete the three example rows first. Use the same campaign names as the account, so pasting spend in is a copy rather than a matching exercise.",
  },
  {
    num: "04",
    title: "Once a week, paste spend to date",
    body: "The only recurring input. A Monday morning habit works better than a mid-month review, because the whole point is catching the trajectory early.",
  },
  {
    num: "05",
    title: "Read projected variance, not variance",
    body: "One is history and one is a decision. If projected variance is large in either direction, act on it this week rather than on the twenty-eighth.",
  },
  {
    num: "06",
    title: "Check why, before you change the budget",
    body: "An under-pacing campaign limited by target is bidding itself out of the auction, and raising its budget will change nothing. Limited by budget is a different problem with a different fix.",
  },
];

const mistakes = [
  {
    icon: "fa-calendar-day",
    title: "Checking once, mid-month",
    body: "By the twenty-eighth the only lever left is pausing campaigns, and the ones paused are the easiest rather than the least productive.",
  },
  {
    icon: "fa-clock-rotate-left",
    title: "Acting on variance instead of projected variance",
    body: "Variance is money already spent. The projection is the only column that describes something you can still change.",
  },
  {
    icon: "fa-arrow-trend-down",
    title: "Treating underspend as good news",
    body: "It is demand you did not buy. A campaign limited by target rather than budget is bidding itself out of the auction, and more budget will not fix it.",
  },
  {
    icon: "fa-chart-simple",
    title: "Reading pacing as performance",
    body: "A campaign can pace perfectly to the penny and lose money on every order. That is why break-even ROAS sits on the same row.",
  },
  {
    icon: "fa-snowflake",
    title: "Flat pacing in a peak month",
    body: "In November a campaign that paces evenly to day twenty has underspent the week that mattered. Shape the expectation, not just the budget.",
  },
  {
    icon: "fa-bolt",
    title: "Judging the projection on day three",
    body: "Early-month noise makes it swing wildly. Acting on it is how a budget gets changed twice in a week and the bidding never settles.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Pacing, Annual, Definitions"],
  ["FORMULAS", "188, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "How is this different from your marketing budget workbook?",
    a: (
      <>
        Scope. The{" "}
        <Link href="/resources/templates/ecommerce-marketing-plan-template/">
          marketing plan and budget
        </Link>{" "}
        plans a whole year across channels, including production, platforms and people.
        This one lives inside a single month and inside the ad account, at campaign
        level. Most teams use both. Neither of them sizes the budget in the first place
        — that is the <Link href="/tools/ppc-budget-calculator/">PPC budget calculator</Link>
        , which works back from a revenue target to the spend it requires.
      </>
    ),
  },
  {
    q: "What is budget pacing?",
    a: "Comparing what has been spent so far against what should have been spent by this point in the month. Above 1.0 is ahead of plan, below is behind. It is a budget control rather than a performance measure.",
  },
  {
    q: "When can I trust the projection?",
    a: "From about day five. Before that, a single heavy day distorts it badly, and acting on it is how budgets get changed twice in a week and the bidding never settles.",
  },
  {
    q: "Is under-pacing a problem?",
    a: "Usually yes. It is demand you did not buy. The important question is whether the campaign is limited by budget or by target: limited by target means it is bidding itself out of the auction, and adding budget changes nothing.",
  },
  {
    q: "Should I change budgets mid-month?",
    a: "If projected variance is large, yes, and earlier is cheaper. Changing a target ROAS mid-month is different, because it restarts the learning period. Prefer the budget lever when you can.",
  },
  {
    q: "Does flat pacing work in November?",
    a: "No, and the Definitions tab says so. In a peak month a campaign that paces evenly to day twenty has underspent the only week that mattered. Shape the expectation rather than trusting the straight line.",
  },
  {
    q: "Does it work in Google Sheets?",
    a: "Yes. Upload the XLSX to Drive and open it with Sheets. The formulas are IF, OR, SUM, COUNTA and COUNTIF, which behave identically in both.",
  },
  {
    q: "Can I use it for Meta or Amazon as well?",
    a: (
      <>
        Yes. The Channel column exists for that, and pacing arithmetic is the same on any
        platform. The break-even column is where the platforms differ — on Amazon use{" "}
        <Link href="/tools/break-even-acos-calculator/">break-even ACoS</Link> instead.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/resx-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    label: "TEMPLATE",
    title: "Google Shopping campaign template",
    href: "/resources/templates/google-shopping-campaign-template/",
    body: "Six structures with the trade-off stated, and the build sheet that decides what the campaign rows here are.",
  },
  {
    img: "/images/tli-roas.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing paid media performance analytics",
    label: "CHECKLIST",
    title: "eCommerce PPC checklist",
    href: "/resources/checklists/ecommerce-ppc-checklist/",
    body: "Forty-two account checks, starting with whether the conversion numbers can be trusted at all.",
  },
  {
    img: "/images/ecommerce-marketing-hero.webp",
    width: 1920,
    height: 1280,
    alt: "eCommerce team discussing strategy and reporting around a meeting table",
    label: "TEMPLATE",
    title: "eCommerce marketing plan",
    href: "/resources/templates/ecommerce-marketing-plan-template/",
    body: "The annual, channel-level version, with implied revenue calculated from your own ROAS targets.",
  },
];

export default function PpcBudgetTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplppb-page tplppb-hero" id="tplppb-hero">
        <div className="container">
          <p className="tplppb-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>PPC Budget Template</span>
          </p>
          <div className="tplppb-hero-pills">
            <Link href="/resources/templates/" className="tplppb-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-ppc/" className="tplppb-hero-pill">
              Paid media
            </Link>
          </div>
          <h1>PPC Budget Template</h1>
          <p className="tplppb-hero-intro">
            Budget overspend is almost never a decision. It is a month that got away from
            somebody, noticed on the last Friday, corrected by pausing the campaigns that
            were working. This sheet makes the landing point visible from about day five,
            which is early enough to change something cheaply.
          </p>
          <div className="tplppb-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplppb-meta-cell" key={label}>
                <p className="tplppb-meta-label">{label}</p>
                <p className="tplppb-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplppb-hero-btns">
            <a href={DOWNLOAD} className="tplppb-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplppb-contents" className="tplppb-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplppb-hero-media">
            <Image
              src="/images/tpb-template.webp"
              width={1920}
              height={1280}
              alt="Overhead view of a laptop showing paid media performance charts"
              priority
            />
            <p className="tplppb-caption">
              Variance to date is history. Projected variance is the number worth a
              meeting.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplppb-page tplppb-section tplppb-pale" id="tplppb-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Nobody decides to overspend"
            lead="They discover it on the twenty-eighth, and the correction costs more than the overspend did."
          />
          <div className="tplppb-why-row">
            <div className="tplppb-why-media">
              <Image
                src="/images/tbr-roas.webp"
                width={1600}
                height={1000}
                alt="Hands working through margin calculations with charts and a calculator"
              />
              <p className="tplppb-caption">
                Pacing is a budget control. It says nothing about whether the money was
                well spent, which is why break-even sits on the same row.
              </p>
            </div>
            <div className="tplppb-why-text">
              <p className="tplppb-body">
                The usual sequence: spend looks fine at the mid-month check, nobody looks
                again, and on the last Friday somebody notices the month will land twenty
                per cent over. The fix is to pause campaigns, and the ones paused are
                whichever are easiest to pause rather than whichever are least productive.
                The month ends on budget and worse off.
              </p>
              <p className="tplppb-body">
                A projection from day five is not accurate, but it is directionally right,
                and being directionally right early beats being exactly right too late.
                Two inputs produce it: the day of the month, and spend to date.
              </p>
              <Checks
                green
                items={[
                  "Expected spend to date, against the day of the month",
                  "Pacing with a tolerance band rather than a raw number",
                  "Projected month-end spend and projected variance per campaign",
                  "Target ROAS beside break-even ROAS on the same row",
                  "A twelve-month plan each campaign is working to",
                ]}
              />
              <p className="tplppb-closing-left">
                One recurring input. Once a week you paste in spend to date; everything
                else recalculates from the two cells at the top of the sheet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Where this sits */}
      <section className="section tplppb-page tplppb-section tplppb-white" id="tplppb-where">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where this sits"
            h2="Four paid media resources, four jobs"
            lead="This one is the narrowest and the most frequently used."
          />
          <div className="tplppb-where-grid">
            {where.map((w) => (
              <article className="tplppb-where-card" key={w.num}>
                <p className="tplppb-step-num">{w.num}</p>
                <p className="tplppb-where-label">{w.label}</p>
                <h3>
                  <Link href={w.href}>{w.title}</Link>
                </h3>
                <p className="tplppb-where-body">{w.body}</p>
                <Link href={w.href} className="tplppb-where-link">
                  {w.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 What is inside */}
      <section className="section tplppb-page tplppb-section tplppb-white" id="tplppb-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="Two inputs a week, and the rest calculates."
          />
          <div className="tplppb-tabs-grid">
            {tabs.map((t) => (
              <article className="tplppb-tab-card" key={t.title}>
                <div className="tplppb-icon-head">
                  <span className="tplppb-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplppb-footer-line">
            Nothing is locked or protected. If your tolerance band should be tighter than
            10 per cent, change the status formula.
          </p>
        </div>
      </section>

      {/* §5 The calculated columns */}
      <section className="section tplppb-page tplppb-section tplppb-white" id="tplppb-structure">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The calculated columns"
            h2="Six columns, and what each can tell you"
            lead="The distinction that matters most is between the two variance columns."
          />
          <div className="tplppb-table">
            <div className="tplppb-table-row tplppb-table-head">
              <div className="tplppb-table-cell tplppb-cell-first">Column</div>
              <div className="tplppb-table-cell">How it is worked out</div>
              <div className="tplppb-table-cell">What it can and cannot tell you</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplppb-table-row" key={a}>
                <div className="tplppb-table-cell tplppb-cell-first">{a}</div>
                <div className="tplppb-table-cell">{b}</div>
                <div className="tplppb-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplppb-table-note">
            Target ROAS and break-even ROAS sit beside these deliberately. A campaign can
            pace perfectly and lose money on every order.
          </p>
        </div>
      </section>

      {/* §6 How to use it */}
      <section className="section tplppb-page tplppb-section tplppb-pale" id="tplppb-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Ten minutes a week"
            lead="Set it up once, then one paste and one read."
          />
          <div className="tplppb-steps-grid">
            {steps.slice(0, 2).map((s) => (
              <article className="tplppb-step-card" key={s.num}>
                <p className="tplppb-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
            <article className="tplppb-step-card">
              <p className="tplppb-step-num">03</p>
              <h3>Add target ROAS and break-even ROAS while you are there</h3>
              <p>
                Break-even is one divided by gross margin after returns. The{" "}
                <Link href="/tools/break-even-roas-calculator/">calculator</Link> does it
                in seconds, and having it on the row stops pacing being read as
                performance.
              </p>
            </article>
            {steps.slice(2).map((s) => (
              <article className="tplppb-step-card" key={s.num}>
                <p className="tplppb-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplppb-footer-line tplppb-footer-line-lg">
            At month end, copy the actuals into the Annual tab so next year is planned
            against what happened rather than what was budgeted.
          </p>
        </div>
      </section>

      {/* §7 Getting it wrong */}
      <section className="section tplppb-page tplppb-section tplppb-white" id="tplppb-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways budget control goes wrong"
            lead="Five of them are reading the wrong number. The sixth is reading the right one too late."
          />
          <div className="tplppb-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplppb-mistake-card" key={m.title}>
                <div className="tplppb-icon-head">
                  <span className="tplppb-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplppb-footer-line">
            The Definitions tab in the file states the three cautions in full, so whoever
            inherits the sheet inherits them too.
          </p>
        </div>
      </section>

      {/* §8 Download */}
      <section className="section tplppb-page tplppb-section tplppb-white" id="tplppb-download">
        <div className="container">
          <div className="tplppb-download-panel">
            <p className="tplppb-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplppb-download-h2">PPC Budget and Pacing — XLSX</h2>
            <p className="tplppb-download-body">
              Twenty campaign rows with expected spend, variance, pacing, status,
              projected month end and projected variance all calculating from two cells at
              the top. A twelve-month plan tab, and a definitions tab that says what each
              column can and cannot tell you.
            </p>
            <div className="tplppb-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplppb-meta-cell" key={label}>
                  <p className="tplppb-meta-label">{label}</p>
                  <p className="tplppb-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplppb-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplppb-download-note">
              No email address, no sign-up and no watermark. Three worked example rows
              sit at the top of the Pacing tab, each labelled, and should be deleted
              before you start.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section className="section tplppb-page tplppb-section tplppb-white tplppb-faq" id="tplppb-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="PPC budget FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplppb-page tplppb-section tplppb-white" id="tplppb-related">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep going"
            h2="Related templates and tools"
          />
          <div className="tplppb-related-grid">
            {related.map((r) => (
              <article className="tplppb-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplppb-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplppb-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplppb-related-btn">
            <Link href="/guides/" className="tplppb-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplppb-page tplppb-section tplppb-cta">
        <div className="container">
          <div className="tplppb-head tplppb-cta-head">
            <h2>Pacing fine and still not profitable?</h2>
            <p className="tplppb-lead tplppb-cta-lead">
              The free audit covers the account and the feed alongside five other
              disciplines, and reports on contribution rather than on whether the budget
              landed where it was supposed to.
            </p>
            <div className="tplppb-cta-btns">
              <Link href="/ecommerce-audit/" className="tplppb-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request the
                Free Audit
              </Link>
              <Link href="/ecommerce-ppc/" className="tplppb-cta-btn-ghost">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" /> See PPC
                Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
