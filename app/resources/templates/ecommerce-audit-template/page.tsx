import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free eCommerce audit template: a findings workbook that scores severity, confidence and effort, ranks automatically, and records what you did not audit.";
const DOWNLOAD = "/downloads/dazzle-ecommerce-audit-template.xlsx";

export const metadata: Metadata = {
  title: "eCommerce Audit Template (XLSX, free)",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/templates/ecommerce-audit-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/ecommerce-audit-template/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Audit Template (XLSX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Audit Template (XLSX, free)",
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
    <div className="tplaud-head">
      <p className="tplaud-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplaud-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplaud-checks ${green ? "tplaud-checks-green" : "tplaud-checks-blue"}`}>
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
  "One row per finding, with the evidence beside it",
  "Severity, confidence and effort on scales with a test for each level",
  "Priority calculated, not argued about",
  "Impact sized only where you can show the arithmetic",
  "A coverage tab that records what you did not audit",
];

const whereCards = [
  {
    num: "01",
    label: "THIS WORKBOOK",
    title: "Recording and ranking findings",
    href: "/resources/templates/ecommerce-audit-template/",
    body: "The output layer. Use it while running any of the checklists, or while auditing in your own way entirely.",
    link: "You are here →",
  },
  {
    num: "02",
    label: "THE CHECKLISTS",
    title: "Knowing what to check",
    href: "/resources/checklists/",
    body: "Nine of them, forty-two checks each, covering SEO, CRO, product pages, paid media, technical and more. Free, and the input to this workbook.",
    link: "Browse the checklists →",
  },
  {
    num: "03",
    label: "THE ASSESSMENT",
    title: "Finding the one binding constraint",
    href: "/ecommerce-growth-assessment/",
    body: "Twelve commercial checks with published thresholds, aimed at the question of where the money is leaking rather than at a complete inventory.",
    link: "Run the assessment →",
  },
  {
    num: "04",
    label: "THE SERVICE",
    title: "Having us do it",
    href: "/ecommerce-audit/",
    body: "Five working days, the specialists who run each discipline, a ranked constraint list and a ninety-day sequence.",
    link: "Request the free audit →",
  },
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "Six summary counters and the rule the workbook exists to enforce: rank before you recommend.",
    checks: [
      "Findings logged, and how many are severity 4 or 5",
      "Quick wins: high severity at low effort",
      "Total sized impact, labelled as deliberately incomplete",
      "Findings with no evidence, and findings with no owner",
    ],
  },
  {
    icon: "fa-list-check",
    title: "Findings",
    body: "Fourteen columns, fifty-nine rows, and a priority score on every one of them that calculates from the scores you enter.",
    checks: [
      "Reference, discipline, where found, the finding itself",
      "Evidence, in its own column, because a finding without it is an opinion",
      "Severity, confidence, effort, and calculated priority",
      "Annual impact, owner, target date, status and notes",
    ],
  },
  {
    icon: "fa-ruler",
    title: "Scoring",
    body: "Three scales with a plain test for each level, so two people auditing different disciplines produce comparable numbers.",
    checks: [
      "Severity 1 to 5, from untidy to measurably costing money",
      "Confidence 1 to 5, from hunch to reproducible",
      "Effort 1 to 5, from hours to a programme",
      "How to size impact, and when not to",
    ],
  },
  {
    icon: "fa-table-cells",
    title: "Coverage",
    body: "Six disciplines, what a complete pass looks like in each, and a column to record whether you actually did it.",
    checks: [
      "Acquisition, conversion, retention, merchandising",
      "Technical, and operations and margin",
      "Which of our checklists covers each one",
      "A record of the gaps, so silence is not read as a pass",
    ],
  },
];

const tableRows: [string, string, string, string][] = [
  [
    "5",
    "Costing money today, measurably",
    "Measured and reproducible — anyone could open the same report",
    "A programme: replatform, reorganisation, supplier change",
  ],
  [
    "4",
    "Costing money, but not yet measured",
    "Measured once, plausibly stable",
    "A project: more than one team, or a dependency you do not control",
  ],
  [
    "3",
    "Limiting growth rather than losing revenue",
    "Strong inference — related numbers move as expected",
    "Weeks: a developer, a staging environment, testing",
  ],
  [
    "2",
    "A risk rather than a loss, so far",
    "Professional judgement you cannot show here",
    "Days: one person, a template change, a release",
  ],
  [
    "1",
    "Untidy. Fix it when somebody is in there anyway",
    "A hunch. It should never outrank anything",
    "Hours: one person, no approval, no deployment",
  ],
];

