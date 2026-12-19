import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "What actually has to be true before launching on a second marketplace, from catalogue readiness to fulfilment and pricing policy.";

export const metadata: Metadata = {
  title: "A Realistic Walmart, eBay and Etsy Launch Checklist",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/blog/marketplace-expansion-checklist/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/marketplace-expansion-checklist/",
    siteName: "Dazzle Commerce",
    title: "A Realistic Walmart, eBay and Etsy Launch Checklist",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "A Realistic Walmart, eBay and Etsy Launch Checklist",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-the-question-to-answer-before-the-platform-question", "The first question"],
  ["#art-the-five-readiness-gates", "The five gates"],
  ["#art-catalogue-readiness-is-the-one-that-bites", "Catalogue readiness"],
  ["#art-fulfilment-and-the-promise-you-are-making", "Fulfilment"],
  ["#art-pricing-policy-across-channels", "Pricing policy"],
  ["#art-a-realistic-first-ninety-days", "The first ninety days"],
];

const GATE_ROWS = [
  ["Catalogue data", "Identifiers, attributes and images complete for the launch range", "Merchandising"],
  ["Inventory sync", "Stock accurate across channels within the hour", "Operations or systems"],
  ["Fulfilment", "A dispatch promise you can hold in your worst week, not your best", "Logistics"],
  ["Pricing policy", "Written rules for how channel prices relate to each other", "Commercial"],
  ["Service capacity", "Someone answering platform messages inside the platform’s window", "Customer service"],
];

const PHASE_ROWS = [
  ["Readiness", "1–4", "Five gates cleared, launch range agreed, owners named"],
  ["Soft launch", "5–6", "Top 50 SKUs live, orders flowing, service metrics clean"],
  ["Stabilise", "7–9", "Suppressions resolved, content complete, reviews starting"],
  ["Expand", "10–13", "Range widened where the data supports it; advertising introduced"],
];

const STATS = [
  ["Top 50", "SKUs at launch", "Complete beats comprehensive, every time"],
  ["5 gates", "each with a named owner", "An unowned gate is not a cleared gate"],
  ["90 days", "before judging it", "Ranking, reviews and metrics all need history"],
];

const SERVICES = [
  {
    icon: "fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    copy: "Multi-marketplace strategy, catalogue operations, account health and advertising as one programme.",
  },
  {
    icon: "fa-cart-shopping",
    title: "Walmart Marketplace Management",
    href: "/walmart-marketplace-management/",
    copy: "Listing quality, item setup, pricing rules and fulfilment settings for Walmart sellers.",
  },
  {
    icon: "fa-shop",
    title: "Etsy Shop Management",
    href: "/etsy-shop-management/",
    copy: "Shop setup, listing optimisation and advertising for handmade, vintage and craft-led ranges.",
  },
];

