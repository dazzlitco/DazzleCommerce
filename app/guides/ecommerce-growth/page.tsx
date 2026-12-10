import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "eCommerce Growth Guide: Levers and Stages | Dazzle",
  description:
    "An eight-chapter eCommerce growth guide: the growth equation, what matters at each stage, order value, cash and inventory, forecasting, cadence and team.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/ecommerce-growth/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/ecommerce-growth/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Growth Guide: Levers and Stages | Dazzle",
    description:
      "An eight-chapter eCommerce growth guide: the growth equation, what matters at each stage, order value, cash and inventory, forecasting, cadence and team.",
    modifiedTime: "2026-09-19T23:39:34-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/grw-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "Laptop showing performance graphs beside stacked cardboard boxes in a small eCommerce office",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Growth Guide: Levers and Stages | Dazzle",
    description:
      "An eight-chapter eCommerce growth guide: the growth equation, what matters at each stage, order value, cash and inventory, forecasting, cadence and team.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/grw-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: string }) {
  return (
    <div className="grw-head">
      <p className="grw-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="grw-lead">{lead}</p> : null}
    </div>
  );
}

const contentsEntries = [
  {
    num: "01",
    anchor: "#ch-equation",
    title: "The growth equation, and which term you can move",
    desc: "Five numbers multiplied together. Four of them improve the business permanently; one of them you rent.",
    time: "5 min",
  },
  {
    num: "02",
    anchor: "#ch-stage",
    title: "What actually matters at each stage",
    desc: "Four stages, four different constraints. A great recommendation at the wrong stage is indistinguishable from bad advice.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-aov",
    title: "Order value and pricing",
    desc: "The least-worked term, and the one where every extra pound arrives at close to full margin.",
    time: "5 min",
  },
  {
    num: "04",
    anchor: "#ch-cash",
    title: "Cash, inventory and the growth that kills",
    desc: "Growth consumes working capital before it produces profit. A profitable business can run out of money, and many do.",
    time: "6 min",
  },
  {
    num: "05",
    anchor: "#ch-forecast",
    title: "Forecasting and planning",
    desc: "Not a prediction and not a target — a shared assumption, written down, that makes being wrong visible early.",
    time: "5 min",
  },
  {
    num: "06",
    anchor: "#ch-cadence",
    title: "The operating cadence",
    desc: "Four rhythms at four altitudes, each ending in a decision. This is what turns the previous chapters into growth.",
    time: "4 min",
  },
  {
    num: "07",
    anchor: "#ch-team",
    title: "Team, agencies and what to keep in-house",
    desc: "Not in-house versus agency — which capabilities are the business, and which are better rented.",
    time: "4 min",
  },
  {
    num: "08",
    anchor: "#ch-limits",
    title: "When growth is the wrong goal",
    desc: "Four situations where pursuing growth is the most expensive decision available, and what to optimise instead.",
    time: "3 min",
  },
];

const summaryItems = [
  "Growth is traffic multiplied by conversion, order value, purchase frequency and margin. Four of those five improve the business permanently; one of them you rent.",
  "What matters depends on your stage. The work that takes a store from nothing to its first million is not the work that takes it from five to fifteen.",
  "Order value is the least-worked term and often the fastest. It requires no new customers and no additional media spend.",
  "More stores are killed by cash and stock than by competition. Growth consumes working capital before it produces profit, and the gap is where businesses fail.",
  "A monthly cadence with a small number of honest numbers beats a dashboard with thirty widgets and no decisions attached to any of them.",
];

const stageRows = [
  {
    stage: "Finding it",
    constraint: "Proof that anybody wants this",
    matters: "One product that sells, one channel that works, honest unit economics",
  },
  {
    stage: "Making it repeatable",
    constraint: "Doing it again on purpose",
    matters: "A second channel, repeat purchase, stock that does not run out",
  },
  {
    stage: "Scaling it",
    constraint: "The business outgrowing its systems",
    matters: "Forecasting, cash, hiring, and the operating cadence in chapter six",
  },
  {
    stage: "Defending it",
    constraint: "Margin erosion and competition",
    matters: "Brand, retention, own-channel share, and product development",
  },
];

const leverRows = [
  {
    lever: "Free-delivery threshold",
    changes: "Basket size, immediately",
    watch: "Setting it below your median order value, which changes nothing",
  },
  {
    lever: "Bundles and multipacks",
    changes: "Units per order and fulfilment economics",
    watch: "Bundling your best seller with something nobody wants",
  },
  {
    lever: "Genuinely relevant cross-sell",
    changes: "Attach rate at the decision point",
    watch: "Generic recommendations, which train people to ignore the module",
  },
  {
    lever: "Good, better, best ranges",
    changes: "Mix, by giving people something to trade up to",
    watch: "Only offering one option, which makes price the whole decision",
  },
  {
    lever: "A price increase",
    changes: "Margin and order value at once",
    watch: "Doing it silently across the whole range rather than testing on a segment",
  },
];

const cycleCards = [
  { h4: "Pay the supplier", day: "Day 0", note: "Cash leaves" },
  { h4: "Stock arrives", day: "Day 30 to 90", note: "Lead time, and it is rarely the quoted one" },
  { h4: "Stock sells", day: "Day 60 to 180", note: "Depends entirely on turn rate" },
  { h4: "Payout received", day: "Day 65 to 195", note: "Marketplace and gateway settlement terms add days" },
];

const cadenceRows = [
  {
    rhythm: "Weekly, 30 minutes",
    reviewed: "Sales against forecast, stock risks, anything broken",
    outcome: "Immediate fixes and pacing changes",
  },
  {
    rhythm: "Monthly, 90 minutes",
    reviewed: "The five terms, contribution, cash, cohort repeat rate",
    outcome: "One change to the plan, owned and dated",
  },
  {
    rhythm: "Quarterly, half a day",
    reviewed: "Which term you are working on, and whether that is still right",
    outcome: "The next quarter’s single priority",
  },
  {
    rhythm: "Annually",
    reviewed: "Stage, range, pricing, partners, capital",
    outcome: "The shape of the year and the budget behind it",
  },
];

