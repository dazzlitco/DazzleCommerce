import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "eCommerce PPC & Paid Advertising Guide | Dazzle",
  description:
    "An eight-chapter eCommerce PPC guide: profit maths, account structure, Shopping feeds, paid search, paid social, retail media, budget pacing and measurement.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/ecommerce-ppc/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/ecommerce-ppc/",
    siteName: "Dazzle Commerce",
    title: "eCommerce PPC & Paid Advertising Guide | Dazzle",
    description:
      "An eight-chapter eCommerce PPC guide: profit maths, account structure, Shopping feeds, paid search, paid social, retail media, budget pacing and measurement.",
    modifiedTime: "2026-09-18T06:10:13-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/epp-hero.jpg",
        width: 1600,
        height: 901,
        alt: "Marketer reviewing an eCommerce paid advertising performance dashboard on a laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce PPC & Paid Advertising Guide | Dazzle",
    description:
      "An eight-chapter eCommerce PPC guide: profit maths, account structure, Shopping feeds, paid search, paid social, retail media, budget pacing and measurement.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/epp-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="ppg-head">
      <p className="ppg-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="ppg-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="ppg-takeaway">
      <p className="ppg-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="ppg-bullets">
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
    <Tag className="ppg-steps">
      {items.map((item, i) => (
        <div className="ppg-step" key={item.lead}>
          <p className="ppg-step-num">{i + 1}</p>
          <p className="ppg-step-text">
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
    <div className="ppg-table">
      <div className="ppg-trow ppg-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="ppg-trow" key={row[0]}>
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
    anchor: "#ch-profit",
    title: "Start with the profit maths, not the platform",
    desc: "Break-even ROAS falls out of contribution margin. Until it is written down, every target in the account is somebody’s preference.",
    time: "4 min",
  },
  {
    num: "02",
    anchor: "#ch-structure",
    title: "Account architecture that survives automation",
    desc: "Automation optimises inside your boundaries. Structure is now a strategic decision, not an admin one.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-feed",
    title: "Shopping, and the feed that decides it",
    desc: "There are no keywords in Shopping. The product data is the targeting, and most catalogues are missing the fields that matter.",
    time: "6 min",
  },
  {
    num: "04",
    anchor: "#ch-search",
    title: "Paid search beyond Shopping",
    desc: "Shopping usually wins the product query. Text ads earn their place on the questions a product listing cannot answer.",
    time: "4 min",
  },
  {
    num: "05",
    anchor: "#ch-social",
    title: "Paid social and demand creation",
    desc: "Search harvests demand. Paid social creates it. Holding both to one ROAS target strangles the second.",
    time: "5 min",
  },
  {
    num: "06",
    anchor: "#ch-retail",
    title: "Retail media and marketplace ads",
    desc: "On a marketplace the listing is the landing page, paid sales feed organic rank, and the fees change your break-even.",
    time: "4 min",
  },
  {
    num: "07",
    anchor: "#ch-budget",
    title: "Bidding, budget and pacing",
    desc: "Bidding is automated. Budget is not, and an account without a written pacing model underspends and then panics.",
    time: "5 min",
  },
  {
    num: "08",
    anchor: "#ch-measure",
    title: "Measuring paid media on profit",
    desc: "Every platform claims the same order. Blended contribution and periodic incrementality tests are the only honest scoreboard.",
    time: "5 min",
  },
];

const summaryItems = [
  "Break-even ROAS comes out of your contribution margin. Until that number is written down, every target in the account is somebody’s preference.",
  "For a store, the product feed is the campaign. Shopping performance is decided by catalogue data far more than by bids or budgets.",
  "Structure the account by margin and by intent, not by the platform’s recommended setup. Automation optimises inside the boundaries you draw.",
  "Creative is the main remaining lever on paid social. Concepts, not colour variations, and taken from customers rather than competitors.",
  "Platform-reported ROAS double counts. Blended contribution and periodic incrementality tests are the only honest scoreboard.",
];

const indexEntries = [
  { num: "01", anchor: "#ch-profit", title: "Start with the profit maths, not the platform" },
  { num: "02", anchor: "#ch-structure", title: "Account architecture that survives automation" },
  { num: "03", anchor: "#ch-feed", title: "Shopping, and the feed that decides it" },
  { num: "04", anchor: "#ch-search", title: "Paid search beyond Shopping" },
  { num: "05", anchor: "#ch-social", title: "Paid social and demand creation" },
  { num: "06", anchor: "#ch-retail", title: "Retail media and marketplace ads" },
  { num: "07", anchor: "#ch-budget", title: "Bidding, budget and pacing" },
  { num: "08", anchor: "#ch-measure", title: "Measuring paid media on profit" },
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Founders and heads of eCommerce",
    desc: "You want to know whether the ROAS being reported is real, and what a defensible target actually looks like on your margin.",
  },
  {
    icon: "fa-rectangle-ad",
    title: "In-house paid media managers",
    desc: "You are running several platforms and want a structure and a measurement model you can defend in a board meeting.",
  },
  {
    icon: "fa-handshake",
    title: "Teams reviewing an agency",
    desc: "You want the questions a paid media partner should be able to answer before you sign anything.",
  },
];

