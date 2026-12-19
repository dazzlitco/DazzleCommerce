import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Cart Abandonment Statistics, With Sources | Dazzle",
  description:
    "The average cart abandonment rate and every stated reason, each with its original source and sample. Plus what each reason actually costs to fix.",
  alternates: {
    canonical: "https://dazzlecommerce.com/resources/statistics/cart-abandonment/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/statistics/cart-abandonment/",
    siteName: "Dazzle Commerce",
    title: "Cart Abandonment Statistics, With Sources | Dazzle",
    description:
      "The average cart abandonment rate and every stated reason, each with its original source and sample. Plus what each reason actually costs to fix.",
    modifiedTime: "2026-09-11T14:09:09-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cart Abandonment Statistics, With Sources | Dazzle",
    description:
      "The average cart abandonment rate and every stated reason, each with its original source and sample. Plus what each reason actually costs to fix.",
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
  lead: string;
}) {
  return (
    <div className="stscart-head">
      <p className="stscart-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="stscart-lead">{lead}</p>
    </div>
  );
}

const heroStats = [
  { label: "FIGURES", value: "12 figures" },
  { label: "SOURCES", value: "3 primary sources" },
  { label: "LAST REVIEWED", value: "September 2026" },
  { label: "NEXT REVIEW", value: "March 2027" },
];

const caveatChecks = [
  "Your own rate matters; the industry average does not",
  "Segment by device and by new versus returning before reading anything into it",
  "Compare your rate to your own last quarter, not to a published figure",
  "The recoverable portion is the shoppers who intended to buy and hit an obstacle",
  "Every obstacle below is fixable without a discount",
];

type Stat = {
  figure: string;
  body: string;
  org: string;
  title: string;
  href: string;
  meta: string;
};

const BAYMARD = "https://baymard.com/lists/cart-abandonment-rate";
const BAYMARD_META =
  "Aggregate of studies 2006–2025, retrieved 2026 · United States · excludes browsing-only abandonment";

const headlineStats: Stat[] = [
  {
    figure: "70.22%",
    body: "average documented cart abandonment rate, averaged across 50 separate published studies.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: "Aggregate of studies 2006–2025, retrieved 2026 · Mixed geographies · studies 2006–2025 · rolling average",
  },
  {
    figure: "50",
    body: "separate studies sit behind that average, which is why it is stable and also why it is blunt.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: "Aggregate of studies 2006–2025, retrieved 2026 · Mixed geographies · 2006–2025 · study count",
  },
  {
    figure: "42%",
    body: "of US shoppers said they abandoned simply because they were browsing and not ready to buy — a segment excluded from the reasons below.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: "Aggregate of studies 2006–2025, retrieved 2026 · United States · browsing-only abandonment",
  },
];

const reasonStats: Stat[] = [
  {
    figure: "40%",
    body: "abandoned because extra costs — shipping, tax and fees — were too high. The largest single stated reason, by a wide margin.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: BAYMARD_META,
  },
  {
    figure: "20%",
    body: "abandoned because delivery was too slow.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: BAYMARD_META,
  },
  {
    figure: "19%",
    body: "did not trust the site with their card details.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: BAYMARD_META,
  },
  {
    figure: "18%",
    body: "abandoned because the site required them to create an account.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: BAYMARD_META,
  },
  {
    figure: "17%",
    body: "found the checkout too long or too complicated.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: BAYMARD_META,
  },
  {
    figure: "17%",
    body: "hit website errors or a crash during checkout.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: BAYMARD_META,
  },
];

const tableRows = [
  [
    "Extra costs too high (40%)",
    "Show delivery cost and threshold on the product page, and set the threshold against real carriage cost by weight and zone",
    "Low to medium",
  ],
  [
    "Delivery too slow (20%)",
    "Quote by lane and product type rather than nationally, and state a date you can actually hit",
    "Medium",
  ],
  [
    "Did not trust the site with card details (19%)",
    "Specific trust signals: a real phone number, a named returns window, visible reviews. Not a wall of badges",
    "Low",
  ],
  [
    "Required account creation (18%)",
    "Offer guest checkout with equal visual weight to registration",
    "Low",
  ],
  [
    "Checkout too long or complex (17%)",
    "Remove every field you do not use, and count the steps",
    "Low",
  ],
  [
    "Website errors or crashes (17%)",
    "Test the decline path and the error states, on a mid-range phone on mobile data",
    "Medium",
  ],
];