const steps = [
  {
    num: "01",
    title: "Agree the scales before you log anything",
    body: "Read the Scoring tab first. If two people are auditing different disciplines and scoring severity differently, the ranked list at the end is meaningless and nobody will be able to say why it feels wrong.",
  },
  {
    num: "02",
    title: "Log findings as you go, with the evidence beside them",
    body: "Not afterwards from memory. The evidence column is the one that turns a finding into something a client or a board cannot wave away, and it is the first thing missing when findings are reconstructed later.",
  },
  {
    num: "03",
    title: "Score honestly, including confidence",
    body: "Confidence is the column people are tempted to inflate. A finding you believe but cannot show scores a 2, and the formula will correctly rank it below something you can prove. That is the point.",
  },
  {
    num: "04",
    title: "Size impact only where you can show the arithmetic",
    body: "Put the working in the Notes column so somebody can disagree with it. The summary total says out loud that it is incomplete, which is more defensible than a total built partly from guesses.",
  },
  {
    num: "05",
    title: "Sort by priority and hand over ten",
    body: "Not forty. The other thirty stay in the workbook and get picked up in the next pass. An audit that hands over everything transfers the prioritisation problem to somebody who has less information than you do.",
  },
  {
    num: "06",
    title: "Fill the Coverage tab even for what you skipped",
    body: "An audit silent on retention reads as an audit that found nothing wrong with retention. Recording the gap is more useful than the appearance of completeness.",
  },
];

const mistakes = [
  {
    icon: "fa-list",
    title: "Handing over an unranked list",
    body: "Forty findings with no order transfers the hardest decision to the person least equipped to make it. They act on none of it and conclude the audit was not worth paying for.",
  },
  {
    icon: "fa-volume-high",
    title: "Letting the loudest finding win",
    body: "The finding described most dramatically is rarely the one costing the most. A severity column exists to make that visible rather than arguable.",
  },
  {
    icon: "fa-calculator",
    title: "Inventing impact figures",
    body: "A number you cannot defend discredits the findings around it. Leave it blank, say the total is incomplete, and keep the credibility of the ones you can show.",
  },
  {
    icon: "fa-user-slash",
    title: "No owner on anything",
    body: "A finding with no name against it has no failure mode, which is why it is still there at the next audit.",
  },
  {
    icon: "fa-eye-slash",
    title: "Not recording what you skipped",
    body: "Silence on a discipline is read as a clean bill of health for it. Operations and margin is the row skipped most often, and the one most likely to hold the answer.",
  },
  {
    icon: "fa-plus",
    title: "Adding up the impacts",
    body: "Two findings on the same journey rarely both deliver. Fixing the first removes part of the second opportunity, so the total overstates what you will actually get.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Findings, Scoring, Coverage"],
  ["FORMULAS", "65, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "Is this a checklist?",
    a: (
      <>
        No, and deliberately so. The{" "}
        <Link href="/resources/checklists/">checklists</Link> tell you what to look at and
        they are free. This is where the answers go, so that what you found becomes a
        ranked list rather than a document nobody acts on.
      </>
    ),
  },
  {
    q: "How is the priority score calculated?",
    a: "Severity multiplied by confidence, divided by effort. It is crude on purpose. A more sophisticated model would invite arguments about the model rather than about the findings, and would not change the top ten much.",
  },
  {
    q: "Why is confidence a separate score?",
    a: "Because it is the honest brake on severity. A finding you are certain about but that only limits growth should usually rank above one you suspect is costing money but cannot show. Without a confidence column, the person with the strongest opinion sets the order.",
  },
  {
    q: "Should I always size the annual impact?",
    a: "No. Size it where you can tie it to a measured figure and show the working in the Notes column. Everywhere else, leave it blank. The summary total states that it is incomplete, which is far more defensible than a total built partly from guesses.",
  },
  {
    q: "Can I use this for a client audit?",
    a: "Yes, commercially and without attribution. Many people will want to hide the Scoring tab before sending it on; we would leave it in, because showing the client how findings were ranked is usually what makes them trust the ranking.",
  },
  {
    q: "How many findings should I hand over?",
    a: "Around ten. The rest stay in the workbook for the next pass. Handing over forty transfers the prioritisation problem to somebody with less information than you have, and the predictable result is that nothing happens.",
  },
  {
    q: "What is the Coverage tab for?",
    a: "Recording what you did not audit. An audit that says nothing about retention is read as an audit that found nothing wrong with retention, and the gap is invisible to whoever receives it unless you write it down.",
  },
  {
    q: "Does it work in Google Sheets?",
    a: "Yes. Upload the XLSX to Drive and open it with Sheets. The formulas are IF, OR, SUM, COUNTA and COUNTIFS, which behave identically in both.",
  },
];

