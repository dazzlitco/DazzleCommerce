import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Conversion Rate by Industry: 2026 Benchmarks",
  description:
    "Conversion rate benchmarks by industry and device, from IRP Commerce, Littledata and Dynamic Yield. Every figure with its source, period and denominator.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/statistics/ecommerce-conversion-rate/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/statistics/ecommerce-conversion-rate/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Conversion Rate by Industry: 2026 Benchmarks",
    description:
      "Conversion rate benchmarks by industry and device, from IRP Commerce, Littledata and Dynamic Yield. Every figure with its source, period and denominator.",
    modifiedTime: "2026-10-08T10:52:46-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Conversion Rate by Industry: 2026 Benchmarks",
    description:
      "Conversion rate benchmarks by industry and device, from IRP Commerce, Littledata and Dynamic Yield. Every figure with its source, period and denominator.",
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
    <div className="stscr-head">
      <p className="stscr-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="stscr-lead">{lead}</p>
    </div>
  );
}

const heroStats = [
  { label: "FIGURES", value: "24 figures" },
  { label: "SOURCES", value: "4 primary sources" },
  { label: "LAST REVIEWED", value: "October 2026" },
  { label: "NEXT REVIEW", value: "April 2027" },
];

const caveatChecks = [
  "Check the denominator before you compare: sessions and users are not interchangeable",
  "Check the sector mix, because a blended average is mostly a statement about the sample",
  "Check the period — conversion rate is seasonal, and a single month proves nothing",
  "Compare against your own last four quarters, segmented by device and by new versus returning",
  "Watch revenue per session alongside the rate, because a rate can rise while revenue falls",
];

type Stat = {
  figure: string;
  body: string;
  org: string;
  title: string;
  href: string;
  meta: string;
};

const IRP = "https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx";
const IRP_TITLE = "eCommerce Market Data, August 2026";
const IRP_META =
  "August 2026 · UK & Ireland · transactions ÷ sessions · one platform’s merchant base";
const LITTLEDATA = "https://www.littledata.io/average/ecommerce-conversion-rate";
const SMART =
  "https://www.smartinsights.com/ecommerce/ecommerce-analytics/ecommerce-conversion-rates/";
const BAYMARD = "https://baymard.com/lists/cart-abandonment-rate";

const headlineStats: Stat[] = [
  {
    figure: "2.23%",
    body: "average conversion rate across all eCommerce markets on one platform, measured as transactions divided by sessions.",
    org: "IRP Commerce,",
    title: IRP_TITLE,
    href: IRP,
    meta: "August 2026 · UK & Ireland · session-based · one platform’s merchant base",
  },
  {
    figure: "1.4%",
    body: "median conversion rate across Shopify stores. The mean for the same stores is 1.9%, because a minority convert far above the rest.",
    org: "Littledata,",
    title: "Average eCommerce Conversion Rate",
    href: LITTLEDATA,
    meta: "90 days to 3 October 2026 · 426 Shopify stores · median, not mean",
  },
  {
    figure: "2.9%",
    body: "overall conversion rate measured as users who purchased divided by site users — a different denominator from the two figures above, which is most of why it is higher.",
    org: "Dynamic Yield, via Smart Insights,",
    title: "eCommerce Conversion Rate Benchmarks",
    href: SMART,
    meta: "2024 device data · mixed geographies · user-based, not session-based",
  },
];

const industryStats: Stat[] = [
  {
    figure: "5.81%",
    body: "Arts and Crafts — the highest-converting sector, and one of the lowest average order values. Low consideration, repeat purchase, small basket.",
    org: "IRP Commerce,",
    title: IRP_TITLE,
    href: IRP,
    meta: IRP_META,
  },
  {
    figure: "3.31%",
    body: "Health and Wellbeing — flat year on year, and the sector most driven by subscription and repeat ordering.",
    org: "IRP Commerce,",
    title: IRP_TITLE,
    href: IRP,
    meta: IRP_META,
  },
  {
    figure: "2.98%",
    body: "Kitchen & Home Appliances — down from 3.47% a year earlier, the largest year-on-year fall in the set.",
    org: "IRP Commerce,",
    title: IRP_TITLE,
    href: IRP,
    meta: IRP_META,
  },
  {
    figure: "2.56%",
    body: "Pet Care — also down year on year, from 2.62%, while average order value fell by roughly a sixth.",
    org: "IRP Commerce,",
    title: IRP_TITLE,
    href: IRP,
    meta: IRP_META,
  },
  {
    figure: "2.11%",
    body: "Sports and Recreation — up from 1.57%, one of the largest year-on-year gains in the set.",
    org: "IRP Commerce,",
    title: IRP_TITLE,
    href: IRP,
    meta: IRP_META,
  },
  {
    figure: "1.86%",
    body: "Fashion, Clothing & Accessories — up from 1.45%, with average order value up by roughly a fifth over the same period.",
    org: "IRP Commerce,",
    title: IRP_TITLE,
    href: IRP,
    meta: IRP_META,
  },
];