const fixCards = [
  {
    icon: "fa-wallet",
    title: "Move cost and timing earlier",
    checks: [
      "Delivery cost visible on the product page, not at the final step",
      "An estimated date, quoted by postcode where you can",
      "Progress toward the free delivery threshold shown in the basket",
      "Addresses the two largest stated reasons at once",
    ],
  },
  {
    icon: "fa-user-plus",
    title: "Remove the account wall",
    checks: [
      "Guest checkout offered with the same visual weight as registration",
      "Account creation offered after the order, not before",
      "One of the cheapest fixes available on most platforms",
      "Still present on a surprising number of stores",
    ],
  },
  {
    icon: "fa-shield-halved",
    title: "Earn trust with specifics",
    checks: [
      "A real phone number and a findable contact route",
      "A stated returns window near the buying decision",
      "Genuine reviews, including the critical ones",
      "Generic security badges do very little on their own",
    ],
  },
  {
    icon: "fa-magnifying-glass-chart",
    title: "Test the unhappy paths",
    checks: [
      "Complete a purchase with a card that declines",
      "Check every error message says how to fix the problem",
      "Test on a mid-range phone on mobile data, not office wifi",
      "Most teams have never seen their own failure states",
    ],
  },
];

const contextStats: Stat[] = [
  {
    figure: "2.26%",
    body: "average conversion rate across UK and Irish stores on one platform. An abandonment rate near 70% is arithmetically unremarkable at conversion rates like this.",
    org: "IRP Commerce,",
    title: "eCommerce Market Data, July 2026",
    href: "https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx",
    meta: "July 2026 · UK & Ireland · July 2026 · one platform’s merchant base",
  },
  {
    figure: "19.3%",
    body: "of completed online purchases were returned. Abandonment is not the only place revenue leaves after it looks won.",
    org: "National Retail Federation,",
    title: "Consumers Expected to Return Nearly $850 Billion in Merchandise in 2025",
    href: "https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025",
    meta: "Published 15 October 2025 · United States · 2025 · survey of 2,006 consumers and 358 merchants",
  },
  {
    figure: "4,400+",
    body: "participant sessions of usability testing sit behind the qualitative side of this research, alongside 344 benchmarked sites.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: "Aggregate of studies 2006–2025, retrieved 2026 · Mixed geographies · Baymard research programme",
  },
];

const sources = [
  {
    num: "1",
    org: "Baymard Institute",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    published: "Aggregate of studies 2006–2025, retrieved 2026",
    method:
      "Rolling average of 50 separate published studies, alongside their own programme of 25 rounds of usability testing across 4,400+ participant sessions and 12 quantitative studies totalling 20,240 participants.",
    notCover:
      "An average across studies with different definitions of a cart and different sectors. Treat it as an order of magnitude, not as a target for your own store.",
  },
  {
    num: "2",
    org: "IRP Commerce",
    title: "eCommerce Market Data, July 2026",
    href: "https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx",
    published: "July 2026",
    method:
      "Aggregated operational trading data recorded within the IRP platform, using consistent attribution across the merchant network rather than survey responses.",
    notCover:
      "UK and Ireland, and one platform’s merchant base. Conversion rate varies enormously by sector, price point and traffic mix, so this is context rather than a benchmark.",
  },
  {
    num: "3",
    org: "National Retail Federation and Happy Returns",
    title: "Consumers Expected to Return Nearly $850 Billion in Merchandise in 2025",
    href: "https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025",
    published: "Published 15 October 2025",
    method:
      "Two surveys: 2,006 US consumers who had returned an online purchase in the previous twelve months, and 358 eCommerce professionals at US merchants above $500 million in revenue.",
    notCover:
      "United States. Return rates vary so widely by category that the headline figure tells you little about apparel or furniture specifically.",
  },
];

