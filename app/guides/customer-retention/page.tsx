import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "eCommerce Customer Retention & Email Guide | Dazzle",
  description:
    "An eight-chapter guide to eCommerce retention and email: customer value, cohort measurement, segmentation, the five flows, cadence, deliverability and SMS.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/customer-retention/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/customer-retention/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Customer Retention & Email Guide | Dazzle",
    description:
      "An eight-chapter guide to eCommerce retention and email: customer value, cohort measurement, segmentation, the five flows, cadence, deliverability and SMS.",
    modifiedTime: "2026-09-19T02:06:39-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/ret-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Customer Retention & Email Guide | Dazzle",
    description:
      "An eight-chapter guide to eCommerce retention and email: customer value, cohort measurement, segmentation, the five flows, cadence, deliverability and SMS.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/ret-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="ret-head">
      <p className="ret-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="ret-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="ret-takeaway">
      <p className="ret-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="ret-bullets">
      {items.map((item) => (
        <li key={item.lead}>
          <strong>{item.lead}</strong> {item.rest}
        </li>
      ))}
    </ul>
  );
}

function Steps({
  items,
  ordered = false,
}: {
  items: { lead: string; rest: string }[];
  ordered?: boolean;
}) {
  const Tag = ordered ? "ol" : "div";
  return (
    <Tag className="ret-steps">
      {items.map((item, i) => (
        <div className="ret-step" key={item.lead}>
          <p className="ret-step-num">{i + 1}</p>
          <p className="ret-step-text">
            <strong>{item.lead}</strong> {item.rest}
          </p>
        </div>
      ))}
    </Tag>
  );
}

function DivTable({
  head,
  rows,
}: {
  head: [string, string, string];
  rows: [string, string, string][];
}) {
  return (
    <div className="ret-table">
      <div className="ret-trow ret-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="ret-trow" key={row[0]}>
          <p>{row[0]}</p>
          <p>{row[1]}</p>
          <p>{row[2]}</p>
        </div>
      ))}
    </div>
  );
}

const contentsEntries = [
  {
    num: "01",
    anchor: "#ch-worth",
    title: "What a retained customer is actually worth",
    desc: "Retention sets the price you can afford to pay for acquisition. That is the commercial case, and it is bigger than the flow revenue.",
    time: "5 min",
  },
  {
    num: "02",
    anchor: "#ch-cohorts",
    title: "Measuring retention by cohort, not average",
    desc: "Aggregate repeat rate rises as a base ages. Cohorts are the only view that tells you whether anything changed.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-segments",
    title: "Segmentation that earns its keep",
    desc: "Five segments, each implying a different action, beats forty nobody maintains and one that ignores everybody.",
    time: "4 min",
  },
  {
    num: "04",
    anchor: "#ch-flows",
    title: "The five flows that carry the revenue",
    desc: "Flows arrive when the customer is already thinking about you. Five matter; the rest are refinements.",
    time: "6 min",
  },
  {
    num: "05",
    anchor: "#ch-campaigns",
    title: "Campaigns, cadence and the calendar",
    desc: "Frequency is the wrong argument. The right one is whether each send has a reason the recipient would recognise.",
    time: "4 min",
  },
  {
    num: "06",
    anchor: "#ch-deliverability",
    title: "Deliverability and list health",
    desc: "Invisible until it is catastrophic. Filtered mail still reports as delivered, so the dashboard will not warn you.",
    time: "5 min",
  },
  {
    num: "07",
    anchor: "#ch-beyond",
    title: "Retention beyond the inbox",
    desc: "Delivery, service and product cadence do more for repeat rate than any sequence. Email reports on retention; it does not create it.",
    time: "5 min",
  },
  {
    num: "08",
    anchor: "#ch-report",
    title: "Reporting retention honestly",
    desc: "The channel intercepts customers who were already returning. Cohort contribution is the headline; attributed revenue is not.",
    time: "4 min",
  },
];

const summaryItems = [
  "Raising repeat rate raises the CAC you can afford in every acquisition channel at once. That is the commercial case, and it is bigger than the flow revenue.",
  "Measure by cohort. Aggregate repeat rate rises on its own as the customer base ages, which is how flat performance gets reported as growth.",
  "Five flows carry most of the revenue. Built properly, they out-earn a year of campaign sends on almost every store we have taken over.",
  "Open rate is not a metric any more. Mail privacy protection inflates it to the point of meaninglessness — use clicks, orders and contribution.",
  "Sending more is the most common response to a retention problem and almost never the fix. Cadence should follow the purchase cycle of the product, not the calendar.",
];

const indexEntries = [
  { num: "01", anchor: "#ch-worth", title: "What a retained customer is actually worth" },
  { num: "02", anchor: "#ch-cohorts", title: "Measuring retention by cohort, not average" },
  { num: "03", anchor: "#ch-segments", title: "Segmentation that earns its keep" },
  { num: "04", anchor: "#ch-flows", title: "The five flows that carry the revenue" },
  { num: "05", anchor: "#ch-campaigns", title: "Campaigns, cadence and the calendar" },
  { num: "06", anchor: "#ch-deliverability", title: "Deliverability and list health" },
  { num: "07", anchor: "#ch-beyond", title: "Retention beyond the inbox" },
  { num: "08", anchor: "#ch-report", title: "Reporting retention honestly" },
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Founders and heads of eCommerce",
    desc: "You want to know whether retention is worth investing in before acquisition, and what a realistic repeat rate looks like in your category.",
  },
  {
    icon: "fa-envelope-open-text",
    title: "In-house email and CRM managers",
    desc: "You are being asked to send more and want the numbers to argue for sending better instead.",
  },
  {
    icon: "fa-headset",
    title: "Operations and customer service leads",
    desc: "Half of what decides repeat rate happens after the order is placed, which is your half.",
  },
];

