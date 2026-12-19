import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free eCommerce content calendar template: 52 dated weeks, trading dates worked out, content pillars and status tracking. Working XLSX, no email required.";
const DOWNLOAD = "/downloads/dazzle-ecommerce-content-calendar.xlsx";

export const metadata: Metadata = {
  title: "eCommerce Content Calendar Template (XLSX, free)",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/templates/ecommerce-content-calendar/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/ecommerce-content-calendar/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Content Calendar Template (XLSX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Content Calendar Template (XLSX, free)",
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
    <div className="tplcal-head">
      <p className="tplcal-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplcal-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplcal-checks ${green ? "tplcal-checks-green" : "tplcal-checks-blue"}`}>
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
  "The weeks are already dated, so you plan backwards from peaks",
  "Trading dates are on their own tab, with the moveable ones calculated",
  "Every row has an owner and a brief date, or it is marked as an idea",
  "Pillars stop the calendar filling with whatever was easiest to produce",
  "Six counters show what is actually briefed rather than what is hoped for",
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "What each column is for, the one rule worth keeping, and six counters that read the Calendar tab and tell you how much of the plan is real.",
    checks: [
      "Definitions for all fourteen columns",
      "Counters for planned, idea, briefed, in draft, scheduled and live",
      "A five-step order for filling it in the first time",
    ],
  },
  {
    icon: "fa-calendar-days",
    title: "Calendar",
    body: "Fifty-two weeks from October 2026, three rows a week, already dated. Fourteen columns per row covering the plan, the owner and the outcome.",
    checks: [
      "Week commencing and month, pre-filled for a full year",
      "Pillar, channel, campaign, title, format and target",
      "Owner, brief due, publish date and status",
      "Link, so the calendar becomes an archive you can audit",
    ],
  },
  {
    icon: "fa-tags",
    title: "Trading dates",
    body: "Seventeen dates covering the commercial year, with the moveable ones calculated rather than left to you, and the genuinely variable ones labelled as such.",
    checks: [
      "Black Friday, Cyber Monday and Thanksgiving, dated",
      "Easter and Mothering Sunday, which move every year",
      "Market column, so you can delete what you do not sell to",
      "A planning lead time against each one",
    ],
  },
  {
    icon: "fa-layer-group",
    title: "Pillars",
    body: "Five content pillars with definitions, seven channels, and the seven status values the counters depend on. Replace the pillars; keep the statuses.",
    checks: [
      "Pillar definitions you can argue with and rewrite",
      "Channel list including product and category page copy",
      "The exact status words the Read me counters match on",
    ],
  },
];

const tableRows: [string, string, string][] = [
  [
    "Week commencing",
    "The Monday of the publishing week, pre-filled for 52 weeks",
    "Dated weeks let you plan backwards from a trading date. Overwrite column A to re-base the whole calendar.",
  ],
  [
    "Pillar",
    "Which of your three to five pillars this serves",
    "The column that stops a quarter of content quietly becoming whatever was easiest to make.",
  ],
  [
    "Channel",
    "One channel per row",
    "A blog post and its email are two pieces of work. Treating them as one row is how the email never gets written.",
  ],
  [
    "Asset title",
    "The working title",
    "The counters read this column, so an item without a title does not exist as far as the file is concerned.",
  ],
  [
    "Primary keyword or audience",
    "One query, or one audience",
    "Two targets on one asset means neither is served. This column is where that argument happens early.",
  ],
  [
    "Owner",
    "A named person",
    "Not a team, not a function. Unowned rows are the ones that slip, every time.",
  ],
  [
    "Brief due",
    "When the brief has to exist",
    "The real deadline. Content slips at the brief and then arrives late at the publish date, where everyone notices.",
  ],
  [
    "Status",
    "Idea, Briefed, In draft, In review, Scheduled, Live, Dropped",
    "The only column with fixed values, because the counters match on them exactly.",
  ],
];