const faqs: Faq[] = [
  {
    q: "What is a good cart abandonment rate?",
    a: "The question has no useful general answer, because platforms define a cart differently and categories behave differently. Your own trend, segmented by device and by new versus returning customer, tells you far more than any published average. If your rate is stable and your revenue per session is rising, the rate itself is not the problem.",
  },
  {
    q: "Why is the average rate around 70%?",
    a: (
      <>
        Partly because baskets are used as shortlists and price comparisons rather
        than as purchase commitments. Around four in ten abandonments are people who
        said they were browsing rather than buying. At{" "}
        <Link href="/resources/statistics/ecommerce-conversion-rate/">
          typical eCommerce conversion rates
        </Link>
        , a figure near 70% is arithmetically ordinary rather than alarming.
      </>
    ),
  },
  {
    q: "Do abandoned cart emails fix this?",
    a: (
      <>
        They recover some revenue and they do not fix the cause. If people abandon
        because delivery cost appears at the final step, you are paying to email them
        about a problem you could remove once. Keep the programme, fix the cause.
        The{" "}
        <Link href="/blog/abandoned-cart-flow-structure/">
          abandoned cart flow structure
        </Link>{" "}
        covers what a recovery programme should and should not be asked to do.
      </>
    ),
  },
  {
    q: "Which single change usually helps most?",
    a: "Showing delivery cost and an estimated date earlier in the journey. It addresses the two largest stated reasons at once, it requires no discounting, and on most platforms it is a configuration and template change rather than a rebuild.",
  },
  {
    q: "Should we discount to recover abandoned baskets?",
    a: "Sparingly, if at all. Regular discount-on-abandon programmes teach customers to abandon deliberately, which raises your abandonment rate and lowers your margin simultaneously. If a discount is the only thing recovering the basket, the underlying objection is usually price or delivery cost.",
  },
  {
    q: "Is the 70% figure still current?",
    a: "It is a rolling average across studies from 2006 to 2025, so it moves slowly by design. That stability is a feature for a benchmark and a weakness for a diagnosis, which is why the reasons underneath it matter more than the headline.",
  },
  {
    q: "How do I measure abandonment properly on my own store?",
    a: "Define it once and keep the definition: baskets created versus orders placed, over the same window, segmented by device. Then watch revenue per session alongside it, because a change that lowers abandonment by removing small baskets is not automatically a win.",
  },
  {
    q: "Can you find where our checkout is leaking?",
    a: (
      <>
        Yes. The conversion review inside the{" "}
        <Link href="/ecommerce-audit/">free eCommerce audit</Link> walks your actual
        checkout on a phone, including the decline path, and reports what it found
        against your own funnel data.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO Checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "Forty checks across product page, basket and checkout, ordered by where revenue usually leaks.",
  },
  {
    img: "/images/tcn-cart.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
    label: "INSIGHT",
    title: "The abandoned cart flow structure",
    href: "/blog/abandoned-cart-flow-structure/",
    body: "What a recovery programme should contain, and which basket problems it should never be asked to solve.",
  },
  {
    img: "/images/tli-stats.webp",
    width: 1920,
    height: 1280,
    alt: "Printed performance charts and a laptop used to review eCommerce market data",
    label: "STATISTICS",
    title: "eCommerce Statistics",
    href: "/resources/statistics/",
    body: "Market size, growth, device share and returns, each with its original source and year attached.",
  },
];

function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="stscart-stat-card">
      <h3>{stat.figure}</h3>
      <p className="stscart-stat-body">{stat.body}</p>
      <div className="stscart-stat-source">
        <p className="stscart-source-label">SOURCE</p>
        <p className="stscart-source-line">
          {stat.org}{" "}
          <a href={stat.href} target="_blank" rel="noopener noreferrer">
            {stat.title}
          </a>
        </p>
        <p className="stscart-source-meta">{stat.meta}</p>
      </div>
    </div>
  );
}

