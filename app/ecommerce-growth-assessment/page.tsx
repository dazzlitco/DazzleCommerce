import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "eCommerce Growth Assessment: The 12-Point Framework",
  description:
    "Run our twelve-point eCommerce growth assessment yourself. Every check, every threshold, and how to turn a list of flags into the one constraint worth fixing.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-growth-assessment/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-growth-assessment/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Growth Assessment: The 12-Point Framework",
    description:
      "Run our twelve-point eCommerce growth assessment yourself. Every check, every threshold, and how to turn a list of flags into the one constraint worth fixing.",
    images: [
      {
        url: "/images/ecommerce-growth-assessment-hero.webp",
        width: 1400,
        height: 933,
        alt: "Team reviewing an eCommerce growth plan in an office",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Growth Assessment: The 12-Point Framework",
    description:
      "Run our twelve-point eCommerce growth assessment yourself. Every check, every threshold, and how to turn a list of flags into the one constraint worth fixing.",
  },
};

// NOTE: the live page has no interactive tool — its FAQ says "Not yet. This
// page is the framework in full, designed to be worked through on paper or in
// a spreadsheet. A scored interactive version is planned for our tools
// section". This page therefore presents the framework exactly as live does:
// the twelve points with their thresholds, as a list to work through on paper
// or in a spreadsheet. There is deliberately no score out of twelve.

const faqs: Faq[] = [
  {
    q: "How long does the assessment actually take?",
    a: "About forty minutes if the six data sources listed above are open before you start, and most of a day if they are not. The measuring is quick; assembling access is what takes time. Running it across two sittings is fine, as long as the same person marks all twelve points.",
  },
  {
    q: "Do I need to be technical to run it?",
    a: "No. Every check is readable from a standard analytics, Search Console, ads or email dashboard. None of the twelve requires a developer, a data warehouse or a paid tool. The two speed-related checks are the closest to technical, and both are read from a report rather than measured by hand.",
  },
  {
    q: "Why is there no score out of twelve?",
    a: "Because a score lets a store that is failing badly on one thing feel broadly fine. Ten out of twelve reads healthy, and a store losing a third of its checkout sessions is not healthy at any total. The framework is built to produce an ordered list with one item at the top, not a grade.",
  },
  {
    q: "What if a check does not apply to my store?",
    a: "Mark it not applicable and exclude it from the ranking. The marketplace control point is the common one — if you do not sell on marketplaces it is not a pass, it simply is not a question. Do not count exclusions as clears.",
  },
  {
    q: "Are these thresholds industry standards?",
    a: "Four are published research, cited on the page and linked to their sources. The rest are our own operating thresholds taken from accounts we run, and they are labelled as ours wherever they appear. If you disagree with one of ours, adjust it and keep the check.",
  },
  {
    q: "How often should I re-run it?",
    a: "Once a quarter, and again whenever a constraint clears — the second-ranked flag is rarely still second once the first is fixed. Re-running it monthly is wasted effort; nothing in this framework moves that fast.",
  },
  {
    q: "Will you run it for me for free?",
    a: "Yes. The free eCommerce audit covers the same twelve points with the specialist who runs each discipline, plus a ranked constraint list, a ninety-day sequence and a recorded walkthrough. Five working days, nothing owed afterwards.",
  },
  {
    q: "Is there an interactive version?",
    a: "Not yet. This page is the framework in full, designed to be worked through on paper or in a spreadsheet. A scored interactive version is planned for our tools section; when it exists it will use exactly these twelve points and these thresholds.",
  },
];

type Band = "high-low" | "high-high" | "low-low" | "low-high";

const BAND_LABELS: Record<Band, string> = {
  "high-low": "High impact · low effort",
  "high-high": "High impact · high effort",
  "low-low": "Low impact · low effort",
  "low-high": "Low impact · high effort",
};

type Check = {
  num: number;
  section: string;
  sectionId: string;
  title: string;
  threshold: ReactNode;
};

