import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free eCommerce competitor analysis template: ten competitors across fourteen dimensions, then gap scoring that tells you which gaps are worth closing.";
const DOWNLOAD =
  "/downloads/dazzle-competitor-analysis-template.xlsx";

export const metadata: Metadata = {
  title: "Competitor Analysis Template for eCommerce (XLSX)",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/competitor-analysis-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/competitor-analysis-template/",
    siteName: "Dazzle Commerce",
    title: "Competitor Analysis Template for eCommerce (XLSX)",
    description: DESC,
    modifiedTime: "2026-09-15T22:11:15",
  },
  twitter: {
    card: "summary_large_image",
    title: "Competitor Analysis Template for eCommerce (XLSX)",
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
    <div className="tplcm-head">
      <p className="tplcm-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplcm-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplcm-checks ${green ? "tplcm-checks-green" : "tplcm-checks-blue"}`}>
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
  "Fourteen dimensions, from price index to content depth",
  "Best in set calculated per dimension, with direction handled",
  "Priority as matters divided by effort, not a made-up index",
  "A method tab stating where each number comes from and its trap",
  "A last-checked column, because stale competitor data gets quoted",
];

const tableRows: [string, string, string][] = [
  [
    "Price index against you",
    "A basket of ten comparable items, theirs divided by yours",
    "Comparing one hero SKU. Every retailer has a loss leader and it says nothing about the range.",
  ],
  [
    "Range, SKUs in category",
    "Their category page count, in the category you compete in",
    "Counting their whole catalogue against your one category.",
  ],
  [
    "Free delivery threshold",
    "Their basket, or the banner if it is honest",
    "Copying it without checking your own contribution. Their margin is not your margin.",
  ],
  [
    "Delivery promise",
    "The date shown on a product page before the basket",
    "Reading the small print instead. The shopper reads the page.",
  ],
  [
    "Returns window",
    "Their returns policy page",
    "Almost none. This is usually the cheapest gap on the sheet to close.",
  ],
  [
    "Reviews and rating",
    "Their product or store reviews",
    "Cumulative totals favour age. A ten-year-old store with 15,000 reviews is not ten times better.",
  ],
  [
    "Paid search presence",
    "Search your commercial terms daily for a week, score 0 to 5",
    "One search on one day. Ad delivery is lumpy and you will get a false reading.",
  ],
  [
    "Content depth",
    "Guides, category copy and comparison pages, scored 0 to 5",
    "Counting blog posts. Ten thin posts score lower than two genuinely useful guides.",
  ],
];

