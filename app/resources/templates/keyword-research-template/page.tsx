import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free keyword research template for eCommerce: keyword list with opportunity scoring, page map and cluster view. Working XLSX, no email required.";
const DOWNLOAD =
  "/downloads/dazzle-keyword-research-template.xlsx";

export const metadata: Metadata = {
  title: "Keyword Research Template (Free XLSX) | Dazzle Commerce",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/keyword-research-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/keyword-research-template/",
    siteName: "Dazzle Commerce",
    title: "Keyword Research Template (Free XLSX) | Dazzle Commerce",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Keyword Research Template (Free XLSX) | Dazzle Commerce",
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
    <div className="tplkw-head">
      <p className="tplkw-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplkw-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="tplkw-checks">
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

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "Five lines on how to use the workbook and the one rule that makes keyword research work. Delete it once you have read it.",
    checks: [
      "The one-keyword-one-page rule, stated plainly",
      "What the opportunity column is and is not",
      "The order to work the tabs in",
    ],
  },
  {
    icon: "fa-table-list",
    title: "Keywords",
    body: "The working tab. Paste an export from any keyword tool into the first five columns and fill in the rest as you make decisions.",
    checks: [
      "Keyword, cluster, intent, volume, difficulty",
      "Current rank and target page",
      "Opportunity score, calculated for you",
      "Priority and notes for the things a number cannot hold",
    ],
  },
  {
    icon: "fa-sitemap",
    title: "Page map",
    body: "One row per page rather than per keyword. This is the tab that shows you two pages chasing the same term.",
    checks: [
      "Target page, page type and status",
      "One primary keyword per page, enforced by the format",
      "Secondary keywords the same page can satisfy",
      "Owner, so the work has a name attached",
    ],
  },
  {
    icon: "fa-layer-group",
    title: "Clusters",
    body: "The demand view. Where a cluster has volume and no page, you have found something worth building.",
    checks: [
      "Cluster, primary page and page type",
      "Keywords in cluster and total volume",
      "Has a page? — the column that produces the plan",
      "Gap or action for each cluster",
    ],
  },
];

const tableRows: [string, string, string][] = [
  ["Keyword", "One search term per row, lowercase", "Your keyword tool export"],
  ["Cluster", "The group of terms one page can satisfy", "Your judgement"],
  ["Intent", "Commercial, informational, navigational or transactional", "Your judgement"],
  ["Monthly volume", "Average monthly searches", "Keyword tool"],
  ["Difficulty", "Whatever difficulty score your tool produces", "Keyword tool"],
  ["Current rank", "Where you rank today, or zero", "Rank tracker or Search Console"],
  ["Target page", "The one URL that should own this term", "Your decision"],
  ["Page type", "Category, product, article, guide or hub", "Your decision"],
  ["Opportunity", "Volume divided by difficulty, rounded", "Calculated"],
  ["Priority", "High, medium or low, decided by you", "Your judgement"],
  ["Notes", "Anything the numbers do not hold", "You"],
];

const steps = [
  {
    icon: "fa-1",
    title: "Gather without judging",
    checks: [
      "Export from whichever tool you use, plus Search Console",
      "Include terms you already rank for, not just aspirational ones",
      "Add the phrases your support inbox uses",
      "Do not filter yet — filtering early hides demand",
    ],
  },
  {
    icon: "fa-2",
    title: "Cluster by what a page can satisfy",
    checks: [
      "A cluster is not a topic, it is a page’s worth of intent",
      "If two terms need different pages, they are different clusters",
      "Keep clusters small enough to write one page for",
      "Name clusters in your customers’ language, not internal jargon",
    ],
  },
  {
    icon: "fa-3",
    title: "Map one keyword to one page",
    checks: [
      "Every keyword gets exactly one target page",
      "Every page gets exactly one primary keyword",
      "Duplicates in the page map are cannibalisation, visible early",
      "Decide which page wins rather than leaving both to compete",
    ],
  },
  {
    icon: "fa-4",
    title: "Turn the gaps into a plan",
    checks: [
      "Clusters with volume and no page are your build list",
      "Pages with a keyword and no content are your rewrite list",
      "Sort by priority, not by opportunity score",
      "Give each row an owner and a date, or nothing happens",
    ],
  },
];

