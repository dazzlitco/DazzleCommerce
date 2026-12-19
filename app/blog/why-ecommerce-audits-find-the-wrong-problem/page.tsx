import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Most audits return forty findings and no answer. The case for diagnosing in a fixed order, and why a finding at point nine means nothing if point one is broken.";

export const metadata: Metadata = {
  title: "Why Most eCommerce Audits Find the Wrong Problem",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/blog/why-ecommerce-audits-find-the-wrong-problem/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/why-ecommerce-audits-find-the-wrong-problem/",
    siteName: "Dazzle Commerce",
    title: "Why Most eCommerce Audits Find the Wrong Problem",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Most eCommerce Audits Find the Wrong Problem",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-why-the-sequence-matters-more-than-the-checklist", "Sequence over checklist"],
  ["#art-the-twelve-points-in-order", "The twelve points"],
  ["#art-the-four-layers-underneath-the-twelve-points", "The four layers"],
  ["#art-what-the-audit-usually-finds", "What it usually finds"],
  ["#art-running-the-audit-yourself", "Running it yourself"],
  ["#art-turning-findings-into-a-plan", "From findings to plan"],
];

const AUDIT_ROWS = [
  ["1. Measurement integrity", "Foundations", "Store, analytics and ad-platform revenue agree within 5%"],
  ["2. Margin model", "Foundations", "Contribution margin known per SKU after returns, carriage and fees"],
  ["3. Traffic composition", "Demand", "No single channel above 60% of sessions; branded and non-branded split known"],
  ["4. Conversion funnel", "Demand", "Session-to-cart, cart-to-checkout and checkout-to-order tracked separately"],
  ["5. Product page quality", "Conversion", "Top 20 SKUs by revenue reviewed against a written page standard"],
  ["6. Catalogue and feed health", "Conversion", "Under 2% feed disapprovals; titles, identifiers and attributes complete"],
  ["7. Marketplace account health", "Channels", "Account health, buy-box share and suppression all inside policy"],
  ["8. Ad account structure", "Channels", "Campaigns segmented by intent and margin, not by product folder"],
  ["9. Creative volume", "Channels", "Enough new assets each month to refresh the top ad set before fatigue"],
  ["10. Lifecycle coverage", "Retention", "Welcome, browse, cart, post-purchase and winback flows all live"],
  ["11. Technical performance", "Foundations", "Mobile LCP under 2.5s on template pages, not just the home page"],
  ["12. Competitive position", "Demand", "Price, delivery promise and review volume benchmarked against three rivals"],
];

const STATS = [
  ["~70%", "of audits flag the same three issues", "Attribution, product pages, marketplace catalogues"],
  ["3", "constraints, ranked", "Not a backlog of forty recommendations"],
  ["18 months", "typical catalogue neglect", "Since anyone last owned marketplace listing data"],
];

const SERVICES = [
  {
    icon: "fa-diagram-project",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    copy: "The engagement model this audit opens: one team owning storefront, channels, catalogue and reporting.",
  },
  {
    icon: "fa-chart-line",
    title: "Conversion Rate Optimisation",
    href: "/conversion-rate-optimization/",
    copy: "The testing programme behind points four to six, from funnel instrumentation to product page standards.",
  },
  {
    icon: "fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    copy: "Account health, catalogue ownership and buy-box recovery for points six and seven.",
  },
];

const RELATED = [
  {
    cat: "Operations",
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    href: "https://dazzlecommerce.com/blog/why-roas-reports-hide-margin-problems/",
    copy: "ROAS ignores returns, carriage and platform fees. How to rebuild the report around contribution margin.",
    img: "/images/tli-margin.webp",
    alt: "Hands working through margin calculations with charts and a calculator",
  },
  {
    cat: "Operations",
    title: "When to Outsource eCommerce Management (and When Not To)",
    href: "https://dazzlecommerce.com/blog/when-to-outsource-ecommerce-management/",
    copy: "When an in-house team is the right answer, when an agency is, and when neither will fix the problem.",
    img: "/images/careers-life-team-collaboration.webp",
    alt: "eCommerce team discussing strategy and reporting around a meeting table",
  },
  {
    cat: "Conversion",
    title: "Nine Product Page Elements That Move Conversion",
    href: "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
    copy: "The elements that reliably move conversion, the four that rarely do, and how to tell them apart.",
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artaud-callout">
      <p className="artaud-callout-label">{label}</p>
      <p className="artaud-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artaud-numbered">
      {items.map((item, i) => (
        <div className="artaud-numbered-row" key={i}>
          <span className="artaud-badge">{i + 1}</span>
          <p className="artaud-body-text">{item}</p>
        </div>
      ))}
    </div>
  );
}

