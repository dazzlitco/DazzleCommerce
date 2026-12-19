import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Campaign architecture that lowers Amazon ACoS without cutting the volume that pays for it, with the segmentation and bidding rules behind it.";

export const metadata: Metadata = {
  title: "How to Cut Amazon ACoS Without Losing Volume",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/blog/cut-amazon-acos-campaign-architecture/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/cut-amazon-acos-campaign-architecture/",
    siteName: "Dazzle Commerce",
    title: "How to Cut Amazon ACoS Without Losing Volume",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Cut Amazon ACoS Without Losing Volume",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-what-acos-measures-and-what-it-hides", "What ACoS hides"],
  ["#art-the-number-you-should-actually-manage-to", "The number to manage to"],
  ["#art-a-campaign-architecture-that-separates-the-jobs", "The five tiers"],
  ["#art-segmentation-rules-that-do-the-work", "Segmentation rules"],
  ["#art-bidding-and-budget-rules", "Bidding and budget"],
  ["#art-sequencing-the-first-thirty-days", "The first thirty days"],
];

const METRIC_ROWS = [
  ["ACoS", "Ad spend as a share of ad-attributed sales", "Margin, organic lift, incrementality"],
  ["TACoS", "Ad spend as a share of total sales", "Which campaigns earned the organic lift"],
  [
    "Break-even ACoS",
    "The ratio at which a sale stops making money",
    "Rank ambition, launch strategy, inventory position",
  ],
];

const WEEK_ROWS = [
  [
    "Week 1",
    "Build a break-even ACoS per product group; change nothing in the account",
    "A ranked list of which products can afford which spend",
  ],
  [
    "Week 2",
    "Split brand defence and harvest out of the existing campaigns",
    "Flat sales with lower spend on branded terms",
  ],
  [
    "Week 3",
    "Cap and isolate discovery; negate every promoted search term",
    "Higher discovery ACoS, lower blended ACoS",
  ],
  [
    "Week 4",
    "Introduce competitor and defensive tiers with their own budgets",
    "TACoS starting to move independently of ACoS",
  ],
];

const STATS = [
  ["Margin %", "is your break-even ACoS", "A 34% margin makes 34% a ceiling, never a target"],
  ["Below", "break-even, on harvest", "Where you defend proven, converting search terms"],
  ["Above", "break-even, on discovery", "Rank and review velocity are bought here, deliberately"],
];

const SERVICES = [
  {
    icon: "fa-box-open",
    title: "Amazon Account Management",
    href: "/amazon-agency/",
    copy: "Catalogue, content, advertising and account health managed as one Amazon programme.",
  },
  {
    icon: "fa-bullseye",
    title: "eCommerce PPC & Paid Media",
    href: "/ecommerce-ppc/",
    copy: "The same segmentation logic applied across Google, Meta and marketplace advertising.",
  },
  {
    icon: "fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    copy: "Multi-marketplace strategy for brands selling across Amazon, Walmart, eBay and regional platforms.",
  },
];