const statCards = [
  {
    h4: "Contribution per order",
    label: "£26",
    note: "After goods, fees, fulfilment and returns",
  },
  {
    h4: "Break-even CAC at 1.0 orders",
    label: "£26",
    note: "First purchase only",
  },
  {
    h4: "Break-even CAC at 1.9 orders",
    label: "£49",
    note: "A realistic twelve-month figure on many stores",
  },
  {
    h4: "Break-even CAC at 2.6 orders",
    label: "£68",
    note: "What good retention buys you in the ad auction",
  },
];

const leverRows: [string, string, string][] = [
  ["Consumable", "Predictable, weeks to months", "Replenishment timing and subscription"],
  ["Wardrobe or collectable", "Irregular, driven by newness", "Product cadence, taste segmentation, early access"],
  ["Durable, long cycle", "Years, sometimes never", "Accessories, consumables, service, referral"],
  ["Gifting", "Annual and occasion-driven", "Date-based reminders and recipient memory"],
  ["B2B or trade", "Contract and stock driven", "Account management, reordering, credit terms"],
];

const cohortSteps = [
  {
    lead: "Group customers by the month of their first order.",
    rest: "That cohort is fixed forever; nothing moves between rows.",
  },
  {
    lead: "Track orders per customer at 30, 90, 180 and 365 days.",
    rest: "Same elapsed time for every cohort, so they are comparable.",
  },
  {
    lead: "Add contribution, not revenue.",
    rest: "A cohort that returns for discounted clearance is not the cohort you want more of.",
  },
  {
    lead: "Split by acquisition channel.",
    rest: "Channels deliver materially different customers, and the cheapest CAC frequently delivers the worst cohort.",
  },
];

const numbersBullets = [
  {
    lead: "Repeat rate at 90 and 365 days,",
    rest: "by cohort. The headline, and the input to everything in chapter one.",
  },
  {
    lead: "Time to second order.",
    rest: "The median gap tells you when your flows should be arriving; most stores send far too late.",
  },
  {
    lead: "Orders per customer in year one,",
    rest: "which sets affordable CAC directly.",
  },
  {
    lead: "Cohort contribution by acquisition month,",
    rest: "the single view that shows whether the customers you bought were worth it.",
  },
];

const segmentRows: [string, string, string][] = [
  ["Engaged buyers", "Bought and opened or clicked recently", "Full cadence, new products first, no discount needed"],
  ["One-time buyers", "One order, inside the normal repeat window", "Second-order flow; the highest-value group on most stores"],
  ["Lapsing", "Past the median repeat gap, still engaged", "Winback before they stop opening, not after"],
  ["Engaged non-buyers", "On the list, clicking, never purchased", "Objection handling rather than more product emails"],
  ["Dormant", "No engagement for a long window", "Sunset sequence, then suppression — for deliverability, not tidiness"],
];

const behaviourBullets = [
  {
    lead: "Recency, frequency and value",
    rest: "are still the backbone, and they need no data you do not already have.",
  },
  {
    lead: "Category bought",
    rest: "is often more predictive than anything about the person. Somebody who bought for a child shops differently from somebody who bought for themselves.",
  },
  {
    lead: "Discount dependency.",
    rest: "Customers who have only ever bought on promotion are a different business with a different margin, and should stop receiving full-price launches.",
  },
  {
    lead: "Engagement recency,",
    rest: "which is now a clicks-and-opens blend rather than opens alone — see chapter six.",
  },
];

const flowRows: [string, string, string][] = [
  ["Welcome", "Establish who you are before the first purchase decision", "One discount email, then silence for six weeks"],
  ["Browse and cart abandonment", "Recover intent that already existed", "Three identical reminders that never address the objection"],
  ["Post-purchase", "Reduce anxiety, then set up the second order", "Transactional only, then straight back to campaigns"],
  ["Replenishment or second order", "Arrive when the product is running out", "Sent on a fixed schedule rather than on consumption"],
  ["Winback", "Recover lapsing customers while they still open", "Triggered at twelve months, long after attention has gone"],
];

const flowBullets = [
  {
    lead: "Answer the objection rather than repeating the offer.",
    rest: "Cart abandonment is usually about delivery cost, sizing or trust — address those, in that order.",
  },
  {
    lead: "Do not lead with a discount.",
    rest: "Discounting the first reminder trains customers to abandon deliberately, and it is very hard to untrain.",
  },
  {
    lead: "Use post-purchase for reassurance first.",
    rest: "Where it is, when it arrives, how to use it. Selling before it has been delivered reads as indifference.",
  },
  {
    lead: "Keep flows short and let them end.",
    rest: "A sequence that never stops is a sequence people unsubscribe from.",
  },
  {
    lead: "Suppress across flows.",
    rest: "Somebody in an abandonment sequence should not also receive the campaign send that day.",
  },
];

