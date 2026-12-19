import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free SEO audit report template in eight sections: executive summary, five findings, what is working, and a ninety-day sequence with owners.";
const DOWNLOAD = "/downloads/dazzle-seo-audit-template.docx";

export const metadata: Metadata = {
  title: "SEO Audit Template: Report Format (DOCX, free)",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/templates/seo-audit-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/seo-audit-template/",
    siteName: "Dazzle Commerce",
    title: "SEO Audit Template: Report Format (DOCX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Audit Template: Report Format (DOCX, free)",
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
  lead?: React.ReactNode;
}) {
  return (
    <div className="tplsa-head">
      <p className="tplsa-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplsa-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplsa-checks${green ? " tplsa-checks-green" : ""}`}>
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
  ["FORMAT", "DOCX"],
  ["CONTAINS", "8 sections"],
  ["LAST UPDATED", "September 2026"],
  ["LICENCE", "Free, unrestricted"],
];

const whereCards = [
  {
    num: "01",
    label: "STEP ONE",
    title: "Knowing what to check",
    href: "/resources/checklists/ecommerce-seo-checklist/",
    body: "Forty-two checks across indexation, architecture, product pages, technical and content. Free, and the input to everything below.",
    link: "SEO checklist →",
  },
  {
    num: "02",
    label: "STEP TWO",
    title: "Recording and ranking what you found",
    href: "/resources/templates/ecommerce-audit-template/",
    body: "The working file. Severity, confidence and effort scored, priority calculated, coverage recorded. Cross-discipline, so it holds more than SEO.",
    link: "Audit workbook →",
  },
  {
    num: "03",
    label: "STEP THREE",
    title: "Handing it over",
    href: "/resources/templates/seo-audit-template/",
    body: "This document. The client-facing deliverable, SEO only, with the findings already ranked and the argument already made.",
    link: "You are here →",
  },
  {
    num: "04",
    label: "OR",
    title: "Have us run it",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, with a ranked constraint list and a ninety-day sequence.",
    link: "Request the free audit →",
  },
];

const tableRows: [string, string, string][] = [
  ["1. Executive summary", "Five sentences: the constraint, what it costs, the first thirty days, what you need from them, when to expect movement", "The only part some people read. No jargon, no tool names, no scores."],
  ["2. Where the site stands", "Ten measures with a current figure, a benchmark and a source", "Every claim later refers back to this, so it goes early and it gets a source column."],
  ["3. The five findings that matter", "One block each: finding, evidence, commercial consequence, recommendation, effort, expected change", "Five, not forty. A finding with no evidence row belongs further down or nowhere."],
  ["4. What is already working", "Best-performing templates, anything sound that should not be touched, previous work still paying", "An audit listing only faults reads as a sales document, and the faults stop being believed too."],
  ["5. Full findings by area", "Six tables: indexation, architecture, on-page, performance, off-site, measurement", "Everything else, available without competing for attention."],
  ["6. The first ninety days", "A sequence in four blocks, each with an owner and a success measure", "A sequence, not a backlog. Measurement fixes go in weeks one to two regardless of severity."],
  ["7. What this did not cover", "Out of scope, no access, other disciplines, excluded markets", "Silence on an area is read as a clean bill of health for it."],
  ["8. Method", "Crawl configuration, tools, date ranges and the known limitations of the data", "Sampled and modelled data are normal. Presenting them as exact is what causes trouble."],
];

const tabs = [
  {
    icon: "fa-file-lines",
    title: "The report",
    body: "Eight sections and an appendix, with a prompt under each heading telling you what belongs there and what does not.",
    checks: [
      "A baseline table of ten measures with a source column",
      "A repeatable block for each of the five headline findings",
      "Six area tables with severity and effort columns",
      "A ninety-day sequence with owners and success measures",
    ],
  },
  {
    icon: "fa-list-check",
    title: "The pre-send check",
    body: "Six lines at the end of the document. Run them before the report leaves your hands.",
    checks: [
      "The summary names one constraint, not five",
      "Every headline finding has evidence against it",
      "Section four is not empty",
      "Every ninety-day row has a named owner",
    ],
    footer:
      "Nothing is locked or styled to our brand. Rename it, restyle it, put your own logo on it and send it to a client.",
  },
];

const steps = [
  {
    num: "01",
    title: "Fill the baseline table first",
    body: "Ten measures with a source against each. Do this before writing any prose, because the gap between indexed pages and pages receiving any organic click usually tells you what the report is about.",
  },
  {
    num: "02",
    title: "Pick the five, and be ruthless",
    body: "Rank everything, take the top five, and put the rest in section five. If you cannot choose five, you have not finished analysing. Handing over forty transfers that job to somebody with less information than you.",
  },
  {
    num: "03",
    title: "Write the commercial consequence, not the technical one",
    body: "Duplicate canonicals is a description. Four hundred product pages competing with each other for the same query, on a catalogue where those products carry a third of revenue, is a consequence.",
  },
  {
    num: "04",
    title: "Fill section four honestly",
    body: "What is already working. It stops somebody breaking the template that carries the site during the remediation, and it is the section that makes the criticism believable.",
  },
  {
    num: "05",
    title: "Sequence the ninety days with owners outside your team",
    body: "A plan where every owner is you is a plan that stalls the first time a developer is busy. Name the client-side people and agree it before the report is sent, not after.",
  },
  {
    num: "06",
    title: "Write the executive summary last",
    body: "Five sentences, no jargon, one constraint. If you cannot name one constraint, the summary will name five and the client will act on none of them.",
  },
];

const mistakes = [
  {
    icon: "fa-screwdriver-wrench",
    title: "Organised around your tools",
    body: "A crawler section, a Search Console section, a Vitals section. Convenient to write, useless to read, and it forces the client to do the synthesis you were paid for.",
  },
  {
    icon: "fa-list-ol",
    title: "Forty findings, unranked",
    body: "The client reads six and acts on none. Five findings with evidence beat forty with screenshots, every time.",
  },
  {
    icon: "fa-image",
    title: "Screenshots instead of sentences",
    body: "A tool export is not a finding. If the chart needs a paragraph to interpret, write the paragraph and drop the chart.",
  },
  {
    icon: "fa-language",
    title: "Written in SEO vocabulary",
    body: "Canonical, hreflang and crawl budget mean nothing to the person approving the spend. Say what it costs and what changes if it is fixed.",
  },
  {
    icon: "fa-circle-check",
    title: "No section on what is working",
    body: "A report of pure criticism reads as a pitch. It also risks somebody optimising away the one template carrying the organic revenue.",
  },
  {
    icon: "fa-eye-slash",
    title: "Silent on what you could not access",
    body: "No server logs, no analytics access, staging locked. Say so. Silence is read as coverage, and the assumption surfaces later as a complaint.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "DOCX document"],
  ["SECTIONS", "8, plus appendix"],
  ["TABLES", "11, ready to fill"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "How is this different from your audit workbook?",
    a: (
      <>
        The{" "}
        <Link href="/resources/templates/ecommerce-audit-template/">
          eCommerce Audit Template
        </Link>{" "}
        is the working file: cross-discipline, scored, sorted, for the person running
        the audit. This is the deliverable: SEO only, written for the person receiving
        it. Most audits use both, in that order.
      </>
    ),
  },
  {
    q: "How long should an SEO audit report be?",
    a: "About twelve pages. Longer than that and the executive summary becomes the whole report, because it is the only part anybody finishes. If a section needs more room it is an appendix, not a longer section.",
  },
  {
    q: "Why only five findings?",
    a: "Because an unranked list of forty transfers the prioritisation problem to somebody with less information than you have, and the predictable result is that nothing happens. The other thirty are still in section five; they are just not competing for attention.",
  },
  {
    q: "Should I include screenshots?",
    a: "Sparingly, and never instead of a sentence. A tool export is evidence, not a finding. If the chart needs a paragraph to interpret, the paragraph is the content and the chart is decoration.",
  },
  {
    q: "Do I have to include what is working?",
    a: "You do not have to, and we would. It stops somebody optimising away the template that carries your organic revenue, and a report of pure criticism reads as a pitch rather than an assessment.",
  },
  {
    q: "Can I use this for client work?",
    a: "Yes, commercially, with no attribution required. Restyle it, rebrand it, put your own logo on it. It is deliberately unstyled so that rebranding it takes minutes.",
  },
  {
    q: "What if I could not get analytics access?",
    a: "Write that in section seven. An audit with gaps stated plainly is more credible than one that implies coverage it did not have, and the gap usually turns out to be a finding in itself.",
  },
  {
    q: "Is this eCommerce specific?",
    a: (
      <>
        The structure works for any site. The baseline table and the area breakdown
        assume a catalogue, so a non-eCommerce audit would swap a few rows. The{" "}
        <Link href="/resources/checklists/ecommerce-seo-checklist/">
          eCommerce SEO checklist
        </Link>{" "}
        is the eCommerce-specific input.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    label: "TEMPLATE",
    title: "eCommerce audit template",
    href: "/resources/templates/ecommerce-audit-template/",
    body: "The working file this report is written from: scored findings, calculated priority, recorded coverage.",
  },
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    label: "CHECKLIST",
    title: "eCommerce SEO checklist",
    href: "/resources/checklists/ecommerce-seo-checklist/",
    body: "Forty-two checks across indexation, architecture, product pages, technical and content.",
  },
  {
    img: "/images/ecs-technical.webp",
    width: 1536,
    height: 1024,
    alt: "HTML and CSS theme code on screen during a Shopify technical SEO review",
    label: "CHECKLIST",
    title: "Website audit checklist",
    href: "/resources/checklists/website-audit-checklist/",
    body: "Forty-two technical checks for the crawlability, indexation and performance sections.",
  },
];

export default function SeoAuditTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplsa-page tplsa-hero" id="tplsa-hero">
        <div className="container">
          <p className="tplsa-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>SEO Audit Template</span>
          </p>
          <div className="tplsa-hero-pills">
            <Link href="/resources/templates/" className="tplsa-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-seo/" className="tplsa-hero-pill">
              SEO
            </Link>
          </div>
          <h1>SEO Audit Template</h1>
          <p className="tplsa-hero-intro">
            An SEO audit usually dies in the handover. Not because the analysis was
            wrong, but because it arrived as forty findings with no order, written in the
            vocabulary of the person who ran it. This is the report format: eight
            sections, an executive summary written last and read first, and five findings
            rather than forty.
          </p>
          <div className="tplsa-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplsa-meta-cell" key={label}>
                <p className="tplsa-meta-label">{label}</p>
                <p className="tplsa-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplsa-hero-btns">
            <a href={DOWNLOAD} className="tplsa-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the DOCX
            </a>
            <a href="#tplsa-contents" className="tplsa-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplsa-hero-media">
            <Image
              src="/images/ecommerce-seo-hero.webp"
              width={1920}
              height={1280}
              alt="Performance charts open on a laptop during an eCommerce SEO audit"
              priority
            />
            <p className="tplsa-caption">
              The audit is judged on the document, by somebody who was not in the crawl.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why */}
      <section className="section tplsa-page tplsa-section tplsa-pale" id="tplsa-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Why this SEO report template is built around the decision"
            lead="An SEO report template is read by somebody who was not in the crawl, has no view on canonical tags, and is deciding whether to fund three months of work."
          />
          <div className="tplsa-why-row">
            <div className="tplsa-why-media">
              <Image
                src="/images/how-we-work-audit-figure.webp"
                width={1920}
                height={1280}
                alt="Hands pointing at printed data charts while a team works through audit findings"
              />
              <p className="tplsa-caption">
                A report organised around your tools is a report organised around your
                convenience.
              </p>
            </div>
            <div className="tplsa-why-text">
              <p className="tplsa-body">
                Most SEO audit reports are organised around the tools that produced them.
                A crawler section, a Search Console section, a Core Web Vitals section,
                each with its own screenshots. That structure is convenient for the person
                writing it and useless to the person reading it, who wants to know one
                thing: what is holding this back, and what should we do first. An SEO
                audit report template earns its place by answering that in the first five
                sentences.
              </p>
              <p className="tplsa-body">
                So this report is organised around the decision instead. The summary
                names one constraint. Five findings get the full treatment, with evidence
                and a commercial consequence. Everything else goes into a table further
                down, where it is available without competing for attention.
              </p>
              <Checks
                green
                items={[
                  "An executive summary written last and read first, in five sentences",
                  "Five findings rather than forty, each with an evidence row",
                  "A section on what is already working, so nobody breaks it",
                  "A ninety-day sequence with owners outside your own team",
                  "A section stating what you could not access or did not cover",
                ]}
              />
              <p className="tplsa-closing-left">
                No tool screenshots standing in place of an explanation. If a chart needs
                a paragraph to interpret, write the paragraph and drop the chart.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Where */}
      <section className="section tplsa-page tplsa-section tplsa-white" id="tplsa-where">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where this sits"
            h2="Three things, three jobs"
            lead="You will probably use all three on the same audit, in this order."
          />
          <div className="tplsa-where-grid">
            {whereCards.map((c) => (
              <article className="tplsa-where-card" key={c.num}>
                <p className="tplsa-step-num">{c.num}</p>
                <p className="tplsa-where-label">{c.label}</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p className="tplsa-where-body">{c.body}</p>
                <Link href={c.href} className="tplsa-where-link">
                  {c.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 The document */}
      <section className="section tplsa-page tplsa-section tplsa-white" id="tplsa-structure">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The document"
            h2="Eight sections of the SEO audit report template, in this order"
            lead="The order is the argument. The summary is written last and appears first; measurement appears last in the report and comes first in the work."
          />
          <div className="tplsa-table">
            <div className="tplsa-table-row tplsa-table-head">
              <div className="tplsa-table-cell tplsa-cell-first">Section</div>
              <div className="tplsa-table-cell">What goes in it</div>
              <div className="tplsa-table-cell">Why it is here</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplsa-table-row" key={a}>
                <div className="tplsa-table-cell tplsa-cell-first">{a}</div>
                <div className="tplsa-table-cell">{b}</div>
                <div className="tplsa-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplsa-table-note">
            Plus an appendix explaining the severity and effort scales, and a six-point
            check to run before you send it.
          </p>
        </div>
      </section>

      {/* §5 What is inside */}
      <section className="section tplsa-page tplsa-section tplsa-white" id="tplsa-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="One document, eleven tables"
            lead="Every table is empty and ready. The prompts are written to be deleted as you replace them."
          />
          <div className="tplsa-tabs-grid">
            {tabs.map((t) => (
              <article className="tplsa-tab-card" key={t.title}>
                <div className="tplsa-icon-head">
                  <span className="tplsa-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
                {t.footer ? <p>{t.footer}</p> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §6 How */}
      <section className="section tplsa-page tplsa-section tplsa-pale" id="tplsa-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Writing the report after the audit"
            lead="Half a day if the findings are already scored. Longer if they are not, and that is the part worth doing properly."
          />
          <div className="tplsa-steps-grid">
            {steps.map((s) => (
              <article className="tplsa-step-card" key={s.num}>
                <p className="tplsa-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplsa-footer-line tplsa-footer-line-lg">
            Then run the six-point check at the end of the document. It catches the things
            that get noticed in the meeting rather than at the desk.
          </p>
        </div>
      </section>

      {/* §7 Getting it wrong */}
      <section className="section tplsa-page tplsa-section tplsa-white" id="tplsa-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways audit reports fail"
            lead="None of these are analysis failures. All six happen after the work is done."
          />
          <div className="tplsa-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplsa-mistake-card" key={m.title}>
                <div className="tplsa-icon-head">
                  <span className="tplsa-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplsa-footer-line">
            If your last report had no section four and no section seven, adding both is
            worth more than another crawl.
          </p>
        </div>
      </section>

      {/* §8 Download */}
      <section className="section tplsa-page tplsa-section tplsa-white" id="tplsa-download">
        <div className="container">
          <div className="tplsa-download-panel">
            <p className="tplsa-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplsa-download-h2">SEO Audit Report — DOCX</h2>
            <p className="tplsa-download-body">
              Eight sections with prompts you delete as you replace them, eleven tables
              ready to fill, a scoring appendix, and a six-point check to run before you
              send it. Written to produce twelve pages rather than forty.
            </p>
            <div className="tplsa-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplsa-meta-cell" key={label}>
                  <p className="tplsa-meta-label">{label}</p>
                  <p className="tplsa-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplsa-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the DOCX
              </a>
            </div>
            <p className="tplsa-download-note">
              No email address, no sign-up and no watermark. Rebrand it, rename it, put
              your own logo on it and send it to a client.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section
        className="section tplsa-page tplsa-section tplsa-white tplsa-faq"
        id="tplsa-faqs"
      >
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="SEO audit report FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplsa-page tplsa-section tplsa-white" id="tplsa-related">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep going"
            h2="Related templates and checklists"
          />
          <div className="tplsa-related-grid">
            {related.map((r) => (
              <article className="tplsa-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplsa-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplsa-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplsa-related-btn">
            <Link href="/guides/" className="tplsa-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplsa-page tplsa-section tplsa-cta">
        <div className="container">
          <div className="tplsa-head tplsa-cta-head">
            <h2>Rather receive one than write one?</h2>
            <p className="tplsa-lead tplsa-cta-lead">
              The free audit covers SEO alongside five other disciplines, arrives as a
              ranked constraint list with a ninety-day sequence, and is run by the
              specialists who do each discipline daily.
            </p>
            <div className="tplsa-cta-btns">
              <Link href="/ecommerce-audit/" className="tplsa-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request the
                Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="tplsa-cta-btn-ghost">
                Book a Strategy Call{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