const limitRows = [
  {
    situation: "Contribution is negative or marginal",
    does: "Multiplies the loss",
    instead: "Fix pricing, mix or cost base first",
  },
  {
    situation: "Cash is the binding constraint",
    does: "Accelerates the shortfall",
    instead: "Shorten the cash cycle before adding volume",
  },
  {
    situation: "Service is already failing",
    does: "Converts new customers into detractors",
    instead: "Fix fulfilment and support; they are retention",
  },
  {
    situation: "The owner wants a business, not an exit",
    does: "Buys scale with margin and freedom",
    instead: "Optimise for profit per hour and durability",
  },
];

const rankRows = [
  {
    term: "Traffic",
    cost: "High — media spend, or two quarters of organic work",
    durability: "Rented, unless organic",
  },
  {
    term: "Conversion rate",
    cost: "Medium — template and policy work",
    durability: "Permanent, and multiplies every channel",
  },
  {
    term: "Order value",
    cost: "Low — thresholds, bundles, range, price",
    durability: "Permanent, at near-full margin",
  },
  {
    term: "Purchase frequency",
    cost: "Medium — flows, product cadence, service",
    durability: "Permanent, and raises affordable CAC",
  },
  {
    term: "Contribution margin",
    cost: "Low to medium — pricing, mix, cost base",
    durability: "Permanent, and decides everything else",
  },
];

const takeaways = [
  "Growth is five numbers multiplied together. Four of them improve the business permanently; traffic is the one you rent.",
  "Rank the five terms by value divided by cost every quarter, and pick one. Traffic rarely wins that ranking.",
  "Name your stage before choosing a tactic. Stage-three tactics in a stage-one business are how money runs out.",
  "Order value is the least-worked term, and every pound added to it arrives at close to full contribution margin.",
  "Set the free-delivery threshold above your median order value, not below it.",
  "Growth consumes working capital before it produces profit. Inventory turn and supplier terms are growth levers, not admin.",
  "Forecast contribution and cash, not just revenue, and keep the original forecast next to the re-forecast.",
  "Every review should end with one decision and one thing to stop. A cadence that only adds work gets abandoned.",
];