const tableRows = [
  ["Baby & Child", "0.57%", "£855.57"],
  ["Cars and Motorcycling", "1.86%", "£264.80"],
  ["All eCommerce markets", "2.23%", "£129.23"],
  ["Arts and Crafts", "5.81%", "£119.78"],
  ["Food & Drink", "1.58%", "£118.93"],
  ["Toys, Games & Collectables", "1.64%", "£62.36"],
];

const fixCards = [
  {
    icon: "fa-wallet",
    title: "Fix the denominator",
    checks: [
      "Decide whether you report sessions or users, and write the definition down",
      "GA4 reports session-based by default, which is lower than user-based",
      "Never compare a user-based figure against a session-based benchmark",
      "Re-baseline the whole history if you ever change the definition",
    ],
  },
  {
    icon: "fa-user-plus",
    title: "Segment by device before anything",
    checks: [
      "Mobile carries most of the traffic and converts below desktop everywhere",
      "A blended rate moves when the device mix moves, not when the store improves",
      "Report mobile and desktop separately and set targets separately",
      "Most of the gap is a mobile experience problem, not a mobile behaviour problem",
    ],
  },
  {
    icon: "fa-shield-halved",
    title: "Split new from returning",
    checks: [
      "Returning customers convert at a multiple of first-time visitors",
      "A paid-acquisition push lowers the blended rate while raising revenue",
      "Judge acquisition on first-visit conversion, not on the blended figure",
      "If the blended rate falls while both segments rise, you have grown the top of the funnel",
    ],
  },
  {
    icon: "fa-magnifying-glass-chart",
    title: "Watch revenue per session",
    checks: [
      "Conversion rate can be raised by discounting your way to worse margin",
      "Revenue per session catches that; conversion rate alone does not",
      "Track both on the same chart and judge changes on the pair",
      "A test that lifts conversion and lowers revenue per session has failed",
    ],
  },
];

const contextStats: Stat[] = [
  {
    figure: "12x",
    body: "the spread between the top and bottom deciles of Shopify stores: 3.5% at the top 10%, 0.3% at the bottom 10%, against a median of 1.4%. The distribution matters far more than the average.",
    org: "Littledata,",
    title: "Average eCommerce Conversion Rate",
    href: LITTLEDATA,
    meta: "90 days to 3 October 2026 · 426 Shopify stores · percentile bands · ratio calculated by us from the published deciles",
  },
  {
    figure: "3.2% vs 2.8%",
    body: "desktop against mobile conversion rate, while mobile carries roughly three-quarters of retail traffic. The gap is where most conversion work actually pays.",
    org: "Dynamic Yield, via Smart Insights,",
    title: "eCommerce Conversion Rate Benchmarks",
    href: SMART,
    meta: "2024 device data · mixed geographies · user-based · the source itself flags internal inconsistencies in this dataset",
  },
  {
    figure: "70.22%",
    body: "average documented cart abandonment rate, across 50 published studies. At a 2% conversion rate an abandonment rate near 70% is arithmetically ordinary, not a defect.",
    org: "Baymard Institute,",
    title: "Cart Abandonment Rate Statistics",
    href: BAYMARD,
    meta: "Aggregate of studies 2006–2025, retrieved 2026 · mixed geographies · rolling average across 50 studies",
  },
];

