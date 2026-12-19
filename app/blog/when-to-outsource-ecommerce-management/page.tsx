import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "An honest read on when an in-house team is the right answer, when an agency is, and the three situations where neither will fix the problem.";

export const metadata: Metadata = {
  title: "When to Outsource eCommerce Management (and Not To)",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/blog/when-to-outsource-ecommerce-management/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/when-to-outsource-ecommerce-management/",
    siteName: "Dazzle Commerce",
    title: "When to Outsource eCommerce Management (and Not To)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "When to Outsource eCommerce Management (and Not To)",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-three-questions-that-decide-it", "The three questions"],
  ["#art-when-in-house-is-the-right-answer", "When to hire"],
  ["#art-when-an-agency-is-the-right-answer", "When to outsource"],
  ["#art-when-neither-will-fix-it", "When neither helps"],
  ["#art-the-hybrid-that-actually-works", "The hybrid"],
  ["#art-how-to-brief-it-so-it-works", "Briefing it well"],
];

const HYBRID_ROWS = [
  ["Merchandising and range", "In-house", "Compounds with knowledge of your customers and margins"],
  ["Customer service", "In-house", "It is your brand voice and your best source of product insight"],
  ["Paid media", "External", "Pattern recognition across accounts beats time in one"],
  ["SEO and content", "Mixed", "External strategy, in-house subject knowledge"],
  ["Lifecycle and retention", "Mixed", "External build, in-house calendar ownership"],
  ["Marketplace operations", "External", "Policy churn is a full-time reading job on its own"],
  ["Development", "External", "Peaky demand that almost never fills a permanent role"],
];

const STATS = [
  ["3 months", "to start a hire", "And roughly six before they are fully effective"],
  ["4 specialisms", "most brands need part-time", "The gap that makes a blended team economic"],
  ["3rd failure", "is about the brief", "Not about the third supplier"],
];

const SERVICES = [
  {
    icon: "fa-diagram-project",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    copy: "The engagement model, what we own, what stays with you, and how the split is agreed.",
  },
  {
    icon: "fa-tags",
    title: "Pricing",
    href: "/pricing/",
    copy: "Engagement models and indicative ranges, so the salary comparison can be made honestly.",
  },
  {
    icon: "fa-users",
    title: "About Dazzle Commerce",
    href: "/about-us/",
    copy: "Who does the work, how the team is structured, and the markets we operate across.",
  },
];