const reasonsBullets = [
  {
    lead: "Something is genuinely new",
    rest: "— a product, a restock, a collaboration. The most reliable reason, and it is a merchandising output rather than a marketing one.",
  },
  {
    lead: "Something is useful",
    rest: "— how to choose, how to care for it, what people get wrong. This is where the content calendar earns its place.",
  },
  {
    lead: "Something is ending",
    rest: "— a real deadline, honestly stated. Manufactured urgency works once and costs trust permanently.",
  },
  {
    lead: "Something is relevant to this segment specifically,",
    rest: "which is the whole point of chapter three.",
  },
];

const cadenceSteps = [
  {
    lead: "Start from the median repeat gap",
    rest: "you measured in chapter two.",
  },
  {
    lead: "Set a baseline cadence",
    rest: "that fits inside it comfortably — not one that fills it.",
  },
  {
    lead: "Vary by segment.",
    rest: "Engaged buyers can take more; lapsing customers need fewer and better.",
  },
  {
    lead: "Watch unsubscribe and spam complaint rates per send,",
    rest: "not monthly averages. The send that caused the damage is visible for about a day.",
  },
];

const hygieneBullets = [
  {
    lead: "Authenticate properly.",
    rest: "SPF, DKIM and a DMARC policy on the sending domain. The major inbox providers now require this of bulk senders, and it is a one-off piece of work.",
  },
  {
    lead: "Send from a subdomain of your real domain,",
    rest: "not a shared platform domain. Reputation you build belongs to you.",
  },
  {
    lead: "Keep complaint rate low.",
    rest: "The practical ceiling is very low, and a single bad send to a dormant list can take months to recover from.",
  },
  {
    lead: "Make unsubscribing easy.",
    rest: "A person who cannot find the unsubscribe link marks you as spam instead, which is far more damaging.",
  },
  {
    lead: "Suppress the dormant.",
    rest: "Sending to people who never open is the fastest way to teach a mailbox provider that your mail is unwanted.",
  },
];

const openRateBullets = [
  {
    lead: "Judge sends on clicks, orders and contribution.",
    rest: "Those are still real.",
  },
  {
    lead: "Build engagement segments on a blend,",
    rest: "weighting clicks and purchases far above opens.",
  },
  {
    lead: "Never report open rate as performance",
    rest: "to anybody making a budget decision. It flatters the programme and hides the trend.",
  },
];

const leversBullets = [
  {
    lead: "Delivery reliability.",
    rest: "A late first order undoes every flow you could write. Retention work on a store with a fulfilment problem is decoration.",
  },
  {
    lead: "Service recovery.",
    rest: "Customers who had a problem solved well retain better than customers who never had one. That is worth staffing for.",
  },
  {
    lead: "Product cadence.",
    rest: "In taste-led categories, having something new worth returning for is the retention strategy. No flow substitutes for it.",
  },
  {
    lead: "Packaging and the unboxing moment,",
    rest: "where it is proportionate to the category. Cheap, memorable, and it makes the second email land differently.",
  },
];

const loyaltyBullets = [
  {
    lead: "Subscription belongs to predictable consumption.",
    rest: "Forcing it onto an irregular category produces churn and support load rather than recurring revenue.",
  },
  {
    lead: "A loyalty scheme is a margin decision.",
    rest: "Model what it costs on customers who would have returned anyway before modelling what it earns on those who would not.",
  },
  {
    lead: "Referral is usually the better first move.",
    rest: "It is cheaper, it selects for people who already like you, and it improves acquisition rather than discounting retention.",
  },
];

const attributeBullets = [
  {
    lead: "Use a short attribution window on flows.",
    rest: "A long window sweeps up orders the flow had nothing to do with.",
  },
  {
    lead: "Report flow revenue separately from campaign revenue.",
    rest: "They behave differently and should be judged differently.",
  },
  {
    lead: "Hold out a small control where the platform allows it.",
    rest: "Ten per cent of a replenishment audience left alone for a quarter answers the incrementality question directly.",
  },
  {
    lead: "Never let email revenue and paid media revenue be summed.",
    rest: "The same order appears in both, and the total will exceed what the business actually took.",
  },
];

const viewsRows: [string, string, string][] = [
  ["Repeat rate by cohort", "Are newer customers retaining better than older ones?", "Monthly"],
  ["Cohort contribution by acquisition channel", "Which channel buys customers worth having?", "Quarterly"],
  ["Flow revenue with a short window", "Are the five flows earning their build cost?", "Monthly"],
  ["List health: engaged share, complaints, unsubscribes", "Is the programme borrowing from next year?", "Per send, reviewed monthly"],
];

const cadenceRows: [string, string, string][] = [
  ["Under 45 days", "Weekly", "Fortnightly"],
  ["45 to 120 days", "Fortnightly", "Monthly"],
  ["4 to 9 months", "Monthly", "Quarterly"],
  ["Over 9 months", "Quarterly, with a real reason", "Twice a year"],
];

const prioritySteps = [
  {
    lead: "Fulfilment and service.",
    rest: "If orders arrive late or problems go unresolved, nothing below this line will work. This is not a marketing task and it is still step one.",
  },
  {
    lead: "Measurement.",
    rest: "Cohorts built, median repeat gap known, contribution rather than revenue. Without it you cannot tell a win from an ageing base.",
  },
  {
    lead: "Deliverability.",
    rest: "Authentication, suppression, complaint rate. Everything downstream depends on arriving in an inbox.",
  },
  {
    lead: "The five flows.",
    rest: "Built in order, timed to your own data, each answering an objection rather than repeating an offer.",
  },
  {
    lead: "Segmentation.",
    rest: "Five segments that each imply a different action.",
  },
  {
    lead: "Campaign cadence.",
    rest: "Set from the cadence table, varied by segment, reviewed per send.",
  },
  {
    lead: "Everything else.",
    rest: "SMS, loyalty, subscription, referral — each judged on margin, none of them a substitute for the six above.",
  },
];

