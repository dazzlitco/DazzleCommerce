import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "ROAS ignores returns, carriage and platform fees. Here is how to rebuild the report around contribution margin without losing the channel view.";

export const metadata: Metadata = {
  title: "Why Your ROAS Report Hides a Margin Problem",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/blog/why-roas-reports-hide-margin-problems/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/why-roas-reports-hide-margin-problems/",
    siteName: "Dazzle Commerce",
    title: "Why Your ROAS Report Hides a Margin Problem",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Your ROAS Report Hides a Margin Problem",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-what-roas-leaves-out", "What it leaves out"],
  ["#art-contribution-margin-defined-once", "Contribution margin"],
  ["#art-the-report-to-build-instead", "The report to build"],
  ["#art-blended-and-channel-views-do-different-jobs", "Blended vs channel"],
  ["#art-break-even-roas-is-a-moving-number", "Break-even moves"],
  ["#art-questions-to-ask-about-any-report", "Questions to ask"],
];

const COST_ROWS = [
  ["Cost of goods", "No", "The largest single omission, and it varies by SKU mix"],
  ["Returns", "Rarely", "Ad-driven traffic often returns at a higher rate than organic"],
  ["Outbound carriage", "No", "Free delivery thresholds change this per basket"],
  ["Return carriage and handling", "No", "Frequently larger than the outbound cost"],
  ["Payment and platform fees", "No", "A few per cent, applied to every order"],
  ["Discounts and codes", "Sometimes", "Depends entirely on whether revenue is gross or net"],
];

const REPORT_ROWS = [
  ["Ad spend", "Ad platforms", "What you paid"],
  ["Net revenue", "Store, after returns and discounts", "What you actually kept"],
  ["Contribution", "Net revenue minus order costs", "What was available to pay for advertising"],
  ["Contribution after ads", "Contribution minus ad spend", "Whether this channel funded itself"],
];

const STATS = [
  ["Net", "not gross revenue", "After discounts and after returns, or the ratio is fiction"],
  ["Per order", "not per channel average", "Basket mix moves margin more than channel does"],
  ["Contribution", "is what pays for ads", "Revenue never was"],
];

const SERVICES = [
  {
    icon: "fa-diagram-project",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    copy: "One team owning storefront, channels and the reporting that connects them to margin.",
  },
  {
    icon: "fa-bullseye",
    title: "eCommerce PPC & Paid Media",
    href: "/ecommerce-ppc/",
    copy: "Paid media planned and reported against contribution rather than a blended ROAS target.",
  },
  {
    icon: "fa-bullhorn",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    copy: "The wider channel mix this reporting has to compare fairly across.",
  },
];