const statCards = [
  {
    h4: "Contribution margin",
    label: "30%",
    note: "After goods, fees, fulfilment and returns",
  },
  {
    h4: "Break-even ROAS",
    label: "3.33",
    note: "One divided by contribution margin",
  },
  {
    h4: "Target ROAS at 10% profit",
    label: "5.00",
    note: "Leaves margin after paying for the media",
  },
  {
    h4: "Break-even at 1.9 orders per customer",
    label: "1.75",
    note: "If you can finance the payback period",
  },
];

const structureRows: [string, string, string][] = [
  ["Contribution margin differs materially", "One target cannot serve a 15% and a 45% product", "Accessories split from core range"],
  ["Intent differs", "Branded, category and competitor traffic behave nothing alike", "Branded search kept out of the growth campaign"],
  ["Business priority differs", "Clearance, new launches and hero lines need different treatment", "New season isolated so it is not starved"],
  ["Stock depth differs", "Spending into a product that will sell out is waste with a delay", "Low-stock lines held in their own group"],
];

const feedRows: [string, string, string][] = [
  ["Title", "Which queries the product is eligible for", "The internal product name, with the attributes buyers search by missing"],
  ["Product type", "Category context the platform uses to classify", "Left blank, or a single flat value for the whole catalogue"],
  ["Attributes", "Eligibility for filtered and refined searches", "Size, colour, material and gender absent on most of the range"],
  ["Image", "Click-through rate, more than anything else in the listing", "Lifestyle crop where competitors show the product on white"],
  ["Price and availability", "Whether the listing serves at all", "Stale feed; disapprovals nobody is monitoring"],
  ["GTIN and brand", "Matching confidence and comparison eligibility", "Missing on own-brand ranges where it could be populated"],
];

const conceptRows: [string, string, string][] = [
  ["Problem", "Here is the thing that annoys you and why", "The product solves a nameable irritation"],
  ["Demonstration", "Watch it work, unedited", "The benefit is visible in under five seconds"],
  ["Comparison", "Against the obvious alternative, honestly", "You genuinely win on something buyers care about"],
  ["Proof", "People like you bought it and stayed", "Trust is the barrier rather than awareness"],
  ["Objection", "The reason you are hesitating, answered", "Price, fit, delivery or returns is the blocker"],
];

const layerRows: [string, string, string][] = [
  ["Platform reporting", "Is this campaign better or worse than last week?", "Daily, for steering only"],
  ["Blended contribution", "Did the business make money after all costs?", "Weekly and monthly"],
  ["Incrementality testing", "Would this revenue have happened anyway?", "Quarterly, per channel"],
];

const targetRows: [string, string, string][] = [
  ["18%", "5.56", "8.33"],
  ["25%", "4.00", "5.71"],
  ["35%", "2.86", "3.89"],
  ["50%", "2.00", "2.63"],
];

const targetsBullets = [
  {
    lead: "Break-even.",
    rest: "The floor. Below it you are paying to give product away.",
  },
  {
    lead: "Target.",
    rest: "Break-even plus the profit you actually want. This is what campaigns are optimised towards.",
  },
  {
    lead: "Growth.",
    rest: "A deliberately lower target on new-customer campaigns, justified by repeat value and financed as an investment rather than reported as a loss.",
  },
];

const automationBullets = [
  {
    lead: "Send the right conversion signal.",
    rest: "Optimising to purchase value with margin-adjusted values beats optimising to raw revenue on a mixed-margin catalogue.",
  },
  {
    lead: "Give a campaign enough conversions to learn.",
    rest: "If a campaign cannot reach a meaningful weekly conversion count, it is too narrow.",
  },
  {
    lead: "Resist constant changes.",
    rest: "Every significant edit restarts learning. Decide, then leave it alone long enough to judge.",
  },
  {
    lead: "Use exclusions as a structural tool.",
    rest: "What a campaign is not allowed to spend on is as much a decision as what it targets.",
  },
];

const segmentBullets = [
  {
    lead: "Label by contribution tier,",
    rest: "not by revenue. A high-revenue, low-margin product does not deserve the best target in the account.",
  },
  {
    lead: "Isolate best sellers",
    rest: "so they are not starved by the long tail competing for the same budget.",
  },
  {
    lead: "Watch the disapproval queue weekly.",
    rest: "Silent disapprovals are the most common cause of a Shopping campaign quietly halving.",
  },
  {
    lead: "Check feed freshness",
    rest: "against stock. Advertising something you cannot ship is a refund plus a media cost.",
  },
];

const searchBullets = [
  {
    lead: "Category terms with a considered decision behind them,",
    rest: "where a landing page can answer a question a product listing cannot.",
  },
  {
    lead: "Compatibility and fitment queries,",
    rest: "which are extremely commercial and poorly served by product listings.",
  },
  {
    lead: "Competitor terms,",
    rest: "where you have a genuine, defensible comparison — and where the landing page makes that comparison honestly.",
  },
  {
    lead: "Defensive branded coverage,",
    rest: "at a small budget, reported separately from acquisition.",
  },
];

const marketplaceBullets = [
  {
    lead: "The listing is the landing page.",
    rest: "Ad performance is capped by listing quality, images and reviews, none of which are advertising decisions.",
  },
  {
    lead: "Ranking and advertising interact.",
    rest: "Paid sales feed organic rank, which is why launch periods justify targets you would never accept as a steady state.",
  },
  {
    lead: "Fees come off the top.",
    rest: "Referral and fulfilment fees change the contribution margin, and therefore the break-even from chapter one.",
  },
  {
    lead: "You do not own the customer.",
    rest: "Plan for that in the unit economics rather than assuming the repeat value you get on your own store.",
  },
];