const CHECKS: Check[] = [
  {
    num: 1,
    section: "Store & experience",
    sectionId: "ga-store",
    title: "Largest Contentful Paint is under 2.5 seconds on your highest-traffic template",
    threshold: (
      <>
        <strong>Threshold: 2.5s or under, on mobile.</strong> This is Google’s
        published “good” boundary for the metric, not our opinion. Measure field
        data over the last 28 days rather than a lab score, and measure the template
        that receives the most sessions — usually a collection or product page. A
        homepage that loads in 1.4 seconds and a product page that loads in 5 tells
        you nothing useful as an average.
      </>
    ),
  },
  {
    num: 2,
    section: "Store & experience",
    sectionId: "ga-store",
    title: "Mobile converts at no less than two thirds of the desktop rate",
    threshold: (
      <>
        <strong>Threshold: mobile conversion rate at 0.66× desktop or better,</strong>{" "}
        on comparable traffic. Some gap is normal and expected; a gap wider than a
        third usually means a specific broken step rather than general mobile
        behaviour. This is our own operating threshold rather than a published
        benchmark, set from the accounts we run. Below it, check the basket and the
        first checkout step on a real handset before anything else.
      </>
    ),
  },
  {
    num: 3,
    section: "eCommerce SEO",
    sectionId: "ga-seo",
    title: "Seven in ten of your top fifty non-brand demand terms have a page built to rank for them",
    threshold: (
      <>
        <strong>Threshold: 70% coverage of your top fifty non-brand terms.</strong>{" "}
        Export your non-brand queries, group them into the fifty clusters that
        describe real buying demand, then check each one has a page whose main
        subject is that cluster. A product that happens to mention the phrase does
        not count. Most stores that fail this are organised around how their
        catalogue was built rather than how people shop it — the{" "}
        <Link href="/resources/checklists/ecommerce-seo-checklist/">SEO checklist</Link>{" "}
        works through the fix.
      </>
    ),
  },
  {
    num: 4,
    section: "eCommerce SEO",
    sectionId: "ga-seo",
    title: "Indexed URL count is within 20% of the number of pages you intend to rank",
    threshold: (
      <>
        <strong>Threshold: indexed pages no more than 1.2× intended pages.</strong>{" "}
        Compare Search Console’s indexed count against a list of the pages you
        actually want in search. A large gap almost always means crawlable filter
        and sort parameters have generated thousands of near-duplicates. This is our
        own threshold; the 20% allowance covers legitimate pagination.
      </>
    ),
  },
  {
    num: 5,
    section: "Paid media",
    sectionId: "ga-paid",
    title: "Bids are set against margin, not one blended return target across the whole catalogue",
    threshold: (
      <>
        <strong>
          Threshold: binary — either campaigns are segmented by margin tier or they
          are not.
        </strong>{" "}
        One return-on-spend target across a catalogue with a three-to-one margin
        spread guarantees you overpay for low-margin products and underspend on
        high. If a single target covers a $40 accessory and a $900 item, this point
        is flagged regardless of how good the blended number looks.
      </>
    ),
  },
  {
    num: 6,
    section: "Paid media",
    sectionId: "ga-paid",
    title: "Feed disapprovals are under 2% and matching attributes are populated on 95% of active SKUs",
    threshold: (
      <>
        <strong>
          Threshold: under 2% disapproved, 95%+ populated on GTIN, brand, condition
          and variant attributes.
        </strong>{" "}
        Read it from your Merchant Center diagnostics rather than your platform’s own
        report. Both numbers are our operating standard. Unpopulated attributes do
        not throw errors — they quietly remove you from the comparisons where the
        purchase decision happens.
      </>
    ),
  },
  {
    num: 7,
    section: "Conversion",
    sectionId: "ga-conversion",
    title: "Checkout abandonment is at or below 70.2%",
    threshold: (
      <>
        <strong>Threshold: 70.22%, the published average across 49 studies.</strong>{" "}
        Measure sessions that reach the first checkout step against completed orders
        — not basket additions, which produces a much worse number and a false alarm.
        The benchmark and its methodology are cited on our{" "}
        <Link href="/resources/statistics/cart-abandonment/">cart abandonment statistics</Link>{" "}
        page. Being at the average is a clear, not a triumph.
      </>
    ),
  },
  {
    num: 8,
    section: "Conversion",
    sectionId: "ga-conversion",
    title: "Total cost including delivery is visible before the final checkout step",
    threshold: (
      <>
        <strong>Threshold: binary — the full figure is shown early, or it is not.</strong>{" "}
        Unexpected extra cost at checkout is the most frequently stated reason
        people abandon, ahead of price itself. Showing it earlier feels like it
        should cost conversions and reliably does not: you lose the orders that were
        never going to complete and keep the ones that were.{" "}
        <Link href="/testimonials/verdano-foods-review/">Verdano Foods</Link> is the
        worked example.
      </>
    ),
  },
  {
    num: 9,
    section: "Email & retention",
    sectionId: "ga-retention",
    title: "At least four of the five core lifecycle flows are live and sending",
    threshold: (
      <>
        <strong>
          Threshold: 4 of 5 — welcome, browse abandonment, cart abandonment,
          post-purchase and win-back or replenishment.
        </strong>{" "}
        Live means sending to the segment it was built for, not built and paused. Our
        threshold, not an industry one. Which of the five matters most depends
        entirely on whether you sell consumables or considered purchases.
      </>
    ),
  },
  {
    num: 10,
    section: "Email & retention",
    sectionId: "ga-retention",
    title: "Recovery revenue is measured against a holdout, not attributed by last click",
    threshold: (
      <>
        <strong>Threshold: binary — a holdout group exists, or this is flagged.</strong>{" "}
        Hold back 5 to 10% of each flow’s audience and compare. Without it, every
        order a customer would have placed anyway gets credited to the email that
        happened to arrive first, and the flow looks two or three times more valuable
        than it is. Expect the honest number to be materially lower, and expect that
        to be uncomfortable.
      </>
    ),
  },
  {
    num: 11,
    section: "Marketplace & reporting",
    sectionId: "ga-marketplace",
    title: "You control your own listings, and variations reflect real product differences",
    threshold: (
      <>
        <strong>
          Threshold: binary — brand registry or equivalent control, a written pricing
          policy covering resellers, and no unattended repricer.
        </strong>{" "}
        Merged variations are the check most sellers assume they pass. Open your
        three best-selling parent listings and confirm every child is genuinely the
        same product in a different size or colour.{" "}
        <Link href="/testimonials/vac-vacuums-review/">Vac &amp; Vacuums</Link> failed
        this for three years without knowing.
      </>
    ),
  },
  {
    num: 12,
    section: "Marketplace & reporting",
    sectionId: "ga-marketplace",
    title: "One report shows contribution margin per order, including carriage, returns and fees",
    threshold: (
      <>
        <strong>Threshold: binary — the view exists and somebody reads it monthly.</strong>{" "}
        Per order, not per channel. Carriage, packaging, returns, marketplace fees
        and marketing cost in one place. Stores that fail this point usually discover
        that their best campaigns on revenue are their worst on margin, which is
        what{" "}
        <Link href="/testimonials/kitchenary-review/">Kitchenary</Link> found. If you
        fail only one point in this framework, hope it is not this one.
      </>
    ),
  },
];