const tabs = [
  {
    icon: "fa-book-open",
    title: "Read me",
    body: "Seven counters, including the one that catches analysis without a decision.",
    checks: [
      "Competitors tracked and dimensions measured",
      "Where you are ahead and where you are behind",
      "Highest priority score across the gaps you scored",
      "Rows scored but with no action written against them",
    ],
  },
  {
    icon: "fa-users",
    title: "Competitors",
    body: "Ten rows, sixteen columns, covering price, range, delivery, returns, reviews, paid presence, content and lifecycle.",
    checks: [
      "A type column, because a marketplace seller is not a direct competitor",
      "A last-checked column, dated",
      "Three worked examples, each labelled, to delete",
    ],
  },
  {
    icon: "fa-chart-column",
    title: "Gaps",
    body: "Nine dimensions with the best in your set calculated automatically, direction handled per row, and a priority score.",
    checks: [
      "Best in set from MAX or MIN depending on the dimension",
      "Gap in the unit of the row, with Ahead where you lead",
      "Priority as matters divided by effort",
      "An action column, and the Read me counts the empty ones",
    ],
  },
  {
    icon: "fa-compass",
    title: "Method",
    body: "How to choose the competitor set, where every number comes from, and three cautions.",
    checks: [
      "Four competitor types and how much weight each deserves",
      "The trap under every column",
      "Why you should not try to close every gap",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Choose the set by who your customers compare you with",
    body: "Not by who you think about at the weekend. Search your top three commercial terms and note who appears repeatedly. Four to six competitors is the working range; ten is a research project that never finishes.",
  },
  {
    num: "02",
    title: "Mark the type honestly",
    body: "A marketplace seller competes with you on price and delivery and not on brand or content. Scoring them on content depth and then panicking about the gap is a common and expensive misreading.",
  },
  {
    num: "03",
    title: "Build the price index from a basket, not a hero product",
    body: "Ten comparable items, theirs divided by yours. Every retailer has one loss leader, and benchmarking against it will tell you that you are expensive when you are not.",
  },
  {
    num: "04",
    title: "Score paid presence over a week",
    body: "Ad delivery is lumpy. One search on one afternoon tells you who was in the auction that afternoon, which is not the same question.",
  },
  {
    num: "05",
    title: "Fill your own figures on the Gaps tab",
    body: "Best in set calculates itself from whatever you entered. Then score Matters and Effort only on the rows where the gap is positive.",
  },
  {
    num: "06",
    title: "Write an action on three rows and stop",
    body: "The Read me counts scored rows with no action, and the target is not zero. It is three actions and six rows you consciously decided to leave.",
  },
];

const mistakes = [
  {
    icon: "fa-users",
    title: "Benchmarking the wrong set",
    body: "The companies you think about are rarely the ones your customer had open in another tab. Pick them from your own search results, not from memory.",
  },
  {
    icon: "fa-tag",
    title: "A price index built from one product",
    body: "Every retailer has a loss leader. Comparing against it will tell you that you are expensive across a range where you are not.",
  },
  {
    icon: "fa-copy",
    title: "Trying to close every gap",
    body: "Matching on price, range, delivery and returns at once means matching a cost base you cannot see. Pick two that matter to your customer.",
  },
  {
    icon: "fa-star",
    title: "Reading review counts as quality",
    body: "They are cumulative, so they mostly measure age. Read the recent reviews instead; the total tells you almost nothing.",
  },
  {
    icon: "fa-clock-rotate-left",
    title: "Never re-running it",
    body: "A sheet from eighteen months ago still gets quoted in meetings as if it were current. Date it, and redo it quarterly.",
  },
  {
    icon: "fa-table-cells",
    title: "Stopping at the grid",
    body: "Fourteen columns of numbers with no statement about which matter is a document people admire and nobody acts on.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Competitors, Gaps, Method"],
  ["FORMULAS", "34, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "How many competitors should I track?",
    a: "Four to six. Ten is the maximum the sheet holds and it is more than most teams will maintain. A set you re-check quarterly beats a larger set you fill in once and quote for two years.",
  },
  {
    q: "How is the priority score calculated?",
    a: "Matters divided by effort, both scored one to five, and only on rows where the gap is against you. It deliberately ignores the size of the gap, because gaps are measured in different units per row and multiplying days by SKUs produces a number that looks precise and means nothing.",
  },
  {
    q: "Should marketplace sellers be in the same sheet?",
    a: "Yes, with the type column marked. They compete with you on price and delivery and barely at all on content or brand, so the type column is what stops you reading a content gap against a seller who was never going to have content.",
  },
  {
    q: "What is a price index?",
    a: "Their price for a basket of comparable items divided by yours. 1.08 means they are eight per cent more expensive across the basket. Use ten items rather than one, because every retailer has a loss leader.",
  },
  {
    q: "How do I score content depth?",
    a: "Zero to five, judged on buying guides, category copy and comparison pages rather than blog post count. Ten thin posts score lower than two genuinely useful guides, and the score is a judgement you should be able to defend.",
  },
  {
    q: "How often should I redo it?",
    a: "Quarterly, and date it each time. The Last checked column exists because the alternative is somebody quoting an eighteen-month-old delivery promise in a pricing meeting.",
  },
  {
    q: "Does this compare platforms or suppliers?",
    a: (
      <>
        No, it benchmarks competing retailers. For choosing between platforms or
        marketplaces, the <Link href="/guides/comparisons/">comparison guides</Link> cover
        that decision directly.
      </>
    ),
  },
  {
    q: "Does it work in Google Sheets?",
    a: "Yes. MAX, MIN, COUNT, COUNTIF, COUNTIFS, AVERAGE and ROUND all behave identically. Upload the XLSX to Drive and open it with Sheets.",
  },
];

const related = [
  {
    img: "/images/resx-category.webp",
    width: 1536,
    height: 1024,
    alt: "Laptop showing a search engine results page used to research category page demand",
    label: "GUIDES",
    title: "Platform and marketplace comparisons",
    href: "/guides/comparisons/",
    body: "For choosing between platforms or marketplaces, which is a different decision from benchmarking rivals.",
  },
  {
    img: "/images/how-we-work-audit-figure.webp",
    width: 1920,
    height: 1280,
    alt: "Hands pointing at printed data charts while a team works through audit findings",
    label: "TEMPLATE",
    title: "eCommerce audit template",
    href: "/resources/templates/ecommerce-audit-template/",
    body: "Where findings about your own store go, scored and ranked with the same kind of arithmetic.",
  },
  {
    img: "/images/tlm-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    label: "TEMPLATE",
    title: "eCommerce KPI dashboard",
    href: "/resources/templates/ecommerce-kpi-dashboard-template/",
    body: "Your own numbers, calculated through to contribution, which is what the Gaps tab compares against.",
  },
];

export default function CompetitorAnalysisTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplcm-page tplcm-hero" id="tplcm-hero">
        <div className="container">
          <p className="tplcm-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>Competitor Analysis Template</span>
          </p>
          <div className="tplcm-hero-pills">
            <Link href="/resources/templates/" className="tplcm-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-marketing/" className="tplcm-hero-pill">
              Strategy
            </Link>
          </div>
          <h1>Competitor Analysis Template</h1>
          <p className="tplcm-hero-intro">
            Most competitor analysis stops at the grid, which is the easy half. The result
            is a handsome document everybody admires and nobody acts on, because it records
            where you stand without ever saying what to do about it. This one has a second
            tab that does.
          </p>
          <div className="tplcm-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplcm-meta-cell" key={label}>
                <p className="tplcm-meta-label">{label}</p>
                <p className="tplcm-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplcm-hero-btns">
            <a href={DOWNLOAD} className="tplcm-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplcm-contents" className="tplcm-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplcm-hero-media">
            <Image
              src="/images/how-we-work-report.webp"
              width={1920}
              height={1280}
              alt="Comparing a printed report against a laptop"
              priority
            />
            <p className="tplcm-caption">
              Benchmarking the wrong set of competitors invalidates everything that comes
              after it.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplcm-page tplcm-section tplcm-pale" id="tplcm-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="The grid is the easy half"
            lead="Recording where you stand is research. Deciding which gap to close is the work."
          />
          <div className="tplcm-why-row">
            <div className="tplcm-why-media">
              <Image
                src="/images/tnr-hero.webp"
                width={1920}
                height={1280}
                alt="Two colleagues reviewing performance data on a laptop at a shared desk"
              />
              <p className="tplcm-caption">
                Matching a competitor on price, range, delivery and returns at once means
                matching a cost base you cannot see.
              </p>
            </div>
            <div className="tplcm-why-text">
              <p className="tplcm-body">
                A competitor grid is satisfying to build and easy to circulate. It is also,
                on its own, inert: fourteen columns of numbers with no statement about which
                of them matters, so everybody reads their own priority into it and nothing
                changes. The second tab exists to force the uncomfortable part.
              </p>
              <p className="tplcm-body">
                It works out the best figure in your set for each dimension, compares it
                with yours, and asks you two questions about every gap: does this matter to
                your customer, and what would it cost to close. Priority is one divided by
                the other, and the rows where you are ahead say Ahead rather than a score.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplcm-closing-left">
                Gaps are measured in the unit of their row, so they are not comparable
                across rows. That is exactly why priority ignores the size of the gap and
                uses your judgement of what matters instead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Dimensions */}
      <section className="section tplcm-page tplcm-section tplcm-white" id="tplcm-dimensions">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The dimensions"
            h2="Fourteen columns, and the trap in each"
            lead="The Method tab in the file carries this same table, so whoever fills it in has it beside them."
          />
          <div className="tplcm-table">
            <div className="tplcm-table-row tplcm-table-head">
              <div className="tplcm-table-cell tplcm-cell-first">Dimension</div>
              <div className="tplcm-table-cell">Where the number comes from</div>
              <div className="tplcm-table-cell">The trap</div>
            </div>
            {tableRows.map(([a, b, c]) => (
              <div className="tplcm-table-row" key={a}>
                <div className="tplcm-table-cell tplcm-cell-first">{a}</div>
                <div className="tplcm-table-cell">{b}</div>
                <div className="tplcm-table-cell">{c}</div>
              </div>
            ))}
          </div>
          <p className="tplcm-table-note">
            Plus emails per week, subscription or loyalty, type, URL, last checked and a
            notes column — which is the most useful column in the file and the one people
            leave empty.
          </p>
        </div>
      </section>

      {/* §4 Four tabs */}
      <section className="section tplcm-page tplcm-section tplcm-white" id="tplcm-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="Two of them are the analysis. The other two stop it going wrong."
          />
          <div className="tplcm-tabs-grid">
            {tabs.map((t) => (
              <article className="tplcm-tab-card" key={t.title}>
                <div className="tplcm-icon-head">
                  <span className="tplcm-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplcm-footer-line">
            Nothing is locked. If a dimension does not matter in your category, delete the
            row and the Gaps tab keeps working.
          </p>
        </div>
      </section>

      {/* §5 How to use it */}
      <section className="section tplcm-page tplcm-section tplcm-pale" id="tplcm-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="From blank sheet to three decisions"
            lead="Half a day if you are honest about the competitor set. A week if you start with the grid."
          />
          <div className="tplcm-steps-grid">
            {steps.map((s) => (
              <article className="tplcm-step-card" key={s.num}>
                <p className="tplcm-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplcm-footer-line tplcm-footer-line-lg">
            Re-run it quarterly and date it. A competitor sheet from eighteen months ago is
            worse than none, because it gets quoted as if it were current.
          </p>
        </div>
      </section>

      {/* §6 Getting it wrong */}
      <section className="section tplcm-page tplcm-section tplcm-white" id="tplcm-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways competitor analysis wastes a week"
            lead="The first one invalidates everything after it, which is why it is first."
          />
          <div className="tplcm-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplcm-mistake-card" key={m.title}>
                <div className="tplcm-icon-head">
                  <span className="tplcm-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplcm-footer-line">
            If only one of these applies to your last competitor review, it is almost always
            the last one.
          </p>
        </div>
      </section>

      {/* §7 Download */}
      <section className="section tplcm-page tplcm-section tplcm-white" id="tplcm-download">
        <div className="container">
          <div className="tplcm-download-panel">
            <p className="tplcm-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplcm-download-h2">Competitor Analysis — XLSX</h2>
            <p className="tplcm-download-body">
              Ten competitor rows across fourteen dimensions, nine gap rows that calculate
              the best in your set and where you sit against it, a priority score, and a
              method tab that says where every number comes from and what the trap is.
            </p>
            <div className="tplcm-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplcm-meta-cell" key={label}>
                  <p className="tplcm-meta-label">{label}</p>
                  <p className="tplcm-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplcm-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplcm-download-note">
              No email address, no sign-up and no watermark. Three worked example
              competitors sit at the top of the Competitors tab and should be deleted
              before you start.
            </p>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section tplcm-page tplcm-section tplcm-white tplcm-faq" id="tplcm-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Competitor analysis FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related */}
      <section className="section tplcm-page tplcm-section tplcm-white" id="tplcm-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related templates and guides" />
          <div className="tplcm-related-grid">
            {related.map((r) => (
              <article className="tplcm-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplcm-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplcm-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplcm-related-btn">
            <Link href="/guides/" className="tplcm-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue tplcm-page tplcm-section tplcm-cta">
        <div className="container">
          <div className="tplcm-head tplcm-cta-head">
            <h2>Know the gaps and not the order?</h2>
            <p className="tplcm-lead tplcm-cta-lead">
              The free audit looks at your store rather than at theirs, and produces a
              ranked constraint list across six disciplines with a ninety-day sequence.
            </p>
            <div className="tplcm-cta-btns">
              <Link href="/ecommerce-audit/" className="tplcm-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request the
                Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="tplcm-cta-btn-ghost">
                Book a Strategy Call <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