const RELATED = [
  {
    cat: "Operations",
    title: "The 12-Point eCommerce Growth Assessment",
    href: "https://dazzlecommerce.com/ecommerce-growth-assessment/",
    copy: "Where measurement integrity and the margin model sit in the wider diagnosis.",
    img: "/images/ecommerce-audit-hero.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
  },
  {
    cat: "Marketplaces",
    title: "How to Cut Amazon ACoS Without Losing Volume",
    href: "https://dazzlecommerce.com/blog/cut-amazon-acos-campaign-architecture/",
    copy: "The same margin logic applied to marketplace advertising targets.",
    img: "/images/tli-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
  },
  {
    cat: "Retention",
    title: "The Abandoned Cart Flow Structure That Recovers 12 to 18%",
    href: "https://dazzlecommerce.com/blog/abandoned-cart-flow-structure/",
    copy: "How double counting shows up one layer down, in lifecycle reporting.",
    img: "/images/tvd-checkout.webp",
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artroas-callout">
      <p className="artroas-callout-label">{label}</p>
      <p className="artroas-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artroas-numbered">
      {items.map((item, i) => (
        <div className="artroas-numbered-row" key={i}>
          <span className="artroas-badge">{i + 1}</span>
          <p className="artroas-body-text">{item}</p>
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
    <div className="artroas-table">
      <div className="artroas-tr artroas-tr-head">
        <div className="artroas-td artroas-td-first">{head[0]}</div>
        <div className="artroas-td artroas-td-mid">{head[1]}</div>
        <div className="artroas-td artroas-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artroas-tr${i % 2 === 1 ? " artroas-tr-pale" : ""}${
            i === rows.length - 1 ? " artroas-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artroas-td artroas-td-first artroas-td-strong">{row[0]}</div>
          <div className="artroas-td artroas-td-mid">{row[1]}</div>
          <div className="artroas-td artroas-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artroas-page">
      <section className="artroas-hero" id="roas-hero">
        <div className="container artroas-hero-inner">
          <p className="artroas-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/operations/">Operations</Link> &nbsp;›&nbsp;{" "}
            <span>ROAS and margin</span>
          </p>
          <div className="artroas-pill-wrap">
            <Link className="artroas-pill" href="/category/operations/">
              Operations
            </Link>
          </div>
          <h1>Why Your Agency ROAS Report Is Hiding a Margin Problem</h1>
          <p className="artroas-standfirst">
            ROAS divides revenue by ad spend. It knows nothing about returns, carriage,
            payment fees, platform commission or cost of goods — which is to say it knows
            nothing about whether you made any money. Here is how to rebuild the report
            without losing the channel view that makes it useful.
          </p>
          <div className="artroas-meta">
            <div className="artroas-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artroas-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artroas-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artroas-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artroas-meta-text">
              <strong>Reading time</strong>
              <br />7 min read
            </p>
          </div>
          <div className="artroas-hero-media">
            <Image
              src="/images/tli-margin.webp"
              alt="Hands working through margin calculations with charts and a calculator"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artroas-caption">
            A ratio between two numbers that both belong to marketing cannot tell you whether
            the business made money.
          </p>
        </div>
      </section>

      <section className="artroas-body" id="roas-body">
        <div className="container artroas-body-row">
          <aside className="artroas-toc-col">
            <div className="artroas-toc">
              <p className="artroas-toc-label">ON THIS PAGE</p>
              <ol className="artroas-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artroas-article">
            <p className="artroas-body-text">
              A 4.2 ROAS looks like a good month. It is also entirely compatible with a
              business that lost money, and the gap between those two readings is where a
              surprising number of eCommerce brands live for a year or two before anyone
              notices.
            </p>
            <p className="artroas-body-text">
              This is not a criticism of agencies specifically. ROAS is the number the ad
              platforms report, so it is the number that gets reported onward. But it is a
              marketing efficiency ratio being used as a business result, and those are
              different jobs.
            </p>
            <Callout label="KEY TAKEAWAY">
              ROAS answers: did the advertising work? Contribution margin answers: did the
              business make money? A report that only carries the first cannot support a
              spending decision.
            </Callout>

            <div className="artroas-block" id="art-what-roas-leaves-out">
              <h2>What ROAS leaves out</h2>
              <p className="artroas-body-text">
                Every one of these is a real cash cost of the order the advertising generated.
                None of them appears in the ratio.
              </p>
              <div className="artroas-table-wrap">
                <DivTable
                  head={["Cost", "In the ROAS figure?", "Why it matters"]}
                  rows={COST_ROWS}
                />
              </div>
              <p className="artroas-body-text">
                The first question to ask about any ROAS figure is whether its revenue is
                gross or net of returns and discounts. Reports frequently do not say.
              </p>
            </div>

            <div className="artroas-block" id="art-contribution-margin-defined-once">
              <h2>Contribution margin, defined once</h2>
              <p className="artroas-body-text">
                Contribution margin is what is left from an order after every cost caused by
                that order. Not after overheads — after the costs the order itself created.
                The stack is short and every line is knowable.
              </p>
              <Numbered
                items={[
                  <>Start with net revenue: gross revenue minus discounts and minus returns.</>,
                  <>Deduct cost of goods for what was actually kept, not what was shipped.</>,
                  <>
                    Deduct outbound carriage, return carriage and the handling cost of
                    processing a return.
                  </>,
                  <>
                    Deduct payment processing and, on marketplaces, referral and fulfilment
                    fees.
                  </>,
                  <>
                    What remains is contribution. Advertising is spent from this, not from
                    revenue.
                  </>,
                ]}
              />
              <div className="artroas-stats-wrap">
                <div className="artroas-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artroas-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artroas-stat-label">{label}</p>
                      <p className="artroas-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artroas-caption">
                  Definitions we standardise on before reporting on any account. Deliberately
                  conservative rather than flattering.
                </p>
              </div>
            </div>

            <div className="artroas-block" id="art-the-report-to-build-instead">
              <h2>The report to build instead</h2>
              <p className="artroas-body-text">
                You do not need to abandon the channel view — it is genuinely useful. You need
                to add four columns to it, and then read the last one.
              </p>
              <div className="artroas-table-wrap">
                <DivTable
                  head={["Column", "Where it comes from", "What it tells you"]}
                  rows={REPORT_ROWS}
                />
              </div>
              <p className="artroas-body-text">
                The fourth column is the one that changes decisions. It regularly reorders a
                channel league table that ROAS had looked settled on.
              </p>
            </div>

            <div
              className="artroas-block"
              id="art-blended-and-channel-views-do-different-jobs"
            >
              <h2>Blended and channel views do different jobs</h2>
              <p className="artroas-body-text">
                Teams argue about this as though one has to win. They answer different
                questions and you need both, provided each is used for its own question.
              </p>
              <ul className="artroas-bullets">
                <li>
                  <strong>Blended contribution after ads</strong> tells you whether the
                  business is working. It cannot be gamed by attribution settings, which is
                  exactly why it is the number to govern by.
                </li>
                <li>
                  <strong>Channel-level contribution</strong> tells you where to move budget
                  next. It is attribution-dependent, so treat it as directional rather than
                  exact.
                </li>
                <li>
                  <strong>Incrementality tests</strong> settle arguments the other two cannot.
                  Expensive, slow, and the only honest answer to “would this have happened
                  anyway?”.
                </li>
              </ul>
              <div className="artroas-figure">
                <Image
                  src="/images/artroas-figure.webp"
                  alt="Team reviewing financial charts and channel reporting on tablets in an office"
                  width={1600}
                  height={1028}
                />
                <p className="artroas-caption">
                  The useful reporting argument is not blended versus channel. It is which
                  question each view is allowed to answer.
                </p>
              </div>
            </div>

            <div className="artroas-block" id="art-break-even-roas-is-a-moving-number">
              <h2>Break-even ROAS is a moving number</h2>
              <p className="artroas-body-text">
                If you must keep a ROAS target, at least derive it rather than inherit it.
                Break-even ROAS is one divided by your contribution margin percentage — and
                that percentage moves constantly.
              </p>
              <Numbered
                items={[
                  <>
                    It moves with product mix. A promotion that shifts volume toward low-margin
                    lines lowers the whole target without anyone changing a setting.
                  </>,
                  <>
                    It moves with return rate. Apparel in January is a different business from
                    apparel in June, and one target across both is wrong twice.
                  </>,
                  <>
                    It moves with carriage and fee changes. A courier increase or a marketplace
                    fee change quietly moves your break-even and nothing in the ad account
                    notices.
                  </>,
                ]}
              />
              <div className="artroas-expert">
                <p className="artroas-expert-label">EXPERT VIEW</p>
                <p className="artroas-expert-quote">
                  “The most uncomfortable meeting we have with a new client is the first one
                  where their best-performing channel turns out to be their least profitable.
                  It is also the most useful.”
                </p>
                <p className="artroas-expert-attr">
                  <strong>Dazzle Commerce</strong> · eCommerce Management team
                </p>
              </div>
              <div className="artroas-strip">
                <p className="artroas-strip-text">
                  Rebuilding reporting around contribution usually needs finance and marketing
                  data in the same place. It is one of the first things we set up on a
                  management engagement.
                </p>
                <Link className="artroas-btn-outline" href="/ecommerce-management/">
                  How our management works
                </Link>
              </div>
            </div>

            <div className="artroas-block" id="art-questions-to-ask-about-any-report">
              <h2>Questions to ask about any report</h2>
              <p className="artroas-body-text">
                Five questions, none of them hostile, that establish quickly whether a report
                can support a decision:
              </p>
              <Numbered
                items={[
                  <>Is the revenue in this report gross or net of returns and discounts?</>,
                  <>Which costs are deducted before the number I am looking at?</>,
                  <>
                    What attribution window and model produced the channel split, and what
                    happens to it at a different setting?
                  </>,
                  <>What is our current break-even ROAS, and when did it last change?</>,
                  <>
                    If we switched this channel off for two weeks, what does this report predict
                    would happen — and have we ever checked?
                  </>,
                ]}
              />
              <Callout label="WHAT A GOOD ANSWER SOUNDS LIKE">
                A good agency will answer all five without defensiveness, and several answers
                will be “we do not have that yet”. That is a fine answer. “ROAS is the standard
                metric” is not.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artroas-deeper" id="roas-resources">
        <div className="container">
          <div className="artroas-head">
            <p className="artroas-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artroas-head-lead">
              Three services that depend on reporting good enough to decide from.
            </p>
          </div>
          <div className="artroas-service-grid">
            {SERVICES.map((s) => (
              <div className="artroas-service-card" key={s.title}>
                <div className="artroas-service-top">
                  <span className="artroas-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artroas-service-copy">{s.copy}</p>
                <p className="artroas-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artroas-author" id="roas-author">
        <div className="container">
          <div className="artroas-author-card">
            <div className="artroas-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artroas-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artroas-author-text">
              <p className="artroas-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artroas-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artroas-author-bio">
                Dazzle Commerce reports to contribution margin on the accounts we manage, which
                occasionally makes our numbers look worse than the ones we replaced. It also
                makes them decisions rather than presentations.
              </p>
              <div className="artroas-author-pills">
                <Link className="artroas-author-pill" href="/ecommerce-management/">
                  How we work
                </Link>
                <Link className="artroas-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artroas-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artroas-related" id="roas-related">
        <div className="container">
          <div className="artroas-head">
            <p className="artroas-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artroas-head-lead">
              More from the operations and measurement side of the practice.
            </p>
          </div>
          <div className="artroas-related-grid">
            {RELATED.map((r) => (
              <div className="artroas-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artroas-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artroas-related-btn">
            <Link className="artroas-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artroas-cta">
        <div className="container">
          <div className="artroas-cta-panel">
            <h2>Want your reporting rebuilt around margin?</h2>
            <p className="artroas-cta-lead">
              We will map your current report against contribution margin and show you which
              channels change position once the real costs are in.
            </p>
            <div className="artroas-cta-btns">
              <Link className="artroas-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request a reporting review
              </Link>
              <Link className="artroas-btn-ghost" href="/ecommerce-management/">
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