const SECTIONS = [
  {
    id: "ga-store",
    num: "01",
    title: "Store & experience",
    intro:
      "Measured on the devices your traffic actually uses, on the templates it actually lands on. Testing the homepage on a desktop tells you almost nothing.",
    note: "Run both checks on your highest-traffic collection and product templates, not the homepage.",
    img: "/images/ecommerce-growth-assessment-shopper.webp",
    imgAlt: "Shopper browsing a collection grid on an online store using a laptop",
  },
  {
    id: "ga-seo",
    num: "02",
    title: "eCommerce SEO",
    intro:
      "Whether your category layer can capture the demand your catalogue is already able to serve. Both checks are about structure, not content volume.",
  },
  {
    id: "ga-paid",
    num: "03",
    title: "Paid media",
    intro:
      "Two checks that between them decide whether spend is buying profit or buying revenue. They are the two most commonly failed points in this framework.",
  },
  {
    id: "ga-conversion",
    num: "04",
    title: "Conversion",
    intro:
      "Where the funnel loses people, and whether the losses are the ones worth engineering against. Both thresholds here come from published research rather than from us.",
    note: "The final checkout step is where both of these checks are won or lost.",
    img: "/images/ecommerce-growth-assessment-checkout.webp",
    imgAlt: "Online checkout screen on a laptop against a plain background",
  },
  {
    id: "ga-retention",
    num: "05",
    title: "Email & retention",
    intro:
      "Coverage first, then honesty about what that coverage is really earning. The second check is failed by almost every store that runs it properly for the first time.",
  },
  {
    id: "ga-marketplace",
    num: "06",
    title: "Marketplace & reporting",
    intro:
      "Not every store sells on marketplaces. If you do not, mark point eleven not applicable and do not treat it as a clear. Point twelve applies to everybody.",
  },
];

const LAYERS = [
  {
    name: "Layer 1 · Foundations",
    body: "Measurement integrity, the margin model and technical performance. Before anything else, confirm that revenue in your store, your analytics and your ad platforms agree within about 5%. If they do not, every conversion rate, channel return and cohort chart below this layer is measured against a number that does not exist — and you will spend a quarter optimising toward it.",
  },
  {
    name: "Layer 2 · Demand",
    body: "Traffic composition and the shape of the funnel. No single channel carrying more than about 60% of sessions, branded and non-branded traffic separated, and session-to-cart, cart-to-checkout and checkout-to-order tracked as three distinct numbers rather than one.",
  },
  {
    name: "Layer 3 · Conversion",
    body: "Product page quality against a written standard, and the catalogue and feed health underneath it. There is little point auditing creative volume for a brand whose contribution margin after returns and carriage is four per cent — that constraint sits in layer one.",
  },
  {
    name: "Layer 4 · Channels and retention",
    body: "Ad account structure, creative supply, marketplace account health and lifecycle coverage. This is the layer most agencies start with, and the layer least likely to contain your actual constraint.",
  },
];

const SOURCES: { threshold: string; source: ReactNode }[] = [
  { threshold: "LCP under 2.5 seconds", source: "Google’s published boundary for a “good” Largest Contentful Paint. Not ours, not adjustable." },
  {
    threshold: "Checkout abandonment of 70.22%",
    source: (
      <>
        Baymard Institute, averaged across 49 separate studies. Methodology and
        date are on our{" "}
        <Link href="/resources/statistics/cart-abandonment/">cart abandonment statistics</Link>{" "}
        page.
      </>
    ),
  },
  { threshold: "Extra cost as the leading reason for abandonment", source: "Baymard, same source. The full stated-reason breakdown, with its sample, is published alongside it." },
  { threshold: "Mobile at 0.66× the desktop rate", source: (<><strong>Ours.</strong> Taken from the accounts we run rather than from published research. Treat it as a trigger to investigate, not a law.</>), },
  { threshold: "70% coverage of top non-brand demand", source: (<><strong>Ours.</strong> Below it, we have never seen a category layer that was not leaving obvious demand uncaptured.</>), },
  { threshold: "Indexed pages within 1.2× intended pages", source: (<><strong>Ours.</strong> The 20% allowance exists to cover legitimate pagination rather than to be generous.</>), },
  { threshold: "Feed under 2% disapproved, 95% populated", source: (<><strong>Ours.</strong> Both are achievable on any catalogue; neither is a stretch target.</>), },
  { threshold: "Four of five lifecycle flows live", source: (<><strong>Ours.</strong> Which four matters more than the count, and depends on whether you sell consumables.</>), },
  { threshold: "The five binary checks", source: "Conditions rather than benchmarks. Either margin-tiered bidding, early cost disclosure, a holdout, listing control and a contribution-margin view exist, or they do not." },
];