const steps = [
  {
    num: "01",
    title: "Set your pillars before anything else",
    body: "Open the Pillars tab and replace ours with three to five of your own. If you cannot name them, that is the work to do first; a calendar built without them becomes a list of whatever was convenient.",
  },
  {
    num: "02",
    title: "Mark your trading dates on the calendar",
    body: "Go to the Trading dates tab, delete the markets you do not sell to, add your own peaks, then write the campaign name into the Campaign column on the weeks that lead up to each one.",
  },
  {
    num: "03",
    title: "Work backwards from each peak",
    body: "Search content needs six to twelve weeks to index and settle. Email needs a fortnight. Paid creative needs approval time. Put the publish date where the demand is, then set the brief date far enough ahead of it to be honest.",
  },
  {
    num: "04",
    title: "Fill the always-on weeks last",
    body: "Once the peaks are placed, the remaining weeks carry your standing pillars. This ordering is the whole point: peaks are fixed, always-on content is flexible, and most calendars do it the other way round.",
  },
  {
    num: "05",
    title: "Give every row an owner or mark it Idea",
    body: "A row with a title and no owner is a wish. Marking it Idea is not a failure; it keeps the counters honest and stops the plan looking fuller than it is.",
  },
  {
    num: "06",
    title: "Review monthly against the counters",
    body: "Filter by month, look at the Read me counters, and ask one question: how many things marked Briefed last month are still Briefed? That number is your actual capacity.",
  },
];

const mistakes = [
  {
    icon: "fa-forward",
    title: "Planning forwards from today",
    body: "It guarantees that every trading peak arrives with two weeks notice. Place the peaks first and fill the gaps afterwards.",
  },
  {
    icon: "fa-user-slash",
    title: "Rows with no owner",
    body: "An unowned row has no failure mode, which is why it never ships and never gets discussed. A name makes it real.",
  },
  {
    icon: "fa-gauge",
    title: "Planning at a cadence nobody can hold",
    body: "Three posts a week on paper and one a fortnight in reality is worse than planning one a fortnight, because it hides the real capacity behind a plan that was never achievable.",
  },
  {
    icon: "fa-shuffle",
    title: "No pillars, or pillars nobody uses",
    body: "Without them the calendar fills with whatever was easiest to make, which is almost never the buying-guide content that earns money.",
  },
  {
    icon: "fa-file-circle-question",
    title: "Treating the publish date as the deadline",
    body: "It is the visible date, not the governing one. If the brief date is not in the file, the publish date is a hope.",
  },
  {
    icon: "fa-link-slash",
    title: "Never recording the link",
    body: "Without the Link column the calendar is a plan you throw away. With it, it becomes a year of work you can audit, refresh and reuse.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Calendar, Trading dates, Pillars"],
  ["ROWS", "156 planning rows, pre-dated"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "Do I have to give you an email address?",
    a: "No. The file downloads directly, there is no form, and nothing is added to a list. If it is useful you can come back; that is a better filter than a gate.",
  },
  {
    q: "Will it work in Google Sheets?",
    a: "Yes. Upload the XLSX to Drive and open it with Sheets. The six counters are COUNTA and COUNTIF formulas, which behave the same in both.",
  },
  {
    q: "Why does it start in October 2026?",
    a: "So the first quarter you plan covers peak trading. Column A is ordinary text, so you can overwrite the dates to start wherever you like without breaking anything.",
  },
  {
    q: "Why are some trading dates left as approximate?",
    a: "Because they genuinely are. Amazon confirms its sale events only a few weeks ahead, and back to school varies by country and by state. Printing a confident date we had invented would be worse than labelling it.",
  },
  {
    q: "How many pillars should I have?",
    a: "Three to five. Fewer and the calendar becomes repetitive; more and the pillars stop excluding anything, which was their only job.",
  },
  {
    q: "How far ahead should I plan?",
    a: "One quarter in detail, the next quarter in outline, and the trading dates for the whole year. Detailed year-long content plans are rewritten by March in every organisation we have worked with.",
  },
  {
    q: "Does this replace a project management tool?",
    a: "No, and it is not trying to. It is the planning layer, which is the part most tools handle badly because they are built around tasks rather than around a trading year. Copy rows into whatever you use to run the work.",
  },
  {
    q: "Can I share or modify it?",
    a: "Yes. Use it commercially, rename it, strip our pillars out, hand it to a client. No attribution required and nothing to accept.",
  },
];

