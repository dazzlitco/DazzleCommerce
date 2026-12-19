import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Statistics, With Sources | Dazzle Commerce",
  description:
    "Current eCommerce statistics with the original source, year and sample stated for every figure. No unsourced numbers, no recycled claims, reviewed twice a year.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/statistics/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/statistics/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Statistics, With Sources | Dazzle Commerce",
    description:
      "Current eCommerce statistics with the original source, year and sample stated for every figure. No unsourced numbers, no recycled claims, reviewed twice a year.",
    modifiedTime: "2026-09-11T14:07:03-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Statistics, With Sources | Dazzle Commerce",
    description:
      "Current eCommerce statistics with the original source, year and sample stated for every figure. No unsourced numbers, no recycled claims, reviewed twice a year.",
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
    <div className="sts-head">
      <p className="sts-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="sts-lead">{lead}</p>
    </div>
  );
}

const heroStats = [
  { label: "FIGURES", value: "23 figures" },
  { label: "SOURCES", value: "9 primary sources" },
  { label: "LAST REVIEWED", value: "September 2026" },
  { label: "NEXT REVIEW", value: "March 2027" },
];

const standardChecks = [
  "A named original source, linked — not an article citing an article",
  "A publication or measurement date, stated next to the figure",
  "The geography and the sample or method it was measured on",
  "A stated limitation: what the number does not tell you",
  "A scheduled review date, so stale figures get replaced rather than quietly aging",
];