const BANDS: { band: Band; belongs: string; action: string; time: string }[] = [
  {
    band: "high-low",
    belongs: "A flag whose fix is configuration, copy or a policy rather than a build. Early cost disclosure and margin-tiered bidding usually land here.",
    action: "Start this week. This is your constraint unless something in the next band is demonstrably worse.",
    time: "Days to three weeks",
  },
  {
    band: "high-high",
    belongs: "A flag needing engineering, a catalogue rebuild or a data project. Category architecture and listing control usually land here.",
    action: "Scope it now, start it once the quick band is clear. Never run two of these at once.",
    time: "One to two quarters",
  },
  {
    band: "low-low",
    belongs: "Real but small. Worth doing because it is cheap, not because it moves the revenue line.",
    action: "Batch them into one pass, after the constraint is fixed. Not before.",
    time: "An afternoon",
  },
  {
    band: "low-high",
    belongs: "Expensive to fix, and the number would not move if you did.",
    action: "Write down why you are not doing it, and look again at the next assessment.",
    time: "Not this year",
  },
];

const STAGES = [
  {
    revenue: "Under $25K a month",
    body: "Expect to fail retention and reporting, and clear both cheaply. At this size the constraint is almost always demand rather than efficiency — points 3 and 5 are where the quarter goes. Do not build a contribution-margin dashboard yet; a spreadsheet is the correct tool.",
  },
  {
    revenue: "$25K to $250K a month",
    body: "The band where feed quality, lifecycle coverage and checkout transparency start paying for themselves properly. Reporting is usually the point that gets deferred one more quarter and should not be. Marketplace control matters only if you already sell there.",
  },
  {
    revenue: "$250K to $1M a month",
    body: "Efficiency now outranks demand. Margin-tiered bidding and the contribution-margin view are the two points that separate stores that scale profitably from stores that scale. Failing point 12 here is expensive in a way it was not at $50K.",
  },
  {
    revenue: "Over $1M a month",
    body: "Expect to clear ten or eleven and to have one structural failure that has been there for years — usually category architecture or listing control, because both were correct when the catalogue was a tenth of the size. That one point is worth more than the other eleven combined.",
  },
];

const MISTAKES = [
  { title: "Totalling the marks", body: "Ten out of twelve feels like a healthy store and tells you nothing about the two that are costing you money. There is no score here on purpose." },
  { title: "Letting each owner mark their own discipline", body: "Nobody flags their own area. Have one person mark all twelve against the stated thresholds, then let the owners argue with the marks afterwards." },
  { title: "Marking from memory", body: "If you did not open the report while marking the point, it is unknown rather than cleared. Most false clears come from a number somebody remembers from a good month." },
  { title: "Fixing all the flags at once", body: "Six parallel workstreams means six half-finished ones and no way to attribute what worked. One constraint, held until it clears." },
  { title: "Skipping the discipline nobody owns", body: "The point without an obvious owner is the point most likely to be failing, precisely because nobody has looked at it this year." },
  { title: "Running it once", body: "An assessment is a baseline, not an event. Re-run it after the constraint clears — the second-ranked flag is rarely still second by then." },
];

const OUTCOMES = [
  {
    num: "01",
    label: "NOTHING FLAGGED",
    title: "Mark it again, more strictly",
    body: "Twelve clears means the thresholds were read generously. Go back to the points you cleared from memory and measure them properly.",
    cta: "Back to the twelve points →",
    href: "#ga-list",
  },
  {
    num: "02",
    label: "ONE OR TWO FLAGS",
    title: "Fix it in-house and keep the money",
    body: "A constraint you can name and size does not need an agency. The checklists work through the common fixes step by step, and nothing on them is gated.",
    cta: "Browse the checklists →",
    href: "/resources/checklists/",
  },
  {
    num: "03",
    label: "THREE TO FIVE FLAGS",
    title: "Sequence it before you spend",
    body: "Enough flags that order matters more than effort. Read how we sequence a quarter, then decide whether you want help running it or just the plan.",
    cta: "See how we work →",
    href: "/how-we-work/",
  },
  {
    num: "04",
    label: "SIX OR MORE, OR MOSTLY UNKNOWN",
    title: "Have somebody run it properly",
    body: "Six flags usually means the reporting underneath is not trustworthy rather than that six things are broken. That is what the free audit establishes first.",
    cta: "Request the free audit →",
    href: "/ecommerce-audit/",
  },
];

const DATA_SOURCES = [
  "Analytics, with a device breakdown and last 90 days of conversion rate",
  "Search Console, for indexed pages and non-brand query data",
  "Your ad accounts, at campaign level with conversion values",
  "Your product feed diagnostics, if you run Shopping",
  "Your email platform, with flow-level revenue",
  "A gross margin figure per product category, however rough",
];