const related = [
  {
    img: "/images/chkx-howto.webp",
    width: 1920,
    height: 1280,
    alt: "Writing notes beside a laptop while working through keyword research",
    label: "TEMPLATE",
    title: "Keyword research template",
    href: "/resources/templates/keyword-research-template/",
    body: "Where the Primary keyword column comes from: demand, intent and mapping, in one sheet.",
  },
  {
    img: "/images/chkpdp-template.webp",
    width: 1920,
    height: 1280,
    alt: "Notepad and pens laid out for drafting product descriptions",
    label: "TEMPLATE",
    title: "Product description template",
    href: "/resources/templates/product-description-template/",
    body: "For the weeks where the planned content is product page copy rather than an article.",
  },
  {
    img: "/images/dub-commerce-calendar.webp",
    width: 1920,
    height: 1280,
    alt: "Paper shopping bags with sale signage for a promotional period",
    label: "SERVICE",
    title: "Creative and content",
    href: "/ecommerce-creative-content/",
    body: "What we do when the constraint is production capacity rather than planning.",
  },
];

export default function EcommerceContentCalendarPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplcal-page tplcal-hero" id="tplcal-hero">
        <div className="container">
          <p className="tplcal-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>eCommerce Content Calendar</span>
          </p>
          <div className="tplcal-hero-pills">
            <Link href="/resources/templates/" className="tplcal-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-creative-content/" className="tplcal-hero-pill">
              Content
            </Link>
          </div>
          <h1>eCommerce Content Calendar</h1>
          <p className="tplcal-hero-intro">
            Most content calendars fail in February. Not because the plan was wrong, but
            because it was built forwards from whatever week it was started in, with no
            trading dates in it and no way of telling whether anything had actually been
            briefed. This one is dated, it has the commercial year already in it, and it
            counts what is real.
          </p>
          <div className="tplcal-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplcal-meta-cell" key={label}>
                <p className="tplcal-meta-label">{label}</p>
                <p className="tplcal-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplcal-hero-btns">
            <a href={DOWNLOAD} className="tplcal-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplcal-contents" className="tplcal-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplcal-hero-media">
            <Image
              src="/images/resx-hero.webp"
              width={1536}
              height={1024}
              alt="eCommerce team planning a content and growth programme around a whiteboard"
              priority
            />
            <p className="tplcal-caption">
              A calendar is a commitment device. Its job is to make the gap between plan and
              output visible.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplcal-page tplcal-section tplcal-pale" id="tplcal-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Content calendars do not fail at the planning stage"
            lead="They fail three weeks in, when the only thing anybody can remember is what is due on Friday."
          />
          <div className="tplcal-why-row">
            <div className="tplcal-why-media">
              <Image
                src="/images/resx-insights.webp"
                width={1536}
                height={1024}
                alt="Writer making notes while drafting an eCommerce insight article"
              />
            </div>
            <div className="tplcal-why-text">
              <p className="tplcal-body">
                The distance between a content plan and published content is measured in
                briefs, not in ideas.
              </p>
              <p className="tplcal-body">
                The common failure is not laziness. It is that most calendars are built
                forwards from the week they were started, so the trading dates that should
                govern everything arrive as surprises. A Christmas gift guide published in
                December has missed the demand it was written for by about six weeks.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplcal-closing-left">
                It is a spreadsheet rather than a tool, which is deliberate. A calendar
                nobody opens because it lives behind a login is worse than one that lives in
                a shared drive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Four tabs */}
      <section className="section tplcal-page tplcal-section tplcal-white" id="tplcal-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="Small on purpose. A planning file that takes an afternoon to maintain will not be maintained."
          />
          <div className="tplcal-tabs-grid">
            {tabs.map((t) => (
              <article className="tplcal-tab-card" key={t.title}>
                <div className="tplcal-icon-head">
                  <span className="tplcal-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplcal-footer-line">
            Nothing in the file is locked, protected or hidden. If a structure does not suit
            you, change it.
          </p>
        </div>
      </section>

      {/* §4 The columns */}
      <section className="section tplcal-page tplcal-section tplcal-white" id="tplcal-structure">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The columns"
            h2="What each column is actually for"
            lead="Fourteen columns. Four of them decide whether anything ships."
          />
          <div className="tplcal-table">
            <div className="tplcal-table-row tplcal-table-head">
              <div className="tplcal-table-cell tplcal-cell-first">Column</div>
              <div className="tplcal-table-cell">What goes in it</div>
              <div className="tplcal-table-cell">Why it earns its place</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplcal-table-row" key={a}>
                <div className="tplcal-table-cell tplcal-cell-first">{a}</div>
                <div className="tplcal-table-cell">{b}</div>
                <div className="tplcal-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplcal-table-note">
            The remaining six columns are month, campaign, format, publish date, link and
            notes. Useful, but none of them decide whether the work happens.
          </p>
        </div>
      </section>

      {/* §5 How to use it */}
      <section className="section tplcal-page tplcal-section tplcal-pale" id="tplcal-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Filling it in the first time"
            lead="About two hours for a quarter, if you have your trading dates and your pillars settled."
          />
          <div className="tplcal-steps-grid">
            {steps.map((s) => (
              <article className="tplcal-step-card" key={s.num}>
                <p className="tplcal-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplcal-footer-line tplcal-footer-line-lg">
            Plan one quarter properly rather than a year loosely. The fourth quarter of a
            year-long plan is fiction in every organisation.
          </p>
        </div>
      </section>

      {/* §6 Getting it wrong */}
      <section className="section tplcal-page tplcal-section tplcal-white" id="tplcal-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways content calendars die"
            lead="All six are survivable. All six are easier to avoid than to fix in March."
          />
          <div className="tplcal-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplcal-mistake-card" key={m.title}>
                <div className="tplcal-icon-head">
                  <span className="tplcal-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplcal-footer-line">
            If you recognise more than three of these, plan one quarter at a realistic
            cadence rather than repairing the year.
          </p>
        </div>
      </section>

      {/* §7 Download */}
      <section className="section tplcal-page tplcal-section tplcal-white" id="tplcal-download">
        <div className="container">
          <div className="tplcal-download-panel">
            <p className="tplcal-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplcal-download-h2">eCommerce Content Calendar — XLSX</h2>
            <p className="tplcal-download-body">
              Fifty-two dated weeks from October 2026, three planning rows per week,
              seventeen trading dates with the moveable ones worked out, five content pillars
              you can replace, and six counters that read your status column.
            </p>
            <div className="tplcal-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplcal-meta-cell" key={label}>
                  <p className="tplcal-meta-label">{label}</p>
                  <p className="tplcal-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplcal-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplcal-download-note">
              No email address, no sign-up and no watermark. Two example rows sit at the top
              of the Calendar tab and should be deleted before you start.
            </p>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section tplcal-page tplcal-section tplcal-white tplcal-faq" id="tplcal-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Content calendar FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related */}
      <section className="section tplcal-page tplcal-section tplcal-white" id="tplcal-related">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep going"
            h2="Related templates and reading"
          />
          <div className="tplcal-related-grid">
            {related.map((r) => (
              <article className="tplcal-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplcal-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplcal-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplcal-related-btn">
            <Link href="/guides/" className="tplcal-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue tplcal-page tplcal-section tplcal-cta">
        <div className="container">
          <div className="tplcal-head tplcal-cta-head">
            <h2>Planned it and cannot produce it?</h2>
            <p className="tplcal-lead tplcal-cta-lead">
              A calendar only helps if something fills it. If the constraint is capacity
              rather than planning, that is a conversation worth having before the next
              quarter starts.
            </p>
            <div className="tplcal-cta-btns">
              <Link href="/book-a-strategy-call/" className="tplcal-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Strategy
                Call
              </Link>
              <Link href="/request-a-proposal/" className="tplcal-cta-btn-ghost">
                Request a Proposal <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