export default function EcommerceGrowthGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="grw-page grw-hero" id="grw-hero">
        <div className="container">
          <nav className="grw-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>eCommerce Growth</span>
          </nav>
          <div className="grw-pills">
            <Link href="/guides/" className="grw-pill">
              Complete guide
            </Link>
            <Link href="/ecommerce-growth-assessment/" className="grw-pill">
              Growth
            </Link>
          </div>
          <h1>eCommerce Growth Guide</h1>
          <p className="grw-hero-intro">
            Most growth advice is really channel advice. This guide is about the business the channels sit
            inside: the five terms you can actually move, what matters at your stage rather than at somebody
            else&rsquo;s, why cash and inventory kill more growing stores than competition does, and the
            operating cadence that turns all of it into decisions. If the question you arrived with was how to
            increase eCommerce sales, the answer is in the first chapter and it is probably not the channel
            you were thinking about.
          </p>
          <div className="grw-hero-btns">
            <Link href="#ch-equation" className="grw-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#grw-checklists" className="grw-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="grw-meta">
            <div className="grw-meta-item">
              <p className="grw-meta-label">CHAPTERS</p>
              <p className="grw-meta-value">8 chapters</p>
            </div>
            <div className="grw-meta-item">
              <p className="grw-meta-label">READING TIME</p>
              <p className="grw-meta-value">37 min read</p>
            </div>
            <div className="grw-meta-item">
              <p className="grw-meta-label">LAST UPDATED</p>
              <p className="grw-meta-value">19 September 2026</p>
            </div>
            <div className="grw-meta-item">
              <p className="grw-meta-label">LEVEL</p>
              <p className="grw-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="grw-hero-img">
            <Image
              src="/images/grw-hero.webp"
              alt="Laptop showing performance graphs beside stacked cardboard boxes in a small eCommerce office"
              width={1536}
              height={960}
              priority
            />
            <p className="grw-caption">
              Growth is five numbers multiplied together. Most teams only ever work on the first one.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="grw-page section" id="grw-summary">
        <div className="container">
          <p className="grw-plain-eyebrow">EXECUTIVE SUMMARY</p>
          <h2>What this guide argues, in five points</h2>
          <p className="grw-summary-intro">
            An eCommerce business grows when one of five numbers moves. Almost all the attention, budget and
            anxiety goes to the first of them, which is also the most expensive and the least durable. This
            guide is about the other four, and about the constraints &mdash; cash, stock, attention &mdash;
            that decide how fast any of them can move.
          </p>
          <ul className="grw-summary-list">
            {summaryItems.map((item) => (
              <li key={item.slice(0, 24)}>
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="grw-summary-close">
            The eight chapters below are the detail behind those five points, in the order we work through
            them when we are brought in to grow a business rather than a channel.
          </p>
        </div>
      </section>

      {/* Contents */}
      <section className="grw-page section" id="grw-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part."
          />
          <div className="grw-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="grw-contents-card" key={entry.num}>
                <p className="grw-contents-num">{entry.num}</p>
                <div className="grw-contents-text">
                  <h3>
                    <Link href={entry.anchor}>{entry.title}</Link>
                  </h3>
                  <p className="grw-contents-desc">{entry.desc}</p>
                  <p className="grw-contents-time">{entry.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="grw-page section" id="grw-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for the people who own the whole number, not one channel of it."
          />
          <div className="grw-audience-grid">
            <div className="grw-audience-card">
              <div className="grw-audience-head">
                <span className="grw-audience-icon">
                  <i className="fa-solid fa-user-tie" aria-hidden="true" />
                </span>
                <h3>Founders and owners</h3>
              </div>
              <p>
                You want to know which term of the equation is movable at your stage, and how much cash the
                answer will require.
              </p>
            </div>
            <div className="grw-audience-card">
              <div className="grw-audience-head">
                <span className="grw-audience-icon">
                  <i className="fa-solid fa-chart-pie" aria-hidden="true" />
                </span>
                <h3>Heads of eCommerce and general managers</h3>
              </div>
              <p>
                You are being asked for a growth plan and want one that survives a conversation with finance.
              </p>
            </div>
            <div className="grw-audience-card">
              <div className="grw-audience-head">
                <span className="grw-audience-icon">
                  <i className="fa-solid fa-sack-dollar" aria-hidden="true" />
                </span>
                <h3>Finance and operations leads</h3>
              </div>
              <p>
                Chapters four and five are your half, and they decide how fast anything in the others is
                allowed to move.
              </p>
            </div>
          </div>
          <div className="grw-not-for">
            <p className="grw-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for channel tactics. Those live in our{" "}
              <Link href="/guides/ecommerce-marketing/">marketing guide</Link>. This one is about the
              business those channels sit inside &mdash; the equation, the stage, the cash and the cadence.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="grw-page section" id="grw-chapters">
        <div className="container">
          <div className="grw-chapters-row">
            <div className="grw-index">
              <p className="grw-index-label">CHAPTERS</p>
              <ul>
                <li>
                  <Link href="#ch-equation">
                    <strong>01</strong> The growth equation, and which term you can move
                  </Link>
                </li>
                <li>
                  <Link href="#ch-stage">
                    <strong>02</strong> What actually matters at each stage
                  </Link>
                </li>
                <li>
                  <Link href="#ch-aov">
                    <strong>03</strong> Order value and pricing
                  </Link>
                </li>
                <li>
                  <Link href="#ch-cash">
                    <strong>04</strong> Cash, inventory and the growth that kills
                  </Link>
                </li>
                <li>
                  <Link href="#ch-forecast">
                    <strong>05</strong> Forecasting and planning
                  </Link>
                </li>
                <li>
                  <Link href="#ch-cadence">
                    <strong>06</strong> The operating cadence
                  </Link>
                </li>
                <li>
                  <Link href="#ch-team">
                    <strong>07</strong> Team, agencies and what to keep in-house
                  </Link>
                </li>
                <li>
                  <Link href="#ch-limits">
                    <strong>08</strong> When growth is the wrong goal
                  </Link>
                </li>
              </ul>
            </div>
            <div className="grw-chapters-col">
              {/* Chapter 01 */}
              <article className="grw-chapter" id="ch-equation">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="grw-chapter-time">5 min</span>
                </p>
                <h2>The growth equation, and which term you can move</h2>
                <p className="grw-standfirst">
                  Five numbers multiplied together. Four of them improve the business permanently; one of them
                  you rent.
                </p>
                <p>
                  Revenue in an eCommerce business is five numbers multiplied together. Writing them out as
                  a product rather than as a list changes how a growth plan gets built, because a ten per
                  cent improvement in any of the five produces the same revenue effect &mdash; and four of
                  them cost far less than the first.
                </p>
                <div className="grw-terms-grid">
                  <div className="grw-term-card">
                    <h4>Sessions</h4>
                    <p className="grw-term-label">Traffic</p>
                    <p className="grw-term-note">
                      Rented. Stops the day you stop paying, unless it is organic.
                    </p>
                  </div>
                  <div className="grw-term-card">
                    <h4>Conversion rate</h4>
                    <p className="grw-term-label">How many buy</p>
                    <p className="grw-term-note">Permanent. Improves every channel at once.</p>
                  </div>
                  <div className="grw-term-card">
                    <h4>Average order value</h4>
                    <p className="grw-term-label">How much per order</p>
                    <p className="grw-term-note">Permanent. Needs no new customers.</p>
                  </div>
                  <div className="grw-term-card">
                    <h4>Purchase frequency</h4>
                    <p className="grw-term-label">How often they return</p>
                    <p className="grw-term-note">
                      Permanent. Raises what you can pay for acquisition.
                    </p>
                  </div>
                  <div className="grw-term-card">
                    <h4>Contribution margin</h4>
                    <p className="grw-term-label">What you keep</p>
                    <p className="grw-term-note">
                      Permanent. Decides whether any of the above is worth having.
                    </p>
                  </div>
                </div>
                <p className="grw-after-para">
                  The same revenue outcome, at wildly different costs. Most growth plans work on row one
                  exclusively.
                </p>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Compounding comes from the multiplication. Improving three terms by ten per cent each is
                    a thirty-three per cent revenue increase, and each improvement is smaller and more
                    achievable than a single thirty-three per cent traffic increase.
                  </p>
                </div>
                <h3>Working out which term is movable</h3>
                <ol className="grw-steps">
                  <li>
                    <p>
                      <span className="grw-step-num">1</span>
                      <span>
                        <strong>Write down all five for the last twelve months.</strong> Monthly, one
                        sheet. Most businesses have never seen them side by side.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">2</span>
                      <span>
                        <strong>Ask what a ten per cent improvement in each would be worth</strong> in
                        contribution, not revenue.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">3</span>
                      <span>
                        <strong>Ask what a ten per cent improvement in each would cost</strong> in money,
                        time and management attention.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">4</span>
                      <span>
                        <strong>Rank by value divided by cost.</strong> Traffic almost never wins this
                        ranking, which is why it is startling the first time a team does it.
                      </span>
                    </p>
                  </li>
                </ol>
                <p>
                  The output is a single sentence: which term you are working on this quarter and why.
                  Everything in the rest of this guide assumes you have written that sentence, because a plan
                  that improves all five simultaneously is not a plan.
                </p>
                <div className="grw-link-row">
                  <p>
                    Our twelve-point growth assessment turns this into a scored diagnosis, with a threshold
                    attached to each check.
                  </p>
                  <Link href="/ecommerce-growth-assessment/" className="grw-btn-outline">
                    Run the growth assessment
                  </Link>
                </div>
              </article>

              {/* Chapter 02 */}
              <article className="grw-chapter" id="ch-stage">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="grw-chapter-time">5 min</span>
                </p>
                <h2>What actually matters at each stage</h2>
                <p className="grw-standfirst">
                  Four stages, four different constraints. A great recommendation at the wrong stage is
                  indistinguishable from bad advice.
                </p>
                <p>
                  Most growth advice is written at one stage and read at another, which is why so much of it
                  feels both true and useless. The work that takes a store from nothing to its first million
                  is not the work that takes it from five million to fifteen, and applying the second set
                  early is a reliable way to run out of money.
                </p>
                <div className="grw-chapter-img">
                  <Image
                    src="/images/grw-stage.webp"
                    alt="Two founders working together on an online store surrounded by boxes and a laptop"
                    width={1536}
                    height={960}
                  />
                </div>
                <p>
                  The constraint at each stage is different. So is the right answer to almost every question
                  in this guide.
                </p>
                <h3>Four stages, four different jobs</h3>
                <div className="grw-table">
                  <div className="grw-trow grw-thead">
                    <p>Stage</p>
                    <p>The real constraint</p>
                    <p>What actually matters</p>
                  </div>
                  {stageRows.map((row) => (
                    <div className="grw-trow" key={row.stage}>
                      <p>{row.stage}</p>
                      <p>{row.constraint}</p>
                      <p>{row.matters}</p>
                    </div>
                  ))}
                </div>
                <p className="grw-after-para">
                  The most common mistake is running stage-three tactics in a stage-one business: hiring,
                  tooling and channel breadth bought before the first thing is proven.
                </p>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Name your stage before choosing a tactic. A great stage-three recommendation applied to
                    a stage-one business is indistinguishable from bad advice.
                  </p>
                </div>
                <h3>The transitions, which is where it breaks</h3>
                <ul className="grw-bullets">
                  <li>
                    <strong>Finding it to repeatable:</strong> the founder stops being the system. Things
                    get written down, and the first person is hired for the part that is already working.
                  </li>
                  <li>
                    <strong>Repeatable to scaling:</strong> forecasting becomes real. Stock, cash and lead
                    times start deciding what is possible before marketing does.
                  </li>
                  <li>
                    <strong>Scaling to defending:</strong> growth rate slows and margin becomes the number
                    that matters. Teams that keep optimising for growth rate here usually buy it with margin
                    they cannot spare.
                  </li>
                </ul>
                <p>
                  Each transition looks like a plateau from the inside. It usually is not; it is a business
                  that has run out of the thing that worked at the previous stage and has not yet built the
                  thing that works at the next one.
                </p>
              </article>

              {/* Chapter 03 */}
              <article className="grw-chapter" id="ch-aov">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="grw-chapter-time">5 min</span>
                </p>
                <h2>Order value and pricing</h2>
                <p className="grw-standfirst">
                  The least-worked term, and the one where every extra pound arrives at close to full margin.
                </p>
                <p>
                  Average order value is the least-worked term in the equation and frequently the fastest to
                  move. It requires no new customers, no additional media spend and no change to the funnel
                  &mdash; and every pound added to it flows through at close to full contribution margin,
                  which is not true of a pound of new revenue from traffic.
                </p>
                <h3>Five ways it moves, in rough order of effort</h3>
                <div className="grw-table">
                  <div className="grw-trow grw-thead">
                    <p>Lever</p>
                    <p>What it changes</p>
                    <p>Watch out for</p>
                  </div>
                  {leverRows.map((row) => (
                    <div className="grw-trow" key={row.lever}>
                      <p>{row.lever}</p>
                      <p>{row.changes}</p>
                      <p>{row.watch}</p>
                    </div>
                  ))}
                </div>
                <p className="grw-after-para">
                  The first row is a setting. The last is a decision. Most stores have never deliberately
                  made either.
                </p>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Set the free-delivery threshold above your current median order value, not below it.
                    Below it, you are paying for delivery on orders that would have happened anyway.
                  </p>
                </div>
                <h3>Pricing, which nobody wants to touch</h3>
                <p>
                  A modest price increase is the single highest-leverage action available to most eCommerce
                  businesses, because it lands entirely in contribution. A five per cent increase on a thirty
                  per cent contribution product raises contribution by roughly a sixth, before any volume
                  effect. The volume effect is real and worth testing &mdash; but it is usually smaller than
                  the fear of it.
                </p>
                <ul className="grw-bullets">
                  <li>
                    <strong>Test on a segment or a subset of the range first,</strong> and watch conversion
                    rather than opinion.
                  </li>
                  <li>
                    <strong>Change the offer at the same time where you can.</strong> A better guarantee,
                    faster delivery or a larger size makes an increase legible rather than opportunistic.
                  </li>
                  <li>
                    <strong>Do not discount to defend a price rise.</strong> Promotional discounting is a
                    price decrease with extra steps, and it trains customers to wait.
                  </li>
                  <li>
                    <strong>Watch contribution, not revenue,</strong> for a full purchase cycle afterwards.
                  </li>
                </ul>
              </article>

              {/* Chapter 04 */}
              <article className="grw-chapter" id="ch-cash">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="grw-chapter-time">6 min</span>
                </p>
                <h2>Cash, inventory and the growth that kills</h2>
                <p className="grw-standfirst">
                  Growth consumes working capital before it produces profit. A profitable business can run
                  out of money, and many do.
                </p>
                <p>
                  More growing eCommerce businesses fail on cash than on competition. Growth consumes working
                  capital before it produces profit: stock is paid for before it sells, marketing is paid for
                  before the order arrives, and the faster you grow the wider that gap becomes. A profitable
                  business can run out of money, and many do.
                </p>
                <div className="grw-chapter-img">
                  <Image
                    src="/images/grw-cash.webp"
                    alt="Warehouse worker checking stock levels on a tablet beside stacked inventory"
                    width={1536}
                    height={960}
                  />
                  <p className="grw-caption">
                    Stock is cash in a box. How long it sits there is a growth constraint, not a warehouse
                    detail.
                  </p>
                </div>
                <h3>The cycle that decides how fast you can grow</h3>
                <div className="grw-cycle-grid">
                  {cycleCards.map((card) => (
                    <div className="grw-cycle-card" key={card.h4}>
                      <h4>{card.h4}</h4>
                      <p className="grw-cycle-day">{card.day}</p>
                      <p className="grw-cycle-note">{card.note}</p>
                    </div>
                  ))}
                </div>
                <p className="grw-after-para">
                  The distance between the first and last rows is how much cash growth requires. Shortening
                  it is a growth lever.
                </p>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Inventory turn is a growth metric. A business turning stock six times a year can fund
                    roughly twice the growth of one turning it three times, on identical margin and identical
                    capital.
                  </p>
                </div>
                <h3>What actually shortens the cycle</h3>
                <ul className="grw-bullets">
                  <li>
                    <strong>Negotiate supplier terms before negotiating price.</strong> Thirty days of
                    credit is frequently worth more to a growing business than two per cent off the unit
                    cost.
                  </li>
                  <li>
                    <strong>Order more often in smaller quantities</strong> where the unit economics allow.
                    The bulk discount that ties up six months of cash is rarely the bargain it looks like.
                  </li>
                  <li>
                    <strong>Kill the slow-moving tail.</strong> Products that turn once a year are cash you
                    have already spent, sitting still. Clear them and redeploy.
                  </li>
                  <li>
                    <strong>Forecast stock against a marketing plan,</strong> not against last year. A
                    campaign that sells out in week two costs more than it earns.
                  </li>
                  <li>
                    <strong>Know your settlement terms</strong> on every channel. Marketplaces and gateways
                    hold money for longer than founders expect.
                  </li>
                </ul>
                <p>
                  The practical test: work out how much cash a twenty per cent increase in volume would
                  require, before it produces any profit. If the answer is more than you have, twenty per
                  cent growth is not available this quarter regardless of how good the marketing plan is
                  &mdash; and that is a useful thing to know in advance rather than in month three.
                </p>
              </article>

              {/* Chapter 05 */}
              <article className="grw-chapter" id="ch-forecast">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="grw-chapter-time">5 min</span>
                </p>
                <h2>Forecasting and planning</h2>
                <p className="grw-standfirst">
                  Not a prediction and not a target &mdash; a shared assumption, written down, that makes
                  being wrong visible early.
                </p>
                <p>
                  A forecast is not a prediction and it is not a target. It is a shared assumption about
                  what will happen, written down so that everybody buying stock, booking media and hiring
                  people is working from the same set of numbers &mdash; and so that being wrong is visible
                  early enough to act on.
                </p>
                <h3>Build it from the five terms</h3>
                <ol className="grw-steps">
                  <li>
                    <p>
                      <span className="grw-step-num">1</span>
                      <span>
                        <strong>Start from sessions by channel,</strong> with the organic line grown
                        conservatively and the paid line tied to a budget you have actually committed.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">2</span>
                      <span>
                        <strong>Apply conversion rate by channel and device,</strong> not a blended figure.
                        The mix change is usually where forecasts go wrong.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">3</span>
                      <span>
                        <strong>Apply order value and expected mix,</strong> including any promotional
                        periods that shift it.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">4</span>
                      <span>
                        <strong>Add returning customer revenue separately,</strong> built from cohort repeat
                        rates rather than a percentage guess.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">5</span>
                      <span>
                        <strong>Convert to contribution,</strong> then to cash with the timing from chapter
                        four. Revenue forecasts that never become cash forecasts are how stores get
                        surprised.
                      </span>
                    </p>
                  </li>
                </ol>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Forecast contribution and cash, not just revenue. A revenue forecast that comes true
                    while cash runs out is a forecast that was measuring the wrong thing.
                  </p>
                </div>
                <h3>Three rules that keep it useful</h3>
                <ul className="grw-bullets">
                  <li>
                    <strong>Re-forecast monthly, keep the original.</strong> The gap between the two is the
                    most useful management information in the business.
                  </li>
                  <li>
                    <strong>Write the assumptions next to the numbers.</strong> A forecast without
                    assumptions cannot be debugged when it is wrong, only argued about.
                  </li>
                  <li>
                    <strong>Build a downside case and decide the trigger.</strong> What you would stop
                    doing at minus twenty per cent, agreed in advance, is worth more than a more accurate
                    base case.
                  </li>
                </ul>
                <p>
                  Seasonality deserves its own note: most eCommerce businesses have a shape to their year,
                  and a plan that spends evenly across it is wrong twice. Build the forecast on your own
                  last two years rather than on a category benchmark, and fund the peak from the trough
                  rather than from optimism.
                </p>
              </article>

              {/* Chapter 06 */}
              <article className="grw-chapter" id="ch-cadence">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="grw-chapter-time">4 min</span>
                </p>
                <h2>The operating cadence</h2>
                <p className="grw-standfirst">
                  Four rhythms at four altitudes, each ending in a decision. This is what turns the previous
                  chapters into growth.
                </p>
                <p>
                  Everything in the previous five chapters only produces growth if somebody looks at it on a
                  schedule and changes something as a result. The businesses that compound are rarely the
                  ones with better ideas; they are the ones with a cadence that turns numbers into decisions
                  before the quarter is over.
                </p>
                <div className="grw-chapter-img">
                  <Image
                    src="/images/grw-cadence.webp"
                    alt="Team reviewing financial charts on a whiteboard during a monthly business review"
                    width={1536}
                    height={960}
                  />
                  <p className="grw-caption">
                    A meeting that ends without a decision is a status update. Growth comes from the
                    decisions.
                  </p>
                </div>
                <h3>A cadence that works at most sizes</h3>
                <div className="grw-table">
                  <div className="grw-trow grw-thead">
                    <p>Rhythm</p>
                    <p>What is reviewed</p>
                    <p>What comes out of it</p>
                  </div>
                  {cadenceRows.map((row) => (
                    <div className="grw-trow" key={row.rhythm}>
                      <p>{row.rhythm}</p>
                      <p>{row.reviewed}</p>
                      <p>{row.outcome}</p>
                    </div>
                  ))}
                </div>
                <p className="grw-after-para">
                  Four rhythms, each with a different altitude. Collapsing them into one weekly meeting
                  produces a lot of talking about last week.
                </p>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Every review should end with something to stop doing. A cadence that only ever adds work
                    is a cadence that will be abandoned within two quarters.
                  </p>
                </div>
                <h3>The numbers that belong in the monthly</h3>
                <ul className="grw-bullets">
                  <li>
                    <strong>The five terms of the equation,</strong> with last month and last year beside
                    them.
                  </li>
                  <li>
                    <strong>Blended contribution and blended CAC,</strong> reconciled to the accounts rather
                    than summed from platforms.
                  </li>
                  <li>
                    <strong>New versus returning revenue,</strong> separated, so growth is distinguishable
                    from harvesting.
                  </li>
                  <li>
                    <strong>Cash position and inventory turn,</strong> which together decide how fast
                    anything else is allowed to move.
                  </li>
                  <li>
                    <strong>Forecast versus actual, with the variance explained</strong> in one sentence per
                    line.
                  </li>
                </ul>
                <p>
                  Five things, one page. If the monthly pack runs to thirty slides, the discussion will be
                  about the pack rather than about the business, and the decision that was supposed to come
                  out of it will be deferred to next month.
                </p>
              </article>

              {/* Chapter 07 */}
              <article className="grw-chapter" id="ch-team">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="grw-chapter-time">4 min</span>
                </p>
                <h2>Team, agencies and what to keep in-house</h2>
                <p className="grw-standfirst">
                  Not in-house versus agency &mdash; which capabilities are the business, and which are
                  better rented.
                </p>
                <p>
                  At some point growth stops being a question of what to do and becomes a question of who
                  does it. The decision is not really in-house versus agency; it is which capabilities are
                  so central to your business that they must live inside it, and which are better rented from
                  people who do them every day.
                </p>
                <h3>A test for what belongs in-house</h3>
                <ul className="grw-bullets">
                  <li>
                    <strong>Does it touch the customer relationship or the product?</strong> Merchandising,
                    service, brand and range decisions belong inside. They are the business.
                  </li>
                  <li>
                    <strong>Does it require deep knowledge of your catalogue?</strong> Keep it close, or
                    accept a long ramp for whoever you bring in.
                  </li>
                  <li>
                    <strong>Is it a specialism with a steep, changing learning curve?</strong> Paid media,
                    technical SEO and development are the usual candidates for renting.
                  </li>
                  <li>
                    <strong>Can you keep one person busy and good at it?</strong> A half-time specialist is
                    usually a specialist who falls behind, and the work looks fine until it suddenly does
                    not.
                  </li>
                </ul>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Never outsource the part you cannot evaluate. If nobody internally can tell whether the
                    work is good, no agency relationship will save you &mdash; and the first honest
                    conversation will come a year late.
                  </p>
                </div>
                <h3>Hiring in the right order</h3>
                <ol className="grw-steps">
                  <li>
                    <p>
                      <span className="grw-step-num">1</span>
                      <span>
                        <strong>Hire for the thing that is already working</strong> and constrained by the
                        founder&rsquo;s time. That is the hire that pays back fastest.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">2</span>
                      <span>
                        <strong>Then hire operations,</strong> because growth breaks fulfilment, stock and
                        service before it breaks marketing.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">3</span>
                      <span>
                        <strong>Then hire the specialism you use most,</strong> and only once there is
                        enough of it to fill a role properly.
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="grw-step-num">4</span>
                      <span>
                        <strong>Keep an internal owner for anything you rent.</strong> Not to do the work,
                        but to judge it and to hold the numbers.
                      </span>
                    </p>
                  </li>
                </ol>
                <p>
                  The honest version of this chapter from an agency: the engagements that work are the ones
                  where somebody on the client side owns the number and can argue with us about it. The ones
                  that fail are the ones where the work was handed over entirely and nobody inside the
                  business could tell whether it was any good.
                </p>
                <div className="grw-how-we-work">
                  <p>
                    Our how-we-work page sets out what we take on, what stays with you and what the first
                    ninety days look like.
                  </p>
                  <Link href="/how-we-work/" className="grw-btn-outline">
                    See how we work
                  </Link>
                </div>
              </article>

              {/* Chapter 08 */}
              <article className="grw-chapter" id="ch-limits">
                <p className="grw-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="grw-chapter-time">3 min</span>
                </p>
                <h2>When growth is the wrong goal</h2>
                <p className="grw-standfirst">
                  Four situations where pursuing growth is the most expensive decision available, and what to
                  optimise instead.
                </p>
                <p>
                  Not every business should grow as fast as it can, and an agency saying so is unusual
                  enough to be worth saying plainly. Growth is a means. There are situations where pursuing
                  it is the most expensive decision available, and recognising them is part of running the
                  business well.
                </p>
                <h3>Four situations where growth is the wrong goal</h3>
                <div className="grw-table">
                  <div className="grw-trow grw-thead">
                    <p>Situation</p>
                    <p>What growth does</p>
                    <p>What to do instead</p>
                  </div>
                  {limitRows.map((row) => (
                    <div className="grw-trow" key={row.situation}>
                      <p>{row.situation}</p>
                      <p>{row.does}</p>
                      <p>{row.instead}</p>
                    </div>
                  ))}
                </div>
                <p className="grw-after-para">
                  The last row is the one nobody writes about. A smaller, more profitable, less fragile
                  business is a legitimate objective.
                </p>
                <div className="grw-takeaway">
                  <p className="grw-takeaway-label">KEY TAKEAWAY</p>
                  <p>
                    Growth that costs more than it returns is not growth; it is a subsidy you are paying to
                    your customers and your platforms. Contribution is the test, and it is worth applying
                    before the plan rather than after it.
                  </p>
                </div>
                <h3>What to optimise instead</h3>
                <ul className="grw-bullets">
                  <li>
                    <strong>Profit per order,</strong> which usually responds to range and pricing faster
                    than to volume.
                  </li>
                  <li>
                    <strong>Fragility,</strong> which means channel concentration, supplier concentration
                    and key-person risk. All three are quietly more dangerous than slow growth.
                  </li>
                  <li>
                    <strong>Owner time,</strong> which is a real constraint and rarely appears in any plan.
                  </li>
                  <li>
                    <strong>Optionality,</strong> which is what a cash buffer and low fixed costs actually
                    buy you when a channel or a supplier changes without warning.
                  </li>
                </ul>

                {/* Expert View (last child of the chapter-8 container in control) */}
                <div className="grw-expert">
                  <p className="grw-expert-label">EXPERT VIEW</p>
                  <p className="grw-expert-quote">
                    &ldquo;The most useful thing we have told some clients is that the growth plan they
                    asked for would make their business worse. A smaller business that keeps its margin and
                    its owner is a better outcome than a larger one that keeps neither.&rdquo;
                  </p>
                  <p className="grw-expert-attr">
                    <strong>Dazzle Commerce</strong> &middot; Growth strategy team
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="grw-page section" id="grw-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="The three arguments that come up on almost every growth plan we are asked to review."
          />
          <div className="grw-examples-grid">
            <div className="grw-example-card">
              <p className="grw-example-eyebrow">WHICH LEVER</p>
              <h3>Buying traffic to fix an order value problem</h3>
              <div className="grw-before-after">
                <p>
                  <strong>Before</strong>
                  <br />
                  Media budget raised 40% with average order value flat at &pound;46
                </p>
                <p>
                  <strong>After</strong>
                  <br />
                  Budget held; delivery threshold moved above median, two bundles launched
                </p>
              </div>
              <p>
                Order value moved 11% in a quarter at almost no cost, and every pound of it arrived at full
                contribution. The media increase would have bought the same revenue at a third of the margin.
              </p>
            </div>
            <div className="grw-example-card">
              <p className="grw-example-eyebrow">CASH</p>
              <h3>A growth plan the balance sheet could not fund</h3>
              <div className="grw-before-after">
                <p>
                  <strong>Before</strong>
                  <br />
                  Plan for 45% growth on 90-day supplier terms and a 3x stock turn
                </p>
                <p>
                  <strong>After</strong>
                  <br />
                  Plan rebuilt at 20%, with supplier terms renegotiated and the slow tail cleared
                </p>
              </div>
              <p>
                The original plan needed more working capital than the business had. Twenty per cent that is
                funded beats forty-five per cent that runs out of money in month five.
              </p>
            </div>
            <div className="grw-example-card">
              <p className="grw-example-eyebrow">OBJECTIVE</p>
              <h3>Growth as the default goal</h3>
              <div className="grw-before-after">
                <p>
                  <strong>Before</strong>
                  <br />
                  Target set at 30% revenue growth, contribution margin unexamined
                </p>
                <p>
                  <strong>After</strong>
                  <br />
                  Target set on contribution, with revenue growth allowed to land where it lands
                </p>
              </div>
              <p>
                Revenue growth was being bought with discounting and paid media at negative contribution.
                Changing the target changed the decisions underneath it within one quarter.
              </p>
            </div>
          </div>
          <p className="grw-examples-disclaimer">
            Anonymised from businesses we work with. The shapes recur; the numbers will not match yours
            exactly.
          </p>
        </div>
      </section>

      {/* Three checklists */}
      <section className="grw-page section" id="grw-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="grw-checklists-grid">
            <div className="grw-checklist-card">
              <h3>The equation, once a quarter</h3>
              <p className="grw-checklist-sub">Ninety minutes with twelve months of data.</p>
              <ul className="grw-checklist-list">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>All five terms written out monthly for the last twelve months</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Value of a 10% improvement in each, in contribution</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Cost of a 10% improvement in each, in money and attention</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Terms ranked by value divided by cost</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>This quarter&rsquo;s single priority written in one sentence</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Stage named, and tactics checked against it</span>
                </li>
              </ul>
            </div>
            <div className="grw-checklist-card">
              <h3>Cash and stock, monthly</h3>
              <p className="grw-checklist-sub">The constraint that decides how fast anything moves.</p>
              <ul className="grw-checklist-list">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Cash conversion cycle measured end to end</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Inventory turn calculated, by product group not blended</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Slow-moving tail identified and a clearance decision made</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Supplier terms reviewed, credit negotiated before price</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Settlement terms known for every channel</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Working capital required by the growth plan calculated</span>
                </li>
              </ul>
            </div>
            <div className="grw-checklist-card">
              <h3>The monthly pack</h3>
              <p className="grw-checklist-sub">One page, five things, one decision.</p>
              <ul className="grw-checklist-list">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>The five terms with last month and last year beside them</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Blended contribution and blended CAC, reconciled to the accounts</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>New versus returning revenue, separated</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Cash position and inventory turn</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Forecast versus actual, variance explained in one sentence per line</span>
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>One thing to stop doing, agreed and dated</span>
                </li>
              </ul>
            </div>
          </div>
          <p className="grw-checklists-close">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="grw-page section" id="grw-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="grw-frameworks-wrap">
            <p className="grw-framework-label">FRAMEWORK ONE</p>
            <h3>The lever ranking</h3>
            <p className="grw-framework-intro">
              Every growth argument is really an argument about which term to work on. Rank them the same way
              every quarter: what a ten per cent improvement is worth in contribution, against what it costs
              to get. Traffic rarely wins, which is the point of doing it.
            </p>
            <div className="grw-table">
              <div className="grw-trow grw-thead">
                <p>Term</p>
                <p>Typical cost to move 10%</p>
                <p>Durability</p>
              </div>
              {rankRows.map((row) => (
                <div className="grw-trow" key={row.term}>
                  <p>{row.term}</p>
                  <p>{row.cost}</p>
                  <p>{row.durability}</p>
                </div>
              ))}
            </div>
            <p className="grw-after-para">
              Costs vary by business, which is why you rank your own rather than adopting this one. The
              ordering is what usually surprises people.
            </p>
            <p className="grw-framework-close">
              Pick one term per quarter. A plan that improves all five at once is a list of intentions.
            </p>
            <div className="grw-framework-two">
              <p className="grw-framework-label">FRAMEWORK TWO</p>
              <h3>The growth priority order</h3>
              <p className="grw-framework-intro">
                When a business needs everything doing, the order matters more than the list. Each step
                assumes the one above it has cleared, because a growth plan at step six is unfundable while
                step two is wrong.
              </p>
              <ol className="grw-steps">
                <li>
                  <p>
                    <span className="grw-step-num">1</span>
                    <span>
                      <strong>Contribution.</strong> Know it per product group. Growth on negative
                      contribution multiplies a loss.
                    </span>
                  </p>
                </li>
                <li>
                  <p>
                    <span className="grw-step-num">2</span>
                    <span>
                      <strong>Cash.</strong> Measure the cycle and the working capital a plan would consume.
                      This sets the speed limit.
                    </span>
                  </p>
                </li>
                <li>
                  <p>
                    <span className="grw-step-num">3</span>
                    <span>
                      <strong>Stage.</strong> Name it, so the tactics chosen belong to the business you
                      actually have.
                    </span>
                  </p>
                </li>
                <li>
                  <p>
                    <span className="grw-step-num">4</span>
                    <span>
                      <strong>The lever.</strong> Rank the five terms and pick one for the quarter.
                    </span>
                  </p>
                </li>
                <li>
                  <p>
                    <span className="grw-step-num">5</span>
                    <span>
                      <strong>The plan.</strong> Built from the five terms, converted to contribution and
                      then to cash.
                    </span>
                  </p>
                </li>
                <li>
                  <p>
                    <span className="grw-step-num">6</span>
                    <span>
                      <strong>The cadence.</strong> Weekly, monthly, quarterly, annual &mdash; each ending
                      in a decision.
                    </span>
                  </p>
                </li>
                <li>
                  <p>
                    <span className="grw-step-num">7</span>
                    <span>
                      <strong>The team.</strong> Hire for what is already working and constrained; rent the
                      specialisms.
                    </span>
                  </p>
                </li>
              </ol>
              <p className="grw-framework-close">
                If any step produces the answer that growth is the wrong goal right now, that is a legitimate
                result of running the order properly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* In summary */}
      <section className="grw-page section" id="grw-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="grw-takeaways-card">
            <ol className="grw-steps">
              {takeaways.map((item, i) => (
                <li key={item.slice(0, 20)}>
                  <p>
                    <span className="grw-step-num">{i + 1}</span>
                    <span>{item}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <p className="grw-takeaways-close">
            If you want a single first action: write all five terms out monthly for the last twelve months on
            one sheet. Most businesses have never seen them side by side.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="grw-page section" id="grw-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="grw-services-grid">
            <div className="grw-service-card">
              <span className="grw-service-icon">
                <i className="fa-solid fa-chart-line" aria-hidden="true" />
              </span>
              <h3>
                <Link href="/ecommerce-growth-assessment/">Growth Assessment</Link>
              </h3>
              <p>
                The twelve-point diagnosis that names which term of the equation is actually your constraint.
              </p>
              <Link href="/ecommerce-growth-assessment/" className="grw-read-more">
                Read more &rarr;
              </Link>
            </div>
            <div className="grw-service-card">
              <span className="grw-service-icon">
                <i className="fa-solid fa-boxes-packing" aria-hidden="true" />
              </span>
              <h3>
                <Link href="/ecommerce-management/">eCommerce Management</Link>
              </h3>
              <p>
                Catalogue, stock, fulfilment and service &mdash; the operational half that chapter four makes
                the speed limit.
              </p>
              <Link href="/ecommerce-management/" className="grw-read-more">
                Read more &rarr;
              </Link>
            </div>
            <div className="grw-service-card">
              <span className="grw-service-icon">
                <i className="fa-solid fa-bullseye" aria-hidden="true" />
              </span>
              <h3>
                <Link href="/ecommerce-marketing/">eCommerce Marketing</Link>
              </h3>
              <p>
                The channel work, run against contribution once the equation has told you which term to move.
              </p>
              <Link href="/ecommerce-marketing/" className="grw-read-more">
                Read more &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="grw-page section" id="grw-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
          />
          <p className="grw-related-intro">
            The rest of the guide library, all published in full &mdash; plus the{" "}
            <Link href="/tools/ecommerce-revenue-calculator/">revenue</Link>,{" "}
            <Link href="/tools/customer-acquisition-cost-calculator/">acquisition cost</Link> and{" "}
            <Link href="/tools/customer-lifetime-value-calculator/">lifetime value</Link> calculators behind
            the growth equation.
          </p>
          <div className="grw-related-grid">
            <div className="grw-related-card">
              <Image
                src="/images/gdx-mkg.webp"
                alt="eCommerce marketing team reviewing channel performance charts in a planning meeting"
                width={1792}
                height={1344}
              />
              <h4>Complete guide &middot; 37 min</h4>
              <h3>
                <Link href="/guides/ecommerce-marketing/">
                  The Complete Guide to eCommerce Marketing
                </Link>
              </h3>
              <p>
                The channel half: which channel does which job, and how to measure it when attribution is
                broken.
              </p>
            </div>
            <div className="grw-related-card">
              <Image
                src="/images/gdx-crg.webp"
                alt="Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost"
                width={1792}
                height={1344}
              />
              <h4>Complete guide &middot; 37 min</h4>
              <h3>
                <Link href="/guides/ecommerce-cro/">
                  eCommerce Conversion Rate Optimization Guide
                </Link>
              </h3>
              <p>
                The second term of the equation in full, including how to test it at realistic traffic.
              </p>
            </div>
            <div className="grw-related-card">
              <Image
                src="/images/gdx-ret.webp"
                alt="Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace"
                width={1792}
                height={1344}
              />
              <h4>Complete guide &middot; 38 min</h4>
              <h3>
                <Link href="/guides/customer-retention/">
                  eCommerce Customer Retention &amp; Email Marketing Guide
                </Link>
              </h3>
              <p>
                The fourth term: purchase frequency, and why it raises what you can pay for a customer.
              </p>
            </div>
          </div>
          <div className="grw-all-guides">
            <Link href="/guides/" className="grw-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="grw-page section final-cta-blue grw-cta" id="grw-cta">
        <div className="container">
          <div className="grw-cta-head">
            <h2>Want this run on your business rather than read about it?</h2>
            <p className="grw-cta-lead">
              We open by naming which term of the growth equation is actually movable at your stage, then
              build the plan and the cadence around it.
            </p>
            <div className="grw-cta-btns">
              <Link href="/contact/" className="grw-cta-btn-white">
                Book a growth conversation
              </Link>
              <Link href="/ecommerce-growth-assessment/" className="grw-cta-btn-ghost">
                Run the growth assessment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