const faqs: Faq[] = [
  {
    q: "What is a good eCommerce conversion rate?",
    a: "A good eCommerce conversion rate is one above your own last four quarters at a stable or rising revenue per session. If you want an external anchor: on the most recent Shopify data the median is 1.4% and the top decile is 3.5%, so anything above roughly 2.7% puts you in the top fifth of stores. But sector, price point and traffic mix move that so far that the honest answer to what is a good conversion rate for eCommerce, and to what is a good eCommerce conversion rate for your store specifically, is almost always your own trend rather than a published number.",
  },
  {
    q: "What is the average conversion rate for eCommerce?",
    a: "It depends which source you take and what it counts. The average conversion rate for eCommerce is published at 2.23% across all markets on one UK platform in August 2026, at a 1.4% median across 426 Shopify stores in the 90 days to October 2026, and at 2.9% in Dynamic Yield’s user-based measurement. The first two are session-based and the third is user-based, which accounts for most of the difference.",
  },
  {
    q: "Why do published eCommerce conversion rates disagree so much?",
    a: "Three reasons, in order of size. The denominator: sessions, users and visits give different answers for the same store. The sample: there is no single average conversion rate eCommerce figure that applies everywhere, because every published benchmark is drawn from one platform, one analytics product or one set of studies, each with its own sector skew. And the period: conversion rate is seasonal, so a figure from August and a figure from November are not comparable even from the same source.",
  },
  {
    q: "What is a typical eCommerce conversion rate by industry?",
    a: "In the most recent month published by IRP Commerce, Arts and Crafts converted at 5.81%, Health and Wellbeing at 3.31%, Kitchen & Home Appliances at 2.98%, Pet Care at 2.56%, Sports and Recreation at 2.11%, Fashion at 1.86%, Cars and Motorcycling at 1.86%, Toys and Games at 1.64%, Food & Drink at 1.58% and Baby & Child at 0.57%. Average eCommerce conversion rate by industry is the most useful cut of this data, because the tenfold spread between top and bottom tells you that the cross-industry average is close to meaningless.",
  },
  {
    q: "Is a 1% conversion rate bad?",
    a: "Not necessarily. It is below the Shopify median of 1.4% but comfortably above the bottom decile of 0.3%, and if you sell high-consideration products at a high average order value it may be perfectly healthy — the lowest-converting sector in the IRP data takes £855 per order. Look at revenue per session before you decide. If that is rising, the rate is not your problem.",
  },
  {
    q: "Why is our mobile conversion rate so much lower than desktop?",
    a: "Partly because it genuinely is a worse experience on most stores, and partly because of what mobile traffic is. Phones carry more discovery and more browsing, and the same person often researches on a phone and buys on a desktop, which credits the conversion to desktop. Separate the two, set targets separately, and test your own checkout on a mid-range phone on mobile data before concluding it is a behaviour problem.",
  },
  {
    q: "How often should we check our rate against benchmarks?",
    a: "Twice a year is plenty, and only to check you are in the right order of magnitude. Review your own rate monthly against your own history, segmented by device and by new versus returning. Published benchmarks move for reasons that have nothing to do with your store — a platform signing a large merchant in a high-converting sector will move its blended average more than anything you do will move yours.",
  },
  {
    q: "Can you tell us where our conversion rate is actually leaking?",
    a: (
      <>
        Yes. The conversion review inside the{" "}
        <Link href="/ecommerce-audit/">free eCommerce audit</Link> measures your
        funnel step by step, per device, and walks your actual checkout on a phone
        including the paths that fail. It reports against your own data rather than
        against an industry average. The{" "}
        <Link href="/guides/ecommerce-cro/">CRO guide</Link> covers the method if
        you would rather run it yourself.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/crg-test.webp",
    width: 1536,
    height: 1024,
    alt: "Analyst reviewing experiment results on a laptop during a conversion test readout",
    label: "GUIDE",
    title: "eCommerce CRO Guide",
    href: "/guides/ecommerce-cro/",
    body: "What a point of conversion is worth on your numbers, where stores actually lose people, and how to test on traffic you realistically have.",
  },
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Online checkout screen on a laptop against a plain background",
    label: "TOOL",
    title: "Conversion Rate Calculator",
    href: "/tools/conversion-rate-calculator/",
    body: "Put a pound value on a single point of conversion improvement using your own sessions, orders and average order value.",
  },
  {
    img: "/images/tli-stats.webp",
    width: 1920,
    height: 1280,
    alt: "Printed performance charts and a laptop used to review eCommerce market data",
    label: "STATISTICS",
    title: "Cart Abandonment Statistics",
    href: "/resources/statistics/cart-abandonment/",
    body: "The 70% figure taken apart: every stated reason ranked, what each one costs to fix, and why it is not a target.",
  },
];

function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="stscr-stat-card">
      <h3>{stat.figure}</h3>
      <p className="stscr-stat-body">{stat.body}</p>
      <div className="stscr-stat-source">
        <p className="stscr-source-label">SOURCE</p>
        <p className="stscr-source-line">
          {stat.org}{" "}
          <a href={stat.href} target="_blank" rel="noopener noreferrer">
            {stat.title}
          </a>
        </p>
        <p className="stscr-source-meta">{stat.meta}</p>
      </div>
    </div>
  );
}