const RELATED = [
  {
    cat: "Operations",
    title: "The 12-Point eCommerce Growth Assessment",
    href: "https://dazzlecommerce.com/ecommerce-growth-assessment/",
    copy: "The diagnosis that produces the one-sentence constraint this decision needs.",
    img: "/images/ecommerce-audit-hero.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
  },
  {
    cat: "Operations",
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    href: "https://dazzlecommerce.com/blog/why-roas-reports-hide-margin-problems/",
    copy: "How to tell whether the reporting you are being shown supports a decision.",
    img: "/images/tli-margin.webp",
    alt: "Hands working through margin calculations with charts and a calculator",
  },
  {
    cat: "Marketplaces",
    title: "A Realistic Checklist for Launching on Walmart, eBay or Etsy",
    href: "https://dazzlecommerce.com/blog/marketplace-expansion-checklist/",
    copy: "A worked example of the kind of project that is almost never worth hiring for.",
    img: "/images/artmkt-hero.webp",
    alt: "Warehouse team preparing marketplace orders for dispatch",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artout-callout">
      <p className="artout-callout-label">{label}</p>
      <p className="artout-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artout-numbered">
      {items.map((item, i) => (
        <div className="artout-numbered-row" key={i}>
          <span className="artout-badge">{i + 1}</span>
          <p className="artout-body-text">{item}</p>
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
    <div className="artout-table">
      <div className="artout-tr artout-tr-head">
        <div className="artout-td artout-td-first">{head[0]}</div>
        <div className="artout-td artout-td-mid">{head[1]}</div>
        <div className="artout-td artout-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artout-tr${i % 2 === 1 ? " artout-tr-pale" : ""}${
            i === rows.length - 1 ? " artout-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artout-td artout-td-first artout-td-strong">{row[0]}</div>
          <div className="artout-td artout-td-mid">{row[1]}</div>
          <div className="artout-td artout-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artout-page">
      <section className="artout-hero" id="out-hero">
        <div className="container artout-hero-inner">
          <p className="artout-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/operations/">Operations</Link> &nbsp;›&nbsp;{" "}
            <span>Outsourcing eCommerce management</span>
          </p>
          <div className="artout-pill-wrap">
            <Link className="artout-pill" href="/category/operations/">
              Operations
            </Link>
          </div>
          <h1>When to Outsource eCommerce Management (and When Not To)</h1>
          <p className="artout-standfirst">
            We are an agency, so treat the following with appropriate suspicion. It is still
            true: for a good number of businesses, hiring is the better answer, and for a
            smaller number neither hiring nor outsourcing will fix what is actually wrong.
          </p>
          <div className="artout-meta">
            <div className="artout-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artout-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artout-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artout-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artout-meta-text">
              <strong>Reading time</strong>
              <br />8 min read
            </p>
          </div>
          <div className="artout-hero-media">
            <Image
              src="/images/careers-life-team-collaboration.webp"
              alt="eCommerce team discussing strategy and reporting around a meeting table"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artout-caption">
            The question is rarely in-house versus agency. It is which parts of the job need
            which.
          </p>
        </div>
      </section>

      <section className="artout-body" id="out-body">
        <div className="container artout-body-row">
          <aside className="artout-toc-col">
            <div className="artout-toc">
              <p className="artout-toc-label">ON THIS PAGE</p>
              <ol className="artout-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artout-article">
            <p className="artout-body-text">
              The outsourcing decision is usually framed as a cost comparison: a salary against
              a retainer. That framing produces bad decisions in both directions, because it
              compares two prices without comparing what you actually get for them.
            </p>
            <p className="artout-body-text">
              A better framing is about the shape of the work. Some parts of running an
              eCommerce business reward deep, permanent knowledge of your customers and your
              catalogue. Other parts reward having seen forty accounts break in the same way.
              The first belongs inside. The second usually does not.
            </p>
            <Callout label="KEY TAKEAWAY">
              Keep the work that compounds with knowledge of your business. Buy the work that
              compounds with exposure to many businesses.
            </Callout>

            <div className="artout-block" id="art-three-questions-that-decide-it">
              <h2>Three questions that decide it</h2>
              <Numbered
                items={[
                  <>
                    <strong>Is this a permanent function or a project?</strong> Merchandising and
                    customer service are permanent. A replatform, a market entry or a
                    marketplace launch has a beginning and an end, and hiring for it leaves you
                    with a team you do not need in eighteen months.
                  </>,
                  <>
                    <strong>Can you interview well for it?</strong> Most founders can assess a
                    merchandiser. Very few can tell a good paid media hire from a confident one,
                    which is precisely how expensive mis-hires happen in that seat.
                  </>,
                  <>
                    <strong>What happens when this person is away?</strong> A single in-house
                    specialist is a single point of failure. If a fortnight of annual leave
                    stops the work, you have bought a person rather than a capability.
                  </>,
                ]}
              />
            </div>

            <div className="artout-block" id="art-when-in-house-is-the-right-answer">
              <h2>When in-house is the right answer</h2>
              <ul className="artout-bullets">
                <li>
                  <strong>Your category needs deep product knowledge.</strong> Technical parts,
                  regulated goods, complex compatibility. An agency will never know your
                  catalogue the way a specialist merchandiser does.
                </li>
                <li>
                  <strong>The volume genuinely fills a role.</strong> If a function needs
                  someone most days, it is a job. Retainers are worst value at exactly the
                  point the work becomes full-time.
                </li>
                <li>
                  <strong>Speed of decision matters more than depth of skill.</strong>{" "}
                  Fast-moving inventory, flash categories, live events. Anything requiring a
                  decision within the hour belongs to someone in the building.
                </li>
                <li>
                  <strong>You are building a capability deliberately.</strong> If the plan is
                  to own this function in three years, start now and use external help to train
                  rather than to deliver.
                </li>
              </ul>
            </div>

            <div className="artout-block" id="art-when-an-agency-is-the-right-answer">
              <h2>When an agency is the right answer</h2>
              <ul className="artout-bullets">
                <li>
                  <strong>The work needs several specialisms at part-time volume.</strong> Most
                  brands need a bit of paid media, a bit of SEO, a bit of lifecycle and a bit
                  of development. That is four people you cannot afford or one person doing
                  four jobs badly.
                </li>
                <li>
                  <strong>The problem is pattern recognition.</strong> Account structure, feed
                  quality, attribution, marketplace health. These are diagnosed far faster by
                  someone who has seen the failure mode repeatedly.
                </li>
                <li>
                  <strong>You need to move now.</strong> A hire is three months to start and
                  six to be useful. That is often the whole opportunity.
                </li>
                <li>
                  <strong>The function has a defined shape and an end.</strong> Marketplace
                  launches, market expansion, replatforms and recoveries all end. Staff them
                  accordingly.
                </li>
              </ul>
              <div className="artout-figure">
                <Image
                  src="/images/artout-figure.webp"
                  alt="Two colleagues reviewing performance data on a laptop at a shared desk"
                  width={1600}
                  height={1028}
                />
                <p className="artout-caption">
                  The decision that works is usually a split, not a swap: keep the knowledge
                  that is specific to you, buy the knowledge that is specific to the
                  discipline.
                </p>
              </div>
            </div>

            <div className="artout-block" id="art-when-neither-will-fix-it">
              <h2>When neither will fix it</h2>
              <p className="artout-body-text">
                Three situations where changing who does the work is treating a symptom. In
                each case the same problem will reappear with a different team attached to it.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>The unit economics do not work.</strong> If contribution margin
                    after returns, carriage and fees is thin or negative, no amount of
                    marketing skill fixes it. Pricing, product mix or cost base has to change
                    first.
                  </>,
                  <>
                    <strong>Nobody can decide.</strong> If every change needs three approvals
                    across two departments, an agency simply joins the queue. The constraint is
                    the decision process, and it is not one an external team can remove.
                  </>,
                  <>
                    <strong>The last three attempts failed the same way.</strong> Two agencies
                    and a hire, all ending at the same point, is a signal about the brief, the
                    data or the internal ownership, not about the suppliers.
                  </>,
                ]}
              />
              <div className="artout-stats-wrap">
                <div className="artout-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artout-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artout-stat-label">{label}</p>
                      <p className="artout-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artout-caption">
                  Rough planning figures we use in these conversations, not research findings.
                </p>
              </div>
            </div>

            <div className="artout-block" id="art-the-hybrid-that-actually-works">
              <h2>The hybrid that actually works</h2>
              <p className="artout-body-text">
                Almost every arrangement we see working well is a split, and the split falls in
                roughly the same place each time.
              </p>
              <div className="artout-table-wrap">
                <DivTable
                  head={["Function", "Usually belongs", "Why"]}
                  rows={HYBRID_ROWS}
                />
              </div>
              <p className="artout-body-text">
                The exception is scale. Past a certain size every one of these moves in-house,
                and the useful question becomes which ones move first.
              </p>
              <div className="artout-expert">
                <p className="artout-expert-label">EXPERT VIEW</p>
                <p className="artout-expert-quote">
                  “The engagements that fail are almost always the ones where the client wanted
                  to hand over a problem rather than a function. Nobody can own an outcome they
                  do not control the inputs to.”
                </p>
                <p className="artout-expert-attr">
                  <strong>Dazzle Commerce</strong> · Client services
                </p>
              </div>
              <div className="artout-strip">
                <p className="artout-strip-text">
                  If it turns out the work is genuinely a permanent, full-time function, we
                  will say so. Our management engagements are built around the split above
                  rather than around taking everything.
                </p>
                <Link className="artout-btn-outline" href="/ecommerce-management/">
                  How our management works
                </Link>
              </div>
            </div>

            <div className="artout-block" id="art-how-to-brief-it-so-it-works">
              <h2>How to brief it so it works</h2>
              <p className="artout-body-text">
                Whichever way the decision goes, the same five things determine whether it
                succeeds:
              </p>
              <Numbered
                items={[
                  <>
                    Name the constraint, not the deliverable. “Our repeat rate is half the
                    category norm” is a brief. “We need more emails” is an order.
                  </>,
                  <>
                    Give access on day one. An engagement that spends three weeks waiting for
                    analytics access has spent a fifth of its first quarter.
                  </>,
                  <>
                    Agree one number. Not a dashboard — one number that decides whether this
                    worked, and who owns it.
                  </>,
                  <>
                    Decide who says no. External teams need one internal person who can settle
                    a disagreement inside a day.
                  </>,
                  <>
                    Set the review date before you start, and hold it whether the news is good
                    or bad.
                  </>,
                ]}
              />
              <Callout label="BEFORE YOU DO EITHER">
                If you cannot write the constraint down in one sentence, do not hire and do not
                appoint. Run the diagnosis first — whoever does the work next will need that
                sentence anyway.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artout-deeper" id="out-resources">
        <div className="container">
          <div className="artout-head">
            <p className="artout-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>If you want to see the other side of this</h2>
            <p className="artout-head-lead">
              What an engagement with us actually looks like, priced and described plainly.
            </p>
          </div>
          <div className="artout-service-grid">
            {SERVICES.map((s) => (
              <div className="artout-service-card" key={s.title}>
                <div className="artout-service-top">
                  <span className="artout-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artout-service-copy">{s.copy}</p>
                <p className="artout-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artout-author" id="out-author">
        <div className="container">
          <div className="artout-author-card">
            <div className="artout-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artout-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artout-author-text">
              <p className="artout-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artout-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artout-author-bio">
                Dazzle Commerce runs eCommerce management for brands that have decided the work
                sits better outside the building. We turn down engagements where it clearly
                does not, which is where most of the judgements below come from.
              </p>
              <div className="artout-author-pills">
                <Link className="artout-author-pill" href="/ecommerce-management/">
                  How we work
                </Link>
                <Link className="artout-author-pill" href="/pricing/">
                  Pricing
                </Link>
                <Link className="artout-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artout-related" id="out-related">
        <div className="container">
          <div className="artout-head">
            <p className="artout-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artout-head-lead">
              More from the operations side of the practice.
            </p>
          </div>
          <div className="artout-related-grid">
            {RELATED.map((r) => (
              <div className="artout-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artout-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artout-related-btn">
            <Link className="artout-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artout-cta">
        <div className="container">
          <div className="artout-cta-panel">
            <h2>Not sure which side of this you are on?</h2>
            <p className="artout-cta-lead">
              A short conversation usually settles it. If the answer is that you should hire
              rather than outsource, we will tell you that.
            </p>
            <div className="artout-cta-btns">
              <Link className="artout-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Have a conversation
              </Link>
              <Link className="artout-btn-ghost" href="/ecommerce-management/">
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