const related = [
  {
    img: "/images/ecommerce-audit-seo.webp",
    width: 1536,
    height: 1024,
    alt: "Performance charts open on a laptop during an eCommerce SEO audit",
    label: "CHECKLISTS",
    title: "The checklist library",
    href: "/resources/checklists/",
    body: "Nine checklists, forty-two checks each. The input to this workbook, and free.",
  },
  {
    img: "/images/ecommerce-audit-problem.webp",
    width: 1536,
    height: 1024,
    alt: "Store owner reviewing sales data for an online business that has stopped growing",
    label: "FRAMEWORK",
    title: "eCommerce growth assessment",
    href: "/ecommerce-growth-assessment/",
    body: "Twelve commercial checks with published thresholds, for finding the one binding constraint rather than a complete inventory.",
  },
  {
    img: "/images/tlm-dashboard.webp",
    width: 1536,
    height: 1024,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    label: "TEMPLATE",
    title: "eCommerce KPI dashboard template",
    href: "/resources/templates/ecommerce-kpi-dashboard-template/",
    body: "Where the operations and margin row of the Coverage tab gets its numbers.",
  },
];

export default function EcommerceAuditTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplaud-page tplaud-hero" id="tplaud-hero">
        <div className="container">
          <p className="tplaud-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>eCommerce Audit Template</span>
          </p>
          <div className="tplaud-hero-pills">
            <Link href="/resources/templates/" className="tplaud-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-audit/" className="tplaud-hero-pill">
              Audit
            </Link>
          </div>
          <h1>eCommerce Audit Template</h1>
          <p className="tplaud-hero-intro">
            Most audits do not fail at the checking stage. They fail at the handover, when
            forty unranked observations arrive with no severity, no effort estimate and no
            owner, and the person receiving them acts on none of them. This workbook is the
            part that comes after the checking.
          </p>
          <div className="tplaud-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplaud-meta-cell" key={label}>
                <p className="tplaud-meta-label">{label}</p>
                <p className="tplaud-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplaud-hero-btns">
            <a href={DOWNLOAD} className="tplaud-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplaud-contents" className="tplaud-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplaud-hero-media">
            <Image
              src="/images/ecommerce-audit-hero.webp"
              width={1536}
              height={1024}
              alt="Senior strategists reviewing eCommerce performance charts during an audit session"
              priority
            />
            <p className="tplaud-caption">
              An audit that hands over forty tasks hands over none.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplaud-page tplaud-section tplaud-pale" id="tplaud-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Our checklists tell you what to check. Nothing told you what to do with the answers."
            lead="This is the missing half, and it is the half that decides whether an audit changes anything."
          />
          <div className="tplaud-why-row">
            <div className="tplaud-why-media">
              <Image
                src="/images/how-we-work-audit-figure.webp"
                width={1920}
                height={1280}
                alt="Hands pointing at printed data charts while a team works through audit findings"
              />
            </div>
            <div className="tplaud-why-text">
              <p className="tplaud-body">
                The difference between an audit and a list of complaints is a severity
                column and an owner.
              </p>
              <p className="tplaud-body">
                There are already four free checklists on this site covering what to look
                at. What none of them do is hold the output. So an audit produces a
                document listing forty problems, the person receiving it reads the first
                six, and the work that follows is whichever finding was described most
                dramatically rather than whichever one is costing the most.
              </p>
              <p className="tplaud-body">
                The fix is unglamorous: score every finding on severity, confidence and
                effort, let the sheet rank them, and hand over ten rather than forty. The
                priority column is deliberately crude arithmetic. Its job is to stop the
                loudest finding being treated as the most important one.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplaud-closing-left">
                Two counters exist purely to catch an audit before it is presented:
                findings with no evidence, and findings with no owner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Where this sits */}
      <section className="section tplaud-page tplaud-section tplaud-white" id="tplaud-where">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where this sits"
            h2="Four things on this site have the word audit in them"
            lead="They do different jobs. This is which one you want."
          />
          <div className="tplaud-where-grid">
            {whereCards.map((c) => (
              <article className="tplaud-where-card" key={c.num}>
                <p className="tplaud-step-num">{c.num}</p>
                <p className="tplaud-where-label">{c.label}</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p className="tplaud-where-body">{c.body}</p>
                <Link href={c.href} className="tplaud-where-link">
                  {c.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 Four tabs */}
      <section className="section tplaud-page tplaud-section tplaud-white" id="tplaud-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="Small on purpose. A findings workbook with thirty columns does not get filled in."
          />
          <div className="tplaud-tabs-grid">
            {tabs.map((t) => (
              <article className="tplaud-tab-card" key={t.title}>
                <div className="tplaud-icon-head">
                  <span className="tplaud-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplaud-footer-line">
            Nothing is locked or protected. If the priority formula does not suit how you
            work, change it.
          </p>
        </div>
      </section>

      {/* §5 The scoring */}
      <section className="section tplaud-page tplaud-section tplaud-white" id="tplaud-scoring">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The scoring"
            h2="Three scales, each with a test"
            lead="Scores invented as you go are not comparable with each other, which is why the tests matter more than the numbers."
          />
          <div className="tplaud-table">
            <div className="tplaud-table-row tplaud-table-head">
              <div className="tplaud-table-cell tplaud-cell-first">Score</div>
              <div className="tplaud-table-cell">Severity means</div>
              <div className="tplaud-table-cell">Confidence means</div>
              <div className="tplaud-table-cell">Effort means</div>
            </div>
            {tableRows.map(([a, b, c, d]) => (
              <div className="tplaud-table-row" key={a}>
                <div className="tplaud-table-cell tplaud-cell-first">{a}</div>
                <div className="tplaud-table-cell">{b}</div>
                <div className="tplaud-table-cell">{c}</div>
                <div className="tplaud-table-cell">{d}</div>
              </div>
            ))}
          </div>
          <p className="tplaud-table-note">
            Priority is (severity x confidence) divided by effort. Crude, on purpose, and
            better than whichever finding was described most loudly.
          </p>
        </div>
      </section>

      {/* §6 How to use it */}
      <section className="section tplaud-page tplaud-section tplaud-pale" id="tplaud-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Running an audit that survives the handover"
            lead="The scoring takes minutes. It is the thing that makes the rest of the days worth anything."
          />
          <div className="tplaud-steps-grid">
            {steps.map((s) => (
              <article className="tplaud-step-card" key={s.num}>
                <p className="tplaud-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplaud-footer-line tplaud-footer-line-lg">
            Re-run the top ten in ninety days rather than starting a fresh audit. Progress
            against a known list beats a new list every quarter.
          </p>
        </div>
      </section>

      {/* §7 Getting it wrong */}
      <section className="section tplaud-page tplaud-section tplaud-white" id="tplaud-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways audits fail after the checking"
            lead="Every one of these is a handover problem rather than an analysis problem."
          />
          <div className="tplaud-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplaud-mistake-card" key={m.title}>
                <div className="tplaud-icon-head">
                  <span className="tplaud-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplaud-footer-line">
            If you recognise the first one, that alone is worth the ten minutes this
            workbook costs to set up.
          </p>
        </div>
      </section>

      {/* §8 Download */}
      <section className="section tplaud-page tplaud-section tplaud-white" id="tplaud-download">
        <div className="container">
          <div className="tplaud-download-panel">
            <p className="tplaud-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplaud-download-h2">eCommerce Audit Template — XLSX</h2>
            <p className="tplaud-download-body">
              A findings log with fourteen columns and a priority score that calculates
              itself, three scoring scales with a test for each level, a coverage tab
              across six disciplines, and six summary counters including the two that catch
              an audit before it embarrasses you.
            </p>
            <div className="tplaud-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplaud-meta-cell" key={label}>
                  <p className="tplaud-meta-label">{label}</p>
                  <p className="tplaud-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplaud-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplaud-download-note">
              No email address, no sign-up and no watermark. Three worked example findings
              sit at the top of the Findings tab, each labelled, and should be deleted
              before you start.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section className="section tplaud-page tplaud-section tplaud-white tplaud-faq" id="tplaud-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Audit template FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplaud-page tplaud-section tplaud-white" id="tplaud-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading" />
          <div className="tplaud-related-grid">
            {related.map((r) => (
              <article className="tplaud-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplaud-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplaud-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplaud-related-btn">
            <Link href="/guides/" className="tplaud-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplaud-page tplaud-section tplaud-cta">
        <div className="container">
          <div className="tplaud-head tplaud-cta-head">
            <h2>Rather not run it yourself?</h2>
            <p className="tplaud-lead tplaud-cta-lead">
              The free audit covers all six disciplines with the specialists who run each
              one, and arrives as a ranked constraint list with a ninety-day sequence
              rather than a list of forty things.
            </p>
            <div className="tplaud-cta-btns">
              <Link href="/ecommerce-audit/" className="tplaud-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request the
                Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="tplaud-cta-btn-ghost">
                Book a Strategy Call <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