export default function ConversionRateStatisticsPage() {
  return (
    <div className="stscr-page">
      {/* Hero */}
      <section className="stscr-hero" id="stscr-hero">
        <div className="container">
          <p className="stscr-breadcrumb">
            <Link href="/">Home</Link> <span>›</span>{" "}
            <Link href="/resources/">Resources</Link> <span>›</span>{" "}
            <Link href="/resources/statistics/">Statistics</Link> <span>›</span>{" "}
            Conversion Rate
          </p>
          <div className="stscr-hero-pills">
            <Link href="/resources/statistics/" className="stscr-hero-pill">
              Statistics
            </Link>
            <Link href="/conversion-rate-optimization/" className="stscr-hero-pill">
              Conversion
            </Link>
          </div>
          <h1>eCommerce Conversion Rate Benchmarks, by Industry and by Device</h1>
          <p className="stscr-hero-intro">
            Three credible sources put the average conversion rate for eCommerce at
            1.4%, 2.23% and 2.9%. None of them is wrong. They measure different
            merchants, over different periods, with different denominators, and that
            is the single most important thing to understand before you compare your
            own store to any published figure. Every number on this page carries its
            source, its period and what it excludes.
          </p>
          <div className="stscr-stat-bar">
            {heroStats.map((s) => (
              <div className="stscr-stat-cell" key={s.label}>
                <p className="stscr-stat-bar-label">{s.label}</p>
                <p className="stscr-stat-bar-value">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="stscr-hero-btns">
            <a href="#stscr-reasons" className="stscr-btn">
              <i className="fa-solid fa-chart-column" aria-hidden="true" />
              Rates by industry
            </a>
            <a href="#stscr-fixes" className="stscr-btn-outline">
              Read it properly first
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="stscr-hero-media">
            <Image
              src="/images/crg-browse.webp"
              width={1536}
              height={1024}
              alt="Shopper navigating an online store on a laptop, the sessions a conversion rate is measured across"
              className="stscr-hero-img"
              priority
            />
            <p className="stscr-caption">
              A conversion rate is a ratio. Change the denominator and the benchmark
              moves without anything happening in the store.
            </p>
          </div>
        </div>
      </section>

      {/* The headline */}
      <section className="stscr-section stscr-pale" id="stscr-rate">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The headline"
            h2="Three averages, three different numbers"
            lead="All three are published by credible organisations using real trading data. Read them together, and read what each one counts."
          />
          <div className="stscr-grid-3">
            {headlineStats.map((s) => (
              <StatCard key={s.figure} stat={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Read it properly */}
      <section className="stscr-section stscr-white" id="stscr-caveat">
        <div className="container">
          <SectionHead
            icon="fa-book-open"
            eyebrow="Read it properly"
            h2="Why the benchmarks disagree, and what that means for you"
            lead="A conversion rate is transactions divided by something. Change the something and the number moves without a single thing changing in the store. Sessions, users and visits are three different denominators, and a user who returns four times before buying converts at four times the session rate."
          />
          <div className="stscr-caveat-row">
            <div className="stscr-caveat-text">
              <p className="stscr-body">
                Sector mix matters as much. A platform whose merchants skew toward
                arts and crafts will report a higher blended average than one that
                skews toward furniture, and neither says anything about how either
                merchant is performing. So will price point: the sector on this page
                with the lowest conversion rate also has the highest average order
                value, by a factor of seven.
              </p>
              <ul className="stscr-checks stscr-checks-green">
                {caveatChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="stscr-closing-left">
                None of this makes benchmarks useless. It makes them a sanity check
                on order of magnitude rather than a target. If your rate is 0.3% the
                benchmarks tell you something real; if it is 1.8% they tell you
                almost nothing.
              </p>
            </div>
            <div className="stscr-caveat-media">
              <Image
                src="/images/ecommerce-growth-assessment-shopper.webp"
                width={1920}
                height={1280}
                alt="Customer browsing an online shopping site on a laptop before deciding to buy"
                className="stscr-caveat-img"
              />
              <p className="stscr-caption">
                The useful comparison is to your own trend. The benchmark only tells
                you whether you are in the right order of magnitude.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* By industry */}
      <section className="stscr-section stscr-white" id="stscr-reasons">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="By industry"
            h2="eCommerce conversion rate by industry"
            lead="The six highest-converting sectors in the most recent month published. The spread between the top and the bottom of this list is more than tenfold, which is why a single cross-industry average is close to meaningless."
          />
          <div className="stscr-grid-3">
            {industryStats.map((s) => (
              <StatCard key={s.figure} stat={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Rate against basket size */}
      <section className="stscr-section stscr-pale" id="stscr-costs">
        <div className="container">
          <SectionHead
            icon="fa-tag"
            eyebrow="Rate against basket size"
            h2="Conversion rate and average order value pull in opposite directions"
            lead="Ordered by average order value. The sector that converts worst in this set takes seven times more money per order than the sector that converts best, which is why a low conversion rate is not automatically a problem to fix."
          />
          <div className="stscr-table-wrap">
            <div className="stscr-table">
              <div className="stscr-table-row stscr-table-head">
                <div className="stscr-table-cell stscr-cell-first">Sector</div>
                <div className="stscr-table-cell">Conversion rate</div>
                <div className="stscr-table-cell">Average order value</div>
              </div>
              {tableRows.map((row, i) => (
                <div
                  className={`stscr-table-row${
                    i % 2 === 1 ? " stscr-row-pale" : ""
                  }${i === tableRows.length - 1 ? " stscr-row-last" : ""}`}
                  key={row[0]}
                >
                  <div className="stscr-table-cell stscr-cell-first">{row[0]}</div>
                  <div className="stscr-table-cell">{row[1]}</div>
                  <div className="stscr-table-cell">{row[2]}</div>
                </div>
              ))}
            </div>
            <p className="stscr-table-note">
              All figures: IRP Commerce,{" "}
              <a href={IRP} target="_blank" rel="noopener noreferrer">
                eCommerce Market Data
              </a>
              , August 2026. UK and Ireland, one platform’s merchant base. Values
              are published monthly and will have moved since; check the source for
              the current month.
            </p>
          </div>
        </div>
      </section>

      {/* Before you compare */}
      <section className="stscr-section stscr-white" id="stscr-fixes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Before you compare"
            h2="Four things to settle before you judge your own rate"
            lead="Do these four and the benchmark question usually answers itself. Skip them and you will chase a number that was never comparable."
          />
          <div className="stscr-fixes-grid">
            {fixCards.map((c) => (
              <div className="stscr-fix-card" key={c.title}>
                <div className="stscr-fix-head">
                  <span className="stscr-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <ul className="stscr-checks">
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
          <p className="stscr-footer-line stscr-footer-line-lg">
            The{" "}
            <Link href="/guides/ecommerce-cro/">
              eCommerce conversion rate optimization guide
            </Link>{" "}
            works through what to do once the measurement is sound, and the{" "}
            <Link href="/tools/conversion-rate-calculator/">
              conversion rate calculator
            </Link>{" "}
            puts a pound value on a single point of improvement on your own numbers.
          </p>
        </div>
      </section>

      {/* Context */}
      <section className="stscr-section stscr-pale" id="stscr-context">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Context"
            h2="The distribution matters more than the average"
            lead="A conversion rate sits inside a funnel and inside a distribution. These three put it in proportion."
          />
          <div className="stscr-grid-3">
            {contextStats.map((s) => (
              <StatCard key={s.figure} stat={s} />
            ))}
          </div>
        </div>
      </section>

      {/* The sources */}
      <section className="stscr-section stscr-white" id="stscr-sources">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The sources"
            h2="Every source behind this page"
            lead="What each organisation measured, how, and what it does not cover. Cite the original rather than us."
          />
          <div className="stscr-sources-grid">
            <div className="stscr-source-card">
              <div className="stscr-source-inner">
                <div className="stscr-source-num">
                  <span>1</span>
                </div>
                <div className="stscr-source-text">
                  <h3>IRP Commerce</h3>
                  <p className="stscr-source-title">
                    <a href={IRP} target="_blank" rel="noopener noreferrer">
                      eCommerce Market Data, August 2026
                    </a>
                  </p>
                  <p className="stscr-source-detail">
                    <strong>Published:</strong> monthly; figures here are August
                    2026 with August 2025 comparatives
                  </p>
                  <p className="stscr-source-detail">
                    <strong>Method:</strong> first-party trading data recorded on
                    the IRP platform, not survey responses. Conversion rate is
                    defined as transactions divided by sessions, multiplied by 100.
                    Figures are aggregated to protect merchant confidentiality and
                    calculated before rounding.
                  </p>
                  <p className="stscr-source-detail">
                    <strong>What it does not cover:</strong> UK and Ireland, and one
                    platform’s merchant base. No sample size is published. Sector
                    figures move month to month, so treat a single month as a
                    snapshot rather than a trend.
                  </p>
                </div>
              </div>
            </div>
            <div className="stscr-source-card">
              <div className="stscr-source-inner">
                <div className="stscr-source-num">
                  <span>2</span>
                </div>
                <div className="stscr-source-text">
                  <h3>Littledata</h3>
                  <p className="stscr-source-title">
                    <a href={LITTLEDATA} target="_blank" rel="noopener noreferrer">
                      Average eCommerce Conversion Rate
                    </a>
                  </p>
                  <p className="stscr-source-detail">
                    <strong>Published:</strong> benchmark generated 7 October 2026,
                    covering the 90 days from 6 July to 3 October 2026
                  </p>
                  <p className="stscr-source-detail">
                    <strong>Method:</strong> aggregated analytics data from 426
                    Shopify stores using Littledata’s tracking, reported as
                    percentile bands rather than a single average. Median 1.4%,
                    mean 1.9%, bottom decile 0.3%, top decile 3.5%.
                  </p>
                  <p className="stscr-source-detail">
                    <strong>What it does not cover:</strong> Shopify stores only,
                    and only those using this one analytics product, which skews
                    toward brands that have invested in measurement. No sector
                    breakdown.
                  </p>
                </div>
              </div>
            </div>
            <div className="stscr-source-card">
              <div className="stscr-source-inner">
                <div className="stscr-source-num">
                  <span>3</span>
                </div>
                <div className="stscr-source-text">
                  <h3>Dynamic Yield and Baymard Institute</h3>
                  <p className="stscr-source-title">
                    <a href={SMART} target="_blank" rel="noopener noreferrer">
                      Dynamic Yield benchmarks, via Smart Insights
                    </a>{" "}
                    ·{" "}
                    <a href={BAYMARD} target="_blank" rel="noopener noreferrer">
                      Baymard Institute, Cart Abandonment Rate Statistics
                    </a>
                  </p>
                  <p className="stscr-source-detail">
                    <strong>Published:</strong> Dynamic Yield device data 2024,
                    accessed via Smart Insights 2026 · Baymard aggregate of studies
                    2006–2025
                  </p>
                  <p className="stscr-source-detail">
                    <strong>Method:</strong> Dynamic Yield measures users who
                    purchased as a share of site users, which is a higher figure
                    than the session-based rates above. Baymard averages 50
                    separate published abandonment studies alongside its own
                    usability research programme.
                  </p>
                  <p className="stscr-source-detail">
                    <strong>What it does not cover:</strong> the Dynamic Yield
                    device data is 2024 and Smart Insights itself flags internal
                    inconsistencies in it — the stated desktop-to-mobile ratio does
                    not match the published rates. We have quoted only the two
                    figures that are internally consistent. Baymard’s average spans
                    two decades of studies with differing definitions of a cart.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="stscr-footer-line">
            Cite the original rather than us. Each title links to the publisher, and
            every figure above carries the period and the denominator it was
            measured on.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="stscr-section stscr-white stscr-faq" id="stscr-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="eCommerce conversion rate FAQs"
            lead="The questions behind most of the searches that bring people to this page."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related resources */}
      <section className="stscr-section stscr-white" id="stscr-related">
        <div className="container">
          <SectionHead
            icon="fa-left-right"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go once the measurement is sound and you want the rate to move."
          />
          <div className="stscr-related-grid">
            {related.map((r) => (
              <div className="stscr-related-card" key={r.title}>
                <Image
                  src={r.img}
                  width={r.width}
                  height={r.height}
                  alt={r.alt}
                  className="stscr-related-img"
                />
                <p className="stscr-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="stscr-related-body">{r.body}</p>
              </div>
            ))}
          </div>
          <div className="stscr-all-guides">
            <Link href="/resources/statistics/" className="stscr-btn-outline">
              All statistics
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="stscr-section stscr-cta final-cta-blue">
        <div className="container">
          <div className="stscr-cta-head">
            <h2>Want to know your own number, properly measured?</h2>
            <p className="stscr-cta-lead">
              A free eCommerce audit measures your funnel per device, separates new
              from returning, and tells you where the rate is actually leaking —
              against your own data rather than against an industry average that was
              never comparable.
            </p>
            <div className="stscr-cta-btns">
              <Link href="/ecommerce-audit/" className="stscr-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Get your free eCommerce audit
              </Link>
              <Link
                href="/conversion-rate-optimization/"
                className="stscr-cta-btn-ghost"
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