const pacingBullets = [
  {
    lead: "Plan monthly, review weekly.",
    rest: "Daily budget reactions are noise, and they restart learning on every campaign you touch.",
  },
  {
    lead: "Shape the year to your demand, not to the calendar.",
    rest: "A seasonal catalogue spending twelve equal months is wrong twice a year.",
  },
  {
    lead: "Hold a reserve.",
    rest: "Ten to fifteen per cent unallocated covers the campaign that unexpectedly works, which is the cheapest incremental revenue you will find.",
  },
  {
    lead: "Write the stop rule before launch.",
    rest: "What has to be true after thirty days for this to continue. Agreeing it afterwards never happens.",
  },
];

const testSteps = [
  {
    lead: "Pick one channel and one clear question.",
    rest: "Usually retargeting or branded search, because both are suspected of taking credit.",
  },
  {
    lead: "Turn it off, or hold it out geographically, for long enough to matter.",
    rest: "Two to four weeks, covering a full purchase cycle.",
  },
  {
    lead: "Watch total business revenue, not the channel.",
    rest: "The channel will obviously fall. The question is whether the total does.",
  },
  {
    lead: "Accept the answer.",
    rest: "A channel that costs money and moves nothing is the cheapest budget you will ever find.",
  },
];

const prioritySteps = [
  {
    lead: "Measurement integrity.",
    rest: "Conversion tracking reconciled, branded separated, contribution reportable. Nothing below can be judged without it.",
  },
  {
    lead: "Profit targets.",
    rest: "Break-even, target and growth numbers set from contribution margin per product group.",
  },
  {
    lead: "Product data.",
    rest: "The feed, because on a store it is the targeting and it caps everything Shopping can do.",
  },
  {
    lead: "Account structure.",
    rest: "Separate by margin, intent and priority so automation optimises inside sensible boundaries.",
  },
  {
    lead: "Landing pages.",
    rest: "The multiplier on every campaign at once, and usually cheaper than the next budget increase.",
  },
  {
    lead: "Creative.",
    rest: "Concept testing on paid social, where the remaining variance actually lives.",
  },
  {
    lead: "Scale.",
    rest: "Increase budget once the six above hold, in steps that do not reset learning.",
  },
];

const takeawayItems = [
  "Break-even ROAS is one divided by contribution margin. Until that is written down, every target in the account is a preference.",
  "Hold three numbers, not one: break-even, target, and a deliberately lower growth target that is financed rather than hidden.",
  "On a store the feed is the campaign. Titles, product type and attributes decide eligibility, and no bid fixes a product the platform cannot classify.",
  "Structure by margin, intent and priority. Automation optimises inside the boundaries you draw, so the boundaries are the strategy.",
  "Send category queries to category pages. A good query landing on a page that asks the buyer to start again is wasted budget.",
  "Judge prospecting on new-customer cost, never against retargeting ROAS. That comparison is how growing accounts stop growing.",
  "Underspending is a cost, not a saving. Plan monthly, review weekly, and hold a reserve for the campaign that unexpectedly works.",
  "Every platform claims the same order. Reconcile to the accounts and run one incrementality test a quarter.",
];

const checklistCards = [
  {
    icon: "fa-calculator",
    h3: "Before you spend",
    sub: "Two hours, once, then after any pricing change.",
    items: [
      "Contribution margin calculated per product group, not blended",
      "Break-even ROAS written down and agreed",
      "Separate break-even, target and growth numbers defined",
      "Branded search isolated and excluded from acquisition reporting",
      "Conversion tracking reconciled against orders in the platform",
      "Stop rule written for every new campaign before launch",
    ],
  },
  {
    icon: "fa-boxes-stacked",
    h3: "The feed, monthly",
    sub: "An hour that regularly outperforms a bid strategy change.",
    items: [
      "Titles follow brand, product type, then distinguishing attributes",
      "Product type populated across the whole catalogue",
      "Size, colour, material and gender filled where applicable",
      "Primary images consistent with what competitors show",
      "Disapproval queue cleared and the cause fixed, not just resubmitted",
      "Custom labels reflect current contribution tiers and stock depth",
    ],
  },
  {
    icon: "fa-chart-column",
    h3: "Every month",
    sub: "Ninety minutes with the accounts open, not the dashboards.",
    items: [
      "Blended media cost, new customers and contribution reported together",
      "Platform-reported revenue reconciled against actual revenue",
      "Search terms reviewed and negatives added",
      "Pacing checked against plan, with the reserve still intact",
      "Creative concepts refreshed rather than recoloured",
      "One incrementality test planned, running or read",
    ],
  },
];

