import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free eCommerce KPI dashboard template that calculates through to contribution margin, not just revenue and ROAS. Working XLSX, no email required.";
const DOWNLOAD =
  "/downloads/dazzle-ecommerce-kpi-dashboard-template.xlsx";

export const metadata: Metadata = {
  title: "eCommerce KPI Dashboard Template (XLSX) | Dazzle Commerce",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/ecommerce-kpi-dashboard-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/ecommerce-kpi-dashboard-template/",
    siteName: "Dazzle Commerce",
    title: "eCommerce KPI Dashboard Template (XLSX) | Dazzle Commerce",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce KPI Dashboard Template (XLSX) | Dazzle Commerce",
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
    <div className="tplkpi-head">
      <p className="tplkpi-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplkpi-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplkpi-checks ${green ? "tplkpi-checks-green" : "tplkpi-checks-blue"}`}>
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
  "Returns come out before anything else is calculated",
  "Cost of goods, fulfilment and media all sit in the same row",
  "Contribution margin appears as a column, not as a footnote",
  "Blended ROAS and CAC replace platform-reported figures",
  "Channel mix shows which channel actually pays for itself",
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "What to put where, which column matters most, and the one number to watch if you only watch one.",
    checks: [
      "Where each input comes from",
      "How returns should be entered",
      "What to include in ad spend for a true blended figure",
    ],
  },
  {
    icon: "fa-calendar-days",
    title: "Monthly",
    body: "Twelve months by sixteen columns. You fill eight; the workbook calculates the other eight and totals the year.",
    checks: [
      "Sessions, orders, revenue, COGS, fulfilment, returns, ad spend",
      "Conversion rate, AOV and net revenue, calculated",
      "Gross profit, contribution and contribution margin",
      "Blended ROAS and blended CAC",
    ],
  },
  {
    icon: "fa-diagram-project",
    title: "Channel mix",
    body: "Seven channels with the same treatment, so you can see which channel is carrying the business and which is being carried.",
    checks: [
      "Sessions, orders, revenue and spend per channel",
      "Conversion rate, AOV, ROAS and CAC per channel",
      "Share of revenue, calculated against the total",
      "A totals row that reconciles with the monthly tab",
    ],
  },
  {
    icon: "fa-book",
    title: "Definitions",
    body: "Every metric, its formula, what it tells you and the mistake people usually make reading it.",
    checks: [
      "Nine metrics defined with their formulas",
      "The common misreading for each one",
      "Useful for onboarding somebody new to the numbers",
    ],
  },
];

const tableRows: [string, string, string][] = [
  ["Sessions", "You", "Analytics"],
  ["Orders", "You", "Platform"],
  ["Revenue", "You", "Platform, gross of returns"],
  ["COGS", "You", "Finance or platform cost fields"],
  ["Shipping & fulfilment", "You", "Carrier invoices or 3PL"],
  ["Returns value", "You", "Platform, entered as a positive"],
  ["Ad spend", "You", "All paid channels combined"],
  ["Conversion rate", "Workbook", "Orders / sessions"],
  ["AOV", "Workbook", "Revenue / orders"],
  ["Net revenue", "Workbook", "Revenue − returns"],
  ["Gross profit", "Workbook", "Net revenue − COGS"],
  ["Contribution", "Workbook", "Gross profit − fulfilment − media"],
  ["Contribution margin", "Workbook", "Contribution / net revenue"],
  ["Blended ROAS", "Workbook", "Revenue / ad spend"],
  ["Blended CAC", "Workbook", "Ad spend / orders"],
];