// Section 4 — How to score it: four equal cards, each with a blue icon tile
// (fa-circle-check / fa-triangle-exclamation / fa-circle-question / fa-ban on live).
const SCORE_CARDS = [
  {
    icon: "fa-solid fa-circle-check",
    title: "Cleared",
    items: [
      "The stated threshold is met, measured rather than assumed",
      "You could show somebody the number today",
      "Move on — a cleared point is not worth optimising further this quarter",
    ],
  },
  {
    icon: "fa-solid fa-triangle-exclamation",
    title: "Flagged",
    items: [
      "The threshold is missed, by any margin",
      "Write down the actual figure next to it, not just the flag",
      "A near miss and a catastrophic miss look identical here, on purpose",
    ],
  },
  {
    icon: "fa-solid fa-circle-question",
    title: "Unknown",
    items: [
      "You cannot measure it with the access you have",
      "Count it as flagged when you rank, not as cleared",
      "Three or more unknowns is itself the finding: you are flying blind",
    ],
  },
  {
    icon: "fa-solid fa-ban",
    title: "What not to do",
    items: [
      "Do not add the marks up into a score out of twelve",
      "Do not weight the disciplines you happen to be good at",
      "Do not skip a discipline because it is somebody else’s job",
    ],
  },
];

// Section 17 — Getting it wrong: icon per card, in live order
// (fa-calculator / fa-user-check / fa-wand-magic-sparkles / fa-list-check /
// fa-forward / fa-rotate).
const MISTAKE_ICONS = [
  "fa-solid fa-calculator",
  "fa-solid fa-user-check",
  "fa-solid fa-wand-magic-sparkles",
  "fa-solid fa-list-check",
  "fa-solid fa-forward",
  "fa-solid fa-rotate",
];