const exampleCards = [
  {
    label: "TARGETS",
    h3: "One ROAS target across a mixed-margin catalogue",
    before: "Single 4x target across accessories at 45% margin and hardware at 18%",
    after: "Targets set per contribution tier: 2.4x on accessories, 6.0x on hardware",
    outcome:
      "A blended target overspends on the thin products and underspends on the profitable ones. Splitting by contribution moved profit without changing total budget.",
  },
  {
    label: "SHOPPING",
    h3: "Bidding harder instead of fixing the feed",
    before: "Budget raised 40%; titles still the internal SKU names, attributes largely empty",
    after: "Titles rewritten to brand, type and attributes; size, colour and material populated",
    outcome:
      "The campaign was not losing auctions, it was not entering them. Eligibility is a data problem, and no bid fixes a product the platform cannot classify.",
  },
  {
    label: "REPORTING",
    h3: "Judging prospecting against retargeting ROAS",
    before: "Prospecting switched off at 1.6x because retargeting reported 9x",
    after: "Prospecting judged on new-customer cost and an incrementality holdout",
    outcome:
      "Retargeting mostly re-converts people prospecting already reached. Comparing the two is how an account stops acquiring customers and then wonders why it stopped growing.",
  },
];

const serviceCards = [
  {
    icon: "fa-bullhorn",
    title: "PPC & Paid Advertising",
    href: "/ecommerce-ppc/",
    desc: "Google, Shopping, Meta and marketplace ads structured on contribution rather than on reported ROAS.",
  },
  {
    icon: "fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    desc: "Retail media run alongside listings, pricing and Buy Box, because on a marketplace they are the same job.",
  },
  {
    icon: "fa-flask",
    title: "Conversion Optimization",
    href: "/conversion-rate-optimization/",
    desc: "The landing page multiplier from chapter four, run as a sized testing programme.",
  },
];

const relatedCards = [
  {
    img: "/images/gdx-mkg.webp",
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    time: "Complete guide · 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    desc: "Where paid media sits in the wider mix, and how to tell whether traffic is your constraint at all.",
    w: 1792,
    h: 1344,
  },
  {
    img: "/images/gdx-ecs.webp",
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    time: "Complete guide · 38 min",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    desc: "The organic counterpart: the category pages paid search should be landing on anyway.",
    w: 1792,
    h: 1344,
  },
  {
    img: "/images/mpg-hero.webp",
    alt: "Team packing marketplace orders together in a small eCommerce fulfilment workspace",
    time: "Complete guide · 38 min",
    title: "Marketplace Selling & Growth Guide",
    href: "/guides/marketplace-selling/",
    desc: "Retail media in context, where advertised sales feed ranking and the fees change your break-even.",
    w: 1536,
    h: 1024,
  },
];

