import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Complete Guide to eCommerce Marketing | Dazzle",
  description:
    "An eight-chapter eCommerce marketing guide: unit economics, demand mapping, what each channel is for, conversion, retention, creative and measurement.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/ecommerce-marketing/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/ecommerce-marketing/",
    siteName: "Dazzle Commerce",
    title: "The Complete Guide to eCommerce Marketing | Dazzle",
    description:
      "An eight-chapter eCommerce marketing guide: unit economics, demand mapping, what each channel is for, conversion, retention, creative and measurement.",
    modifiedTime: "2026-09-18T05:59:26-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/mkg-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Complete Guide to eCommerce Marketing | Dazzle",
    description:
      "An eight-chapter eCommerce marketing guide: unit economics, demand mapping, what each channel is for, conversion, retention, creative and measurement.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/mkg-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="mkg-head">
      <p className="mkg-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="mkg-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="mkg-takeaway">
      <p className="mkg-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function ExpertView({ quote, team }: { quote: string; team: string }) {
  return (
    <div className="mkg-expert">
      <p className="mkg-expert-label">EXPERT VIEW</p>
      <p className="mkg-expert-quote">&ldquo;{quote}&rdquo;</p>
      <p className="mkg-expert-attr">
        <strong>Dazzle Commerce</strong> &middot; {team}
      </p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: ReactNode }[] }) {
  return (
    <ul className="mkg-bullets">
      {items.map((item) => (
        <li key={item.lead}>
          <strong>{item.lead}</strong>
          {item.rest}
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
    <Tag className="mkg-steps">
      {items.map((item, i) => (
        <div className="mkg-step" key={item.lead}>
          <p className="mkg-step-num">{i + 1}</p>
          <p className="mkg-step-text">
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
    <div className="mkg-table">
      <div className="mkg-trow mkg-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="mkg-trow" key={row[0]}>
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
    anchor: "#ch-constraint",
    title: "Start from the constraint, not the channel",
    desc: "Every store has one thing holding it back at any given moment. Marketing spent anywhere else is spent at a discount.",
    time: "4 min",
  },
  {
    num: "02",
    anchor: "#ch-economics",
    title: "The unit economics that decide everything",
    desc: "Four numbers decide what you can afford to spend to acquire a customer. Get them wrong and no amount of channel skill rescues the account.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-demand",
    title: "Mapping demand before choosing channels",
    desc: "Demand you can harvest and demand you have to create are different businesses. Most plans fail because they treat them as one.",
    time: "4 min",
  },
  {
    num: "04",
    anchor: "#ch-channels",
    title: "What each channel is actually for",
    desc: "Search harvests demand, paid social creates it, retention compounds it. Most budget waste is a channel being asked to do the wrong one of those three.",
    time: "6 min",
  },
  {
    num: "05",
    anchor: "#ch-conversion",
    title: "Conversion: the multiplier on every channel",
    desc: "Every point of conversion rate improves search, paid, email and marketplaces at the same time. Nothing else in marketing does that.",
    time: "4 min",
  },
  {
    num: "06",
    anchor: "#ch-retention",
    title: "Retention, where the margin actually lives",
    desc: "The second order costs almost nothing to win and is worth the same as the first. That gap is the whole argument for lifecycle work.",
    time: "5 min",
  },
  {
    num: "07",
    anchor: "#ch-creative",
    title: "Creative and content as the real lever",
    desc: "Targeting is mostly automated now. Creative is the variable you still own, and the gap between concepts is wider than the gap between audiences.",
    time: "4 min",
  },
  {
    num: "08",
    anchor: "#ch-measure",
    title: "Measuring marketing when attribution is broken",
    desc: "Platform numbers no longer add up to the bank balance. The fix is not a better tracking script; it is a reporting model that expects the gap.",
    time: "5 min",
  },
];

const summaryItems = [
  "There is one binding constraint at any moment — traffic, conversion, margin or repeat rate. Spending on the other three is expensive theatre.",
  "Contribution margin after variable costs, not revenue and not ROAS, is the number every channel decision should be measured against.",
  "Channels are not interchangeable. Search harvests existing demand, paid social creates it, retention compounds it. Confusing the three is the most common budget mistake we see.",
  "Conversion rate is a multiplier on every channel at once, which is why it is almost always cheaper than the next increment of traffic.",
  "Attribution broke and is not coming back. Incrementality testing and contribution reporting are now the honest answer, not a nice-to-have.",
];

const indexEntries = [
  { num: "01", anchor: "#ch-constraint", title: "Start from the constraint, not the channel" },
  { num: "02", anchor: "#ch-economics", title: "The unit economics that decide everything" },
  { num: "03", anchor: "#ch-demand", title: "Mapping demand before choosing channels" },
  { num: "04", anchor: "#ch-channels", title: "What each channel is actually for" },
  { num: "05", anchor: "#ch-conversion", title: "Conversion: the multiplier on every channel" },
  { num: "06", anchor: "#ch-retention", title: "Retention, where the margin actually lives" },
  { num: "07", anchor: "#ch-creative", title: "Creative and content as the real lever" },
  { num: "08", anchor: "#ch-measure", title: "Measuring marketing when attribution is broken" },
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Founders and heads of eCommerce",
    desc: "You are deciding where the next quarter of budget goes and want a way to choose that is not a benchmark deck or a vendor pitch.",
  },
  {
    icon: "fa-chart-line",
    title: "In-house marketing managers",
    desc: "You are running several channels at once and need a defensible order of work rather than a list of forty tactics.",
  },
  {
    icon: "fa-handshake",
    title: "Teams reviewing an agency",
    desc: "You want to know which questions a marketing partner should be able to answer before you sign anything.",
  },
];

const ch1Rows: [string, string, string][] = [
  [
    "Traffic",
    "Good conversion rate, healthy margin, repeat customers — simply not enough sessions",
    "Search, paid media, marketplaces, partnerships",
  ],
  [
    "Conversion",
    "Sessions arrive, add-to-cart is reasonable, checkout leaks",
    "Product pages, merchandising, checkout, trust, speed",
  ],
  [
    "Margin",
    "Revenue grows, the bank balance does not",
    "Pricing, product mix, shipping policy, discount discipline",
  ],
  [
    "Repeat rate",
    "Acquisition works, everybody buys once",
    "Lifecycle flows, product cadence, service, subscription",
  ],
];

const ch1Steps = [
  {
    lead: "Pull twelve months of sessions, conversion rate, average order value and gross margin.",
    rest: "Monthly, one sheet, no attribution modelling yet.",
  },
  {
    lead: "Compare each against a realistic benchmark for your category",
    rest: "— not a global average, which is meaningless across fashion and industrial parts.",
  },
  {
    lead: "Identify the metric furthest below where it should be.",
    rest: "That is your candidate constraint.",
  },
  {
    lead: "Test it with a thought experiment.",
    rest: "If you doubled traffic tomorrow, would the business be meaningfully better, or would you pay twice as much to lose people at the same checkout step?",
  },
];

const statCards = [
  { label: "Order value", value: "£80", note: "What the customer paid" },
  { label: "Contribution", value: "£26", note: "After goods, fees, fulfilment and returns" },
  { label: "Break-even CAC", value: "£26", note: "On the first order alone" },
  {
    label: "Break-even CAC at 1.9 orders",
    value: "£49",
    note: "Once realistic repeat behaviour is included",
  },
];

const ch2Numbers = [
  {
    lead: "Contribution margin percentage",
    rest: ", by product group rather than blended. Blended hides the products that are quietly funded by the good ones.",
  },
  {
    lead: "Break-even CAC",
    rest: " on first order and on twelve-month value. Two numbers, two different decisions.",
  },
  {
    lead: "Payback period.",
    rest: " How many months until a cohort has repaid its acquisition cost. This is a cash question, not a marketing one.",
  },
  {
    lead: "Repeat rate at 90 and 365 days.",
    rest: " The single input that most changes what you can afford to spend.",
  },
];

const ch3Rows: [string, string, string][] = [
  [
    "Branded",
    "People searching your name, returning directly",
    "Cheap to defend, dangerous to count as marketing performance",
  ],
  [
    "Category",
    "People searching the product type without a brand in mind",
    "Organic category pages, Shopping, non-branded search, marketplaces",
  ],
  [
    "Latent",
    "People who would buy but are not looking yet",
    "Paid social, creators, video, PR, partnerships",
  ],
];

const ch3Sizing = [
  {
    lead: "Start from the category terms, not the head term.",
    rest: " The head term is expensive, generic and often not how buyers actually search once they know what they want.",
  },
  {
    lead: "Read the results page, not the volume column.",
    rest: " If a query returns nine articles and one retailer, it is not a commercial query however large the number looks.",
  },
  {
    lead: "Check marketplace search alongside search engines.",
    rest: " In several categories more product discovery starts on Amazon than on Google, and that changes the plan.",
  },
  {
    lead: "Look for the phrasing gap.",
    rest: " Buyers rarely use your internal merchandising language. The distance between the two is usually a list of pages you have not built.",
  },
];

const ch4Rows: [string, string, string][] = [
  [
    "Organic search",
    "Capturing category demand repeatedly at near-zero marginal cost",
    "Speed. Nothing meaningful happens inside a quarter.",
  ],
  [
    "Shopping and paid search",
    "Harvesting in-market demand the day you switch it on",
    "Creating demand that does not already exist",
  ],
  [
    "Paid social",
    "Creating demand and introducing products people were not looking for",
    "Efficiency at the bottom of the funnel on a commodity product",
  ],
  [
    "Marketplaces",
    "Reaching buyers who start their search inside a marketplace",
    "Owning the customer relationship or the data",
  ],
  [
    "Email and SMS",
    "Turning existing customers into repeat contribution",
    "Growth. It multiplies a base; it does not create one.",
  ],
  [
    "Creators and affiliates",
    "Borrowed trust in categories where proof is the barrier",
    "Predictability and clean measurement",
  ],
];

const ch4Split: { lead: string; rest: ReactNode }[] = [
  {
    lead: "Constraint is traffic, demand exists:",
    rest: (
      <>
        {" "}
        weight to Shopping, non-branded search and the organic{" "}
        <Link href="/ecommerce-seo/">category layer</Link>. You are harvesting, and harvesting
        is cheap.
      </>
    ),
  },
  {
    lead: "Constraint is traffic, demand does not exist yet:",
    rest: " weight to paid social and creators. You are paying to be introduced, and that costs more per first order.",
  },
  {
    lead: "Constraint is conversion:",
    rest: (
      <>
        {" "}
        hold acquisition flat and move budget to{" "}
        <Link href="/conversion-rate-optimization/">conversion work</Link>. It is the only lever
        that improves every channel at once.
      </>
    ),
  },
  {
    lead: "Constraint is repeat rate:",
    rest: (
      <>
        {" "}
        hold acquisition flat and move budget to{" "}
        <Link href="/email-retention-marketing/">lifecycle</Link>. Raising repeat rate raises the
        CAC you can afford everywhere else.
      </>
    ),
  },
];

const ch4Order = [
  {
    lead: "Defend and measure what you already have.",
    rest: "Branded search, direct, existing customers. Cheap, and it establishes the baseline everything else is measured against.",
  },
  {
    lead: "Harvest existing category demand.",
    rest: "Shopping and non-branded search first, because they pay back inside weeks and tell you what actually sells.",
  },
  {
    lead: "Build the organic category layer in parallel.",
    rest: "It is slow, so it has to start early, not once paid gets expensive.",
  },
  {
    lead: "Add demand creation once conversion and retention hold.",
    rest: "Paid social into a store that does not convert is a subsidy for your competitors’ remarketing.",
  },
  {
    lead: "Open a second channel — marketplace or market — only when the first is stable.",
    rest: "Operational load arrives immediately; the revenue does not.",
  },
];

const ch5Leaks = [
  {
    lead: "Category and collection pages.",
    rest: " Most stores optimise product pages and leave the page that decides which product gets seen almost empty.",
  },
  {
    lead: "The product page itself.",
    rest: " Imagery, specification completeness, delivery clarity and returns — in roughly that order of impact.",
  },
  {
    lead: "Checkout.",
    rest: " Unexpected shipping cost remains the single most cited reason for abandonment, and it is a policy decision, not a design one.",
  },
  {
    lead: "Speed on the templates that carry revenue.",
    rest: " Measured on a mid-range phone on a real network, not on a laptop in an office.",
  },
];

const ch5Testing = [
  {
    lead: "Size the test before you run it.",
    rest: " If the sample you can gather in a month cannot detect the effect you care about, the result will be noise whatever the tool says.",
  },
  {
    lead: "Test changes large enough to matter.",
    rest: " Button colour does not move a business. Merchandising logic, delivery messaging and page structure do.",
  },
  {
    lead: "Stop reading a test early.",
    rest: " Peeking at a running test and stopping when it looks good is the most common way teams convince themselves of a lift that is not there.",
  },
  {
    lead: "Keep a log of every test, including losers.",
    rest: " Losing tests are the cheapest information in the account and the first thing lost at handover.",
  },
];

const ch6Rows: [string, string, string][] = [
  [
    "Welcome",
    "Establish who you are before the first purchase decision",
    "One email with a discount, then silence",
  ],
  [
    "Abandoned cart and browse",
    "Recover intent that already existed",
    "Three identical reminders; no attempt to answer the objection",
  ],
  [
    "Post-purchase",
    "Reduce anxiety, set up the second order",
    "Transactional only, then straight back to campaigns",
  ],
  [
    "Replenishment",
    "Arrive when the product is running out",
    "Sent on a calendar rather than on consumption",
  ],
  [
    "Winback",
    "Recover lapsing customers before they are gone",
    "Triggered far too late, usually at twelve months",
  ],
];

const ch6Measuring = [
  {
    lead: "Report by cohort, not in aggregate.",
    rest: " Aggregate repeat rate rises simply because the customer base ages. Cohorts tell you whether anything changed.",
  },
  {
    lead: "Do not use open rate as a success metric.",
    rest: " Mail privacy protection inflates it to the point of meaninglessness. Use clicks, orders and contribution.",
  },
  {
    lead: "Attribute flow revenue conservatively.",
    rest: " A customer who would have returned anyway should not be counted as recovered by the email that arrived first.",
  },
  {
    lead: "Watch list health, not list size.",
    rest: " A large list with falling engagement is a deliverability problem being stored up.",
  },
];

const ch7Rows: [string, string, string][] = [
  [
    "Problem and agitation",
    "Here is the thing that annoys you and why it happens",
    "The product solves a specific, nameable irritation",
  ],
  [
    "Demonstration",
    "Watch it work, unedited",
    "The benefit is visible in under five seconds",
  ],
  [
    "Comparison",
    "Against the obvious alternative, honestly",
    "You genuinely win on a dimension buyers care about",
  ],
  [
    "Proof",
    "Other people like you bought it and stayed",
    "Trust is the barrier rather than awareness",
  ],
  [
    "Objection",
    "The reason you are hesitating, answered directly",
    "Price, fit, delivery or returns is the blocker",
  ],
];

const ch7Ideas = [
  {
    lead: "Reviews and support tickets.",
    rest: " The phrasing customers use when they are not being marketed to is the highest-converting copy you will find.",
  },
  {
    lead: "Pre-purchase questions.",
    rest: " Every repeated question is an objection that belongs in an ad and on the product page.",
  },
  {
    lead: "Returns reasons.",
    rest: " They tell you which expectation the current creative is setting wrongly.",
  },
  {
    lead: "The competitor set.",
    rest: " Not to copy, but to find the argument nobody in the category is making.",
  },
];

const ch8Rows: [string, string, string][] = [
  [
    "Platform reporting",
    "Is this campaign working relative to last week?",
    "Daily, for optimisation only",
  ],
  [
    "Blended and contribution reporting",
    "Did the business get better, after all costs?",
    "Weekly and monthly",
  ],
  [
    "Incrementality testing",
    "Would this revenue have happened anyway?",
    "Quarterly, per channel",
  ],
];

const ch8Reporting = [
  {
    lead: "Blended CAC and blended contribution",
    rest: " at the top. Total marketing cost, total new customers, total contribution. Nothing to argue with.",
  },
  {
    lead: "New versus returning customer revenue,",
    rest: " separated. Growth is the first number; the second is the base being harvested.",
  },
  {
    lead: "Non-branded organic landings by template.",
    rest: " The honest measure of whether the organic layer is compounding.",
  },
  {
    lead: "Cohort contribution by acquisition month.",
    rest: " The only view that shows whether the customers you bought this quarter were worth it.",
  },
];

const exampleCards: { label: string; h3: string; before: string; after: string; outcome: string }[] = [
  {
    label: "BUDGET ALLOCATION",
    h3: "Scaling paid into a conversion problem",
    before: "Paid social budget raised 60% while site conversion sat at 1.1% on mobile",
    after: "Budget held flat for one quarter; product template and delivery messaging rebuilt first",
    outcome:
      "The extra spend was buying sessions into a template that lost them. Fixing the multiplier first made the same budget produce more orders, and made the eventual increase defensible.",
  },
  {
    label: "REPORTING",
    h3: "Counting branded search as growth",
    before: "Blended ROAS reported at 4.2x, with branded search inside it",
    after: "Branded separated; non-branded acquisition reported against contribution",
    outcome:
      "Branded search harvests demand other channels created. Leaving it in makes acquisition look efficient and hides whether the business is actually reaching new people.",
  },
  {
    label: "CHANNEL CHOICE",
    h3: "Opening a marketplace to fix a margin problem",
    before: "Marketplace launch planned to add volume on a 22% contribution product",
    after: "Launch deferred; pricing, shipping thresholds and product mix corrected first",
    outcome:
      "A marketplace adds referral fees to a product that could not already fund its own acquisition. More volume at negative contribution is a faster route to the same problem.",
  },
];

const checklistCards: { icon: string; h3: string; sub: string; items: string[] }[] = [
  {
    icon: "fa-compass",
    h3: "Before you plan",
    sub: "Half a day, once a year and after any major change.",
    items: [
      "Binding constraint named in one sentence, with the number behind it",
      "Contribution margin calculated per product group, not blended",
      "Break-even CAC written down for first order and twelve months",
      "Repeat rate at 90 and 365 days known",
      "Branded and non-branded demand separated in reporting",
      "Category demand sized on search and on marketplaces",
    ],
  },
  {
    icon: "fa-list-check",
    h3: "Every quarter",
    sub: "Ninety minutes with the numbers in front of you.",
    items: [
      "Budget split re-tested against the current constraint, not last year’s",
      "Blended CAC and blended contribution reviewed against target",
      "New versus returning revenue reported separately",
      "One incrementality test planned or read",
      "Creative concept list refreshed from reviews and support tickets",
      "Lifecycle flows checked for silent failures and stale content",
    ],
  },
  {
    icon: "fa-triangle-exclamation",
    h3: "Before adding a channel",
    sub: "Fifteen minutes that regularly saves a quarter.",
    items: [
      "The job this channel does is named, and no existing channel does it better",
      "Break-even CAC on this channel is affordable at current contribution",
      "The store converts well enough for the traffic not to be wasted",
      "Operational load of the channel is understood and staffed",
      "A stop rule is agreed before launch, not after",
      "Measurement is in place before the first pound is spent",
    ],
  },
];

const frameworkOneRows: [string, string, string][] = [
  ["£15", "1.2", "£18"],
  ["£26", "1.9", "£49"],
  ["£40", "1.4", "£56"],
  ["£65", "2.6", "£169"],
];

const frameworkTwoSteps = [
  {
    lead: "Measurement integrity.",
    rest: "Branded separated, contribution reportable, platform numbers reconciled to the accounts. Without this, nothing below can be judged.",
  },
  {
    lead: "Unit economics.",
    rest: "Contribution and break-even CAC per product group. This sets what is affordable everywhere else.",
  },
  {
    lead: "Conversion.",
    rest: "The multiplier on every channel at once, and almost always cheaper than the next increment of traffic.",
  },
  {
    lead: "Retention.",
    rest: "Raises the CAC you can afford, which changes which acquisition channels are viable.",
  },
  {
    lead: "Harvest existing demand.",
    rest: "Shopping, non-branded search, and the organic category layer started in parallel.",
  },
  {
    lead: "Create new demand.",
    rest: "Paid social, creators and video, once the four steps above hold.",
  },
];

const takeawayItems = [
  "Name the binding constraint before choosing a channel. Traffic, conversion, margin and repeat rate are four different businesses to fix.",
  "Contribution margin, not revenue and not ROAS, is the number every channel decision should be measured against.",
  "Separate branded from non-branded demand or you will mistake harvesting for growth for as long as the reports last.",
  "Search harvests demand, paid social creates it, lifecycle compounds it. Asking a channel to do the wrong job is the most common budget error.",
  "Conversion rate is the only lever that improves every channel at once, which usually makes it cheaper than the next increment of traffic.",
  "Raising repeat rate raises the CAC you can afford everywhere, so retention work often unlocks acquisition that looked unaffordable.",
  "Creative is the variable you still control. Test concepts, not colour variations, and take the concepts from customers rather than from competitors.",
  "Expect platform numbers and bank numbers to disagree. Blended contribution and incrementality testing are the honest answer.",
];

const serviceCards = [
  {
    icon: "fa-bullseye",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    desc: "Full-funnel growth run as one plan across search, paid, creative and retention, measured on contribution.",
  },
  {
    icon: "fa-flask",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    desc: "The multiplier from chapter five, run as a sized testing programme rather than a list of opinions.",
  },
  {
    icon: "fa-envelope-open-text",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    desc: "The five flows from chapter six, built, segmented and measured by cohort contribution.",
  },
];

const relatedCards = [
  {
    img: "/images/gdx-grw.webp",
    alt: "Laptop showing performance graphs beside stacked cardboard boxes in a small eCommerce office",
    time: "Complete guide · 37 min",
    title: "eCommerce Growth Guide",
    href: "/guides/ecommerce-growth/",
    desc: "The business the channels sit inside: the growth equation, stages, cash and the operating cadence.",
    w: 1792,
    h: 1344,
  },
  {
    img: "/images/ecs-hero.webp",
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    time: "Complete guide · 38 min",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    desc: "The long version of the organic half of chapter four.",
    w: 1792,
    h: 1120,
  },
  {
    img: "/images/epp-hero.webp",
    alt: "Marketer reviewing an eCommerce paid advertising performance dashboard on a laptop",
    time: "Complete guide · 38 min",
    title: "eCommerce PPC & Paid Advertising Guide",
    href: "/guides/ecommerce-ppc/",
    desc: "The long version of the paid half: profit targets, account structure, feeds and incrementality.",
    w: 1792,
    h: 1008,
  },
];

export default function EcommerceMarketingGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="mkg-page mkg-hero" id="mkg-hero">
        <div className="container">
          <nav className="mkg-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>eCommerce Marketing</span>
          </nav>
          <div className="mkg-pills">
            <Link href="/guides/" className="mkg-pill">
              Complete guide
            </Link>
            <Link href="/ecommerce-marketing/" className="mkg-pill">
              eCommerce Marketing
            </Link>
          </div>
          <h1>The Complete Guide to eCommerce Marketing</h1>
          <p className="mkg-hero-intro">
            Most advice on how to market an eCommerce business is a list of channels. This guide
            is the other thing: how to work out which constraint is actually holding your store
            back, what each channel is genuinely for, and how to tell whether any of it worked
            once attribution stopped being reliable.
          </p>
          <div className="mkg-meta">
            <div className="mkg-meta-item">
              <p className="mkg-meta-label">CHAPTERS</p>
              <p className="mkg-meta-value">8 chapters</p>
            </div>
            <div className="mkg-meta-item">
              <p className="mkg-meta-label">READING TIME</p>
              <p className="mkg-meta-value">37 min read</p>
            </div>
            <div className="mkg-meta-item">
              <p className="mkg-meta-label">LAST UPDATED</p>
              <p className="mkg-meta-value">18 September 2026</p>
            </div>
            <div className="mkg-meta-item">
              <p className="mkg-meta-label">LEVEL</p>
              <p className="mkg-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="mkg-hero-btns">
            <Link href="#ch-constraint" className="mkg-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#mkg-checklists" className="mkg-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="mkg-hero-img">
            <Image
              src="/images/mkg-hero.webp"
              alt="eCommerce marketing team reviewing channel performance charts in a planning meeting"
              width={1792}
              height={1120}
              priority
            />
            <p className="mkg-hero-cap">
              Almost every marketing decision in this guide is made before a single campaign is
              built.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="mkg-page section" id="mkg-summary">
        <div className="container">
          <div className="mkg-summary-card">
            <p className="mkg-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>What this guide argues, in five points</h2>
            <p className="mkg-summary-intro">
              eCommerce marketing is not a channel problem. It is a constraint problem wearing a
              channel costume. Stores that grow reliably are not the ones running the most
              channels; they are the ones that identified the single thing limiting them, fixed it,
              and only then spent money on top of a machine that converts and retains. That
              ordering is the whole eCommerce marketing strategy argument in one paragraph.
            </p>
            <ul className="mkg-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mkg-summary-close">
              The eight chapters below are the detail behind those five points, in the order we
              work through them when we take over an account.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="mkg-page section" id="mkg-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part of this eCommerce marketing guide."
          />
          <div className="mkg-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="mkg-contents-card" key={entry.num}>
                <div className="mkg-contents-row">
                  <p className="mkg-contents-num">{entry.num}</p>
                  <div className="mkg-contents-text">
                    <h3>
                      <Link href={entry.anchor}>{entry.title}</Link>
                    </h3>
                    <p className="mkg-contents-desc">{entry.desc}</p>
                    <p className="mkg-contents-time">{entry.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="mkg-page section" id="mkg-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for the people who carry the number, whether or not they build the campaigns themselves."
          />
          <div className="mkg-audience-grid">
            {audienceCards.map((card) => (
              <div className="mkg-audience-card" key={card.title}>
                <div className="mkg-audience-head">
                  <span className="mkg-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="mkg-not-for">
            <p className="mkg-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a list of growth hacks. There is not one here. Everything in
              this guide assumes you would rather have a smaller number of decisions you can
              defend than a longer list of tactics you cannot.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="mkg-page section" id="mkg-chapters">
        <div className="container">
          <div className="mkg-chapters-row">
            <div className="mkg-index">
              <div className="mkg-index-card">
                <p className="mkg-index-label">CHAPTERS</p>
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
            <div className="mkg-chapters-col">
              {/* Chapter 01 */}
              <article className="mkg-chapter" id="ch-constraint">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="mkg-chapter-time">4 min</span>
                </p>
                <h2>Build the eCommerce marketing strategy from the constraint, not the channel</h2>
                <p className="mkg-standfirst">
                  Every store has one thing holding it back at any given moment. Marketing spent
                  anywhere else is spent at a discount.
                </p>
                <p>
                  The question that opens almost every engagement is some version of &ldquo;should
                  we be doing more paid social?&rdquo; It is the wrong question, because it
                  assumes the constraint is traffic. Four things can limit an eCommerce business,
                  and only one of them is binding at a time in any useful sense.
                </p>
                <div className="mkg-table-block">
                  <DivTable
                    head={["Constraint", "What it looks like", "What actually fixes it"]}
                    rows={ch1Rows}
                  />
                </div>
                <p>
                  If you cannot name which row you are in, that is the first piece of work — not
                  the campaign build.
                </p>
                <Takeaway>
                  Marketing that ignores the constraint still produces activity, reports and
                  invoices. It does not produce growth, because the bottleneck never moved.
                </Takeaway>
                <h3>How to name the constraint in an afternoon</h3>
                <Steps items={ch1Steps} ordered />
                <p>
                  The answer to step four decides where the next quarter of budget goes. If
                  doubling traffic does not obviously double the outcome, traffic is not your
                  constraint, and buying more of it is the most expensive way to find that out.
                </p>
                <p>
                  Our twelve-point growth assessment is the long version of this chapter, with a
                  threshold attached to each check.
                </p>
                <div className="mkg-link-wrap">
                  <Link href="/ecommerce-growth-assessment/" className="mkg-btn-outline">
                    Run the growth assessment
                  </Link>
                </div>
              </article>

              {/* Chapter 02 */}
              <article className="mkg-chapter" id="ch-economics">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="mkg-chapter-time">5 min</span>
                </p>
                <h2>The unit economics that decide everything</h2>
                <p className="mkg-standfirst">
                  Four numbers decide what you can afford to spend to acquire a customer. Get them
                  wrong and no amount of channel skill rescues the account.
                </p>
                <p>
                  Marketing decisions are affordability decisions. Until you know what a customer
                  is worth and what one costs, every channel conversation is an argument about
                  opinions. The arithmetic is not complicated, but almost nobody does it at the
                  level that matters, which is contribution rather than revenue.
                </p>
                <h3>Contribution, not revenue</h3>
                <p>
                  Revenue pays for nothing. Contribution margin — what is left after cost of
                  goods, payment fees, pick, pack and shipping, and returns — is the pool that has
                  to cover marketing, overheads and profit. A channel returning 4x on revenue can
                  still lose money on a 22% contribution product.
                </p>
                <div className="mkg-stat-grid">
                  {statCards.map((card) => (
                    <div className="mkg-stat-card" key={card.label}>
                      <h4>{card.label}</h4>
                      <p className="mkg-stat-value">{card.value}</p>
                      <p className="mkg-stat-note">{card.note}</p>
                    </div>
                  ))}
                </div>
                <p className="mkg-after-para">
                  A worked example on a typical 33% contribution product. The second number is the
                  one that decides whether a channel is affordable.
                </p>
                <Takeaway>
                  The gap between £26 and £49 is the entire argument for investing in retention
                  before scaling acquisition. Repeat rate does not just add revenue — it raises the
                  price you can afford to pay for every new customer.
                </Takeaway>
                <h3>The four numbers to hold</h3>
                <Bullets items={ch2Numbers} />
                <p>
                  Hold those four and channel arguments get short. A campaign either clears
                  break-even CAC on the cohort horizon you can finance, or it does not. Everything
                  else — the platform, the creative format, the agency&rsquo;s dashboard — is
                  downstream of that test.
                </p>
                <ExpertView
                  quote="The most common thing we find in a new account is not a bad campaign. It is a profitable-looking account selling a product mix that cannot support the CAC it is paying, with nobody having written the contribution number down."
                  team="Growth strategy team"
                />
              </article>

              {/* Chapter 03 */}
              <article className="mkg-chapter" id="ch-demand">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="mkg-chapter-time">4 min</span>
                </p>
                <h2>Mapping demand before choosing channels</h2>
                <p className="mkg-standfirst">
                  Demand you can harvest and demand you have to create are different businesses.
                  Most plans fail because they treat them as one.
                </p>
                <p>
                  Before choosing channels, find out how much demand already exists for what you
                  sell and how people phrase it. Existing demand is cheaper to capture than new
                  demand is to create, and the split between the two decides your whole channel
                  mix.
                </p>
                <div className="mkg-chapter-img">
                  <Image
                    src="/images/mkg-channels.webp"
                    alt="Smartphone and laptop showing two online storefronts side by side, representing an eCommerce channel mix"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="mkg-chapter-cap">
                    Category demand rarely arrives on one surface. Map it before deciding where to
                    spend.
                  </p>
                </div>
                <h3>Three buckets, three different jobs</h3>
                <div className="mkg-table-block">
                  <DivTable
                    head={["Demand type", "How it shows up", "What captures it"]}
                    rows={ch3Rows}
                  />
                </div>
                <p>
                  Most reporting merges the first two, which makes every channel look better than
                  it is and hides whether you are actually growing.
                </p>
                <Takeaway>
                  If you cannot separate branded from non-branded in your reporting, you cannot
                  tell growth from harvesting. That separation is worth more than most new
                  campaigns.
                </Takeaway>
                <h3>Sizing category demand honestly</h3>
                <Bullets items={ch3Sizing} />
                <p>
                  The output of this chapter is not a keyword list. It is a one-page statement of
                  how much of your addressable demand is already being searched for, how much has
                  to be created, and which surfaces it lives on. Everything in the next chapter
                  follows from it.
                </p>
              </article>

              {/* Chapter 04 */}
              <article className="mkg-chapter" id="ch-channels">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="mkg-chapter-time">6 min</span>
                </p>
                <h2>What each channel is actually for</h2>
                <p className="mkg-standfirst">
                  Search harvests demand, paid social creates it, retention compounds it. Most
                  budget waste is a channel being asked to do the wrong one of those three, which
                  is why eCommerce marketing channels should be chosen by job rather than by
                  fashion.
                </p>
                <p>
                  Channels are not interchangeable buckets you pour budget into. Each one does a
                  specific job, and the most expensive mistakes in eCommerce marketing come from
                  asking a channel to do a job it is structurally bad at.
                </p>
                <div className="mkg-table-block">
                  <DivTable
                    head={["Channel", "The job it is genuinely good at", "What it is bad at"]}
                    rows={ch4Rows}
                  />
                </div>
                <p>
                  Run this table against your current budget split. The mismatches are usually
                  obvious within a minute.
                </p>
                <h3>A defensible starting split</h3>
                <p>
                  There is no correct budget split, but there is a defensible starting point, and
                  it comes from the constraint you named in chapter one rather than from a
                  benchmark deck.
                </p>
                <Bullets items={ch4Split} />
                <Takeaway>
                  Do not run a channel because a competitor does. Run it because you have named
                  the job you need done and it is the channel that does that job best at your
                  margin.
                </Takeaway>
                <h3>The order channels should be added</h3>
                <Steps items={ch4Order} ordered />
                <p>
                  Teams that skip steps one and two and open with paid social usually produce a
                  quarter of impressive-looking activity, a CAC nobody can defend, and no durable
                  asset at the end of it. Teams that run the order above are slower for a quarter
                  and considerably harder to compete with afterwards.
                </p>
              </article>

              {/* Chapter 05 */}
              <article className="mkg-chapter" id="ch-conversion">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="mkg-chapter-time">4 min</span>
                </p>
                <h2>Conversion: the multiplier on every channel</h2>
                <p className="mkg-standfirst">
                  Every point of conversion rate improves search, paid, email and marketplaces at
                  the same time. Nothing else in marketing does that.
                </p>
                <p>
                  Conversion rate is the only number that improves every channel simultaneously. A
                  move from 1.8% to 2.2% is a 22% increase in orders across search, paid, email
                  and marketplaces at once, with no increase in media spend. That is why it
                  usually beats the next increment of traffic on cost per additional order.
                </p>
                <h3>Where the leaks actually are</h3>
                <Bullets items={ch5Leaks} />
                <Takeaway>
                  Before buying more traffic, work out what a 10% relative lift in conversion rate
                  would be worth at your current volume. On most stores it is larger than the
                  media budget being argued over.
                </Takeaway>
                <h3>Testing without fooling yourself</h3>
                <p>
                  Most eCommerce stores do not have the traffic to run a clean A/B test on
                  anything except the highest-volume templates. That is not an argument against
                  testing; it is an argument for testing fewer, larger things and being honest
                  about what a result means.
                </p>
                <Bullets items={ch5Testing} />
                <p>
                  Our CRO testing template carries the sizing maths and the significance
                  calculation, so a verdict is arithmetic rather than opinion.
                </p>
                <div className="mkg-link-wrap">
                  <Link
                    href="/resources/templates/cro-testing-template/"
                    className="mkg-btn-outline"
                  >
                    Open the CRO testing template
                  </Link>
                </div>
              </article>

              {/* Chapter 06 */}
              <article className="mkg-chapter" id="ch-retention">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="mkg-chapter-time">5 min</span>
                </p>
                <h2>Retention, where the margin actually lives</h2>
                <p className="mkg-standfirst">
                  The second order costs almost nothing to win and is worth the same as the first.
                  That gap is the whole argument for lifecycle work.
                </p>
                <p>
                  Acquisition buys a first order. Retention decides whether that order was worth
                  buying. On most stores the difference between a marketing plan that works and
                  one that quietly loses money is the second, third and fourth purchase — and
                  those are won with product cadence, service and a small number of well-built
                  flows, not with more sends.
                </p>
                <h3>The flows that carry the revenue</h3>
                <div className="mkg-table-block">
                  <DivTable
                    head={["Flow", "What it is for", "Common mistake"]}
                    rows={ch6Rows}
                  />
                </div>
                <p>
                  Five flows, built properly, out-earn a year of campaign sends on almost every
                  store we have taken over.
                </p>
                <Takeaway>
                  Raising repeat rate does not just add revenue. It raises the CAC you can afford
                  in every acquisition channel, which is why retention work often unlocks paid
                  media that previously looked unaffordable.
                </Takeaway>
                <h3>Measuring retention without lying to yourself</h3>
                <Bullets items={ch6Measuring} />
                <p>
                  Retention is also where category structure matters. A store selling a two-year
                  replacement cycle cannot be run on the same cadence as one selling a consumable,
                  and applying consumable tactics to durables produces unsubscribes rather than
                  orders.
                </p>
              </article>

              {/* Chapter 07 */}
              <article className="mkg-chapter" id="ch-creative">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="mkg-chapter-time">4 min</span>
                </p>
                <h2>Creative, content and eCommerce content marketing examples worth copying</h2>
                <p className="mkg-standfirst">
                  Targeting is mostly automated now. Creative is the variable you still own, and
                  the gap between concepts is wider than the gap between audiences — the
                  eCommerce content marketing examples in this chapter are chosen to show that gap
                  rather than to look impressive.
                </p>
                <p>
                  Once targeting became largely automated, creative became the main variable a
                  marketer still controls. On most paid social accounts the difference between the
                  best and worst performing concept is larger than the difference between any two
                  targeting strategies, and it is the only lever that has not been taken away by
                  the platform.
                </p>
                <div className="mkg-chapter-img">
                  <Image
                    src="/images/mkg-creative.webp"
                    alt="Marketer filming a short product video on a smartphone gimbal for paid social creative"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="mkg-chapter-cap">
                    Volume matters, but concept variety matters more. Ten versions of one idea is
                    one test, not ten.
                  </p>
                </div>
                <h3>Concepts, not variations</h3>
                <p>
                  Producing forty assets that all say the same thing in different fonts is not
                  creative testing. A concept is a distinct argument for why somebody should buy —
                  a problem, a comparison, a demonstration, a proof, an objection answered. Each
                  concept deserves a handful of executions; each execution without a concept behind
                  it is decoration.
                </p>
                <div className="mkg-table-block">
                  <DivTable
                    head={["Concept type", "What it argues", "Works best when"]}
                    rows={ch7Rows}
                  />
                </div>
                <p>
                  Five concepts tested properly beats fifty variations of one. Rotate concepts,
                  not colours.
                </p>
                <Takeaway>
                  Creative is a research output before it is a production output. The
                  best-performing ad on most accounts is a customer&rsquo;s own sentence, lightly
                  filmed.
                </Takeaway>
                <h3>Where the ideas come from</h3>
                <Bullets items={ch7Ideas} />
              </article>

              {/* Chapter 08 */}
              <article className="mkg-chapter" id="ch-measure">
                <p className="mkg-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="mkg-chapter-time">5 min</span>
                </p>
                <h2>Measuring marketing when attribution is broken</h2>
                <p className="mkg-standfirst">
                  Platform numbers no longer add up to the bank balance. The fix is not a better
                  tracking script; it is a reporting model that expects the gap.
                </p>
                <p>
                  Last-click attribution was always a simplification. Consent banners, tracking
                  prevention, in-app browsers and the shift of discovery onto surfaces that do not
                  pass a referrer turned that simplification into a distortion. Pretending
                  otherwise produces confident reports and bad decisions.
                </p>
                <div className="mkg-chapter-img">
                  <Image
                    src="/images/mkg-measure.webp"
                    alt="Laptop showing marketing performance graphs beside printed channel reports"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="mkg-chapter-cap">
                    Platform-reported numbers and the numbers in the accounts stopped agreeing some
                    time ago. Plan for the gap.
                  </p>
                </div>
                <h3>Three layers that work together</h3>
                <div className="mkg-table-block">
                  <DivTable
                    head={["Layer", "Question it answers", "Cadence"]}
                    rows={ch8Rows}
                  />
                </div>
                <p>
                  The mistake is using layer one to answer layer two questions. Platform reporting
                  is a steering wheel, not a scoreboard.
                </p>
                <Takeaway>
                  If the sum of platform-reported revenue exceeds the revenue in your accounts, you
                  are double-counting. That is not a reporting nuisance; it is the reason budgets
                  get approved for channels that are not earning them.
                </Takeaway>
                <h3>The reporting set worth building</h3>
                <Bullets items={ch8Reporting} />
                <ExpertView
                  quote="We ask two questions of every marketing report. Does the sum of the channels equal the money in the bank, and does the report say what we should stop doing. Most reports fail both."
                  team="Analytics team"
                />
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="mkg-page section" id="mkg-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="The three arguments that come up on almost every account we take over, and how they resolve."
          />
          <div className="mkg-examples-grid">
            {exampleCards.map((card) => (
              <div className="mkg-example-card" key={card.h3}>
                <p className="mkg-example-label">{card.label}</p>
                <h3>{card.h3}</h3>
                <div className="mkg-before-after">
                  <p className="mkg-example-pair">
                    <strong>Before</strong>
                    <br />
                    {card.before}
                  </p>
                  <p className="mkg-example-pair">
                    <strong>After</strong>
                    <br />
                    {card.after}
                  </p>
                </div>
                <p className="mkg-example-outcome">{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="mkg-section-footnote">
            Anonymised from accounts we manage. The shapes recur; the numbers will not match yours
            exactly.
          </p>
        </div>
      </section>

      {/* Checklists */}
      <section className="mkg-page section" id="mkg-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="mkg-checklist-grid">
            {checklistCards.map((card) => (
              <div className="mkg-checklist-card" key={card.h3}>
                <div className="mkg-checklist-head">
                  <span className="mkg-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <div className="mkg-checklist-text">
                    <h3>{card.h3}</h3>
                    <p className="mkg-checklist-sub">{card.sub}</p>
                  </div>
                </div>
                <ul className="mkg-checklist">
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
          <p className="mkg-section-footnote">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="mkg-page section" id="mkg-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="mkg-frameworks">
            <div className="mkg-framework-card">
              <p className="mkg-framework-label">FRAMEWORK ONE</p>
              <h3>The channel affordability test</h3>
              <p className="mkg-framework-intro">
                Before a channel is debated on strategy, it should pass arithmetic. Take
                contribution per order, decide the cohort horizon you can finance, and compare the
                channel&rsquo;s realistic cost per new customer against it. Most arguments end
                here.
              </p>
              <div className="mkg-table-block">
                <DivTable
                  head={["Contribution per order", "Orders per customer, year one", "Affordable CAC"]}
                  rows={frameworkOneRows}
                />
                <p className="mkg-fw-note">
                  Affordable CAC here is break-even, not target. Decide separately what margin you
                  want left over, and finance the payback period.
                </p>
                <p className="mkg-framework-close">
                  If a channel cannot reach the right-hand column at realistic volume, no amount
                  of optimisation will rescue it.
                </p>
              </div>
            </div>
            <div className="mkg-framework-card">
              <p className="mkg-framework-label">FRAMEWORK TWO</p>
              <h3>The marketing priority order</h3>
              <p className="mkg-framework-intro">
                When everything needs doing, the order matters more than the list. Each step
                assumes the one above has cleared, because work at step five is wasted while step
                one is wrong.
              </p>
              <Steps items={frameworkTwoSteps} ordered />
              <p className="mkg-framework-close">
                New sales channels and new markets sit outside this order. Settle the six steps on
                your primary channel before adding a second.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key takeaways */}
      <section className="mkg-page section" id="mkg-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="mkg-takeaways-card">
            <ol className="mkg-steps">
              {takeawayItems.map((item, i) => (
                <div className="mkg-step" key={item.slice(0, 24)}>
                  <p className="mkg-step-num">{i + 1}</p>
                  <p className="mkg-step-text">{item}</p>
                </div>
              ))}
            </ol>
          </div>
          <p className="mkg-takeaways-close">
            If you want a single first action: calculate contribution per order on your top product
            group and compare it to what you currently pay for a new customer.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="mkg-page section" id="mkg-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="mkg-services-grid">
            {serviceCards.map((card) => (
              <div className="mkg-service-card" key={card.title}>
                <div className="mkg-service-head">
                  <span className="mkg-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="mkg-service-link">
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="mkg-page section" id="mkg-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead="The rest of the guide library, all published in full."
          />
          <div className="mkg-related-grid">
            {relatedCards.map((card) => (
              <div className="mkg-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.w}
                  height={card.h}
                  className="mkg-related-img"
                  loading="lazy"
                />
                <div className="mkg-related-body">
                  <p className="mkg-related-time">{card.time}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="mkg-related-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mkg-related-cta">
            <Link href="/guides/" className="mkg-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mkg-page section final-cta-blue mkg-cta" id="mkg-cta">
        <div className="container">
          <h2>Want this run on your store rather than read about it?</h2>
          <p>
            Our marketing engagements open by naming the binding constraint and modelling
            contribution by channel before we touch a single campaign.
          </p>
          <div className="mkg-cta-btns">
            <Link href="/contact/" className="mkg-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request a marketing review
            </Link>
            <Link href="/ecommerce-marketing/" className="mkg-btn-ghost">
              How our marketing works
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