export default function CartAbandonmentStatisticsPage() {
  return (
    <div className="stscart-page">
      {/* Hero */}
      <section className="stscart-hero" id="stscart-hero">
        <div className="container">
          <p className="stscart-breadcrumb">
            <Link href="/">Home</Link> <span>›</span>{" "}
            <Link href="/resources/">Resources</Link> <span>›</span>{" "}
            <Link href="/resources/statistics/">Statistics</Link> <span>›</span> Cart
            Abandonment
          </p>
          <div className="stscart-hero-pills">
            <Link href="/resources/statistics/" className="stscart-hero-pill">
              Statistics
            </Link>
            <Link href="/conversion-rate-optimization/" className="stscart-hero-pill">
              Conversion
            </Link>
          </div>
          <h1>Cart Abandonment Statistics, and What Each Reason Costs to Fix</h1>
          <p className="stscart-hero-intro">
            The 70% figure is the most quoted statistic in eCommerce and one of the
            most misunderstood. It is an average across fifty studies with different
            definitions, it includes people who were never going to buy, and on its
            own it tells you nothing about your own store. The reasons underneath it
            are far more useful, and every one of them has a fix.
          </p>
          <div className="stscart-stat-bar">
            {heroStats.map((s) => (
              <div className="stscart-stat-cell" key={s.label}>
                <p className="stscart-stat-bar-label">{s.label}</p>
                <p className="stscart-stat-bar-value">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="stscart-hero-btns">
            <a href="#stscart-reasons" className="stscart-btn">
              <i className="fa-solid fa-chart-column" aria-hidden="true" />
              The reasons, ranked
            </a>
            <a href="#stscart-fixes" className="stscart-btn-outline">
              What to do about them
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="stscart-hero-media">
            <Image
              src="/images/ecommerce-growth-assessment-shopper.webp"
              width={1920}
              height={1280}
              alt="Hands on a laptop showing an online shopping basket"
              className="stscart-hero-img"
              priority
            />
            <p className="stscart-caption">
              Abandonment is a symptom. The reasons underneath it are the diagnosis.
            </p>
          </div>
        </div>
      </section>

      {/* The headline */}
      <section className="stscart-section stscart-pale" id="stscart-rate">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The headline"
            h2="The rate, and what sits inside it"
            lead="Three numbers you need together. Quoting the first without the third is how this statistic gets misused."
          />
          <div className="stscart-grid-3">
            {headlineStats.map((s) => (
              <StatCard key={s.figure} stat={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Read it properly */}
      <section className="stscart-section stscart-white" id="stscart-caveat">
        <div className="container">
          <SectionHead
            icon="fa-book-open"
            eyebrow="Read it properly"
            h2="Why 70% is not a target and not a problem statement"
            lead="A shopper adding something to a basket is not the same as a shopper deciding to buy. In eCommerce the basket doubles as a shortlist, a price check and a wishlist."
          />
          <div className="stscart-caveat-row">
            <div className="stscart-caveat-text">
              <p className="stscart-body">
                Roughly four in ten abandonments are people browsing rather than
                buying, by their own account. That behaviour is not recoverable and
                it is not a defect. Chasing it with discount emails trains customers
                to abandon deliberately, which is the one outcome worse than the
                original abandonment.
              </p>
              <ul className="stscart-checks stscart-checks-green">
                {caveatChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="stscart-closing-left">
                Different platforms also define a cart differently, which is why two
                stores can report rates twenty points apart while behaving
                identically.
              </p>
            </div>
            <div className="stscart-caveat-media">
              <Image
                src="/images/resx-cart.webp"
                width={1536}
                height={1024}
                alt="Shopper pausing mid-purchase with a payment card and laptop at home"
                className="stscart-caveat-img"
              />
              <p className="stscart-caption">
                The useful question is not how many abandoned, but how many intended
                to buy and could not.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The reasons */}
      <section className="stscart-section stscart-white" id="stscart-reasons">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The reasons"
            h2="Every stated reason, ranked"
            lead="From shoppers who abandoned for a reason other than browsing. Note how many are operational rather than persuasive."
          />
          <div className="stscart-grid-3">
            {reasonStats.map((s) => (
              <StatCard key={s.figure + s.body} stat={s} />
            ))}
          </div>
        </div>
      </section>

      {/* What each one costs */}
      <section className="stscart-section stscart-pale" id="stscart-costs">
        <div className="container">
          <SectionHead
            icon="fa-tag"
            eyebrow="What each one costs"
            h2="Reason, fix and the realistic effort"
            lead="Five of the six leading reasons are fixed by changing what the store does, not by changing what it says."
          />
          <div className="stscart-table-wrap">
            <div className="stscart-table">
              <div className="stscart-table-row stscart-table-head">
                <div className="stscart-table-cell stscart-cell-first">
                  Stated reason
                </div>
                <div className="stscart-table-cell">What actually fixes it</div>
                <div className="stscart-table-cell">Effort</div>
              </div>
              {tableRows.map((row, i) => (
                <div
                  className={`stscart-table-row${
                    i % 2 === 1 ? " stscart-row-pale" : ""
                  }${i === tableRows.length - 1 ? " stscart-row-last" : ""}`}
                  key={row[0]}
                >
                  <div className="stscart-table-cell stscart-cell-first">
                    {row[0]}
                  </div>
                  <div className="stscart-table-cell">{row[1]}</div>
                  <div className="stscart-table-cell">{row[2]}</div>
                </div>
              ))}
            </div>
            <p className="stscart-table-note">
              Effort ratings are judgements based on the work we do on client stores,
              not measurements. They assume an existing platform rather than a
              rebuild.
            </p>
          </div>
        </div>
      </section>

      {/* What to do */}
      <section className="stscart-section stscart-white" id="stscart-fixes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What to do"
            h2="The four interventions that address most of the list"
            lead="Between them these cover the reasons accounting for the large majority of stated abandonment."
          />
          <div className="stscart-fixes-grid">
            {fixCards.map((c) => (
              <div className="stscart-fix-card" key={c.title}>
                <div className="stscart-fix-head">
                  <span className="stscart-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <ul className="stscart-checks">
                  {c.checks.map((check) => (
                    <li key={check}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="stscart-footer-line stscart-footer-line-lg">
            The{" "}
            <Link href="/resources/checklists/ecommerce-cro-checklist/">
              eCommerce CRO checklist
            </Link>{" "}
            works through all four as part of a forty-point pass over product page,
            basket and checkout.
          </p>
        </div>
      </section>

      {/* Context */}
      <section className="stscart-section stscart-pale" id="stscart-context">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Context"
            h2="Three numbers that change how you read the rate"
            lead="Abandonment does not sit on its own. These put it in proportion."
          />
          <div className="stscart-grid-3">
            {contextStats.map((s) => (
              <StatCard key={s.figure} stat={s} />
            ))}
          </div>
        </div>
      </section>

      {/* The sources */}
      <section className="stscart-section stscart-white" id="stscart-sources">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The sources"
            h2="Every source behind this page"
            lead="What each organisation measured, how, and what it does not cover."
          />
          <div className="stscart-sources-grid">
            {sources.map((s) => (
              <div className="stscart-source-card" key={s.num}>
                <div className="stscart-source-inner">
                  <div className="stscart-source-num">
                    <span>{s.num}</span>
                  </div>
                  <div className="stscart-source-text">
                    <h3>{s.org}</h3>
                    <p className="stscart-source-title">
                      <a href={s.href} target="_blank" rel="noopener noreferrer">
                        {s.title}
                      </a>
                    </p>
                    <p className="stscart-source-detail">
                      <strong>Published:</strong> {s.published}
                    </p>
                    <p className="stscart-source-detail">
                      <strong>Method:</strong> {s.method}
                    </p>
                    <p className="stscart-source-detail">
                      <strong>What it does not cover:</strong> {s.notCover}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="stscart-footer-line">
            Cite the original rather than us. Each title links to the publisher.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="stscart-section stscart-white stscart-faq" id="stscart-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Cart abandonment FAQs"
            lead="What people ask once they have the numbers."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related resources */}
      <section className="stscart-section stscart-white" id="stscart-related">
        <div className="container">
          <SectionHead
            icon="fa-left-right"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go once you know which reason applies to you."
          />
          <div className="stscart-related-grid">
            {related.map((r) => (
              <div className="stscart-related-card" key={r.title}>
                <Image
                  src={r.img}
                  width={r.width}
                  height={r.height}
                  alt={r.alt}
                  className="stscart-related-img"
                />
                <p className="stscart-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="stscart-related-body">{r.body}</p>
              </div>
            ))}
          </div>
          <div className="stscart-all-guides">
            <Link href="/guides/" className="stscart-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="stscart-section stscart-cta final-cta-blue">
        <div className="container">
          <div className="stscart-cta-head">
            <h2>Want to know your own abandonment reasons?</h2>
            <p className="stscart-cta-lead">
              A free eCommerce audit walks your checkout on a phone, including the
              paths that fail, and reports what it found against your funnel data
              rather than against an industry average.
            </p>
            <div className="stscart-cta-btns">
              <Link href="/ecommerce-audit/" className="stscart-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Get your free eCommerce audit
              </Link>
              <Link
                href="/conversion-rate-optimization/"
                className="stscart-cta-btn-ghost"
              >
                See our CRO services
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