export default function EcommercePpcGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="ppg-page ppg-hero" id="epp-hero">
        <div className="container">
          <nav className="ppg-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>eCommerce PPC</span>
          </nav>
          <div className="ppg-pills">
            <Link href="/guides/" className="ppg-pill">
              Complete guide
            </Link>
            <Link href="/ecommerce-ppc/" className="ppg-pill">
              PPC &amp; Paid Advertising
            </Link>
          </div>
          <h1>eCommerce PPC &amp; Paid Advertising Guide</h1>
          <p className="ppg-hero-intro">
            Paid media is the only channel where you can lose money faster than you can read the
            report. This guide covers the arithmetic that sets your targets before any campaign is
            built, the account structure that survives platform automation, and how to tell real
            incremental revenue from revenue you would have had anyway. It is paid advertising for
            eCommerce judged on contribution, not on platform ROAS.
          </p>
          <div className="ppg-meta">
            <div className="ppg-meta-item">
              <p className="ppg-meta-label">CHAPTERS</p>
              <p className="ppg-meta-value">8 chapters</p>
            </div>
            <div className="ppg-meta-item">
              <p className="ppg-meta-label">READING TIME</p>
              <p className="ppg-meta-value">38 min read</p>
            </div>
            <div className="ppg-meta-item">
              <p className="ppg-meta-label">LAST UPDATED</p>
              <p className="ppg-meta-value">18 September 2026</p>
            </div>
            <div className="ppg-meta-item">
              <p className="ppg-meta-label">LEVEL</p>
              <p className="ppg-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="ppg-hero-btns">
            <Link href="#ch-profit" className="ppg-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#epp-checklists" className="ppg-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="ppg-hero-img">
            <Image
              src="/images/epp-hero.webp"
              alt="Marketer reviewing an eCommerce paid advertising performance dashboard on a laptop"
              width={1792}
              height={1008}
              priority
            />
          </div>
          <p className="ppg-pull">
            The most expensive decisions in a paid account are made before anyone opens the ads
            manager.
          </p>
        </div>
      </section>

      {/* Executive summary */}
      <section className="ppg-page section" id="epp-summary">
        <div className="container">
          <div className="ppg-summary-card">
            <p className="ppg-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>What this guide argues, in five points</h2>
            <p className="ppg-summary-intro">
              Paid media has become mostly automated. Bidding, placement and increasingly targeting
              are decided by the platform. What is left for a marketer to control is the inputs —
              the profit target, the product data, the account structure and the creative — and
              those are exactly the four things most accounts get least attention.
            </p>
            <ul className="ppg-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="ppg-summary-close">
              The eight chapters below are the detail behind those five points, in the order we work
              through them when we take over a paid account.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="ppg-page section" id="epp-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part of this eCommerce PPC guide."
          />
          <div className="ppg-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="ppg-contents-card" key={entry.num}>
                <div className="ppg-contents-row">
                  <p className="ppg-contents-num">{entry.num}</p>
                  <div className="ppg-contents-text">
                    <h3>
                      <Link href={entry.anchor}>{entry.title}</Link>
                    </h3>
                    <p className="ppg-contents-desc">{entry.desc}</p>
                    <p className="ppg-contents-time">{entry.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="ppg-page section" id="epp-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for the people who sign off the media budget, whether or not they build the campaigns."
          />
          <div className="ppg-audience-grid">
            {audienceCards.map((card) => (
              <div className="ppg-audience-card" key={card.title}>
                <div className="ppg-audience-head">
                  <span className="ppg-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="ppg-not-for">
            <p className="ppg-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a bidding trick. There is not one. Once bidding is automated, the
              remaining levers are the profit target, the product data, the structure and the
              creative — and all four are slower and duller than a trick.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="ppg-page section" id="epp-chapters">
        <div className="container">
          <div className="ppg-chapters-row">
            <div className="ppg-index">
              <div className="ppg-index-card">
                <p className="ppg-index-label">CHAPTERS</p>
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
            <div className="ppg-chapters-col">
              {/* Chapter 01 */}
              <article className="ppg-chapter" id="ch-profit">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="ppg-chapter-time">4 min</span>
                </p>
                <h2>Start with the profit maths, not the platform</h2>
                <p className="ppg-standfirst">
                  Break-even ROAS falls out of contribution margin. Until it is written down, every
                  target in the account is somebody’s preference.
                </p>
                <p>
                  The most common question in a new paid account is what the ROAS target should be.
                  It is not a question of preference. Break-even ROAS falls straight out of
                  contribution margin, and once it is written down most of the arguments about
                  budget stop.
                </p>
                <h3>Break-even ROAS in one line</h3>
                <p>
                  Break-even ROAS is one divided by your contribution margin percentage. At 30%
                  contribution, break-even is 3.33. Anything below that is buying revenue at a loss;
                  anything above it is contributing to overheads and profit. It is arithmetic, not
                  strategy.
                </p>
                <div className="ppg-table-block">
                  <div className="ppg-stack-grid">
                    {statCards.map((card) => (
                      <div className="ppg-stack-card" key={card.h4}>
                        <h4>{card.h4}</h4>
                        <p className="ppg-stack-label">{card.label}</p>
                        <p className="ppg-stack-note">{card.note}</p>
                      </div>
                    ))}
                  </div>
                  <p className="ppg-after-para">
                    The last row is the one that changes strategy. It is only available to
                    businesses that actually know their repeat rate.
                  </p>
                </div>
                <Takeaway>
                  A 4x ROAS is excellent on a 40% contribution product and a slow way to go bankrupt
                  on a 20% one. The number means nothing without the margin behind it.
                </Takeaway>
                <h3>Three targets, not one</h3>
                <Bullets items={targetsBullets} />
                <p>
                  Accounts that hold one blended target end up either starving growth or subsidising
                  it invisibly. Three targets, written down, applied to different campaign types,
                  makes the trade-off explicit and survivable when somebody asks why new-customer
                  ROAS looks poor.
                </p>
                <p>
                  Our break-even ROAS calculator does this arithmetic and shows its working,
                  including the repeat-purchase version.
                </p>
                <div className="ppg-link-wrap">
                  <Link href="/tools/break-even-roas-calculator/" className="ppg-btn-outline">
                    Open the calculator
                  </Link>
                </div>
              </article>

              {/* Chapter 02 */}
              <article className="ppg-chapter" id="ch-structure">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="ppg-chapter-time">5 min</span>
                </p>
                <h2>Account architecture and eCommerce PPC strategy that survive automation</h2>
                <p className="ppg-standfirst">
                  Automation optimises inside your boundaries. Structure is now a strategic decision,
                  not an admin one — which is why an eCommerce PPC strategy is mostly decisions about
                  segmentation and budget boundaries rather than about bids.
                </p>
                <p>
                  Automated bidding optimises inside whatever boundaries you draw. That makes account
                  structure the main lever a marketer still controls: campaigns are no longer a place
                  to manage bids, they are a place to separate things that should not be averaged
                  together.
                </p>
                <h3>Separate by margin, intent and priority</h3>
                <div className="ppg-table-block">
                  <DivTable
                    head={["Separate when", "Why", "Example"]}
                    rows={structureRows}
                  />
                  <p className="ppg-after-para">
                    Do not separate for the sake of tidiness. Every split divides the conversion data
                    that automated bidding needs, and a campaign with too little data optimises badly.
                  </p>
                </div>
                <Takeaway>
                  The right number of campaigns is the smallest number that keeps genuinely different
                  things apart. Most accounts we inherit are either one campaign doing everything or
                  forty doing nothing.
                </Takeaway>
                <h3>Branded search, honestly</h3>
                <p>
                  Branded search will always look like the best-performing thing in the account,
                  because it is harvesting demand that other channels created. It usually deserves a
                  small defensive budget, particularly where competitors bid on your name, but it
                  belongs in its own campaign and it should be excluded from any report used to judge
                  acquisition performance.
                </p>
                <h3>Feeding automation properly</h3>
                <Bullets items={automationBullets} />
              </article>

              {/* Chapter 03 */}
              <article className="ppg-chapter" id="ch-feed">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="ppg-chapter-time">6 min</span>
                </p>
                <h2>Shopping, and the feed that decides it</h2>
                <p className="ppg-standfirst">
                  There are no keywords in Shopping. The product data is the targeting, and most
                  catalogues are missing the fields that matter.
                </p>
                <p>
                  On a store, Shopping is usually the largest paid channel and the feed is the
                  campaign. There are no keywords to write: the platform matches queries to products
                  using the data you supply. Every hour spent on titles, attributes and images
                  returns more than an hour spent on bids.
                </p>
                <div className="ppg-chapter-img">
                  <Image
                    src="/images/epp-feed.webp"
                    alt="Team organising product inventory and catalogue data that feeds a Shopping campaign"
                    width={1536}
                    height={1024}
                  />
                </div>
                <p className="ppg-after-para">
                  Shopping performance is a catalogue data problem wearing a media buying costume.
                </p>
                <h3>The fields that decide matching</h3>
                <div className="ppg-table-block">
                  <DivTable
                    head={["Field", "What it decides", "Common failure"]}
                    rows={feedRows}
                  />
                  <p className="ppg-after-para">
                    A title rewrite across a catalogue routinely moves Shopping revenue more than any
                    bid strategy change we have ever made.
                  </p>
                </div>
                <Takeaway>
                  Write titles in the order buyers search: brand, product type, then the attributes
                  that distinguish it. The internal SKU name belongs nowhere near the feed.
                </Takeaway>
                <h3>Segmenting the catalogue</h3>
                <p>
                  Feeding the whole catalogue into one campaign averages your best products with your
                  worst. Segmenting by margin, by price band or by performance tier — using custom
                  labels — lets the high-contribution range carry a different target from the
                  clearance tail, which is the entire point of chapter two applied to Shopping.
                </p>
                <Bullets items={segmentBullets} />
                <p>
                  Our Google Shopping campaign template carries a naming convention, a label scheme
                  and a structure you can copy straight into an account.
                </p>
                <div className="ppg-link-wrap">
                  <Link
                    href="/resources/templates/google-shopping-campaign-template/"
                    className="ppg-btn-outline"
                  >
                    Open the Shopping template
                  </Link>
                </div>
              </article>

              {/* Chapter 04 */}
              <article className="ppg-chapter" id="ch-search">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="ppg-chapter-time">4 min</span>
                </p>
                <h2>Paid search beyond Shopping</h2>
                <p className="ppg-standfirst">
                  Shopping usually wins the product query. Text ads earn their place on the questions
                  a product listing cannot answer, which is where Google Ads for eCommerce stops being
                  a feed exercise and starts needing written intent.
                </p>
                <p>
                  Text search on a store sits in an awkward position. Shopping usually wins the
                  product query outright, so paid search earns its place on the queries Shopping
                  cannot serve: comparisons, problems, compatibility questions and category terms
                  where the buyer is still deciding what to buy rather than where to buy it.
                </p>
                <h3>Where text ads still earn their place</h3>
                <Bullets items={searchBullets} />
                <Takeaway>
                  Send category queries to the category page, not the home page and not a product. The
                  most common paid search failure on a store is a good query landing on a page that
                  asks the buyer to start again.
                </Takeaway>
                <h3>Landing pages are part of the media buy</h3>
                <p>
                  The page you send paid traffic to is a media decision, not a web decision. A
                  category page that fails the standards in our{" "}
                  <Link href="/guides/ecommerce-seo/">eCommerce SEO guide</Link> will also waste
                  paid budget, because the same thinness that stops it ranking stops it converting.
                  Fixing the page improves both channels at once, which is why conversion work
                  usually beats the next bid increase.
                </p>
                <h3>Search terms, still</h3>
                <p>
                  Automated campaign types have made the search terms report less complete, not less
                  important. Reading it weekly and building a real negative list remains one of the
                  few genuinely manual levers left, and on most inherited accounts it is where the
                  first ten per cent of wasted spend is found.
                </p>
              </article>

              {/* Chapter 05 */}
              <article className="ppg-chapter" id="ch-social">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="ppg-chapter-time">5 min</span>
                </p>
                <h2>Paid social and demand creation</h2>
                <p className="ppg-standfirst">
                  Search harvests demand. Paid social creates it. Holding both to one ROAS target
                  strangles the second.
                </p>
                <p>
                  Paid social does a different job from search. Search harvests demand that already
                  exists; paid social creates it, by putting a product in front of somebody who was
                  not looking. That difference explains why the same ROAS target applied to both
                  channels usually strangles one of them.
                </p>
                <div className="ppg-chapter-img">
                  <Image
                    src="/images/epp-creative.webp"
                    alt="Creator recording a product video on a smartphone gimbal for paid social advertising"
                    width={1536}
                    height={1024}
                  />
                </div>
                <p className="ppg-after-para">
                  Once targeting is automated, creative is the variable that still decides outcomes.
                </p>
                <h3>Concepts, not variations</h3>
                <p>
                  Producing forty assets that all make the same argument in different fonts is one
                  test, not forty. A concept is a distinct reason to buy — a problem, a
                  demonstration, a comparison, a proof, an objection answered. Test concepts against
                  each other, then produce executions of whichever wins.
                </p>
                <div className="ppg-table-block">
                  <DivTable
                    head={["Concept", "What it argues", "Works best when"]}
                    rows={conceptRows}
                  />
                  <p className="ppg-after-para">
                    Take the arguments from reviews, support tickets and returns reasons. Customers
                    phrase them better than a brief does.
                  </p>
                </div>
                <Takeaway>
                  Judge prospecting on new-customer cost and incremental revenue, not on blended
                  ROAS. A prospecting campaign held to a retargeting target will be switched off
                  before it ever works.
                </Takeaway>
                <h3>Retargeting, in proportion</h3>
                <p>
                  Retargeting reports the best numbers in almost every account and creates the least
                  new revenue. Most of the people it converts were coming back anyway. Keep it, cap
                  it, and do not let its ROAS set the standard the rest of the account is judged
                  against — that comparison is the single most common reason a growing account stops
                  growing.
                </p>
              </article>

              {/* Chapter 06 */}
              <article className="ppg-chapter" id="ch-retail">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="ppg-chapter-time">4 min</span>
                </p>
                <h2>Retail media and marketplace ads</h2>
                <p className="ppg-standfirst">
                  On a marketplace the listing is the landing page, paid sales feed organic rank, and
                  the fees change your break-even.
                </p>
                <p>
                  If a meaningful share of your category’s buyers start their search inside a
                  marketplace, retail media is not optional — it is where the shelf is. It also
                  behaves differently from search and social: the audience is already in a buying
                  moment, and the competition is the product listed next to yours rather than a brand
                  elsewhere on the internet.
                </p>
                <h3>What changes on a marketplace</h3>
                <Bullets items={marketplaceBullets} />
                <p>
                  Our article on cutting Amazon ACoS without losing volume covers the campaign
                  architecture behind this chapter.
                </p>
                <div className="ppg-link-wrap">
                  <Link
                    href="/blog/cut-amazon-acos-campaign-architecture/"
                    className="ppg-btn-outline"
                  >
                    Read the article
                  </Link>
                </div>
              </article>

              {/* Chapter 07 */}
              <article className="ppg-chapter" id="ch-budget">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="ppg-chapter-time">5 min</span>
                </p>
                <h2>Bidding, budget and pacing</h2>
                <p className="ppg-standfirst">
                  Bidding is automated. Budget is not, and an account without a written pacing model
                  underspends and then panics.
                </p>
                <p>
                  Bidding is largely automated. Budget is not, and budget is where most of the
                  remaining human judgement lives: how much, split how, paced how, and with what rule
                  for stopping. Accounts without a written pacing model reliably underspend in January
                  and panic-spend in November.
                </p>
                <h3>Pacing, plainly</h3>
                <Bullets items={pacingBullets} />
                <Takeaway>
                  Underspending is a real cost, not a saving. An account that ends the month 18%
                  under budget bought fewer customers than it planned to and will be asked why revenue
                  is flat.
                </Takeaway>
                <h3>Scaling without breaking learning</h3>
                <p>
                  Large budget increases reset the optimisation the platform has done. Smaller, more
                  frequent increases, applied to the campaign types that already clear target, hold
                  performance better than a single step change — and when performance does degrade
                  with scale, that is usually the audience genuinely being exhausted rather than a
                  bidding problem to solve.
                </p>
                <p>
                  Our PPC budget template carries monthly pacing, a forecast and variance tracking, so
                  the conversation is about numbers rather than impressions.
                </p>
                <div className="ppg-link-wrap">
                  <Link
                    href="/resources/templates/ppc-budget-template/"
                    className="ppg-btn-outline"
                  >
                    Open the budget template
                  </Link>
                </div>
              </article>

              {/* Chapter 08 */}
              <article className="ppg-chapter" id="ch-measure">
                <p className="ppg-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="ppg-chapter-time">5 min</span>
                </p>
                <h2>Measuring paid media on profit</h2>
                <p className="ppg-standfirst">
                  Every platform claims the same order. Blended contribution and periodic
                  incrementality tests are the only honest scoreboard.
                </p>
                <p>
                  Every advertising platform is incentivised to claim credit, and each one does. Add
                  up the revenue reported by search, social and retail media on most accounts and the
                  total exceeds what the business actually took. That is not a tracking bug to fix; it
                  is the structure of platform reporting, and the reporting model has to expect it.
                </p>
                <div className="ppg-chapter-img">
                  <Image
                    src="/images/epp-measure.webp"
                    alt="Overhead view of a laptop showing paid media performance charts"
                    width={1536}
                    height={1024}
                  />
                </div>
                <p className="ppg-after-para">
                  Reconcile paid media to the accounts, not to the sum of the dashboards.
                </p>
                <h3>Three layers, three jobs</h3>
                <div className="ppg-table-block">
                  <DivTable
                    head={["Layer", "Question it answers", "Cadence"]}
                    rows={layerRows}
                  />
                  <p className="ppg-after-para">
                    Using layer one to answer layer two questions is how budgets get approved for
                    channels that are mostly taking credit.
                  </p>
                </div>
                <Takeaway>
                  The single most useful paid media report is blended: total media cost, total new
                  customers, total contribution. It cannot be gamed by attribution windows and it
                  matches the bank.
                </Takeaway>
                <h3>Running an incrementality test without a data science team</h3>
                <Steps items={testSteps} ordered />
              </article>

              {/* Expert View (after chapter 08, inside the chapter column) */}
              <div className="ppg-expert">
                <p className="ppg-expert-label">EXPERT VIEW</p>
                <p className="ppg-expert-quote">
                  “We ask two questions of every paid media report. Does the sum of the channels
                  equal the money in the bank, and does the report say what we should stop doing.
                  Most reports fail both.”
                </p>
                <p className="ppg-expert-attr">
                  <strong>Dazzle Commerce</strong> · Paid media team
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="ppg-page section" id="epp-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions an eCommerce PPC audit usually surfaces"
            lead="The three arguments that come up on almost every paid account we take over. Each one surfaced in an eCommerce PPC audit before it became a budget decision."
          />
          <div className="ppg-examples-grid">
            {exampleCards.map((card) => (
              <div className="ppg-example-card" key={card.h3}>
                <p className="ppg-example-label">{card.label}</p>
                <h3>{card.h3}</h3>
                <div className="ppg-before-after">
                  <p className="ppg-example-pair">
                    <strong>Before</strong>
                    <br />
                    {card.before}
                  </p>
                  <p className="ppg-example-pair">
                    <strong>After</strong>
                    <br />
                    {card.after}
                  </p>
                </div>
                <p className="ppg-example-outcome">{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="ppg-section-footnote">
            Anonymised from accounts we manage. The shapes recur; the numbers will not match yours
            exactly.
          </p>
        </div>
      </section>

      {/* Checklists */}
      <section className="ppg-page section" id="epp-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="ppg-checklist-grid">
            {checklistCards.map((card) => (
              <div className="ppg-checklist-card" key={card.h3}>
                <div className="ppg-checklist-head">
                  <span className="ppg-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <div className="ppg-checklist-text">
                    <h3>{card.h3}</h3>
                    <p className="ppg-checklist-sub">{card.sub}</p>
                  </div>
                </div>
                <ul className="ppg-checklist">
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
          <p className="ppg-section-footnote">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="ppg-page section" id="epp-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="ppg-frameworks">
            <div className="ppg-framework-card">
              <p className="ppg-framework-label">FRAMEWORK ONE</p>
              <h3>The target-setting table</h3>
              <p className="ppg-framework-intro">
                One target across a mixed-margin catalogue is the most expensive simplification in
                eCommerce paid media. Set break-even from contribution, then decide the profit you
                want on top, then decide separately what you are willing to pay for a first order you
                expect to repeat.
              </p>
              <div className="ppg-table-block">
                <DivTable
                  head={["Contribution margin", "Break-even ROAS", "Target at 10% profit"]}
                  rows={targetRows}
                />
                <p className="ppg-fw-note">
                  Growth campaigns can run below break-even on the first order where repeat value and
                  cash flow both support it. That is a financing decision, and it should be written
                  down as one.
                </p>
                <p className="ppg-framework-close">
                  On marketplaces, subtract referral and fulfilment fees from contribution first. The
                  break-even column moves a long way.
                </p>
              </div>
            </div>
            <div className="ppg-framework-card">
              <p className="ppg-framework-label">FRAMEWORK TWO</p>
              <h3>The paid media priority order</h3>
              <p className="ppg-framework-intro">
                When an account needs everything doing, the order matters more than the list. Each
                step assumes the one above it has cleared, because optimisation at step five is wasted
                while step one is wrong.
              </p>
              <Steps items={prioritySteps} ordered />
              <p className="ppg-framework-close">
                New platforms sit outside this order. Settle these seven on the channel you already
                run before opening another.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key takeaways */}
      <section className="ppg-page section" id="epp-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="ppg-takeaways-card">
            <ol className="ppg-steps">
              {takeawayItems.map((item, i) => (
                <div className="ppg-step" key={item.slice(0, 24)}>
                  <p className="ppg-step-num">{i + 1}</p>
                  <p className="ppg-step-text">{item}</p>
                </div>
              ))}
            </ol>
          </div>
          <p className="ppg-takeaways-close">
            If you want a single first action: calculate contribution margin on your top product
            group and compare the break-even ROAS to the target currently set in the account.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="ppg-page section" id="epp-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="ppg-services-grid">
            {serviceCards.map((card) => (
              <div className="ppg-service-card" key={card.title}>
                <div className="ppg-service-head">
                  <span className="ppg-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="ppg-service-link">
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="ppg-page section" id="epp-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead={
              <>
                The rest of the guide library, all published in full — and the{" "}
                <Link href="/tools/ppc-budget-calculator/">PPC budget calculator</Link> if you want
                the spend in this guide sized against a target.
              </>
            }
          />
          <div className="ppg-related-grid">
            {relatedCards.map((card) => (
              <div className="ppg-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.w}
                  height={card.h}
                  className="ppg-related-img"
                  loading="lazy"
                />
                <div className="ppg-related-body">
                  <p className="ppg-related-time">{card.time}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="ppg-related-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="ppg-related-cta">
            <Link href="/guides/" className="ppg-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="ppg-page section final-cta-blue ppg-cta" id="epp-cta">
        <div className="container">
          <h2>Want this run on your account rather than read about it?</h2>
          <p>
            Our paid media engagements open by setting break-even ROAS from your contribution margin,
            then rebuilding structure and feed around it.
          </p>
          <div className="ppg-cta-btns">
            <Link href="/contact/" className="ppg-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request a paid media review
            </Link>
            <Link href="/ecommerce-ppc/" className="ppg-btn-ghost">
              How our PPC works
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