export default function GrowthAssessmentPage() {
  return (
    <div className="ega-page">
      {/* 1. Hero — stacked on flat #F7F9FC, 40/70 padding (live control). */}
      <section className="hero">
        <div className="container">
          <p className="ega-breadcrumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/ecommerce-audit/">eCommerce Audit</Link> › Growth Assessment
          </p>
          <div className="ega-hero-pills">
            <Link className="ega-hero-pill" href="/ecommerce-audit/">
              Assessment framework
            </Link>
            <span className="ega-hero-pill">Free · nothing gated</span>
          </div>
          <h1>The eCommerce Growth Assessment, Published in Full</h1>
          <p className="lead">
            Twelve checks across six disciplines, each with the threshold that decides
            whether it clears or gets flagged. This is the same framework our audit works
            from. It is here so you can run the short version yourself and decide whether
            you need us at all.
          </p>
          <div className="ega-stats">
            <div className="ega-stat">
              <h4>CHECKS</h4>
              <p>12 checks</p>
            </div>
            <div className="ega-stat">
              <h4>TIME TO RUN</h4>
              <p>About 40 minutes</p>
            </div>
            <div className="ega-stat">
              <h4>LAST UPDATED</h4>
              <p>September 2026</p>
            </div>
            <div className="ega-stat">
              <h4>LEVEL</h4>
              <p>In-house team</p>
            </div>
          </div>
          <div className="ega-hero-btns">
            <Link className="tm-btn tm-btn-blue" href="#ga-list">
              Go to the twelve points
            </Link>
            <Link className="tm-btn ega-btn-white" href="/ecommerce-audit/">
              Have us run it instead
            </Link>
          </div>
          <div className="ega-hero-media">
            <Image
              src="/images/ecommerce-growth-assessment-hero.webp"
              alt="Team reviewing an eCommerce growth plan in an office"
              width={1400}
              height={933}
              priority
            />
          </div>
          <p className="ega-hero-caption">
            The assessment is designed to be run by your own team, with the data you already
            have, in a single sitting.
          </p>
        </div>
      </section>

      {/* 2. Why publish it — #F7F9FC, centred header, split text left / image right. */}
      <section className="section ega-soft">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-award" center>
              Why publish it
            </Pill>
            <h2 className="ega-h2">Most stores do not have twelve problems</h2>
            <p className="lead">
              They have one that matters and eleven that are fine for now. The point of an
              assessment is to find which is which.
            </p>
          </div>
          <div className="ega-split">
            <div className="ega-split-text">
              <p>
                A store turning over a million a year rarely fails on everything. It usually
                clears nine or ten of these points comfortably and fails badly on one, and that
                one is holding the whole number down. Spend a quarter on any of the other
                eleven and the revenue line does not move.
              </p>
              <p>
                That is why this is published rather than gated. If you can run it yourself
                and find your constraint, you should — either you fix it in-house and keep the
                money, or you come to us already knowing what the conversation is about. Both
                are better than a discovery call spent establishing basic facts about your own
                store.
              </p>
              <ul className="check-list">
                <li>Nothing here is gated, emailed or exchanged for a form</li>
                <li>Every threshold is stated, including the ones most stores fail</li>
                <li>Where a number comes from published research, it is cited</li>
              </ul>
            </div>
            <div className="ega-split-img">
              <Image
                src="/images/ecommerce-growth-assessment-analyst.webp"
                alt="Analyst reviewing eCommerce performance charts on a tablet"
                width={1200}
                height={800}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Before you start — white, centred header, split image left / text right. */}
      <section className="section">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-flag-checkered" center>
              Before you start
            </Pill>
            <h2 className="ega-h2">What you need in front of you</h2>
            <p className="lead">
              Forty minutes is only realistic if these are open before you begin. Chasing
              access mid-assessment is what turns it into a fortnight.
            </p>
          </div>
          <div className="ega-split">
            <div className="ega-split-img">
              <Image
                src="/images/ecommerce-growth-assessment-stock-check.webp"
                alt="An inspector checking stock with a clipboard"
                width={1200}
                height={800}
              />
            </div>
            <div className="ega-split-text">
              <p>
                Six things. If you cannot get two of them, run the assessment anyway and mark
                those points unknown rather than cleared — an unknown is a finding in itself.
              </p>
              <ul className="check-list">
                {DATA_SOURCES.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p>
                You do not need a developer, a data warehouse or a paid tool for any of the
                twelve checks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How to score it — #F7F9FC, centred header, four equal white cards. */}
      <section className="section ega-soft">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-layer-group" center>
              How to score it
            </Pill>
            <h2 className="ega-h2">Three outcomes per check, and one rule</h2>
            <p className="lead">
              Each of the twelve points gets one of three marks. There is deliberately no
              partial credit and no weighting.
            </p>
          </div>
          <div className="ega-score-grid">
            {SCORE_CARDS.map((c) => (
              <article className="ega-card" key={c.title}>
                <div className="ega-card-head">
                  <span className="ega-card-icon">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ega-closing">
            A total out of twelve is the one output that makes this worse. Ten out of twelve
            reads like a healthy store, and a store failing badly on checkout is not healthy
            at any score. Ranking, not totalling, is covered further down.
          </p>
        </div>
      </section>

      {/* 5. Before the list — white, centred header, navy-header container table. */}
      <section className="section">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-layer-group" center>
              Before the list
            </Pill>
            <h2 className="ega-h2">Why the order matters more than the checklist</h2>
            <p className="lead">
              Checklists are easy to find. The sequence they run in is what makes them useful.
              Each point assumes the layer above it has cleared, because a finding at point
              nine is meaningless if point one is broken.
            </p>
          </div>
          <div className="ega-table-scroll">
            <div className="ega-table ega-table-2col">
              <div className="ega-table-head">
                <p>Layer</p>
                <p>What it governs, and why it comes first</p>
              </div>
              <div className="ega-table-body">
                {LAYERS.map((l) => (
                  <div className="ega-table-row" key={l.name}>
                    <p className="ega-table-first">{l.name}</p>
                    <p>{l.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The checklist — white, sticky sidebar + the twelve points. */}
      <section className="section" id="ga-list">
        <div className="container">
          <div className="ega-checklist-layout">
            <aside className="ega-checklist-sidebar">
              <div className="ega-checklist-card">
                <p className="ega-checklist-label">THE CHECKLIST</p>
                <ul className="ega-checklist-links">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <Link href={`#${s.id}`}>
                        <strong>{s.num}</strong>
                        &nbsp;&nbsp;{s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            <div>
              {SECTIONS.map((s) => (
                <div className="ega-check-section" key={s.id} id={s.id}>
                  <div className="ega-check-label">
                    <p className="ega-sec">SECTION {s.num}</p>
                    <p className="ega-count">2 checks</p>
                  </div>
                  <h2 className="ega-check-h2">{s.title}</h2>
                  <p className="ega-check-intro">{s.intro}</p>
                  {s.img && (
                    <div className="ega-check-img">
                      <Image src={s.img} alt={s.imgAlt ?? ""} width={1200} height={800} />
                    </div>
                  )}
                  {s.note && <p className="ega-check-note">{s.note}</p>}
                  <div className="ega-checks">
                    {CHECKS.filter((c) => c.sectionId === s.id).map((c) => (
                      <article className="ega-check-card" key={c.num}>
                        <span className="ega-check-box">
                          <i className="fa-regular fa-square" aria-hidden="true" />
                        </span>
                        <div className="ega-check-body">
                          <h3>{c.title}</h3>
                          <p>{c.threshold}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Where the numbers come from — white, centred header, container table. */}
      <section className="section">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-globe" center>
              Where the numbers come from
            </Pill>
            <h2 className="ega-h2">Four thresholds are published research. The rest are ours.</h2>
            <p className="lead">
              A framework that presents its own house rules as industry standards is not worth
              running. Here is which is which, so you can weigh them differently if you
              disagree.
            </p>
          </div>
          <div className="ega-table-scroll">
            <div className="ega-table ega-table-2col">
              <div className="ega-table-head">
                <p>Threshold</p>
                <p>Where it comes from</p>
              </div>
              <div className="ega-table-body">
                {SOURCES.map((row) => (
                  <div className="ega-table-row" key={row.threshold}>
                    <p className="ega-table-first">{row.threshold}</p>
                    <p>{row.source}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Reading the result — #F7F9FC, centred header, split image left / text right. */}
      <section className="section ega-soft">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-book-open" center>
              Reading the result
            </Pill>
            <h2 className="ega-h2">Do not add it up. Rank it.</h2>
            <p className="lead">
              The output of this assessment is not a score. It is an ordered list, and only
              the top item matters this quarter.
            </p>
          </div>
          <div className="ega-split">
            <div className="ega-split-img">
              <Image
                src="/images/ecommerce-growth-assessment-report.webp"
                alt="Comparing a printed report against a laptop"
                width={1200}
                height={800}
              />
            </div>
            <div className="ega-split-text">
              <p>
                A total out of twelve is the most comfortable and least useful thing you can do
                with these marks. Ten out of twelve sounds like a healthy store. A store that
                clears ten points and fails catastrophically on checkout is not a healthy
                store — it is a store with one problem, and averaging hides it behind the
                eleven things that are fine.
              </p>
              <p>
                So take only your flagged points and order them twice: once by how much revenue
                moves if you fix it, once by how much work it takes. The item that is high on
                the first and low on the second is your constraint. Everything else waits,
                including the flags that are embarrassing.
              </p>
              <ul className="check-list">
                <li>One constraint at a time, held until it clears</li>
                <li>Unknowns rank as flags, not as passes</li>
                <li>A flag you cannot size is a flag you have not investigated yet</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Ranking your flags — white, centred header, four-band container table. */}
      <section className="section">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-layer-group" center>
              Ranking your flags
            </Pill>
            <h2 className="ega-h2">Impact against effort, in four bands</h2>
            <p className="lead">
              Put every flagged point into one of these. The band decides the order; the order
              decides your quarter.
            </p>
          </div>
          <div className="ega-table-scroll">
            <div className="ega-table ega-table-4col">
              <div className="ega-table-head">
                <p>Band</p>
                <p>What belongs here</p>
                <p>What to do with it</p>
                <p>Typical time</p>
              </div>
              <div className="ega-table-body">
                {BANDS.map((b) => (
                  <div className="ega-table-row" key={b.band}>
                    <p className="ega-table-first">{BAND_LABELS[b.band]}</p>
                    <p>{b.belongs}</p>
                    <p>{b.action}</p>
                    <p>{b.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="ega-closing">
            Impact means revenue that moves, not tidiness gained. If you cannot name the metric
            that changes and roughly by how much, the flag is not ready to rank yet — it is
            ready to be investigated.
          </p>
        </div>
      </section>

      {/* 10. By stage — #F7F9FC, centred header, container table. */}
      <section className="section ega-soft">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-layer-group" center>
              By stage
            </Pill>
            <h2 className="ega-h2">What clearing looks like at your size</h2>
            <p className="lead">
              The twelve points do not change with revenue. Which failures are acceptable does.
            </p>
          </div>
          <div className="ega-table-scroll">
            <div className="ega-table ega-table-2col">
              <div className="ega-table-head">
                <p>Monthly revenue</p>
                <p>What to expect, and what to prioritise</p>
              </div>
              <div className="ega-table-body">
                {STAGES.map((st) => (
                  <div className="ega-table-row" key={st.revenue}>
                    <p className="ega-table-first">{st.revenue}</p>
                    <p>{st.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Getting it wrong — white, centred header, 3-column icon-tile cards. */}
      <section className="section">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-layer-group" center>
              Getting it wrong
            </Pill>
            <h2 className="ega-h2">Six ways a self-assessment goes wrong</h2>
            <p className="lead">
              Most of these are ways of arriving at a comfortable answer. The assessment is
              only worth running if it can return one you do not like.
            </p>
          </div>
          <div className="ega-mistake-grid">
            {MISTAKES.map((m, i) => (
              <article className="ega-card" key={m.title}>
                <div className="ega-card-head">
                  <span className="ega-card-icon">
                    <i className={MISTAKE_ICONS[i]} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="ega-closing ega-closing-15">
            If your assessment comes back with nothing flagged, it was marked too generously.
            We have never run this on a live store and found twelve clears.
          </p>
        </div>
      </section>

      {/* 12. What next — #F7F9FC, centred header, four outcome cards with text links. */}
      <section className="section ega-soft">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-forward" center>
              What next
            </Pill>
            <h2 className="ega-h2">What to do with the result you got</h2>
            <p className="lead">
              Four outcomes, four different next steps. Only one of them involves us.
            </p>
          </div>
          <div className="ega-outcome-grid">
            {OUTCOMES.map((o) => (
              <article className="ega-outcome-card" key={o.num}>
                <p className="ega-outcome-num">{o.num}</p>
                <p className="ega-outcome-tag">{o.label}</p>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
                <Link className="ega-outcome-link" href={o.href}>
                  {o.cta}
                </Link>
              </article>
            ))}
          </div>
          <p className="ega-closing ega-closing-15">
            The assessment is deliberately capable of telling you not to hire anyone. That is
            the only version of it worth publishing.
          </p>
        </div>
      </section>

      {/* 13. Yourself, or us — white, centred header, two white compare cards. */}
      <section className="section">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-hand-pointer" center>
              Yourself, or us
            </Pill>
            <h2 className="ega-h2">When this is enough, and when it is not</h2>
            <p className="lead">
              The assessment and the audit work from the same twelve points. What differs is
              who measures them and how deep the evidence goes.
            </p>
          </div>
          <div className="ega-compare-grid">
            <article className="ega-compare-card">
              <div className="ega-card-head">
                <span className="ega-card-icon-light">
                  <i className="fa-solid fa-user-gear" aria-hidden="true" />
                </span>
                <h3>Run it yourself when</h3>
              </div>
              <ul className="check-list check-list-blue">
                <li>You have access to the analytics, ad accounts and email platform</li>
                <li>You trust the numbers in them enough to act on a flag</li>
                <li>Somebody internally can own the fix once it is named</li>
                <li>You want a baseline before deciding whether to spend anything</li>
                <li>You would rather keep the budget than buy a second opinion</li>
              </ul>
            </article>
            <article className="ega-compare-card">
              <div className="ega-card-head">
                <span className="ega-card-icon-light">
                  <i className="fa-solid fa-clipboard-check" aria-hidden="true" />
                </span>
                <h3>Ask for the audit when</h3>
              </div>
              <ul className="check-list check-list-blue">
                <li>Three or more points come back unknown rather than flagged</li>
                <li>Your flags contradict each other and you cannot rank them</li>
                <li>The reporting itself is what you suspect is wrong</li>
                <li>You need the finding evidenced well enough to take to a board</li>
                <li>You have inherited an account and do not trust its history</li>
              </ul>
            </article>
          </div>
          <p className="ega-closing">
            The audit covers the same twelve points with the specialists who run each
            discipline, adds a ranked constraint list and a ninety-day sequence, and takes
            five working days. It is free, and it is not a prerequisite for anything on this
            page.
          </p>
        </div>
      </section>

      {/* 14. Assessment FAQs — #F7F9FC, centred header, nested accordion. */}
      <section className="section ega-soft">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-circle-question" center>
              Questions
            </Pill>
            <h2 className="ega-h2">Assessment FAQs</h2>
            <p className="lead">The questions we get asked about running this without us.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 15. Keep going — white, centred header, three image cards + All guides button. */}
      <section className="section">
        <div className="container">
          <div className="ega-header">
            <Pill icon="fa-solid fa-layer-group" center>
              Keep going
            </Pill>
            <h2 className="ega-h2">What to read once you have your flags</h2>
            <p className="lead">Each of these picks up where a flagged point leaves off.</p>
          </div>
          <div className="ega-keep-grid">
            <article className="ega-keep-card">
              <Image
                src="/images/ecommerce-growth-assessment-checklist.webp"
                alt="A written checklist on a clipboard beside a laptop during eCommerce planning"
                width={1200}
                height={800}
              />
              <p className="ega-keep-label">CHECKLISTS</p>
              <h3>
                <Link href="/resources/checklists/">eCommerce checklists</Link>
              </h3>
              <p>
                Working checklists for SEO, conversion and Amazon listings, every check
                stating the action first and the reason second.
              </p>
            </article>
            <article className="ega-keep-card">
              <Image
                src="/images/ecommerce-growth-assessment-statistics.webp"
                alt="Printed performance charts and a laptop used to review eCommerce market data"
                width={1200}
                height={800}
              />
              <p className="ega-keep-label">STATISTICS</p>
              <h3>
                <Link href="/resources/statistics/">eCommerce statistics</Link>
              </h3>
              <p>
                The benchmarks behind the published thresholds, each carrying its original
                source, year and sample.
              </p>
            </article>
            <article className="ega-keep-card">
              <Image
                src="/images/ecommerce-growth-assessment-audit.webp"
                alt="Senior strategists reviewing eCommerce performance charts during an audit session"
                width={1200}
                height={800}
              />
              <p className="ega-keep-label">FREE AUDIT</p>
              <h3>
                <Link href="/ecommerce-audit/">The same twelve points, run by us</Link>
              </h3>
              <p>
                Five working days, a ranked constraint list, a ninety-day sequence and a
                recorded walkthrough. Nothing owed afterwards.
              </p>
            </article>
          </div>
          <div className="ega-guides-btn">
            <Link className="read-more" href="/guides/">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <p className="ega-guide-line">
            Want the reasoning rather than the scorecard? Our{" "}
            <Link href="/guides/ecommerce-growth/">eCommerce Growth Guide</Link> covers the
            growth equation, stages, cash and cadence in eight chapters.
          </p>
        </div>
      </section>

      {/* 16. Final CTA — white section, gradient panel. */}
      <section className="section final-cta final-cta-blue">
        <div className="container">
          <h2>Found your constraint, or found six of them?</h2>
          <p className="lead">
            If you can name it and size it, fix it — you do not need us for that. If the
            assessment raised more questions than it settled, the free audit answers them in
            five working days with the specialists who would do the work.
          </p>
          <div className="btn-row">
            <Link className="tm-btn tm-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request Your Free
              Audit
            </Link>
            <Link className="tm-btn ega-ghost" href="/contact/">
              Talk It Through First{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