const RELATED = [
  {
    cat: "Marketplaces",
    title: "How to Cut Amazon ACoS Without Losing Volume",
    href: "https://dazzlecommerce.com/blog/cut-amazon-acos-campaign-architecture/",
    copy: "What the advertising layer should look like once the account is stable.",
    img: "/images/tli-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
  },
  {
    cat: "PPC & Paid Media",
    title: "Feed Optimisation Is the Highest-Leverage Work in Google Shopping",
    href: "https://dazzlecommerce.com/blog/feed-optimisation-google-shopping/",
    copy: "The same catalogue completeness problem, measured in a different channel.",
    img: "/images/tvv-flatlay.webp",
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
  },
  {
    cat: "Operations",
    title: "When to Outsource eCommerce Management (and When Not To)",
    href: "https://dazzlecommerce.com/blog/when-to-outsource-ecommerce-management/",
    copy: "Why a marketplace launch is the classic case for external delivery.",
    img: "/images/trk-team.webp",
    alt: "eCommerce team discussing strategy and reporting around a meeting table",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artmkt-callout">
      <p className="artmkt-callout-label">{label}</p>
      <p className="artmkt-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artmkt-numbered">
      {items.map((item, i) => (
        <div className="artmkt-numbered-row" key={i}>
          <span className="artmkt-badge">{i + 1}</span>
          <p className="artmkt-body-text">{item}</p>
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
    <div className="artmkt-table">
      <div className="artmkt-tr artmkt-tr-head">
        <div className="artmkt-td artmkt-td-first">{head[0]}</div>
        <div className="artmkt-td artmkt-td-mid">{head[1]}</div>
        <div className="artmkt-td artmkt-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artmkt-tr${i % 2 === 1 ? " artmkt-tr-pale" : ""}${
            i === rows.length - 1 ? " artmkt-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artmkt-td artmkt-td-first artmkt-td-strong">{row[0]}</div>
          <div className="artmkt-td artmkt-td-mid">{row[1]}</div>
          <div className="artmkt-td artmkt-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artmkt-page">
      <section className="artmkt-hero" id="mkt-hero">
        <div className="container artmkt-hero-inner">
          <p className="artmkt-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/marketplaces/">Marketplaces</Link> &nbsp;›&nbsp;{" "}
            <span>Marketplace expansion</span>
          </p>
          <div className="artmkt-pill-wrap">
            <Link className="artmkt-pill" href="/category/marketplaces/">
              Marketplaces
            </Link>
          </div>
          <h1>A Realistic Checklist for Launching on Walmart, eBay or Etsy</h1>
          <p className="artmkt-standfirst">
            Second-marketplace launches rarely fail on the marketplace. They fail on catalogue
            data, fulfilment promises and a pricing policy nobody wrote down. This is the
            readiness checklist we work through before opening an account, and the ninety days
            that follow it.
          </p>
          <div className="artmkt-meta">
            <div className="artmkt-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artmkt-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artmkt-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artmkt-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artmkt-meta-text">
              <strong>Reading time</strong>
              <br />8 min read
            </p>
          </div>
          <div className="artmkt-hero-media">
            <Image
              src="/images/artmkt-hero.webp"
              alt="Warehouse team preparing marketplace orders for dispatch"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artmkt-caption">
            A second marketplace multiplies your operational load before it multiplies your
            revenue.
          </p>
        </div>
      </section>

      <section className="artmkt-body" id="mkt-body">
        <div className="container artmkt-body-row">
          <aside className="artmkt-toc-col">
            <div className="artmkt-toc">
              <p className="artmkt-toc-label">ON THIS PAGE</p>
              <ol className="artmkt-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artmkt-article">
            <p className="artmkt-body-text">
              A second marketplace looks like a distribution decision and behaves like an
              operations one. The listing is the easy part; every platform will happily take your
              products this afternoon. What changes is that from tomorrow you have two catalogues
              to keep accurate, two service standards to hold and two sets of policies to read.
            </p>
            <p className="artmkt-body-text">
              Where we run these launches — on{" "}
              <Link href="/walmart-marketplace-management/">Walmart Marketplace</Link>,{" "}
              <Link href="/ebay-store-management/">eBay</Link> and{" "}
              <Link href="/etsy-shop-management/">Etsy</Link> most often — the ones that go badly
              almost never go badly because of the platform. They go badly because something on
              this checklist was assumed rather than confirmed.
            </p>
            <Callout label="KEY TAKEAWAY">
              A second marketplace multiplies operational load immediately and revenue eventually.
              Anything that is currently held together by one person paying attention will break
              in the first month.
            </Callout>

            <div
              className="artmkt-block"
              id="art-the-question-to-answer-before-the-platform-question"
            >
              <h2>The question to answer before the platform question</h2>
              <p className="artmkt-body-text">
                Not “which marketplace?” but “what is this for?”. There are three reasonable
                answers and they lead to different launches.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>Incremental demand.</strong> Customers who would not have found you
                    otherwise. This justifies a broad catalogue and a patient margin expectation.
                  </>,
                  <>
                    <strong>Category defence.</strong> Competitors are winning the buy box on terms
                    you should own. This justifies a narrow, well-supported range and aggressive
                    availability.
                  </>,
                  <>
                    <strong>Inventory clearance.</strong> Perfectly legitimate, but it is a
                    different range, a different pricing policy and a different definition of
                    success. Do not confuse it with the first two.
                  </>,
                ]}
              />
            </div>

            <div className="artmkt-block" id="art-the-five-readiness-gates">
              <h2>The five readiness gates</h2>
              <p className="artmkt-body-text">
                We do not open an account until all five are clear, and the ownership column
                matters as much as the gate itself.
              </p>
              <div className="artmkt-table-wrap">
                <DivTable
                  head={["Gate", "What clears it", "Who owns it"]}
                  rows={GATE_ROWS}
                />
              </div>
              <p className="artmkt-body-text">
                If a gate has no named owner it is not clear, whatever its status says. Unowned
                gates are how launches quietly fail in week six.
              </p>
            </div>

            <div className="artmkt-block" id="art-catalogue-readiness-is-the-one-that-bites">
              <h2>Catalogue readiness is the one that bites</h2>
              <p className="artmkt-body-text">
                Every marketplace has its own taxonomy, its own required attributes and its own
                tolerance for missing data. A catalogue that is complete for your own site is
                routinely 30 to 60 per cent complete for a new platform.
              </p>
              <Numbered
                items={[
                  "Launch narrow. The top fifty SKUs by contribution, properly listed, beat four thousand listings at partial quality every time.",
                  "Fix identifiers at source. Missing or invalid GTINs are the most common cause of a launch stalling, and patching them per-platform guarantees you will do it again.",
                  "Map the taxonomy deliberately. Automatic category assignment is usually approximately right, and approximately right is where suppressed listings come from.",
                  "Write platform-native titles. Copying your site titles across is the fastest way to be invisible on a platform whose search reads titles differently.",
                ]}
              />
              <div className="artmkt-figure">
                <Image
                  src="/images/tvv-warehouse.webp"
                  alt="Operations worker checking catalogue details against a clipboard beside packed cartons"
                  width={1600}
                  height={1028}
                />
                <p className="artmkt-caption">
                  Marketplace readiness is mostly catalogue work. It happens in a spreadsheet
                  weeks before anything appears on a storefront.
                </p>
              </div>
            </div>

            <div className="artmkt-block" id="art-fulfilment-and-the-promise-you-are-making">
              <h2>Fulfilment and the promise you are making</h2>
              <p className="artmkt-body-text">
                Marketplaces enforce service metrics, and they do it with account restrictions
                rather than emails. The promise you set at launch is the one you have to hold in
                December, not the one you can hold in a quiet February.
              </p>
              <ul className="artmkt-bullets">
                <li>
                  <strong>Set the dispatch window you can hold on your worst day.</strong> You can
                  tighten it later; loosening it after a metric slips is much more expensive.
                </li>
                <li>
                  <strong>Decide the returns process before the first order, not the first
                  return.</strong> Marketplace returns policies are frequently more generous than
                  your own.
                </li>
                <li>
                  <strong>Understand the platform’s own fulfilment programme before you
                  commit.</strong> It changes the economics, the metrics and often the buy box
                  outcome.
                </li>
                <li>
                  <strong>Plan for the peak you are about to add.</strong> A second channel does
                  not spread demand evenly; it stacks on the same weeks.
                </li>
              </ul>
              <div className="artmkt-stats-wrap">
                <div className="artmkt-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artmkt-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artmkt-stat-label">{label}</p>
                      <p className="artmkt-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artmkt-caption">
                  Planning rules from the launches we run rather than published platform
                  guidance.
                </p>
              </div>
            </div>

            <div className="artmkt-block" id="art-pricing-policy-across-channels">
              <h2>Pricing policy across channels</h2>
              <p className="artmkt-body-text">
                The most avoidable damage from a marketplace launch is done to your own
                storefront, by a pricing decision nobody wrote down. Three rules prevent most of
                it.
              </p>
              <Numbered
                items={[
                  "Price to the same contribution margin, not to the same shelf price. Commission, fulfilment and returns differ per channel, so identical prices mean different profits.",
                  "Decide in advance what your own site offers that a marketplace cannot — bundles, personalisation, loyalty, extended warranty. Compete on that rather than on headline price.",
                  "Write down who may change a price and how fast. Repricing tools left unsupervised will find your floor faster than you expect.",
                ]}
              />
              <div className="artmkt-expert">
                <p className="artmkt-expert-label">EXPERT VIEW</p>
                <p className="artmkt-expert-quote">
                  “The launches that struggle are the ones where a marketplace was treated as a
                  sales channel. It is an operations channel that happens to produce sales.”
                </p>
                <p className="artmkt-expert-attr">
                  <strong>Dazzle Commerce</strong> · Marketplace team
                </p>
              </div>
              <div className="artmkt-strip">
                <p className="artmkt-strip-text">
                  If the readiness work is the part you would rather not run internally, that is
                  where our marketplace engagements begin — usually four to six weeks before
                  anything goes live.
                </p>
                <Link className="artmkt-btn-outline" href="/marketplace-management-marketing/">
                  How we run marketplace launches
                </Link>
              </div>
            </div>

            <div className="artmkt-block" id="art-a-realistic-first-ninety-days">
              <h2>A realistic first ninety days</h2>
              <div className="artmkt-table-wrap">
                <DivTable
                  head={["Phase", "Weeks", "What done looks like"]}
                  rows={PHASE_ROWS}
                />
              </div>
              <p className="artmkt-body-text">
                Advertising deliberately comes last. Paying to send traffic to listings without
                reviews or stable metrics is the most common way money is wasted in the first
                quarter.
              </p>
              <Callout label="THE GUT CHECK">
                If you would not be comfortable with a customer’s first experience of your brand
                being this new channel in week two, you are not ready to launch it in week two.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artmkt-deeper" id="mkt-resources">
        <div className="container">
          <div className="artmkt-head">
            <p className="artmkt-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artmkt-head-lead">
              The marketplace services behind the checklist above.
            </p>
          </div>
          <div className="artmkt-service-grid">
            {SERVICES.map((s) => (
              <div className="artmkt-service-card" key={s.title}>
                <div className="artmkt-service-top">
                  <span className="artmkt-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artmkt-service-copy">{s.copy}</p>
                <p className="artmkt-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artmkt-author" id="mkt-author">
        <div className="container">
          <div className="artmkt-author-card">
            <div className="artmkt-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artmkt-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artmkt-author-text">
              <p className="artmkt-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artmkt-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artmkt-author-bio">
                Dazzle Commerce manages marketplace accounts across Amazon, Walmart, eBay, Etsy
                and the major regional platforms, alongside owned storefronts. This checklist is
                the one we run before agreeing to a launch.
              </p>
              <div className="artmkt-author-pills">
                <Link className="artmkt-author-pill" href="/marketplace-management-marketing/">
                  Marketplace management
                </Link>
                <Link className="artmkt-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artmkt-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artmkt-related" id="mkt-related">
        <div className="container">
          <div className="artmkt-head">
            <p className="artmkt-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artmkt-head-lead">
              More from the marketplace and operations side of the practice.
            </p>
          </div>
          <div className="artmkt-related-grid">
            {RELATED.map((r) => (
              <div className="artmkt-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artmkt-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artmkt-related-btn">
            <Link className="artmkt-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artmkt-cta">
        <div className="container">
          <div className="artmkt-cta-panel">
            <h2>Thinking about a second marketplace?</h2>
            <p className="artmkt-cta-lead">
              We will run your catalogue and operations against this checklist and tell you which
              gates you are through and which you are not.
            </p>
            <div className="artmkt-cta-btns">
              <Link className="artmkt-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request a readiness check
              </Link>
              <Link className="artmkt-btn-ghost" href="/marketplace-management-marketing/">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                How we run marketplaces
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