const takeawayItems = [
  "Retention is an acquisition strategy: every additional order per customer raises the CAC you can afford in every channel at once.",
  "Measure by cohort. Aggregate repeat rate rises as a customer base ages, which is how flat performance gets reported as growth.",
  "Place your product on the repeat-behaviour table first. Consumable tactics applied to durables produce unsubscribes, not orders.",
  "Five flows carry most of the revenue, and the second-order flow should be timed to your own median gap rather than a default thirty days.",
  "Answer the objection instead of repeating the offer, and do not lead an abandonment sequence with a discount.",
  "Open rate is not a metric. Judge sends on clicks, orders and contribution, and build engagement segments the same way.",
  "A large list with falling engagement is a deliverability problem being stored up. Suppressing the dormant protects everything else.",
  "Report cohort contribution, not channel-attributed revenue. If repeat rate by cohort is flat, the programme is redistributing credit.",
];

const checklistCards = [
  {
    icon: "fa-chart-line",
    h3: "Measure first",
    sub: "An afternoon with an order export.",
    items: [
      "Customers grouped into cohorts by first-order month",
      "Repeat rate at 90 and 365 days calculated per cohort",
      "Median time to second order known",
      "Orders per customer in year one calculated",
      "Cohort contribution split by acquisition channel",
      "Break-even CAC recalculated using real repeat behaviour",
    ],
  },
  {
    icon: "fa-diagram-project",
    h3: "The five flows",
    sub: "Build in this order; stop when they work.",
    items: [
      "Welcome sequence that explains who you are, not just a code",
      "Cart and browse abandonment that answers the objection",
      "Post-purchase reassurance before any further selling",
      "Second-order or replenishment timed to your median gap",
      "Winback triggered while the customer still opens",
      "Cross-flow suppression so nobody receives two at once",
    ],
  },
  {
    icon: "fa-shield-halved",
    h3: "List health, monthly",
    sub: "Fifteen minutes that protects the whole programme.",
    items: [
      "SPF, DKIM and DMARC in place on the sending subdomain",
      "Complaint rate reviewed per send, not per month",
      "Unsubscribe link obvious and working in every template",
      "Dormant contacts in a sunset sequence or suppressed",
      "Engagement segments built on clicks and orders, not opens",
      "No report going to management with open rate as the headline",
    ],
  },
];

const exampleCards = [
  {
    label: "MEASUREMENT",
    h3: "An improving repeat rate that was not",
    before: "Aggregate repeat rate up from 21% to 26% year on year, reported as a win",
    after: "Cohort view showed 90-day repeat rate falling in every cohort for four quarters",
    outcome:
      "The aggregate rose because the customer base aged. The cohort view showed newer customers retaining worse, which was a product and channel problem, not an email one.",
  },
  {
    label: "CADENCE",
    h3: "Sending more into a long purchase cycle",
    before: "Weekly campaigns to the full list on a catalogue with a nine-month repeat gap",
    after: "Monthly to engaged buyers, quarterly to everyone else, flows rebuilt",
    outcome:
      "Frequency was training the list to ignore the sender. Total email revenue rose while total sends fell by roughly two thirds.",
  },
  {
    label: "ATTRIBUTION",
    h3: "A replenishment flow taking credit",
    before: "Flow credited with a large share of repeat revenue on a long attribution window",
    after: "Ten per cent holdout run for a quarter; incremental share measured, not assumed",
    outcome:
      "Much of the credited revenue was customers reordering on their own schedule. The flow still earned its place — at a fraction of the number that had been reported.",
  },
];

const serviceCards = [
  {
    icon: "fa-envelope-open-text",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    desc: "Cohort reporting, the five flows, segmentation and cadence, measured on repeat rate rather than sends.",
  },
  {
    icon: "fa-boxes-packing",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    desc: "The fulfilment, catalogue and service work chapter seven puts ahead of any sequence.",
  },
  {
    icon: "fa-flask",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    desc: "The on-site half: a returning customer still has to be able to buy on a phone in under a minute.",
  },
];

const relatedCards = [
  {
    img: "/images/gdx-grw.webp",
    alt: "Laptop showing performance graphs beside stacked cardboard boxes in a small eCommerce office",
    time: "Complete guide · 37 min",
    title: "eCommerce Growth Guide",
    href: "/guides/ecommerce-growth/",
    desc: "Purchase frequency is one of five terms. This is the guide to the other four and the cash behind them.",
  },
  {
    img: "/images/gdx-mkg.webp",
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    time: "Complete guide · 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    desc: "Where retention sits in the wider mix, and why it changes what you can pay for a customer.",
  },
  {
    img: "/images/gdx-crg.webp",
    alt: "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost",
    time: "Complete guide · 37 min",
    title: "eCommerce Conversion Rate Optimization Guide",
    href: "/guides/ecommerce-cro/",
    desc: "The on-site half: a returning customer still has to get through checkout.",
  },
];