type Stat = { figure: string; body: string; org: string; title: string; href: string; meta: string };
const marketStats: Stat[] = [
  { figure: "$340.2bn", body: "in US retail e-commerce sales in a single quarter, seasonally adjusted.", org: "U.S. Census Bureau,", title: "Quarterly Retail E-Commerce Sales, 2nd Quarter 2026", href: "https://www.census.gov/retail/mrts/www/data/pdf/ec_current.pdf", meta: "Released 18 August 2026 · United States · Q2 2026 · seasonally adjusted" },
  { figure: "17.1%", body: "of all US retail sales were made online in the second quarter of 2026.", org: "U.S. Census Bureau,", title: "Quarterly Retail E-Commerce Sales, 2nd Quarter 2026", href: "https://www.census.gov/retail/mrts/www/data/pdf/ec_current.pdf", meta: "Released 18 August 2026 · United States · Q2 2026 · share of total retail" },
  { figure: "12.2%", body: "year-on-year growth in US e-commerce, against 6.7% for total retail. Online is still taking share.", org: "U.S. Census Bureau,", title: "Quarterly Retail E-Commerce Sales, 2nd Quarter 2026", href: "https://www.census.gov/retail/mrts/www/data/pdf/ec_current.pdf", meta: "Released 18 August 2026 · United States · Q2 2026 vs Q2 2025 · ±0.9% at 90% confidence" },
  { figure: "3.8%", body: "quarter-on-quarter growth in US e-commerce sales, adjusted.", org: "U.S. Census Bureau,", title: "Quarterly Retail E-Commerce Sales, 2nd Quarter 2026", href: "https://www.census.gov/retail/mrts/www/data/pdf/ec_current.pdf", meta: "Released 18 August 2026 · United States · Q2 2026 vs Q1 2026 · ±0.4% at 90% confidence" },
];
const geographyStats: Stat[] = [
  { figure: "28.3%", body: "of total retail sales in Great Britain were made online in July 2026 — a very different figure from the US, for definitional reasons explained below.", org: "Office for National Statistics,", title: "Retail sales, Great Britain: July 2026", href: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/latest", meta: "Released 21 August 2026 · Great Britain · July 2026 · share of retail sales by value" },
  { figure: "29.2%", body: "was the equivalent figure a month earlier. Online share moves month to month, which is why a single month is a weak headline.", org: "Office for National Statistics,", title: "Retail sales, Great Britain: July 2026", href: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/latest", meta: "Released 21 August 2026 · Great Britain · June 2026 · share of retail sales by value" },
  { figure: "6.5%", body: "year-on-year growth in the value of online spending in Great Britain.", org: "Office for National Statistics,", title: "Retail sales, Great Britain: July 2026", href: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/latest", meta: "Released 21 August 2026 · Great Britain · July 2026 vs July 2025 · value, not volume" },
];
const behaviourStats: Stat[] = [
  { figure: "66%", body: "of global online orders were placed on a mobile device, from 78% of traffic. Mobile carries more browsing than buying.", org: "Salesforce,", title: "Shopping Index, Q1 2024", href: "https://www.salesforce.com/blog/shopping-index-retail-data/", meta: "Published 23 April 2024, covering Q1 2024 · Global · Q1 2024 · 1.5bn shoppers across 67 countries" },
  { figure: "64%", body: "was the equivalent US mobile order share, from 75% of traffic.", org: "Salesforce,", title: "Shopping Index, Q1 2024", href: "https://www.salesforce.com/blog/shopping-index-retail-data/", meta: "Published 23 April 2024, covering Q1 2024 · United States · Q1 2024 · Salesforce platform data" },
  { figure: "2.26%", body: "average conversion rate across UK and Irish stores on one platform, up from 1.94% a year earlier.", org: "IRP Commerce,", title: "eCommerce Market Data, July 2026", href: "https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx", meta: "July 2026 · UK & Ireland · July 2026 · one platform’s merchant base" },
  { figure: "393%", body: "year-on-year growth in AI-sourced traffic to US retail sites in the first quarter of 2026.", org: "Adobe Analytics,", title: "Quarterly AI Traffic Report, Adobe Digital Insights", href: "https://business.adobe.com/resources/sdk/.2026-q2-ai-traffic-report/q2-2026-adi-ai-sourced-traffic-insights.pdf", meta: "Published April 2026, covering Q1 2026 · United States · Q1 2026 · 1tn+ visits analysed" },
  { figure: "42%", body: "higher conversion from AI-referred visitors than from other traffic — a reversal from a year earlier, when they converted at half the rate.", org: "Adobe Analytics,", title: "Quarterly AI Traffic Report, Adobe Digital Insights", href: "https://business.adobe.com/resources/sdk/.2026-q2-ai-traffic-report/q2-2026-adi-ai-sourced-traffic-insights.pdf", meta: "Published April 2026, covering Q1 2026 · United States · March 2026 · Adobe Analytics customers" },
  { figure: "37%", body: "higher revenue per visit from AI-referred sessions than from other sources.", org: "Adobe Analytics,", title: "Quarterly AI Traffic Report, Adobe Digital Insights", href: "https://business.adobe.com/resources/sdk/.2026-q2-ai-traffic-report/q2-2026-adi-ai-sourced-traffic-insights.pdf", meta: "Published April 2026, covering Q1 2026 · United States · Q1 2026 · Adobe Analytics customers" },
];
const leaksStats: Stat[] = [
  { figure: "70.22%", body: "average documented cart abandonment rate, averaged across 50 separate studies.", org: "Baymard Institute,", title: "Cart Abandonment Rate Statistics", href: "https://baymard.com/lists/cart-abandonment-rate", meta: "Aggregate of studies 2006–2025, retrieved 2026 · Mixed geographies · studies 2006–2025 · rolling average" },
  { figure: "40%", body: "of shoppers who abandoned cited extra costs — shipping, tax and fees — as the reason. It is the single largest stated cause.", org: "Baymard Institute,", title: "Cart Abandonment Rate Statistics", href: "https://baymard.com/lists/cart-abandonment-rate", meta: "Aggregate of studies 2006–2025, retrieved 2026 · United States · excludes browsing-only abandonment" },
  { figure: "18%", body: "abandoned because the site required them to create an account.", org: "Baymard Institute,", title: "Cart Abandonment Rate Statistics", href: "https://baymard.com/lists/cart-abandonment-rate", meta: "Aggregate of studies 2006–2025, retrieved 2026 · United States · excludes browsing-only abandonment" },
  { figure: "19.3%", body: "of online purchases were returned, against 15.8% across all retail.", org: "National Retail Federation,", title: "Consumers Expected to Return Nearly $850 Billion in Merchandise in 2025", href: "https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025", meta: "Published 15 October 2025 · United States · 2025 · survey of 2,006 consumers and 358 merchants" },
  { figure: "$849.9bn", body: "in merchandise expected to be returned across US retail in a single year.", org: "National Retail Federation,", title: "Consumers Expected to Return Nearly $850 Billion in Merchandise in 2025", href: "https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025", meta: "Published 15 October 2025 · United States · 2025 forecast · NRF with Happy Returns" },
  { figure: "20%", body: "abandoned because delivery was too slow — the second most cited reason after cost.", org: "Baymard Institute,", title: "Cart Abandonment Rate Statistics", href: "https://baymard.com/lists/cart-abandonment-rate", meta: "Aggregate of studies 2006–2025, retrieved 2026 · United States · excludes browsing-only abandonment" },
];
const platformStats: Stat[] = [
  { figure: "$115.6bn", body: "in merchant sales processed through Shopify in one quarter, up 32% year on year.", org: "Shopify Inc.,", title: "Second Quarter 2026 Results, filed with the SEC", href: "https://www.sec.gov/Archives/edgar/data/1594805/000159480526000046/exhibit991pressreleaseq220.htm", meta: "Released 5 August 2026 · Global · Q2 2026 · GMV, not Shopify revenue" },
  { figure: "34%", body: "year-on-year revenue growth for Shopify itself in the same quarter, to $3.58bn.", org: "Shopify Inc.,", title: "Second Quarter 2026 Results, filed with the SEC", href: "https://www.sec.gov/Archives/edgar/data/1594805/000159480526000046/exhibit991pressreleaseq220.htm", meta: "Released 5 August 2026 · Global · Q2 2026 · company revenue" },
  { figure: "$200.6bn", body: "in Amazon net sales for the quarter, up 20% year on year across all its businesses.", org: "Amazon.com, Inc.,", title: "Amazon Q2 2026 earnings report", href: "https://www.aboutamazon.com/news/company-news/amazon-earnings-q2-2026-report", meta: "Released 30 July 2026 · Global · Q2 2026 · includes AWS and non-retail" },
  { figure: "26%", body: "year-on-year growth in Amazon advertising, the fastest-growing part of the marketplace economics sellers pay into.", org: "Amazon.com, Inc.,", title: "Amazon Q2 2026 earnings report", href: "https://www.aboutamazon.com/news/company-news/amazon-earnings-q2-2026-report", meta: "Released 30 July 2026 · Global · Q2 2026 · advertising services" },
];
const sources = [
  { num: "1", org: "U.S. Census Bureau", title: "Quarterly Retail E-Commerce Sales, 2nd Quarter 2026", href: "https://www.census.gov/retail/mrts/www/data/pdf/ec_current.pdf", published: "Released 18 August 2026", method: "Official government estimate from the Monthly Retail Trade Survey, seasonally adjusted for holiday and trading-day differences. Confidence intervals stated at 90%.", notCover: "United States only. Measures retail e-commerce, so it excludes most services and business-to-business trade. Not adjusted for price changes." },
  { num: "2", org: "Office for National Statistics", title: "Retail sales, Great Britain: July 2026", href: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/latest", published: "Released 21 August 2026", method: "Monthly Business Survey of retailers in Great Britain, reporting internet sales as a proportion of total retail sales by value.", notCover: "Great Britain only, and it excludes Northern Ireland. Measures retail sales value rather than order volume, and a different definition from the US figure, which is why the two are not comparable." },
  { num: "3", org: "Baymard Institute", title: "Cart Abandonment Rate Statistics", href: "https://baymard.com/lists/cart-abandonment-rate", published: "Aggregate of studies 2006–2025, retrieved 2026", method: "Rolling average of 50 separate published studies, alongside their own programme of 25 rounds of usability testing across 4,400+ participant sessions and 12 quantitative studies totalling 20,240 participants.", notCover: "An average across studies with different definitions of a cart and different sectors. Treat it as an order of magnitude, not as a target for your own store." },
  { num: "4", org: "Adobe Analytics", title: "Quarterly AI Traffic Report, Adobe Digital Insights", href: "https://business.adobe.com/resources/sdk/.2026-q2-ai-traffic-report/q2-2026-adi-ai-sourced-traffic-insights.pdf", published: "Published April 2026, covering Q1 2026", method: "Analysis of more than one trillion visits to US retail sites and more than 100 million SKUs, plus a survey of 5,000+ US respondents in March 2026.", notCover: "US retail sites using Adobe Analytics, so it skews toward larger retailers. AI-referred traffic is still a small share of total traffic despite the growth rate." },
  { num: "5", org: "Salesforce", title: "Shopping Index, Q1 2024", href: "https://www.salesforce.com/blog/shopping-index-retail-data/", published: "Published 23 April 2024, covering Q1 2024", method: "Activity of more than 1.5 billion unique global shoppers across 67 countries, drawn from Salesforce Commerce, Marketing and Service Cloud data.", notCover: "The oldest figure on this page, and due for replacement at the next review. Covers merchants on Salesforce platforms rather than the whole market." },
  { num: "6", org: "IRP Commerce", title: "eCommerce Market Data, July 2026", href: "https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx", published: "July 2026", method: "Aggregated operational trading data recorded within the IRP platform, using consistent attribution across the merchant network rather than survey responses.", notCover: "UK and Ireland, and one platform’s merchant base. Conversion rate varies enormously by sector, price point and traffic mix, so this is context rather than a benchmark." },
  { num: "7", org: "National Retail Federation and Happy Returns", title: "Consumers Expected to Return Nearly $850 Billion in Merchandise in 2025", href: "https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025", published: "Published 15 October 2025", method: "Two surveys: 2,006 US consumers who had returned an online purchase in the previous twelve months, and 358 eCommerce professionals at US merchants above $500 million in revenue.", notCover: "United States. Return rates vary so widely by category that the headline figure tells you little about apparel or furniture specifically." },
  { num: "8", org: "Shopify Inc.", title: "Second Quarter 2026 Results, filed with the SEC", href: "https://www.sec.gov/Archives/edgar/data/1594805/000159480526000046/exhibit991pressreleaseq220.htm", published: "Released 5 August 2026", method: "Audited company reporting filed with the US Securities and Exchange Commission.", notCover: "One platform. GMV is merchant sales processed through Shopify, not Shopify’s own revenue, and the two are frequently confused in secondary reporting." },
  { num: "9", org: "Amazon.com, Inc.", title: "Amazon Q2 2026 earnings report", href: "https://www.aboutamazon.com/news/company-news/amazon-earnings-q2-2026-report", published: "Released 30 July 2026", method: "Company quarterly reporting.", notCover: "Net sales include AWS and other non-retail businesses, so this is not a marketplace-only figure. Amazon did not disclose a third-party unit share in this release." },
];

const tableRows = [
  ["Headline figure", "17.1% of retail sales", "28.3% of retail sales"],
  ["Period", "Q2 2026", "July 2026"],
  ["Geography", "United States", "Great Britain, excluding Northern Ireland"],
  ["What counts as retail", "Retail trade as defined by the Census Bureau", "Retail sales as defined by the ONS, including a different mix"],
  ["Seasonal adjustment", "Adjusted for season and trading days", "Headline proportion published monthly"],
  ["Measures", "Sales value", "Sales value"],
  ["Safe to compare directly?", "No", "No"],
];

const processCards = [
  {
    icon: "fa-magnifying-glass",
    title: "Where figures come from",
    checks: [
      "Government statistics offices first, where the measure exists",
      "Company filings and earnings releases for platform figures",
      "Research organisations that publish their method",
      "Never an article citing an article citing a figure",
    ],
  },
  {
    icon: "fa-calendar-check",
    title: "Review schedule",
    checks: [
      "Full review twice a year, in March and September",
      "Quarterly figures checked when the next quarter publishes",
      "Any figure older than two years is flagged on the page itself",
      "Superseded numbers are replaced, not stacked underneath",
    ],
  },
  {
    icon: "fa-triangle-exclamation",
    title: "What we will not publish",
    checks: [
      "Figures with no traceable original source",
      "Projections presented as measurements",
      "Averages across categories that have nothing in common",
      "Our own client data dressed up as an industry benchmark",
    ],
  },
  {
    icon: "fa-flag",
    title: "Corrections",
    checks: [
      "Tell us if a figure here is wrong or out of date",
      "We correct on the page rather than quietly deleting",
      "Source links are checked at each review",
      "If a source withdraws a figure, we remove it",
    ],
  },
];

type Subject = {
  img: string;
  width: number;
  height: number;
  alt: string;
  badge: string;
  title: string;
  href: string | null;
  body: string;
  checks: string[] | null;
  linkLabel: string | null;
};

const subjects: Subject[] = [
  {
    img: "/images/resx-cart.webp",
    width: 1536,
    height: 1024,
    alt: "Hands on a laptop showing an online shopping basket",
    badge: "Published",
    title: "Cart Abandonment Statistics",
    href: "/resources/statistics/cart-abandonment/",
    body: "The abandonment rate, every stated reason with its share, and what each one actually costs to fix.",
    checks: ["Rate across 50 studies", "Reasons ranked, with sources", "What to do about each one"],
    linkLabel: "Read the comparison →",
  },
  {
    img: "/images/shopify-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Person shopping online with a laptop and payment card",
    badge: "In production",
    title: "Shopify Statistics",
    href: null,
    body: "Merchant GMV, revenue and growth from company filings, with the distinction between GMV and revenue made explicit.",
    checks: null,
    linkLabel: null,
  },
  {
    img: "/images/amazon-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Cardboard shipping boxes stacked in a delivery van",
    badge: "In production",
    title: "Amazon Seller Statistics",
    href: null,
    body: "Marketplace scale, advertising growth and seller economics, from Amazon reporting rather than from aggregators.",
    checks: null,
    linkLabel: null,
  },
  {
    img: "/images/aus-market-mobile.webp",
    width: 1920,
    height: 1280,
    alt: "Smartphone used for mobile shopping",
    badge: "In production",
    title: "Mobile Commerce Statistics",
    href: null,
    body: "Device share of traffic and orders, and why the gap between the two is the interesting part.",
    checks: null,
    linkLabel: null,
  },
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Online checkout screen showing payment details and cart",
    badge: "Published",
    title: "eCommerce Conversion Rate Benchmarks",
    href: "/resources/statistics/ecommerce-conversion-rate/",
    body: "Rates by industry and by device from three independent sources, and why all three disagree. Every figure carries its period and its denominator.",
    checks: null,
    linkLabel: "Read the statistics →",
  },
  {
    img: "/images/ind-ind-fashion.webp",
    width: 1920,
    height: 1280,
    alt: "Rails of colourful garments in a fashion boutique",
    badge: "In production",
    title: "Fashion eCommerce Statistics",
    href: null,
    body: "Category-specific figures, where returns rates make the headline numbers misleading.",
    checks: null,
    linkLabel: null,
  },
];

const faqs: Faq[] = [
  {
    q: "Can I cite these statistics in my own work?",
    a: "Yes, and please cite the original source rather than us. Every figure links to the organisation that produced it, and that link is what makes the claim checkable for your own readers. If it helps to mention where you found it, a link back is welcome but not required.",
  },
  {
    q: "Why are there only a couple of dozen figures and not a hundred?",
    a: "Because each one has to survive the sourcing standard. Pages promising a hundred statistics are almost always recycling secondary summaries, and a large share of those numbers trace back to nothing at all when you follow them. We would rather publish fewer figures you can stand behind.",
  },
  {
    q: "Why do the US and UK online share figures differ so much?",
    a: "Definition, mostly. The two statistics offices define retail differently, cover different geographies and apply different adjustments. The comparison table above sets the two side by side. Quoting either as the global eCommerce share is a mistake.",
  },
  {
    q: "How often is this page updated?",
    a: "Fully reviewed twice a year, in March and September, with quarterly figures checked as each new quarter is published. The last review and the next are stated at the top of the page so you can judge for yourself whether it is current.",
  },
  {
    q: "One of the figures looks out of date. What happens?",
    a: "The mobile share figure is from 2024 and is labelled as the oldest on the page. Where a better source exists we replace it at review; where it does not, we keep the figure and keep the date visible rather than implying it is current.",
  },
  {
    q: "Do you publish your own client data as benchmarks?",
    a: (
      <>
        No. Our engagement data appears in{" "}
        <Link href="/case-studies/">case studies</Link>, clearly labelled as our own
        results, and it is never presented as an industry benchmark. Those are
        different claims and mixing them is how most agency statistics pages lose
        credibility.
      </>
    ),
  },
  {
    q: "What about global eCommerce market size?",
    a: "We have deliberately not published one. The widely quoted global totals come from commercial forecasting houses whose methodology sits behind a paywall, which fails the standard on this page. If you need one for a board paper, buy the report rather than citing a blog.",
  },
  {
    q: "Can you pull these figures for our category?",
    a: (
      <>
        Sometimes. Category-level data is thinner and more often proprietary. A{" "}
        <Link href="/ecommerce-audit/">free eCommerce audit</Link> compares your own
        numbers against what we see across our client base, which for most decisions
        is more useful than a published average anyway.
      </>
    ),
  },
];

function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="sts-stat-card">
      <h3>{stat.figure}</h3>
      <p className="sts-stat-body">{stat.body}</p>
      <div className="sts-stat-source">
        <p className="sts-source-label">SOURCE</p>
        <p className="sts-source-line">
          {stat.org}{" "}
          <a href={stat.href} target="_blank" rel="noopener noreferrer">
            {stat.title}
          </a>
        </p>
        <p className="sts-source-meta">{stat.meta}</p>
      </div>
    </div>
  );
}

function StatGrid({ stats, cols }: { stats: Stat[]; cols: 2 | 3 }) {
  return (
    <div className={cols === 2 ? "sts-grid-2" : "sts-grid-3"}>
      {stats.map((s) => (
        <StatCard key={s.figure + s.meta} stat={s} />
      ))}
    </div>
  );
}

export default function StatisticsIndexPage() {
  return (
    <div className="sts-page">
      {/* Hero */}
      <section className="sts-hero" id="sts-hero">
        <div className="container">
          <p className="sts-breadcrumb">
            <Link href="/">Home</Link> <span>›</span>{" "}
            <Link href="/resources/">Resources</Link> <span>›</span> Statistics
          </p>
          <div className="sts-hero-pills">
            <Link href="/resources/" className="sts-hero-pill">
              Statistics
            </Link>
            <Link href="/resources/glossary/" className="sts-hero-pill">
              Market data
            </Link>
          </div>
          <h1>eCommerce Statistics, With the Source Attached to Every Number</h1>
          <p className="sts-hero-intro">
            Most eCommerce statistics pages are a list of numbers copied from another
            list of numbers, with no source, no year and no indication of what was
            measured. Every figure here names its original source, when it was
            published, and the geography or sample behind it — because a statistic you
            cannot check is not evidence, it is decoration.
          </p>
          <div className="sts-stat-bar">
            {heroStats.map((s) => (
              <div className="sts-stat-cell" key={s.label}>
                <p className="sts-stat-bar-label">{s.label}</p>
                <p className="sts-stat-bar-value">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="sts-hero-btns">
            <a href="#sts-market" className="sts-btn">
              <i className="fa-solid fa-chart-column" aria-hidden="true" />
              Market size and growth
            </a>
            <a href="#sts-sources" className="sts-btn-outline">
              See every source
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="sts-hero-media">
            <Image
              src="/images/tli-stats.webp"
              width={1920}
              height={1280}
              alt="Printed performance charts and a laptop used to review eCommerce market data"
              className="sts-hero-img"
              priority
            />
            <p className="sts-caption">
              Every number on this page links to the organisation that produced it.
            </p>
          </div>
        </div>
      </section>

      {/* The standard */}
      <section className="sts-section sts-white" id="sts-standard">
        <div className="container">
          <SectionHead
            icon="fa-lightbulb"
            eyebrow="The standard"
            h2="What has to be true before a number appears here"
            lead="Four conditions. A figure that fails any of them is left out, however useful it would have been."
          />
          <div className="sts-standard-row">
            <div className="sts-standard-media">
              <Image
                src="/images/gls-aov.webp"
                width={1920}
                height={1280}
                alt="Working through figures in a notebook with a calculator"
                className="sts-standard-img"
              />
              <p className="sts-caption">
                A statistic without its method is an opinion with a decimal point.
              </p>
            </div>
            <div className="sts-standard-text">
              <p className="sts-body">
                The rule we apply is simple: if a journalist, analyst or client could
                not verify the number from what is on the page, it does not belong on
                the page. That removes most of what circulates as eCommerce
                statistics, which is why this list is shorter than the ones that
                promise a hundred.
              </p>
              <ul className="sts-checks sts-checks-green">
                {standardChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="sts-closing-left">
                Where a figure is older than we would like — the mobile share below is
                from 2024 — we say so rather than presenting it as current.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Market size */}
      <section className="sts-section sts-pale" id="sts-market">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Market size"
            h2="How large online retail actually is"
            lead="The most quoted numbers in eCommerce, taken from the government statistics office that produces them rather than from a secondary summary."
          />
          <StatGrid stats={marketStats} cols={2} />
        </div>
      </section>

      {/* Geography */}
      <section className="sts-section sts-white" id="sts-geography">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="By geography"
            h2="Why the share of retail figure depends on where you ask"
            lead="The US and Great Britain publish online share figures that differ by eleven percentage points. Almost all of that gap is definitional rather than behavioural."
          />
          <StatGrid stats={geographyStats} cols={3} />
        </div>
      </section>

      {/* Definitions table */}
      <section className="sts-section sts-pale" id="sts-definitions">
        <div className="container">
          <SectionHead
            icon="fa-book-open"
            eyebrow="Read carefully"
            h2="Why two official figures disagree"
            lead="Before quoting an online share figure, check which of these you are quoting."
          />
          <div className="sts-table-wrap">
            <div className="sts-table">
              <div className="sts-table-row sts-table-head">
                <div className="sts-table-cell sts-cell-first">Question</div>
                <div className="sts-table-cell">U.S. Census Bureau</div>
                <div className="sts-table-cell">ONS (Great Britain)</div>
              </div>
              {tableRows.map((row, i) => (
                <div
                  className={`sts-table-row${i % 2 === 1 ? " sts-row-pale" : ""}${
                    i === tableRows.length - 1 ? " sts-row-last" : ""
                  }`}
                  key={row[0]}
                >
                  <div className="sts-table-cell sts-cell-first">{row[0]}</div>
                  <div className="sts-table-cell">{row[1]}</div>
                  <div className="sts-table-cell">{row[2]}</div>
                </div>
              ))}
            </div>
            <p className="sts-table-note">
              Both are correct. They answer slightly different questions, which is why
              any article presenting one as the global eCommerce share is wrong before
              it starts.
            </p>
          </div>
        </div>
      </section>

      {/* Behaviour */}
      <section className="sts-section sts-white" id="sts-behaviour">
        <div className="container">
          <SectionHead
            icon="fa-users"
            eyebrow="How people shop"
            h2="Device, conversion and the arrival of AI referrals"
            lead="Three different measurement approaches: platform data, aggregated trading data and analytics data. Each is labelled so you can weigh it."
          />
          <StatGrid stats={behaviourStats} cols={3} />
        </div>
      </section>

      {/* Leaks */}
      <section className="sts-section sts-pale" id="sts-leaks">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where revenue leaks"
            h2="Abandonment and returns"
            lead="The two largest sources of revenue that looks like it arrived and did not."
          />
          <StatGrid stats={leaksStats} cols={3} />
          <p className="sts-footer-line">
            Cart abandonment is covered in more depth, with what to do about each
            stated reason, on the{" "}
            <Link href="/resources/statistics/cart-abandonment/">
              cart abandonment statistics
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* Platforms */}
      <section className="sts-section sts-white" id="sts-platforms">
        <div className="container">
          <SectionHead
            icon="fa-screwdriver-wrench"
            eyebrow="Platform scale"
            h2="What the largest platforms report"
            lead="Company-reported figures from regulatory filings and earnings releases, which are the only numbers in this category worth quoting."
          />
          <StatGrid stats={platformStats} cols={2} />
        </div>
      </section>

      {/* Sources */}
      <section className="sts-section sts-pale" id="sts-sources">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The sources"
            h2="Every source behind this page"
            lead="What each organisation measured, how, and what it does not cover. If you cite a figure from this page, cite the original rather than us."
          />
          <div className="sts-sources-grid">
            {sources.map((s) => (
              <div className="sts-source-card" key={s.num}>
                <div className="sts-source-inner">
                  <div className="sts-source-num">
                    <span>{s.num}</span>
                  </div>
                  <div className="sts-source-text">
                    <h3>{s.org}</h3>
                    <p className="sts-source-title">
                      <a href={s.href} target="_blank" rel="noopener noreferrer">
                        {s.title}
                      </a>
                    </p>
                    <p className="sts-source-detail">
                      <strong>Published:</strong> {s.published}
                    </p>
                    <p className="sts-source-detail">
                      <strong>Method:</strong> {s.method}
                    </p>
                    <p className="sts-source-detail">
                      <strong>What it does not cover:</strong> {s.notCover}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="sts-footer-line">
            Link to the original source in your own work. We would rather be useful
            than credited.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="sts-section sts-white" id="sts-policy">
        <div className="container">
          <SectionHead
            icon="fa-diagram-project"
            eyebrow="Our process"
            h2="How this page is maintained"
            lead="Statistics pages rot faster than any other kind of content. This is the process that keeps this one honest."
          />
          <div className="sts-process-grid">
            {processCards.map((c) => (
              <div className="sts-process-card" key={c.title}>
                <div className="sts-process-head">
                  <span className="sts-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <ul className="sts-checks">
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
          <p className="sts-footer-line sts-footer-line-lg">
            Found a number here that has moved on? <Link href="/contact/">Tell us</Link>{" "}
            and we will check it against the original.
          </p>
        </div>
      </section>

      {/* By subject */}
      <section className="sts-section sts-white" id="sts-more">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The rest of the set"
            h2="Statistics by subject"
            lead="Deeper cuts, each built to the same citation standard. Pages in production are named but not linked."
          />
          <div className="sts-subject-grid">
            {subjects.map((s) => (
              <div className="sts-subject-card" key={s.title}>
                <Image
                  src={s.img}
                  width={s.width}
                  height={s.height}
                  alt={s.alt}
                  className="sts-subject-img"
                />
                <div className="sts-badge-row">
                  <span className="sts-badge">{s.badge}</span>
                </div>
                <h3>
                  {s.href ? <Link href={s.href}>{s.title}</Link> : s.title}
                </h3>
                <p className="sts-subject-body">{s.body}</p>
                {s.checks && (
                  <ul className="sts-checks">
                    {s.checks.map((c) => (
                      <li key={c}>
                        <i className="fa-solid fa-circle-check" aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.href && s.linkLabel ? (
                  <p className="sts-card-link">
                    <Link href={s.href}>{s.linkLabel}</Link>
                  </p>
                ) : (
                  <p className="sts-card-note">In production — not yet published</p>
                )}
              </div>
            ))}
          </div>
          <p className="sts-footer-line">
            Need a sourced figure we have not published?{" "}
            <Link href="/contact/">Ask us</Link> and we will find it or tell you it
            does not exist.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="sts-section sts-white sts-faq" id="sts-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="About these statistics"
            lead="What people ask before quoting a figure from this page."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Final CTA */}
      <section className="sts-section sts-cta final-cta-blue">
        <div className="container">
          <div className="sts-cta-head">
            <h2>Benchmarks are context. Your own numbers are the decision.</h2>
            <p className="sts-cta-lead">
              A free eCommerce audit puts your actual conversion rate, abandonment,
              returns and channel mix against what we see across the accounts we run,
              and tells you which gap is worth closing first.
            </p>
            <div className="sts-cta-btns">
              <Link href="/ecommerce-audit/" className="sts-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Get your free eCommerce audit
              </Link>
              <Link href="/resources/" className="sts-cta-btn-ghost">
                Browse all resources
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