function DivTable({
  head,
  rows,
}: {
  head: [string, string, string];
  rows: string[][];
}) {
  return (
    <div className="artaud-table">
      <div className="artaud-tr artaud-tr-head">
        <div className="artaud-td artaud-td-first">{head[0]}</div>
        <div className="artaud-td artaud-td-mid">{head[1]}</div>
        <div className="artaud-td artaud-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artaud-tr${i % 2 === 1 ? " artaud-tr-pale" : ""}${
            i === rows.length - 1 ? " artaud-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artaud-td artaud-td-first artaud-td-strong">{row[0]}</div>
          <div className="artaud-td artaud-td-mid">{row[1]}</div>
          <div className="artaud-td artaud-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artaud-page">
      <section className="artaud-hero" id="audit-hero">
        <div className="container artaud-hero-inner">
          <p className="artaud-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/operations/">Operations</Link> &nbsp;›&nbsp;{" "}
            <span>Why audits find the wrong problem</span>
          </p>
          <div className="artaud-pill-wrap">
            <Link className="artaud-pill" href="/category/operations/">
              Operations
            </Link>
          </div>
          <h1>Why Most eCommerce Audits Find the Wrong Problem</h1>
          <p className="artaud-standfirst">
            Doubling traffic into a 0.8% conversion rate doubles your acquisition cost and
            teaches you nothing. This is the twelve-point sequence we run on every new account
            — what each point measures, what clears it, and the three constraints the audit
            surfaces most often.
          </p>
          <div className="artaud-meta">
            <div className="artaud-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artaud-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artaud-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artaud-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artaud-meta-text">
              <strong>Reading time</strong>
              <br />7 min read
            </p>
          </div>
          <div className="artaud-hero-media">
            <Image
              src="/images/ecommerce-audit-hero.webp"
              alt="Senior strategists reviewing eCommerce performance charts during an audit session"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artaud-caption">
            Every engagement opens with a diagnosis, not a media plan.
          </p>
        </div>
      </section>

      <section className="artaud-body" id="audit-body">
        <div className="container artaud-body-row">
          <aside className="artaud-toc-col">
            <div className="artaud-toc">
              <p className="artaud-toc-label">ON THIS PAGE</p>
              <ol className="artaud-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artaud-article">
            <p className="artaud-body-text">
              Every new account we take on starts the same way. Nobody touches a bid, a
              listing, a template or a line of ad copy until we can answer one question in a
              sentence:{" "}
              <strong>what is the binding constraint on this business right now?</strong>
            </p>
            <p className="artaud-body-text">
              It is a deliberately narrow question. Most stores have twenty things that could
              be improved and two that are genuinely holding revenue back. The audit exists to
              tell those apart, because the cost of working on the wrong one is not zero — it
              is a quarter.
            </p>
            <Callout label="KEY TAKEAWAY">
              An audit is not a list of everything that is wrong. It is a ranked answer to one
              question: which single constraint, if removed, releases the most revenue for the
              least spend?
            </Callout>

            <div
              className="artaud-block"
              id="art-why-the-sequence-matters-more-than-the-checklist"
            >
              <h2>Why the sequence matters more than the checklist</h2>
              <p className="artaud-body-text">
                Checklists are easy to find. The order they run in is what makes them useful.
                Each point in this audit assumes the ones above it have cleared, because a
                finding at point nine is meaningless if point one is broken.
              </p>
              <p className="artaud-body-text">
                If your analytics double-counts returning customers, every conversion rate,
                every channel ROAS and every cohort chart downstream of it is wrong — and you
                will spend three months optimising toward a number that does not exist.
                Measurement integrity comes first for that reason alone, not because it is
                interesting.
              </p>
              <p className="artaud-body-text">
                The same logic applies further down. There is little point auditing creative
                volume for a brand whose contribution margin after returns and carriage is four
                per cent. The constraint is the margin model, and more creative will only help
                it lose money faster.
              </p>
            </div>

            <div className="artaud-block" id="art-the-twelve-points-in-order">
              <h2>The order we work in, and why it is fixed</h2>
              <p className="artaud-body-text">
                Each point has a threshold. It either clears, or it becomes a candidate for the
                binding constraint. We deliberately do not score them out of ten — a scored
                audit lets everyone feel moderately good about a store that is failing badly on
                one thing.
              </p>
              <div className="artaud-table-wrap">
                <DivTable
                  head={["Audit point", "Layer", "What clears it"]}
                  rows={AUDIT_ROWS}
                />
              </div>
              <p className="artaud-body-text">
                Thresholds are starting points, not universal truths — a 40-SKU brand and a
                40,000-SKU distributor clear point six very differently.
              </p>
            </div>

            <div
              className="artaud-block"
              id="art-the-four-layers-underneath-the-twelve-points"
            >
              <h2>The four layers underneath the order</h2>
              <p className="artaud-body-text">
                The checks group into four layers, and the layers are what we actually report
                on. A store rarely has one broken check. It has one weak layer, and the checks
                inside it fail together.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>Foundations</strong> — measurement, margin and technical
                    performance. Nothing above this layer can be trusted while it is broken,
                    and almost none of it is visible in a dashboard.
                  </>,
                  <>
                    <strong>Demand</strong> — where traffic comes from, what it costs and how
                    concentrated it is. This is where fragility hides: a store doing well on
                    one channel is one policy change away from a bad quarter.
                  </>,
                  <>
                    <strong>Conversion</strong> — product pages, catalogue data and the
                    checkout path. The cheapest revenue in most accounts sits here, because
                    releasing it does not require buying anything.
                  </>,
                  <>
                    <strong>Retention</strong> — lifecycle coverage and repeat rate. It is
                    rarely the binding constraint in month one, but it sets the ceiling on what
                    acquisition is allowed to pay.
                  </>,
                ]}
              />
              <div className="artaud-figure">
                <Image
                  src="/images/how-we-work-audit-figure.webp"
                  alt="Hands pointing at printed data charts while a team works through audit findings"
                  width={1600}
                  height={1028}
                />
                <p className="artaud-caption">
                  The audit is a working session rather than a document handover: findings are
                  argued through with the client team before anything is ranked.
                </p>
              </div>
            </div>

            <div className="artaud-block" id="art-what-the-audit-usually-finds">
              <h2>What the audit usually finds</h2>
              <p className="artaud-body-text">
                We have run this enough times to have a boringly consistent answer. Roughly
                seven in ten audits surface the same three culprits.
              </p>
              <div className="artaud-stats-wrap">
                <div className="artaud-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artaud-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artaud-stat-label">{label}</p>
                      <p className="artaud-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artaud-caption">
                  Figures reflect Dazzle Commerce engagements and are indicative of what we see,
                  not published industry benchmarks.
                </p>
              </div>
              <p className="artaud-body-text">
                The first is attribution that cannot support a spending decision — not because
                the setup is exotic, but because nobody has reconciled platform revenue against
                the store’s own numbers since tracking was installed. The second is product
                pages that were never rebuilt after the store scaled: templates designed for
                forty SKUs, still carrying four thousand. The third is marketplace catalogues
                nobody has owned in eighteen months, quietly losing the buy box on the listings
                that used to carry the account.
              </p>
              <p className="artaud-body-text">
                None of them are glamorous. All of them are cheaper to fix than buying more
                traffic.
              </p>
              <div className="artaud-expert">
                <p className="artaud-expert-label">EXPERT VIEW</p>
                <p className="artaud-expert-quote">
                  “The most expensive number in eCommerce is a ROAS figure nobody has
                  reconciled. It gives a team enough confidence to keep spending and not enough
                  information to know whether the spending is working.”
                </p>
                <p className="artaud-expert-attr">
                  <strong>Dazzle Commerce</strong> · eCommerce Management team
                </p>
              </div>
              <div className="artaud-strip">
                <p className="artaud-strip-text">
                  The full framework — every check, every threshold and where each threshold
                  comes from — is published on our{" "}
                  <Link href="/ecommerce-growth-assessment/">
                    eCommerce Growth Assessment
                  </Link>
                  . This article is the argument for running it in a fixed order; that page is
                  the framework itself.
                </p>
                <Link className="artaud-btn-outline" href="/ecommerce-management/">
                  How our management works
                </Link>
              </div>
            </div>

            <div className="artaud-block" id="art-running-the-audit-yourself">
              <h2>Running a diagnosis yourself</h2>
              <p className="artaud-body-text">
                Most of it does not need an agency. With a spreadsheet, admin access and a
                fortnight of evenings you can get to about eighty per cent of the value. The
                sequence below is the one we use.
              </p>
              <Numbered
                items={[
                  <>
                    Reconcile three revenue figures for the same 30-day window: store admin,
                    analytics, and the sum of your ad platforms. Write the variance down before
                    you explain it away.
                  </>,
                  <>
                    Build a contribution margin column for your top 50 SKUs by revenue,
                    deducting returns, carriage, payment fees and platform commission. Sort
                    ascending and read the top of that list slowly.
                  </>,
                  <>
                    Split sessions by channel, and search by branded versus non-branded. Note
                    any channel above 60%.
                  </>,
                  <>
                    Walk the funnel on your own site, on a phone, buying a real product with a
                    real card. Time each step.
                  </>,
                  <>
                    Open the twenty highest-revenue product pages side by side and score each
                    against your own written standard rather than against a competitor.
                  </>,
                  <>
                    Pull marketplace account health and feed diagnostics. Count disapprovals and
                    suppressed listings before you look at anything else.
                  </>,
                ]}
              />
              <p className="artaud-body-text">
                At the end you will have a short list. The point is not the list — it is being
                able to say, in one sentence, which item on it is holding the others back.
              </p>
            </div>

            <div className="artaud-block" id="art-turning-findings-into-a-plan">
              <h2>Turning findings into a plan</h2>
              <p className="artaud-body-text">
                An audit that produces a forty-item backlog has failed. The output should be
                three things, in this order:
              </p>
              <ul className="artaud-bullets">
                <li>
                  <strong>The binding constraint</strong>, named in a sentence, with the
                  evidence that identified it.
                </li>
                <li>
                  <strong>The work that removes it</strong>, sized in weeks with named owners,
                  and the one metric that will move if it worked.
                </li>
                <li>
                  <strong>Everything else</strong>, parked in a dated backlog nobody is allowed
                  to start until the constraint clears.
                </li>
              </ul>
              <Callout label="BEFORE YOU COMMISSION ANOTHER AUDIT">
                If your last audit produced a document rather than a decision, it was a report.
                The test is simple: could the person who commissioned it say what to stop doing
                on Monday?
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artaud-deeper" id="audit-resources">
        <div className="container">
          <div className="artaud-head">
            <p className="artaud-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where a diagnosis usually points next</h2>
            <p className="artaud-head-lead">
              Three services that pick up the constraints this audit tends to surface.
            </p>
          </div>
          <div className="artaud-service-grid">
            {SERVICES.map((s) => (
              <div className="artaud-service-card" key={s.title}>
                <div className="artaud-service-top">
                  <span className="artaud-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artaud-service-copy">{s.copy}</p>
                <p className="artaud-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artaud-author" id="audit-author">
        <div className="container">
          <div className="artaud-author-card">
            <div className="artaud-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artaud-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artaud-author-text">
              <p className="artaud-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artaud-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artaud-author-bio">
                Dazzle Commerce runs storefronts, marketplaces, paid media, SEO and retention
                for eCommerce brands across ten markets. This article reflects the audit process
                we open every management engagement with, written by the team that runs it.
              </p>
              <div className="artaud-author-pills">
                <Link className="artaud-author-pill" href="/ecommerce-management/">
                  How we work
                </Link>
                <Link className="artaud-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artaud-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artaud-related" id="audit-related">
        <div className="container">
          <div className="artaud-head">
            <p className="artaud-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artaud-head-lead">
              More from the operations and conversion side of the practice.
            </p>
          </div>
          <div className="artaud-related-grid">
            {RELATED.map((r) => (
              <div className="artaud-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artaud-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artaud-related-btn">
            <Link className="artaud-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artaud-cta">
        <div className="container">
          <div className="artaud-cta-panel">
            <h2>Want this run properly on your account?</h2>
            <p className="artaud-cta-lead">
              We open every management engagement with this audit, and you keep the findings
              whether or not we work together afterwards.
            </p>
            <div className="artaud-cta-btns">
              <Link className="artaud-btn-white" href="/ecommerce-audit/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Book a growth audit
              </Link>
              <Link className="artaud-btn-ghost" href="/ecommerce-management/">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                See how we work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