export default function CustomerRetentionGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="ret-page ret-hero" id="ret-hero">
        <div className="container">
          <nav className="ret-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>Customer Retention</span>
          </nav>
          <div className="ret-pills">
            <Link href="/guides/" className="ret-pill">
              Complete guide
            </Link>
            <Link href="/email-retention-marketing/" className="ret-pill">
              Email &amp; Retention
            </Link>
          </div>
          <h1>eCommerce Customer Retention Guide: Email, Flows &amp; Repeat Revenue</h1>
          <p className="ret-hero-intro">
            Acquisition buys a first order. Retention decides whether that order was worth buying. This
            guide covers what a retained customer is actually worth, how to measure retention without
            flattering yourself, the five flows that carry most of the revenue, and why sending more is
            almost never the answer. Treat it as the eCommerce email marketing reference you work from
            rather than a list of subject-line tricks.
          </p>
          <div className="ret-meta">
            <div className="ret-meta-item">
              <p className="ret-meta-label">CHAPTERS</p>
              <p className="ret-meta-value">8 chapters</p>
            </div>
            <div className="ret-meta-item">
              <p className="ret-meta-label">READING TIME</p>
              <p className="ret-meta-value">38 min read</p>
            </div>
            <div className="ret-meta-item">
              <p className="ret-meta-label">LAST UPDATED</p>
              <p className="ret-meta-value">19 September 2026</p>
            </div>
            <div className="ret-meta-item">
              <p className="ret-meta-label">LEVEL</p>
              <p className="ret-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="ret-hero-btns">
            <Link href="#ch-worth" className="ret-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#ret-checklists" className="ret-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="ret-hero-img">
            <Image
              src="/images/ret-hero.webp"
              alt="Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace"
              width={1536}
              height={1024}
              priority
            />
            <p className="ret-caption">
              The second order costs almost nothing to win and is worth the same as the first. That gap
              funds everything else.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="ret-page section" id="ret-summary">
        <div className="container">
          <div className="ret-summary-card">
            <p className="ret-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>What this guide argues, in five points</h2>
            <p className="ret-summary-intro">
              Retention is usually treated as an email problem, which is why it usually stalls. Email is
              the delivery mechanism; retention is a product, service and cadence problem that email
              reports on. The stores that retain well are rarely the ones sending most.
            </p>
            <ul className="ret-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="ret-summary-close">
              The eight chapters below are the detail behind those five points, in the order we work
              through them when we build an eCommerce retention strategy for a store.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="ret-page section" id="ret-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part. Most people arrive at an eCommerce email marketing guide wanting to know how to increase repeat purchase rate; chapters one and two answer that before a single flow gets built."
          />
          <div className="ret-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="ret-contents-card" key={entry.num}>
                <p className="ret-contents-num">{entry.num}</p>
                <div className="ret-contents-text">
                  <h3>
                    <Link href={entry.anchor}>{entry.title}</Link>
                  </h3>
                  <p className="ret-contents-desc">{entry.desc}</p>
                  <p className="ret-contents-time">{entry.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="ret-page section" id="ret-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for the people who own repeat revenue, whether or not they build the emails. Read this eCommerce customer retention guide end to end once, then use the chapter index."
          />
          <div className="ret-audience-grid">
            {audienceCards.map((card) => (
              <div className="ret-audience-card" key={card.title}>
                <div className="ret-audience-head">
                  <span className="ret-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="ret-not-for">
            <p className="ret-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for subject line formulas. Nothing in this guide depends on a trick — and if
              delivery is unreliable or the product disappoints, no sequence rescues it.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="ret-page section" id="ret-chapters">
        <div className="container">
          <div className="ret-chapters-row">
            <div className="ret-index">
              <div className="ret-index-card">
                <p className="ret-index-label">CHAPTERS</p>
                <ul>
                  {indexEntries.map((entry) => (
                    <li key={entry.num}>
                      <Link href={entry.anchor}>
                        <strong>{entry.num}</strong> {entry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="ret-chapters-col">
              {/* Chapter 01 */}
              <article className="ret-chapter" id="ch-worth">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="ret-chapter-time">5 min</span>
                </p>
                <h2>What a retained customer is actually worth</h2>
                <p className="ret-standfirst">
                  Retention sets the price you can afford to pay for acquisition. That is the commercial
                  case, and it is bigger than the flow revenue.
                </p>
                <p>
                  The commercial case for retention is not that returning customers are cheaper. It is
                  that the price you can afford to pay for a new customer is set by what that customer
                  goes on to be worth — so retention work quietly changes which acquisition channels are
                  viable.
                </p>
                <div className="ret-table-block">
                  <div className="ret-stack-grid">
                    {statCards.map((card) => (
                      <div className="ret-stack-card" key={card.h4}>
                        <h4>{card.h4}</h4>
                        <p className="ret-stack-label">{card.label}</p>
                        <p className="ret-stack-note">{card.note}</p>
                      </div>
                    ))}
                  </div>
                  <p className="ret-after-para">
                    The right-hand column is what a competitor with better retention can outbid you by, on
                    the same product at the same margin.
                  </p>
                </div>
                <Takeaway>
                  Retention is an acquisition strategy. Every additional order per customer raises the
                  ceiling on what you can pay for the first one, which is why retention work often
                  unlocks paid media that previously looked unaffordable.
                </Takeaway>
                <h3>Which retention lever applies to you</h3>
                <p>
                  Categories retain differently, and applying the wrong pattern produces unsubscribes
                  rather than orders. Before building anything, place your product on this table.
                </p>
                <div className="ret-table-block">
                  <DivTable
                    head={["Product type", "Natural repeat behaviour", "Where the retention work goes"]}
                    rows={leverRows}
                  />
                  <p className="ret-after-para">
                    A durable-goods store run on consumable tactics sends weekly emails to people who will
                    not buy again for three years, and calls the resulting unsubscribes a list problem.
                  </p>
                  <p className="ret-after-para">
                    The row you are in decides everything downstream: the flows worth building, the
                    cadence that is tolerable, and whether subscription is a genuine option or a
                    distraction.
                  </p>
                </div>
              </article>

              {/* Chapter 02 */}
              <article className="ret-chapter" id="ch-cohorts">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="ret-chapter-time">5 min</span>
                </p>
                <h2>Measuring retention by cohort, not average</h2>
                <p className="ret-standfirst">
                  Aggregate repeat rate rises as a base ages. Cohorts are the only view that tells you
                  whether anything changed.
                </p>
                <p>
                  Aggregate repeat rate is one of the most misleading numbers in eCommerce. It rises on
                  its own as a customer base ages, because older cohorts have had longer to buy again. A
                  store whose retention is deteriorating can report an improving repeat rate for a year.
                </p>
                <div className="ret-chapter-img">
                  <Image
                    src="/images/ret-report.webp"
                    alt="Laptop showing a cohort retention dashboard with repeat purchase data"
                    width={1536}
                    height={1024}
                  />
                  <p className="ret-caption">
                    Cohorts by acquisition month are the only view that answers whether anything you
                    changed worked.
                  </p>
                </div>
                <h3>Build the cohort view once</h3>
                <Steps items={cohortSteps} />
                <Takeaway>
                  If your best-performing acquisition channel on CAC is your worst on 365-day cohort
                  contribution, you are buying revenue that leaves. That comparison changes budget
                  decisions more than any creative test.
                </Takeaway>
                <h3>The four numbers worth holding</h3>
                <Bullets items={numbersBullets} />
                <p>
                  Two of these can be built in a spreadsheet from an order export in an afternoon. None
                  of them requires a platform upgrade, and having them changes the conversation from send
                  frequency to customer quality.
                </p>
              </article>

              {/* Chapter 03 */}
              <article className="ret-chapter" id="ch-segments">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="ret-chapter-time">4 min</span>
                </p>
                <h2>Segmentation that earns its keep</h2>
                <p className="ret-standfirst">
                  Five segments, each implying a different action, beats forty nobody maintains and one
                  that ignores everybody.
                </p>
                <p>
                  Segmentation is where most retention programmes go wrong in one of two directions:
                  everybody gets the same email, or the list is cut into forty segments nobody can
                  maintain. The useful middle is a small number of segments that each imply a different
                  action.
                </p>
                <h3>Five segments that earn their keep</h3>
                <div className="ret-table-block">
                  <DivTable
                    head={["Segment", "Who is in it", "What changes"]}
                    rows={segmentRows}
                  />
                  <p className="ret-after-para">
                    Five segments, each with a different job. Adding a sixth should require naming what
                    would be sent to it that is not sent to any of these.
                  </p>
                </div>
                <Takeaway>
                  The one-time buyer segment is usually the largest pool of recoverable value on the list
                  and the one most often treated identically to everybody else.
                </Takeaway>
                <h3>Segmenting on behaviour, not demographics</h3>
                <Bullets items={behaviourBullets} />
              </article>

              {/* Chapter 04 */}
              <article className="ret-chapter" id="ch-flows">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="ret-chapter-time">6 min</span>
                </p>
                <h2>The five eCommerce email marketing flows that carry the revenue</h2>
                <p className="ret-standfirst">
                  Flows arrive when the customer is already thinking about you. Five matter; the rest are
                  refinements. Build these before touching the calendar — an eCommerce email marketing
                  strategy that leads with campaigns is paying for attention it could have earned
                  automatically.
                </p>
                <p>
                  Automated flows carry most of the revenue in a well-run retention programme, because
                  they arrive when the customer is already thinking about you rather than when the
                  calendar says so. Five of them matter. The rest are refinements, and none of them
                  should be built before these five work.
                </p>
                <div className="ret-chapter-img">
                  <Image
                    src="/images/ret-email.webp"
                    alt="Close-up of a smartphone showing an email inbox, where lifecycle marketing actually lands"
                    width={1536}
                    height={1024}
                  />
                  <p className="ret-caption">
                    A flow is read on a phone, between other things. Write for that, not for a desktop
                    preview.
                  </p>
                </div>
                <h3>The five, and what each is for</h3>
                <div className="ret-table-block">
                  <DivTable
                    head={["Flow", "Job", "Common failure"]}
                    rows={flowRows}
                  />
                  <p className="ret-after-para">
                    Built properly, these five out-earn a year of campaign sends on almost every store we
                    have taken over.
                  </p>
                </div>
                <Takeaway>
                  Time the second-order flow to the median gap between first and second purchase on your
                  own data. A generic thirty-day delay is wrong for most catalogues in one direction or
                  the other.
                </Takeaway>
                <h3>Writing a flow that works</h3>
                <Bullets items={flowBullets} />
                <div className="ret-link-row">
                  <p>
                    Our article on abandoned cart flow structure covers the sequence, the timing and the
                    objection order in detail.
                  </p>
                  <Link
                    href="/blog/abandoned-cart-flow-structure/"
                    className="ret-btn-outline"
                  >
                    Read the article
                  </Link>
                </div>
              </article>

              {/* Chapter 05 */}
              <article className="ret-chapter" id="ch-campaigns">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="ret-chapter-time">4 min</span>
                </p>
                <h2>Campaigns, cadence and the calendar</h2>
                <p className="ret-standfirst">
                  Frequency is the wrong argument. The right one is whether each send has a reason the
                  recipient would recognise.
                </p>
                <p>
                  Campaigns are the part everybody argues about, usually in terms of frequency. Frequency
                  is the wrong variable. What decides whether a campaign programme works is whether each
                  send has a reason to exist that the recipient would recognise.
                </p>
                <h3>Reasons a send can justify itself</h3>
                <Bullets items={reasonsBullets} />
                <Takeaway>
                  If a send does not fit one of those four, the answer is not to send it with a better
                  subject line. Sending more is the most common response to a retention problem and almost
                  never the fix.
                </Takeaway>
                <h3>Cadence by product cycle</h3>
                <p>
                  Tolerable frequency is set by how often somebody could plausibly buy from you. A coffee
                  subscription can write weekly; a mattress retailer writing weekly is training its list
                  to ignore it, and the unsubscribe rate will arrive about six weeks later.
                </p>
                <Steps items={cadenceSteps} />
                <div className="ret-link-row">
                  <p>
                    Our eCommerce content calendar template plans campaign sends alongside the rest of the
                    content programme, so cadence is a decision rather than a scramble.
                  </p>
                  <Link
                    href="/resources/templates/ecommerce-content-calendar/"
                    className="ret-btn-outline"
                  >
                    Open the content calendar
                  </Link>
                </div>
              </article>

              {/* Chapter 06 */}
              <article className="ret-chapter" id="ch-deliverability">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="ret-chapter-time">5 min</span>
                </p>
                <h2>Deliverability and list health</h2>
                <p className="ret-standfirst">
                  Invisible until it is catastrophic. Filtered mail still reports as delivered, so the
                  dashboard will not warn you.
                </p>
                <p>
                  Deliverability is the part of email marketing that is invisible until it is
                  catastrophic. A programme can look healthy for months while an increasing share of its
                  sends land in spam, and the reporting will not tell you, because messages that are
                  filtered still count as delivered.
                </p>
                <h3>The hygiene that actually matters</h3>
                <Bullets items={hygieneBullets} />
                <Takeaway>
                  List size is not an asset. A large list with falling engagement is a deliverability
                  problem being stored up, and it will surface on your most important send of the year.
                </Takeaway>
                <h3>Why open rate stopped being a metric</h3>
                <p>
                  Mail privacy protection pre-fetches tracking pixels for a large share of recipients,
                  which registers as an open whether or not anybody looked. Open rate is now inflated,
                  uneven between audiences, and unusable for judging a send — though it remains weakly
                  useful as a relative engagement signal inside one audience over time.
                </p>
                <Bullets items={openRateBullets} />
                <div className="ret-expert">
                  <p className="ret-expert-label">EXPERT VIEW</p>
                  <p className="ret-expert-quote">
                    “The single most common thing we inherit is a large list, a flattering open rate, and
                    a sender reputation that has been degrading for a year. The fix is nearly always
                    sending less, to fewer people, more deliberately.”
                  </p>
                  <p className="ret-expert-attr">
                    <strong>Dazzle Commerce</strong> · Retention team
                  </p>
                </div>
              </article>

              {/* Chapter 07 */}
              <article className="ret-chapter" id="ch-beyond">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="ret-chapter-time">5 min</span>
                </p>
                <h2>Retention beyond the inbox</h2>
                <p className="ret-standfirst">
                  Delivery, service and product cadence do more for repeat rate than any sequence. Email
                  reports on retention; it does not create it.
                </p>
                <p>
                  Email is the reporting layer of retention, not the whole of it. The things that most
                  reliably make somebody buy again are the product arriving as promised, the problem being
                  solved when it goes wrong, and a reason to come back that exists independently of a
                  message.
                </p>
                <div className="ret-chapter-img">
                  <Image
                    src="/images/ret-unbox.webp"
                    alt="Hands holding a branded delivery box, the unboxing moment that sets up a second order"
                    width={1536}
                    height={1024}
                  />
                  <p className="ret-caption">
                    The strongest retention asset on most stores is the order that arrived correctly.
                  </p>
                </div>
                <h3>The levers that sit outside the inbox</h3>
                <Bullets items={leversBullets} />
                <h3>SMS, used sparingly</h3>
                <p>
                  SMS has far higher attention and far lower tolerance. It works for time-critical,
                  high-value messages — delivery updates, a genuine deadline, a restock somebody asked to
                  be told about — and it burns permission fast when used as a second email channel.
                  Collect consent separately, say what it is for, and send a fraction as often.
                </p>
                <h3>Subscription and loyalty, honestly</h3>
                <Bullets items={loyaltyBullets} />
              </article>

              {/* Chapter 08 */}
              <article className="ret-chapter" id="ch-report">
                <p className="ret-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="ret-chapter-time">4 min</span>
                </p>
                <h2>Reporting retention honestly</h2>
                <p className="ret-standfirst">
                  The channel intercepts customers who were already returning. Cohort contribution is the
                  headline; attributed revenue is not.
                </p>
                <p>
                  Retention reporting overclaims more consistently than any other discipline, because the
                  channel intercepts customers who were already coming back. A flow email sent to somebody
                  who had already decided to reorder will be credited with the order, and the platform
                  will present that as incremental revenue.
                </p>
                <h3>Attribute conservatively, on purpose</h3>
                <Bullets items={attributeBullets} />
                <Takeaway>
                  The honest headline for a retention programme is cohort contribution, not
                  channel-attributed revenue. If repeat rate by cohort is not moving, the programme is
                  redistributing credit rather than creating orders.
                </Takeaway>
                <h3>The reporting set worth building</h3>
                <div className="ret-table-block">
                  <DivTable
                    head={["View", "Question it answers", "Cadence"]}
                    rows={viewsRows}
                  />
                  <p className="ret-after-para">
                    Four views. If a retention dashboard has thirty widgets and none of these, it is
                    reporting activity.
                  </p>
                  <p className="ret-after-para">
                    Give retention changes a full purchase cycle before judging them. On a ninety-day
                    repeat gap, a flow rebuilt in January is not readable until April, and reading it in
                    February produces the wrong decision with confidence.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="ret-page section" id="ret-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="The three arguments that come up on almost every retention programme we take over."
          />
          <div className="ret-examples-grid">
            {exampleCards.map((card) => (
              <div className="ret-example-card" key={card.h3}>
                <p className="ret-example-label">{card.label}</p>
                <h3>{card.h3}</h3>
                <div className="ret-before-after">
                  <p className="ret-example-pair">
                    <strong>Before</strong>
                    <br />
                    {card.before}
                  </p>
                  <p className="ret-example-pair">
                    <strong>After</strong>
                    <br />
                    {card.after}
                  </p>
                </div>
                <p className="ret-example-outcome">{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="ret-section-footnote">
            Anonymised from programmes we run. The shapes recur; the numbers will not match yours
            exactly.
          </p>
        </div>
      </section>

      {/* Checklists */}
      <section className="ret-page section" id="ret-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="ret-checklist-grid">
            {checklistCards.map((card) => (
              <div className="ret-checklist-card" key={card.h3}>
                <div className="ret-checklist-head">
                  <span className="ret-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <div className="ret-checklist-text">
                    <h3>{card.h3}</h3>
                    <p className="ret-checklist-sub">{card.sub}</p>
                  </div>
                </div>
                <ul className="ret-checklist">
                  {card.items.map((item) => (
                    <li key={item}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="ret-section-footnote">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="ret-page section" id="ret-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="ret-frameworks">
            <div className="ret-framework-card">
              <p className="ret-framework-label">FRAMEWORK ONE</p>
              <h3>The cadence table</h3>
              <p className="ret-framework-intro">
                Tolerable frequency is set by how often somebody could plausibly buy from you, not by
                what a benchmark deck says. Find your median repeat gap in chapter two, then read across.
              </p>
              <div className="ret-table-block">
                <DivTable
                  head={["Median repeat gap", "Engaged buyers", "Everyone else"]}
                  rows={cadenceRows}
                />
                <p className="ret-fw-note">
                  Flows sit outside this table. They are triggered by behaviour and are not part of the
                  frequency budget.
                </p>
                <p className="ret-framework-close">
                  If a send cannot justify itself as new, useful, ending or segment-specific, the cadence
                  is not the problem.
                </p>
              </div>
            </div>
            <div className="ret-framework-card">
              <p className="ret-framework-label">FRAMEWORK TWO</p>
              <h3>The retention priority order</h3>
              <p className="ret-framework-intro">
                When a retention programme needs everything doing, the order matters more than the list.
                Each step assumes the one above it has cleared.
              </p>
              <Steps items={prioritySteps} ordered />
              <p className="ret-framework-close">
                Programmes that start at step seven produce a loyalty scheme on a store that delivers
                late.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key takeaways */}
      <section className="ret-page section" id="ret-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="ret-takeaways-card">
            <ol className="ret-steps">
              {takeawayItems.map((item, i) => (
                <div className="ret-step" key={item.slice(0, 24)}>
                  <p className="ret-step-num">{i + 1}</p>
                  <p className="ret-step-text">{item}</p>
                </div>
              ))}
            </ol>
          </div>
          <p className="ret-takeaways-close">
            If you want a single first action: export your orders and calculate the median gap between
            first and second purchase. Most flows are timed wrongly because nobody has.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="ret-page section" id="ret-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="ret-services-grid">
            {serviceCards.map((card) => (
              <div className="ret-service-card" key={card.title}>
                <div className="ret-service-head">
                  <span className="ret-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="ret-service-link">
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="ret-page section" id="ret-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead={
              <>
                The rest of the guide library, all published in full — plus the{" "}
                <Link href="/tools/customer-lifetime-value-calculator/">customer lifetime value</Link>{" "}
                and <Link href="/tools/ltv-calculator/">cohort LTV</Link> calculators, which do this
                guide’s arithmetic two different ways.
              </>
            }
          />
          <div className="ret-related-grid">
            {relatedCards.map((card) => (
              <div className="ret-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1792}
                  height={1344}
                  className="ret-related-img"
                />
                <div className="ret-related-body">
                  <p className="ret-related-time">{card.time}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="ret-related-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="ret-related-cta">
            <Link href="/guides/" className="ret-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="ret-page section final-cta-blue ret-cta" id="ret-cta">
        <div className="container">
          <h2>Want this run on your store rather than read about it?</h2>
          <p>
            Our retention engagements open by rebuilding cohort reporting, then the five flows, before
            anybody argues about send frequency.
          </p>
          <div className="ret-cta-btns">
            <Link href="/contact/" className="ret-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request a retention review
            </Link>
            <Link href="/email-retention-marketing/" className="ret-btn-ghost">
              How our retention work works
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