const mistakes = [
  {
    icon: "fa-copy",
    title: "Letting two pages share a keyword",
    body: "This is the expensive one. Two pages targeting the same intent split their signals, rank inconsistently and each underperform what one page would have achieved. The page map tab exists specifically to make it visible.",
  },
  {
    icon: "fa-ranking-star",
    title: "Sorting by volume and starting at the top",
    body: "The highest-volume term in your category is usually the hardest and the least commercially specific. A cluster of smaller, high-intent terms is nearly always the better first project.",
  },
  {
    icon: "fa-file-circle-xmark",
    title: "Researching without deciding",
    body: "A spreadsheet with four hundred keywords and no target pages is data collection, not research. The output of this work is a list of pages to build, with owners.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Keywords, Page map, Clusters"],
  ["ROWS READY", "40 blank, 4 examples"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "Which keyword tool does this work with?",
    a: "Any of them. The first five columns match what every major tool exports, so you paste rather than retype. The workbook deliberately does not depend on a particular tool’s difficulty scale, because you are comparing rows against each other rather than against an absolute.",
  },
  {
    q: "How is the opportunity score calculated?",
    a: "Monthly volume divided by difficulty, rounded to one decimal. It is a sort order rather than a truth: it ignores commercial value completely, which is why priority is a separate column you fill in yourself.",
  },
  {
    q: "What counts as a cluster?",
    a: "A group of keywords one page can satisfy properly. Not a topic, and not a category in your merchandising structure. If two terms would need different pages to answer them well, they belong in different clusters even when they sound similar.",
  },
  {
    q: "Why does the page map only allow one primary keyword?",
    a: "Because cannibalisation is the most common and most expensive mistake in eCommerce keyword research. Forcing one primary keyword per page makes the conflict visible in the spreadsheet rather than six months later in your rankings.",
  },
  {
    q: "Does this work for marketplace keyword research?",
    a: (
      <>
        Partly. The structure holds, but marketplace search behaves differently and the
        page map concept does not apply in the same way. The{" "}
        <Link href="/resources/checklists/amazon-listing-checklist/">
          Amazon listing checklist
        </Link>{" "}
        covers marketplace keyword work specifically.
      </>
    ),
  },
  {
    q: "Will it open in Google Sheets?",
    a: "Yes. It is a standard XLSX with no macros, so Google Sheets, Numbers and LibreOffice all open it and the formulas carry across intact.",
  },
  {
    q: "How often should keyword research be redone?",
    a: "A full pass once a year for most stores, with the page map kept current as pages are added. The cluster view is worth revisiting quarterly, because new demand appears faster than existing demand disappears.",
  },
  {
    q: "Can you do this for us?",
    a: (
      <>
        Yes, it is part of <Link href="/ecommerce-seo/">our eCommerce SEO work</Link>,
        and a lighter version of it is included in the{" "}
        <Link href="/ecommerce-audit/">free audit</Link> so you can see the approach
        before committing to anything.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    label: "CHECKLIST",
    title: "eCommerce SEO Checklist",
    href: "/resources/checklists/ecommerce-seo-checklist/",
    body: "Forty-two checks covering the technical and architectural work that has to be right before keywords matter.",
  },
  {
    img: "/images/gdx-shopseo.webp",
    width: 1792,
    height: 1344,
    alt: "Store owner managing orders and product data for an online Shopify store",
    label: "GUIDE",
    title: "The Complete Guide to Shopify SEO",
    href: "/guides/shopify-seo/",
    body: "How keyword mapping works within Shopify’s fixed URL structures, with the constraints stated plainly.",
  },
  {
    img: "/images/tlm-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    label: "TEMPLATE",
    title: "eCommerce KPI Dashboard Template",
    href: "/resources/templates/ecommerce-kpi-dashboard-template/",
    body: "The reporting counterpart: monthly trading, channel mix and contribution margin in one workbook.",
  },
];

export default function KeywordResearchTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplkw-page tplkw-hero" id="tplkw-hero">
        <div className="container">
          <p className="tplkw-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>Keyword Research Template</span>
          </p>
          <div className="tplkw-hero-pills">
            <Link href="/resources/templates/" className="tplkw-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-seo/" className="tplkw-hero-pill">
              eCommerce SEO
            </Link>
          </div>
          <h1>Keyword Research Template for eCommerce</h1>
          <p className="tplkw-hero-intro">
            A working spreadsheet rather than an article about one. Four tabs, an
            opportunity score that calculates itself, and a page map built to expose the
            cannibalisation that most keyword research quietly creates.
          </p>
          <div className="tplkw-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplkw-meta-cell" key={label}>
                <p className="tplkw-meta-label">{label}</p>
                <p className="tplkw-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplkw-hero-btns">
            <a href={DOWNLOAD} className="tplkw-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplkw-contents" className="tplkw-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplkw-hero-media">
            <Image
              src="/images/chkx-howto.webp"
              width={1920}
              height={1280}
              alt="Writing notes beside a laptop while working through keyword research"
              priority
            />
            <p className="tplkw-caption">
              Keyword research is a page-mapping exercise. The spreadsheet is where that
              becomes visible.
            </p>
          </div>
        </div>
      </section>

      {/* §2 What is inside */}
      <section className="section tplkw-page tplkw-section tplkw-pale" id="tplkw-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs, each with one job"
            lead="The workbook is deliberately small. Keyword research spreadsheets fail by growing columns nobody fills in."
          />
          <div className="tplkw-tabs-grid">
            {tabs.map((t) => (
              <article className="tplkw-tab-card" key={t.title}>
                <div className="tplkw-icon-head">
                  <span className="tplkw-icon-tile">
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

      {/* §3 The structure */}
      <section className="section tplkw-page tplkw-section tplkw-white" id="tplkw-structure">
        <div className="container">
          <SectionHead
            icon="fa-diagram-project"
            eyebrow="The structure"
            h2="Columns on the Keywords tab"
            lead="So you can see whether it fits your process before downloading anything."
          />
          <div className="tplkw-table">
            <div className="tplkw-table-row tplkw-table-head">
              <div className="tplkw-table-cell tplkw-cell-first">Column</div>
              <div className="tplkw-table-cell">What goes in it</div>
              <div className="tplkw-table-cell">Source</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplkw-table-row" key={a}>
                <div className="tplkw-table-cell tplkw-cell-first">{a}</div>
                <div className="tplkw-table-cell">{b}</div>
                <div className="tplkw-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplkw-table-note">
            The opportunity column is a sort order, not a truth. It ignores commercial
            value entirely, which is why priority is a separate human column.
          </p>
        </div>
      </section>

      {/* §4 How to use it */}
      <section className="section tplkw-page tplkw-section tplkw-pale" id="tplkw-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Four passes through the workbook"
            lead="Work in this order. Doing the page map before the clustering is the most common way to end up with a spreadsheet nobody acts on."
          />
          <div className="tplkw-steps-grid">
            {steps.map((s) => (
              <article className="tplkw-step-card" key={s.title}>
                <div className="tplkw-icon-head">
                  <span className="tplkw-icon-tile">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <Checks items={s.checks} />
              </article>
            ))}
          </div>
          <p className="tplkw-footer-line tplkw-footer-line-lg">
            A finished workbook should produce two lists: pages to build and pages to
            rewrite. If it has not produced those, the mapping pass is not done.
          </p>
        </div>
      </section>

      {/* §5 Common mistakes */}
      <section className="section tplkw-page tplkw-section tplkw-white" id="tplkw-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="What goes wrong with keyword research"
            lead="Three failure modes that turn a good research pass into a spreadsheet nobody opens again."
          />
          <div className="tplkw-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplkw-mistake-card" key={m.title}>
                <div className="tplkw-icon-head">
                  <span className="tplkw-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplkw-footer-line">
            If you only fill in two tabs, make them Page map and Clusters. The keyword
            list is the input; those two are the output.
          </p>
        </div>
      </section>

      {/* §6 Download */}
      <section className="section tplkw-page tplkw-section tplkw-pale" id="tplkw-download">
        <div className="container">
          <div className="tplkw-download-panel">
            <p className="tplkw-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplkw-download-h2">Keyword Research Template — XLSX</h2>
            <p className="tplkw-download-body">
              Four tabs with working formulas and example rows you delete. Opens in Excel,
              Google Sheets, Numbers and LibreOffice. No macros, so nothing is blocked by
              your IT policy.
            </p>
            <div className="tplkw-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplkw-meta-cell" key={label}>
                  <p className="tplkw-meta-label">{label}</p>
                  <p className="tplkw-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplkw-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplkw-download-note">
              No email address, no sign-up and no watermark. If a formula is wrong,{" "}
              <Link href="/contact/">tell us</Link> and we will fix it.
            </p>
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section tplkw-page tplkw-section tplkw-white tplkw-faq" id="tplkw-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Keyword research template FAQs"
            lead="What people ask before and after downloading."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related */}
      <section className="section tplkw-page tplkw-section tplkw-white" id="tplkw-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="What to do with the workbook once it is filled in."
          />
          <div className="tplkw-related-grid">
            {related.map((r) => (
              <article className="tplkw-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplkw-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplkw-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplkw-related-btn">
            <Link href="/guides/" className="tplkw-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue tplkw-page tplkw-section tplkw-cta">
        <div className="container">
          <div className="tplkw-head tplkw-cta-head">
            <h2>Want the research done properly, once?</h2>
            <p className="tplkw-lead tplkw-cta-lead">
              A free eCommerce audit includes a keyword and page-mapping pass on your own
              store, so you can see where demand exists that you have no page for.
            </p>
            <div className="tplkw-cta-btns">
              <Link href="/ecommerce-audit/" className="tplkw-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your
                free eCommerce audit
              </Link>
              <Link href="/ecommerce-seo/" className="tplkw-cta-btn-ghost">
                See our SEO services{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