const habits = [
  {
    icon: "fa-1",
    title: "Fill it on a fixed day",
    checks: [
      "Same day each month, before anyone asks for numbers",
      "Eight figures takes about twenty minutes to gather",
      "Use the same source each time, even if it is imperfect",
      "Consistency matters more than precision for a trend",
    ],
  },
  {
    icon: "fa-2",
    title: "Read contribution first",
    checks: [
      "Column M is the number the business runs on",
      "Revenue can rise while contribution falls — watch for it",
      "Contribution margin percentage shows whether scale is helping",
      "If both are flat, the growth is not real",
    ],
  },
  {
    icon: "fa-3",
    title: "Use blended, not platform figures",
    checks: [
      "Ad platforms each claim the same conversions",
      "Blended ROAS cannot double-count, because it starts from revenue",
      "Blended CAC is what an order actually costs to buy",
      "Keep platform reporting for optimisation, not for decisions",
    ],
  },
  {
    icon: "fa-4",
    title: "Review the channel mix quarterly",
    checks: [
      "Share of revenue reveals concentration risk",
      "CAC per channel shows where the next pound should go",
      "Channels with high ROAS and tiny volume are usually branded search",
      "Do not cut a channel on one quarter of data",
    ],
  },
];

const mistakes = [
  {
    icon: "fa-chart-pie",
    title: "Reporting platform ROAS as if it were business ROAS",
    body: "Every ad platform claims the conversions it can see, so the sum of platform-reported revenue routinely exceeds actual revenue. Blended ROAS cannot double-count because it divides real revenue by total spend.",
  },
  {
    icon: "fa-box-open",
    title: "Leaving returns out of the model",
    body: "In apparel and furniture, returns can take a fifth of revenue back out. A report that ignores them prices your marketing against money you never kept.",
  },
  {
    icon: "fa-receipt",
    title: "Understating the cost of acquisition",
    body: "Media spend alone is not what an order costs. Agency fees, tools, creative production and discounting all belong in the number if the number is going to inform a decision.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Monthly, Channel mix, Definitions"],
  ["INPUTS", "8 columns per month"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "What do I need before I can fill this in?",
    a: "Eight figures a month: sessions, orders, revenue, cost of goods, fulfilment cost, returns value and ad spend. Every one is available from your platform, your analytics and your ad accounts without any integration work.",
  },
  {
    q: "What should I include in ad spend?",
    a: "Everything you spend to acquire customers, which for a true blended figure means media plus agency fees, tools and creative production. Excluding them is the most common way this model flatters a business, and it is also the most common reason a CAC figure turns out to be wrong.",
  },
  {
    q: "Why does contribution matter more than gross profit?",
    a: "Gross profit stops after cost of goods, which leaves fulfilment and media outside the number. Contribution includes both, so it answers the question a business owner is actually asking: after everything it took to sell and ship this, what is left?",
  },
  {
    q: "Is blended ROAS better than platform ROAS?",
    a: "For decisions, yes. Platform ROAS is useful for optimising within a channel and unreliable across channels, because each platform claims conversions the others also claim. Blended ROAS starts from your actual revenue, so it cannot double-count.",
  },
  {
    q: "Can I add my own metrics?",
    a: "Yes, the workbook is unlocked. Add columns to the right of the calculated ones so the existing formulas keep their references, and add a line to the definitions tab so the next person knows what your metric means.",
  },
  {
    q: "Will the formulas survive in Google Sheets?",
    a: "Yes. Everything uses standard functions with error handling, so they carry across to Google Sheets, Numbers and LibreOffice unchanged.",
  },
  {
    q: "Should I report weekly instead?",
    a: "Below a few thousand orders a month, weekly eCommerce reporting mostly produces noise. Monthly is enough to see a trend and slow enough that people act on it rather than react to it.",
  },
  {
    q: "Can you set this up properly for us?",
    a: (
      <>
        Yes. Reporting that reconciles platform, analytics and finance data is part of{" "}
        <Link href="/ecommerce-management/">eCommerce management</Link>, and the{" "}
        <Link href="/ecommerce-audit/">free audit</Link> includes a check on whether your
        current numbers reconcile at all.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "INSIGHT",
    title: "Why ROAS reports hide margin problems",
    href: "/blog/why-roas-reports-hide-margin-problems/",
    body: "The arithmetic behind this workbook, and why a healthy ROAS can sit on top of an unprofitable channel.",
  },
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO Checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "If conversion rate is the weak column, forty checks on product pages, basket and checkout.",
  },
  {
    img: "/images/chkx-howto.webp",
    width: 1920,
    height: 1280,
    alt: "Writing notes beside a laptop while working through keyword research",
    label: "TEMPLATE",
    title: "Keyword Research Template",
    href: "/resources/templates/keyword-research-template/",
    body: "If organic is the channel you want to grow, the research and page-mapping workbook to start from.",
  },
];

export default function EcommerceKpiDashboardTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplkpi-page tplkpi-hero" id="tplkpi-hero">
        <div className="container">
          <p className="tplkpi-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>eCommerce KPI Dashboard Template</span>
          </p>
          <div className="tplkpi-hero-pills">
            <Link href="/resources/templates/" className="tplkpi-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-management/" className="tplkpi-hero-pill">
              Reporting
            </Link>
          </div>
          <h1>eCommerce KPI Dashboard Template</h1>
          <p className="tplkpi-hero-intro">
            Most eCommerce reporting stops at revenue and ROAS, which is why so many stores
            grow revenue and lose money. This workbook takes the same figures you already
            have and carries them through to contribution margin, which is the number that
            decides whether growth was worth having.
          </p>
          <div className="tplkpi-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplkpi-meta-cell" key={label}>
                <p className="tplkpi-meta-label">{label}</p>
                <p className="tplkpi-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplkpi-hero-btns">
            <a href={DOWNLOAD} className="tplkpi-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplkpi-contents" className="tplkpi-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplkpi-hero-media">
            <Image
              src="/images/tlm-dashboard.webp"
              width={1920}
              height={1280}
              alt="Laptop showing an eCommerce performance dashboard on a clean desk"
              priority
            />
            <p className="tplkpi-caption">
              Eight inputs a month produce every metric in the workbook. Everything else
              calculates.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplkpi-page tplkpi-section tplkpi-pale" id="tplkpi-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Revenue and ROAS are the two numbers that hide the most"
            lead="A store can grow revenue every month, hit its ROAS target every month, and have less money at the end of the year than it started with."
          />
          <div className="tplkpi-why-row">
            <div className="tplkpi-why-media">
              <Image
                src="/images/tnr-charts.webp"
                width={1920}
                height={1280}
                alt="Team reviewing financial charts and channel reporting on tablets in an office"
              />
              <p className="tplkpi-caption">
                The gap between a ROAS report and a contribution report is where most
                eCommerce margin goes missing.
              </p>
            </div>
            <div className="tplkpi-why-text">
              <p className="tplkpi-body">
                It happens when returns, fulfilment and cost of goods sit outside the
                reporting. Each is invisible in a revenue chart, and together they decide
                whether the growth was real. This workbook exists to put all three inside
                the same view as your marketing numbers.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplkpi-closing-left">
                None of this requires a data warehouse. Eight figures a month, from your
                platform and your ad accounts, produce the entire model.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Four tabs */}
      <section className="section tplkpi-page tplkpi-section tplkpi-white" id="tplkpi-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="Small on purpose. Reporting workbooks fail by accumulating metrics nobody acts on."
          />
          <div className="tplkpi-tabs-grid">
            {tabs.map((t) => (
              <article className="tplkpi-tab-card" key={t.title}>
                <div className="tplkpi-icon-head">
                  <span className="tplkpi-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 The structure */}
      <section className="section tplkpi-page tplkpi-section tplkpi-pale" id="tplkpi-structure">
        <div className="container">
          <SectionHead
            icon="fa-diagram-project"
            eyebrow="The structure"
            h2="What you fill in, and what calculates"
            lead="Eight inputs a month. Everything else is derived."
          />
          <div className="tplkpi-table">
            <div className="tplkpi-table-row tplkpi-table-head">
              <div className="tplkpi-table-cell tplkpi-cell-first">Column</div>
              <div className="tplkpi-table-cell">You or the workbook?</div>
              <div className="tplkpi-table-cell">Where it comes from</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplkpi-table-row" key={a}>
                <div className="tplkpi-table-cell tplkpi-cell-first">{a}</div>
                <div className="tplkpi-table-cell">{b}</div>
                <div className="tplkpi-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplkpi-table-note">
            Include agency, tool and creative costs in ad spend if you want blended CAC to
            mean anything. Excluding them is the most common way this model flatters a
            business.
          </p>
        </div>
      </section>

      {/* §5 How to use it */}
      <section className="section tplkpi-page tplkpi-section tplkpi-white" id="tplkpi-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Four habits that make the workbook worth keeping"
            lead="A reporting file is only useful if it is filled in on a rhythm and read by somebody who can act on it."
          />
          <div className="tplkpi-habits-grid">
            {habits.map((h) => (
              <article className="tplkpi-habit-card" key={h.title}>
                <div className="tplkpi-icon-head">
                  <span className="tplkpi-icon-tile">
                    <i className={`fa-solid ${h.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{h.title}</h3>
                </div>
                <Checks items={h.checks} />
              </article>
            ))}
          </div>
          <p className="tplkpi-footer-line">
            The workbook is deliberately monthly. Weekly eCommerce reporting produces more
            noise than signal for most stores below a few thousand orders a month.
          </p>
        </div>
      </section>

      {/* §6 Common mistakes */}
      <section className="section tplkpi-page tplkpi-section tplkpi-white" id="tplkpi-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="What goes wrong with eCommerce reporting"
            lead="Three patterns that make a reporting pack look healthier than the bank account."
          />
          <div className="tplkpi-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplkpi-mistake-card" key={m.title}>
                <div className="tplkpi-icon-head">
                  <span className="tplkpi-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplkpi-footer-line">
            Our article on{" "}
            <Link href="/blog/why-roas-reports-hide-margin-problems/">
              why ROAS reports hide margin problems
            </Link>{" "}
            works through all three with the arithmetic.
          </p>
        </div>
      </section>

      {/* §7 Download */}
      <section className="section tplkpi-page tplkpi-section tplkpi-pale" id="tplkpi-download">
        <div className="container">
          <div className="tplkpi-download-panel">
            <p className="tplkpi-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplkpi-download-h2">eCommerce KPI Dashboard — XLSX</h2>
            <p className="tplkpi-download-body">
              Twelve months of trading metrics, a channel mix tab and a definitions tab.
              Fill eight columns a month and the remaining eight calculate, including
              contribution and contribution margin.
            </p>
            <div className="tplkpi-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplkpi-meta-cell" key={label}>
                  <p className="tplkpi-meta-label">{label}</p>
                  <p className="tplkpi-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplkpi-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplkpi-download-note">
              No email address, no sign-up and no watermark. Example figures are in the
              first two months and should be deleted before you start.
            </p>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section tplkpi-page tplkpi-section tplkpi-white tplkpi-faq" id="tplkpi-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="KPI dashboard template FAQs"
            lead="What people ask before and after downloading."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related */}
      <section className="section tplkpi-page tplkpi-section tplkpi-white" id="tplkpi-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go once the workbook is populated."
          />
          <div className="tplkpi-related-grid">
            {related.map((r) => (
              <article className="tplkpi-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplkpi-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplkpi-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplkpi-related-btn">
            <Link href="/guides/" className="tplkpi-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue tplkpi-page tplkpi-section tplkpi-cta">
        <div className="container">
          <div className="tplkpi-head tplkpi-cta-head">
            <h2>Do your numbers actually reconcile?</h2>
            <p className="tplkpi-lead tplkpi-cta-lead">
              A free eCommerce audit checks whether your platform, analytics and ad
              reporting agree, then puts your figures through this same model and tells you
              where the margin is going.
            </p>
            <div className="tplkpi-cta-btns">
              <Link href="/ecommerce-audit/" className="tplkpi-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/ecommerce-management/" className="tplkpi-cta-btn-ghost">
                See eCommerce management{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