const RELATED = [
  {
    cat: "Marketplaces",
    title: "A Realistic Checklist for Launching on Walmart, eBay or Etsy",
    href: "https://dazzlecommerce.com/blog/marketplace-expansion-checklist/",
    copy: "What has to be true before you open a second marketplace, from catalogue readiness to fulfilment.",
    img: "/images/tvv-warehouse.webp",
    alt: "Warehouse team preparing marketplace orders for dispatch",
  },
  {
    cat: "PPC & Paid Media",
    title: "Feed Optimisation Is the Highest-Leverage Work in Google Shopping",
    href: "https://dazzlecommerce.com/blog/feed-optimisation-google-shopping/",
    copy: "Product feed quality decides more Shopping performance than bidding does. What to fix, in what order.",
    img: "/images/tvv-flatlay.webp",
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
  },
  {
    cat: "Operations",
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    href: "https://dazzlecommerce.com/blog/why-roas-reports-hide-margin-problems/",
    copy: "ROAS ignores returns, carriage and platform fees. How to rebuild the report around contribution margin.",
    img: "/images/tbr-roas.webp",
    alt: "Hands working through margin calculations with charts and a calculator",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artacos-callout">
      <p className="artacos-callout-label">{label}</p>
      <p className="artacos-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artacos-numbered">
      {items.map((item, i) => (
        <div className="artacos-numbered-row" key={i}>
          <span className="artacos-badge">{i + 1}</span>
          <p className="artacos-body-text">{item}</p>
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
    <div className="artacos-table">
      <div className="artacos-tr artacos-tr-head">
        <div className="artacos-td artacos-td-first">{head[0]}</div>
        <div className="artacos-td artacos-td-mid">{head[1]}</div>
        <div className="artacos-td artacos-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artacos-tr${i % 2 === 1 ? " artacos-tr-pale" : ""}${
            i === rows.length - 1 ? " artacos-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artacos-td artacos-td-first artacos-td-strong">{row[0]}</div>
          <div className="artacos-td artacos-td-mid">{row[1]}</div>
          <div className="artacos-td artacos-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artacos-page">
      <section className="artacos-hero" id="acos-hero">
        <div className="container artacos-hero-inner">
          <p className="artacos-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/marketplaces/">Marketplaces</Link> &nbsp;›&nbsp;{" "}
            <span>Cutting Amazon ACoS</span>
          </p>
          <div className="artacos-pill-wrap">
            <Link className="artacos-pill" href="/category/marketplaces/">
              Marketplaces
            </Link>
          </div>
          <h1>How to Cut Amazon ACoS Without Losing Volume: A Campaign Architecture Guide</h1>
          <p className="artacos-standfirst">
            Most ACoS reductions are volume reductions in disguise. Lowering bids across the
            board improves the ratio and shrinks the business. The fix is architectural —
            separating campaigns by the job they do, so you can cut waste in one place without
            switching off demand in another.
          </p>
          <div className="artacos-meta">
            <div className="artacos-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artacos-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artacos-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artacos-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artacos-meta-text">
              <strong>Reading time</strong>
              <br />8 min read
            </p>
          </div>
          <div className="artacos-hero-media">
            <Image
              src="/images/tli-acos.webp"
              alt="Laptop showing an advertising analytics dashboard used to manage Amazon ACoS"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artacos-caption">
            ACoS is a ratio between two advertising numbers. Managing it well means looking at a
            third.
          </p>
        </div>
      </section>

      <section className="artacos-body" id="acos-body">
        <div className="container artacos-body-row">
          <aside className="artacos-toc-col">
            <div className="artacos-toc">
              <p className="artacos-toc-label">ON THIS PAGE</p>
              <ol className="artacos-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artacos-article">
            <p className="artacos-body-text">
              There are two ways to bring an Amazon ACoS figure down. The first is to spend less:
              cut bids, pause the expensive keywords, watch the ratio improve and the revenue
              line fall with it. The second is to stop paying full price for demand you already
              own, while continuing to pay properly for demand you do not. Only the second one is
              a strategy.
            </p>
            <p className="artacos-body-text">
              The difference between them is almost entirely structural. If branded, competitor,
              category and discovery traffic all sit inside the same campaigns, you cannot lower
              the cost of one without lowering the volume of another. Architecture is what makes
              those decisions separable.
            </p>
            <Callout label="KEY TAKEAWAY">
              If your ACoS improved and your ordered revenue fell by a similar proportion, you did
              not lower your cost of sale. You bought less of it.
            </Callout>

            <div className="artacos-block" id="art-what-acos-measures-and-what-it-hides">
              <h2>What ACoS measures, and what it hides</h2>
              <p className="artacos-body-text">
                ACoS is advertising spend divided by advertising-attributed sales. It is a ratio
                between two numbers that both belong to the ad account, which makes it a useful
                efficiency signal and a poor business one.
              </p>
              <p className="artacos-body-text">
                It says nothing about your margin, nothing about the organic sales the advertising
                helped rank, and nothing about whether the customer would have found you anyway.
                Three metrics between them fix most of that, and you need all three on the same
                screen.
              </p>
              <div className="artacos-table-wrap">
                <DivTable
                  head={["Metric", "What it tells you", "What it leaves out"]}
                  rows={METRIC_ROWS}
                />
              </div>
              <p className="artacos-body-text">
                Break-even ACoS is simply your contribution margin. If a unit contributes 34%
                after product cost, referral and fulfilment fees, returns and carriage,
                advertising can absorb up to 34% of revenue before the sale loses money.
              </p>
            </div>

            <div className="artacos-block" id="art-the-number-you-should-actually-manage-to">
              <h2>The number you should actually manage to</h2>
              <p className="artacos-body-text">
                Set a break-even ACoS per product group before you touch a single campaign, then
                set a target beneath it. The gap between target and break-even is your profit. The
                gap between target and actual is your opportunity.
              </p>
              <div className="artacos-stats-wrap">
                <div className="artacos-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artacos-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artacos-stat-label">{label}</p>
                      <p className="artacos-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="artacos-body-text">
                These are structural rules rather than benchmarks. The right numbers depend on
                your margin, your rank ambition and how much inventory you can afford to move.
              </p>
              <p className="artacos-body-text">
                That last line matters more than it sounds. A discovery campaign running above
                break-even is not a failure if its job is to buy rank and review velocity on a
                new ASIN. It becomes a failure the moment nobody has written down when it is
                supposed to stop.
              </p>
            </div>

            <div
              className="artacos-block"
              id="art-a-campaign-architecture-that-separates-the-jobs"
            >
              <h2>A campaign architecture that separates the jobs</h2>
              <p className="artacos-body-text">
                We use five tiers. Each has one job, one target and one set of rules, and no
                keyword is allowed to do two jobs at once.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>Brand defence</strong> — exact match on your own brand and ASIN terms.
                    Low bids, high conversion, tight budget. Its job is to hold the top of your
                    own search result, not to grow the account.
                  </>,
                  <>
                    <strong>Harvest</strong> — exact match on search terms that have already
                    converted, promoted out of discovery. This is where a target below break-even
                    belongs, and where most of the profit sits.
                  </>,
                  <>
                    <strong>Discovery</strong> — broad and phrase match plus auto campaigns,
                    deliberately run above break-even behind a hard budget cap. Its output is
                    search terms, not profit.
                  </>,
                  <>
                    <strong>Competitor and category</strong> — ASIN and category targeting.
                    Expensive, strategically useful and the easiest tier to overspend. Cap it
                    separately or it will quietly eat the account.
                  </>,
                  <>
                    <strong>Defensive placements</strong> — sponsored display and product
                    targeting on your own listings, so competitors are not buying the space
                    underneath your detail page.
                  </>,
                ]}
              />
              <div className="artacos-figure">
                <Image
                  src="/images/trk-packing.webp"
                  alt="Seller packing marketplace orders beside a laptop showing account performance"
                  width={1600}
                  height={1028}
                />
                <p className="artacos-caption">
                  Campaign architecture only pays off if the catalogue underneath it is clean:
                  listing quality sets the conversion rate every bid is priced against.
                </p>
              </div>
            </div>

            <div className="artacos-block" id="art-segmentation-rules-that-do-the-work">
              <h2>Segmentation rules that do the work</h2>
              <ul className="artacos-bullets">
                <li>
                  <strong>One match type per campaign.</strong> Mixed match types make budget
                  attribution impossible, and let broad match spend a budget that exact match
                  earned.
                </li>
                <li>
                  <strong>Group by margin, not by product folder.</strong> A campaign should
                  contain products that can afford the same ACoS. Your catalogue tree is an
                  operations artefact, not a bidding structure.
                </li>
                <li>
                  <strong>Negate every promoted term.</strong> When a search term graduates from
                  discovery to harvest it must be negated in discovery the same day, or you pay
                  twice for one click.
                </li>
                <li>
                  <strong>Separate top-of-search from everything else.</strong> Placement
                  modifiers applied to a mixed campaign hit keywords with completely different
                  economics.
                </li>
                <li>
                  <strong>Keep new ASINs out of mature campaigns.</strong> A launch with no
                  conversion history drags the campaign average and gets bid down by rules written
                  for proven terms.
                </li>
              </ul>
            </div>

            <div className="artacos-block" id="art-bidding-and-budget-rules">
              <h2>Bidding and budget rules</h2>
              <Numbered
                items={[
                  "Change bids on data, not on dates. A keyword needs enough clicks to say something before a confident cut — for most catalogues that means several hundred clicks or roughly ten conversions.",
                  "Move in steps of ten to fifteen per cent. Larger jumps change placement, which changes conversion rate, which invalidates the comparison you were trying to make.",
                  "Cap discovery by budget, not by bid. Lowering discovery bids buys worse placements and slower learning; capping the budget buys the same learning at a known cost.",
                  "Review harvest weekly, discovery fortnightly, competitor monthly. Each tier accumulates signal at a different speed, so a single review cadence is wrong for at least two of them.",
                ]}
              />
              <div className="artacos-expert">
                <p className="artacos-expert-label">EXPERT VIEW</p>
                <p className="artacos-expert-quote">
                  “Almost every account we inherit has one campaign doing four jobs. Splitting it
                  out usually finds ten to twenty per cent of spend that was never buying
                  anything, before we have changed a single bid.”
                </p>
                <p className="artacos-expert-attr">
                  <strong>Dazzle Commerce</strong> · Marketplace team
                </p>
              </div>
              <div className="artacos-strip">
                <p className="artacos-strip-text">
                  If rebuilding the structure yourself is not the best use of your month, this is
                  the work our Amazon team does in the first four weeks of an engagement.
                </p>
                <Link className="artacos-btn-outline" href="/amazon-agency/">
                  How we run Amazon accounts
                </Link>
              </div>
            </div>

            <div className="artacos-block" id="art-sequencing-the-first-thirty-days">
              <h2>Sequencing the first thirty days</h2>
              <p className="artacos-body-text">
                Restructuring an account that is currently generating revenue is a nerve-racking
                exercise. Sequencing it properly removes most of the risk, because each week only
                changes one variable.
              </p>
              <div className="artacos-table-wrap">
                <DivTable
                  head={["Week", "What you do", "What you should see"]}
                  rows={WEEK_ROWS}
                />
              </div>
              <p className="artacos-body-text">
                Volume usually wobbles in week two or three as placements settle. Judge the
                restructure on week five, not week three.
              </p>
              <Callout label="ONE RULE FOR THE RESTRUCTURE">
                Restructures fail when they are judged before the data has caught up. Agree the
                review date before you start, and then actually hold it.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artacos-deeper" id="acos-resources">
        <div className="container">
          <div className="artacos-head">
            <p className="artacos-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artacos-head-lead">
              Three services that pick up the structure this article describes.
            </p>
          </div>
          <div className="artacos-service-grid">
            {SERVICES.map((s) => (
              <div className="artacos-service-card" key={s.title}>
                <div className="artacos-service-top">
                  <span className="artacos-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artacos-service-copy">{s.copy}</p>
                <p className="artacos-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artacos-author" id="acos-author">
        <div className="container">
          <div className="artacos-author-card">
            <div className="artacos-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artacos-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artacos-author-text">
              <p className="artacos-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artacos-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artacos-author-bio">
                Dazzle Commerce manages Amazon, Walmart, eBay, Etsy and regional marketplace
                accounts alongside owned storefronts. This guide reflects the campaign structure
                we rebuild inherited accounts into during the first month of an engagement.
              </p>
              <div className="artacos-author-pills">
                <Link className="artacos-author-pill" href="/amazon-agency/">
                  Amazon accounts
                </Link>
                <Link className="artacos-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artacos-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artacos-related" id="acos-related">
        <div className="container">
          <div className="artacos-head">
            <p className="artacos-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artacos-head-lead">
              More from the marketplace and paid media side of the practice.
            </p>
          </div>
          <div className="artacos-related-grid">
            {RELATED.map((r) => (
              <div className="artacos-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artacos-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artacos-related-btn">
            <Link className="artacos-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artacos-cta">
        <div className="container">
          <div className="artacos-cta-panel">
            <h2>Want a second opinion on your Amazon account?</h2>
            <p className="artacos-cta-lead">
              We will map your current structure against the five tiers and show you where spend
              is doing two jobs at once. No obligation to work with us afterwards.
            </p>
            <div className="artacos-cta-btns">
              <Link className="artacos-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request an account review
              </Link>
              <Link className="artacos-btn-ghost" href="/amazon-agency/">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                How we run Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
