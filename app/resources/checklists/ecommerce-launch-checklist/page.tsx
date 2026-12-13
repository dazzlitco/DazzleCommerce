import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "eCommerce Launch Checklist: 42 Checks Before Go-Live",
  description:
    "What to confirm before an online store goes live, from margin and shipping model through checkout, tax, analytics and the first fortnight after launch.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/ecommerce-launch-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/ecommerce-launch-checklist/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Launch Checklist: 42 Checks Before Go-Live",
    description:
      "What to confirm before an online store goes live, from margin and shipping model through checkout, tax, analytics and the first fortnight after launch.",
    modifiedTime: "2026-09-12T21:40:39-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/bigcommerce-agency-hero.jpg",
        width: 1600,
        height: 1067,
        alt: "Online store owner checking a parcel beside a laptop and packed orders",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Launch Checklist: 42 Checks Before Go-Live",
    description:
      "What to confirm before an online store goes live, from margin and shipping model through checkout, tax, analytics and the first fortnight after launch.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/bigcommerce-agency-hero.jpg",
    ],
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
  lead?: string;
}) {
  return (
    <div className="chklaunch-head">
      <p className="chklaunch-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="chklaunch-lead">{lead}</p> : null}
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "42 checks" },
  { label: "TIME TO RUN", value: "A day, spread over the final fortnight" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Founder or project lead" },
];

const beforeChecks = [
  "A landed cost figure per product, however rough",
  "Carrier rates for the zones you will actually ship to",
  "Access to the domain, DNS and whatever you build on",
  "One person who can say no to the launch date",
];

type Check = { title: string; body: React.ReactNode };
type Block = {
  id: string;
  num: string;
  count: string;
  title: string;
  intro: string;
  img?: string;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
  checks: Check[];
};

const blocks: Block[] = [
  {
    id: "chklaunch-money",
    num: "SECTION 01",
    count: "7 checks",
    title: "The commercial model",
    intro:
      "The section most launch checklists skip. Every check here is cheap now and expensive to change once customers have seen a price.",
    checks: [
      {
        title: "Calculate landed cost per product, not invoice cost",
        body: "Include duty, inbound freight and payment processing. Most first-time sellers overstate margin by several points here and price accordingly.",
      },
      {
        title: "Model delivery cost by zone and weight before setting any shipping rule",
        body: "Orders travelling far cost several times more to deliver. A flat national rate set on a light product quietly loses money on every heavy, distant order.",
      },
      {
        title: "Set the free-delivery threshold from contribution, not from a competitor",
        body: "The threshold has to leave contribution after carriage at the average order value it produces. Copying a larger competitor is how thin-margin stores fund their rivals.",
      },
      {
        title: "Decide your returns policy and who pays for return postage",
        body: "It is a pricing decision, not a customer service one. Free returns on a low-margin category can erase the margin entirely.",
      },
      {
        title: "Confirm you know your break-even before you spend anything on ads",
        body: (
          <>
            The{" "}
            <Link href="/tools/break-even-roas-calculator/">
              break-even ROAS calculator
            </Link>{" "}
            takes two minutes. Launching paid media without it is guessing with money.
          </>
        ),
      },
      {
        title: "Check tax registration and collection for every region you will sell into",
        body: "Thresholds vary and back-taxes are not forgiven because a launch was rushed.",
      },
      {
        title: "Write the terms, privacy and returns pages before launch, not after",
        body: "They are a legal requirement in most markets and a trust signal in all of them. A store with no returns page converts worse.",
      },
    ],
  },
  {
    id: "chklaunch-catalogue",
    num: "SECTION 02",
    count: "7 checks",
    title: "Catalogue and content",
    intro:
      "What is on the shelf, and whether anybody could find or understand it. Structural decisions here become redirects later.",
    checks: [
      {
        title: "Settle URL structure before a single product is published",
        body: "Changing it after launch means a redirect map. Decide the pattern for products, collections and pages now and stick to it.",
      },
      {
        title: "Create a collection or category page for every term people actually search",
        body: "Not one per internal catalogue division. The categories people search for and the ones your supplier uses are rarely the same.",
      },
      {
        title: "Write unique descriptions for your top twenty products by expected revenue",
        body: "Supplier copy on every product gives search engines no reason to prefer you. Twenty is achievable before launch; two hundred is not.",
      },
      {
        title: "Check every product has a price, stock level, image and shipping weight",
        body: "A missing weight breaks rate calculation at checkout. Export the catalogue and sort by blank cells.",
      },
      {
        title: "Add alt text to product imagery",
        body: "Accessibility requirement, and the only way image search can read your catalogue.",
      },
      {
        title: "Confirm images are compressed and sized for the slot they render into",
        body: "Launch-day traffic is the worst time to discover the homepage ships four megabytes of hero image.",
      },
      {
        title: "Write the About and Contact pages properly",
        body: "On a brand nobody has heard of, these are the pages that decide whether a first order happens at all.",
      },
    ],
  },
  {
    id: "chklaunch-checkout",
    num: "SECTION 03",
    count: "7 checks",
    title: "Checkout, payments and delivery promise",
    intro:
      "The part where money changes hands, and where an untested assumption costs you a real order rather than a hypothetical one.",
    img: "/images/tcb-cro.webp",
    width: 1200,
    height: 750,
    alt: "Online checkout screen on a laptop against a plain background",
    caption:
      "Place a real order on a real card, then refund it. Test-mode passing is not the same as working.",
    checks: [
      {
        title: "Complete a real purchase with a real card, then refund it",
        body: "Test mode does not exercise the same path. Do this on desktop and on a phone, as a guest and as a signed-in customer.",
      },
      {
        title: "Show total cost including delivery before the final checkout step",
        body: "Unexpected extra cost at the end is the most frequently given reason for abandoning a checkout. Showing it early costs you nothing and keeps the orders that were real.",
      },
      {
        title: "Enable guest checkout",
        body: "Forcing account creation before a first purchase removes orders from people who have never bought from you before, which at launch is everybody.",
      },
      {
        title: "Quote a delivery window you can actually hit for every postcode band",
        body: "An accurate three days beats an optimistic two. Promises you miss generate refunds and support load from your very first customers.",
      },
      {
        title: "Test every payment method you have enabled, including wallets",
        body: "An Apple Pay button that fails silently on one browser is invisible to you and fatal to conversion.",
      },
      {
        title: "Confirm order confirmation and shipping notification emails send and read correctly",
        body: "Check on a phone. Transactional email is opened more than anything else you will ever send.",
      },
      {
        title: "Set up abandoned checkout recovery before launch, not after",
        body: "It is the one flow that pays for itself immediately, and it needs live traffic to start learning.",
      },
    ],
  },
  {
    id: "chklaunch-tech",
    num: "SECTION 04",
    count: "7 checks",
    title: "Technical and measurement",
    intro:
      "Get this wrong and you will spend the first quarter unable to tell whether anything is working.",
    checks: [
      {
        title: "Install analytics and verify it reconciles to store revenue on your test order",
        body: "Do it with the refund too. If the numbers disagree at launch they will disagree forever, and every decision after that rests on a wrong figure.",
      },
      {
        title: "Verify the domain in Search Console and submit the sitemap",
        body: "Do it on day one so you have data from the beginning rather than from whenever somebody remembers.",
      },
      {
        title: "Confirm the staging or development site is not indexable",
        body: "A crawlable staging copy competing with your live store is a common and entirely avoidable launch failure.",
      },
      {
        title: "Remove the site-wide noindex you set during the build",
        body: "Every platform has one. Forgetting to remove it is the single most common launch mistake there is.",
      },
      {
        title: "Check HTTPS is enforced sitewide and no mixed content warnings appear",
        body: "One insecure image on a checkout page is enough to show a browser warning at the worst possible moment.",
      },
      {
        title: "Test on a mid-range Android phone over a throttled connection",
        body: "Not the newest iPhone on office wifi. Measure Largest Contentful Paint on a product page and aim under 2.5 seconds.",
      },
      {
        title: "Set up consent management appropriate to your markets",
        body: "Retrofitting consent after launch usually means losing the first months of analytics data.",
      },
    ],
  },
  {
    id: "chklaunch-qa",
    num: "SECTION 05",
    count: "7 checks",
    title: "Go-live QA",
    intro:
      "The day-before pass. Somebody who did not build the site should do this, because the person who built it cannot see it any more.",
    checks: [
      {
        title: "Click every link in the header, footer and main navigation",
        body: "Tedious, fast, and it catches the broken link that would otherwise sit there for a month.",
      },
      {
        title: "View the site on a phone, a tablet and a desktop",
        body: "Check the basket, the checkout and one product page on each. Most launch defects are layout failures at one breakpoint.",
      },
      {
        title: "Proofread prices, and then proofread them again",
        body: "A misplaced decimal is the one mistake you cannot undo once orders arrive.",
      },
      {
        title: "Submit every form on the site and confirm somebody receives it",
        body: "Contact forms that go nowhere are the most common silent failure on a new store.",
      },
      {
        title: "Confirm 404s return a useful page with a route back into the catalogue",
        body: "You will have broken links. What matters is whether they lose the visitor.",
      },
      {
        title: "Check search on your own site returns sensible results for your top ten products",
        body: "Internal search is used by high-intent visitors and is almost never tested before launch.",
      },
      {
        title: "Agree who is watching on launch day and how they will be reached",
        body: "A named person, a channel, and a decision in advance about what would justify rolling back.",
      },
    ],
  },
  {
    id: "chklaunch-after",
    num: "SECTION 06",
    count: "7 checks",
    title: "The first fortnight",
    intro:
      "Launch is not the finish line. These are the checks that catch what only appears once real people are using the store.",
    checks: [
      {
        title: "Watch for failed payments and checkout errors daily for two weeks",
        body: "Early payment failures are usually configuration, not customers. They are also invisible unless somebody looks.",
      },
      {
        title: "Read every support message properly",
        body: "The first fifty customer questions are the most valuable product research you will ever get, and they are free.",
      },
      {
        title: "Check Search Console coverage for anything unexpectedly excluded",
        body: "Launch-time indexation problems are cheap to fix in week one and expensive in month six.",
      },
      {
        title: "Compare your actual delivery times against what you promised",
        body: "If you are missing the quoted window, change the quote rather than hoping the carrier improves.",
      },
      {
        title: "Confirm the abandoned checkout flow is sending and converting",
        body: "It is the flow most likely to be misconfigured and the one that pays back fastest.",
      },
      {
        title: "Record a baseline before you spend on acquisition",
        body: "Conversion rate, average order value, abandonment. Without these you cannot tell whether any spend worked.",
      },
      {
        title: "Resist adding apps and features for the first month",
        body: "Every addition is script weight and a new failure point. Let the store be boring and stable while you learn what it needs.",
      },
    ],
  },
];

const wrong = [
  {
    icon: "fa-truck-fast",
    title: "Copying a competitor’s free-delivery threshold",
    body: "Their margin, weight profile and volume are not yours. A threshold that works for a large competitor can be loss-making on every order you take.",
  },
  {
    icon: "fa-eye-slash",
    title: "Leaving the build-time noindex in place",
    body: "The most common launch mistake there is. Weeks of wondering why nothing ranks, for a setting nobody thought to check.",
  },
  {
    icon: "fa-bullhorn",
    title: "Buying traffic on day one",
    body: "Before analytics is verified and before break-even is known, ad spend is an expensive way to generate data you cannot read.",
  },
  {
    icon: "fa-clock",
    title: "Promising a delivery window to win the sale",
    body: "An optimistic promise converts slightly better and generates refunds, support load and bad reviews from your very first customers.",
  },
  {
    icon: "fa-puzzle-piece",
    title: "Launching with twenty apps installed",
    body: "Each one is script weight and a failure point. Start minimal and add only what a real problem demands.",
  },
  {
    icon: "fa-calendar-xmark",
    title: "Treating the launch date as fixed",
    body: "Somebody has to be able to say the store is not ready. If nobody can, the date will beat the quality every time.",
  },
];

const sequenceRows: [string, string, string, string][] = [
  [
    "Before you build",
    "Landed cost, delivery economics, shipping model, tax",
    "These decide pricing, which decides everything downstream. Changing them after customers have seen prices is a repricing exercise.",
    "Very high",
  ],
  [
    "During the build",
    "URL structure, collection architecture, top-twenty product copy",
    "Structural. Changing URLs later means a redirect map and a partial reset of everything you have earned.",
    "High",
  ],
  [
    "Two weeks out",
    "Analytics verification, checkout testing, consent, staging noindex",
    "Needs a working site but must not be left to launch week, when there is no time to fix what it finds.",
    "Medium",
  ],
  [
    "Day before",
    "Full QA pass by somebody who did not build it",
    "Fresh eyes on layout, links, forms and prices. An afternoon that saves your first customers from finding the bugs.",
    "Low but embarrassing",
  ],
  [
    "First fortnight",
    "Payment failures, support themes, indexation, delivery accuracy",
    "Only visible with real traffic. Cheap to fix in week one, entrenched by month six.",
    "Grows quickly",
  ],
];

const steps = [
  {
    num: "01",
    label: "STILL CHOOSING A PLATFORM",
    title: "Compare properly first",
    href: "/guides/comparisons/",
    body: "Platform choice decides what the next three years cost you. The comparisons set out where each one actually differs.",
    link: "See comparisons →",
  },
  {
    num: "02",
    label: "MOVING AN EXISTING STORE",
    title: "This is not your checklist",
    href: "/resources/checklists/ecommerce-migration-checklist/",
    body: "Replatforming has its own failure modes, mostly around redirects and preserved rankings. Use the migration checklist instead.",
    link: "Migration checklist →",
  },
  {
    num: "03",
    label: "LAUNCHED AND QUIET",
    title: "Find out what is missing",
    href: "/ecommerce-growth-assessment/",
    body: "Twelve checks with published thresholds, so you can see whether the problem is demand, conversion or measurement.",
    link: "Run the assessment →",
  },
  {
    num: "04",
    label: "WANT A SECOND PAIR OF EYES",
    title: "Have us review it",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines before you commit budget to acquisition.",
    link: "Request the free audit →",
  },
];

const faqs: Faq[] = [
  {
    q: "How long before launch should I start this?",
    a: "Two weeks for the full list, and the commercial section much earlier than that — ideally before the site is built, because pricing and shipping decide structure. The day-before pass is pure QA and takes an afternoon.",
  },
  {
    q: "What is the single most common launch mistake?",
    a: "Leaving the build-time noindex in place. After that, a free-delivery threshold copied from a bigger competitor, which quietly loses money on every distant or heavy order.",
  },
  {
    q: "Do I need all my products ready to launch?",
    a: "No. Launch with the range you can describe properly and photograph well. A hundred products with supplier copy converts worse than thirty with real descriptions, and it takes longer to fix.",
  },
  {
    q: "Should I run ads on launch day?",
    a: "Not until analytics is verified against a real order and you know your break-even. Spending before both is buying data you cannot read, at the moment you can least afford it.",
  },
  {
    q: "Is it worth delaying launch to get this right?",
    a: "For the commercial section, almost always. For the technical polish, rarely — a live store with small defects teaches you more than a perfect store that has not opened.",
  },
  {
    q: "What should I measure from day one?",
    a: "Conversion rate, average order value, checkout abandonment and delivery accuracy against what you promised. Four numbers, recorded before you spend anything, so later changes have a baseline.",
  },
  {
    q: "We are moving from another platform — can we use this?",
    a: (
      <>
        Partly. The commercial and QA sections apply, but replatforming has its own
        failure modes around redirects and preserved rankings. The{" "}
        <Link href="/resources/checklists/ecommerce-migration-checklist/">
          migration checklist
        </Link>{" "}
        covers those.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/tli-checklists.webp",
    width: 1920,
    height: 1280,
    alt: "A written checklist on a clipboard beside a laptop during eCommerce planning",
    label: "CHECKLIST",
    title: "eCommerce CRO checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "Forty checks across product page, basket, checkout, trust and measurement — the next thing to run once you have traffic.",
  },
  {
    img: "/images/crg-checkout.webp",
    width: 1536,
    height: 1024,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CALCULATOR",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "Work out what return on ad spend you need before you spend anything at all.",
  },
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    label: "FREE AUDIT",
    title: "Have us review before you spend",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, ranked into one constraint and a ninety-day sequence.",
  },
];

export default function EcommerceLaunchChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chklaunch-page chklaunch-hero" id="chklaunch-hero">
        <div className="container">
          <div className="chklaunch-hero-col">
            <p className="chklaunch-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>Launch</span>
            </p>
            <div className="chklaunch-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/ecommerce-development/">Go-live</Link>
            </div>
            <h1>eCommerce Launch Checklist</h1>
            <p className="chklaunch-hero-intro">
              Most launch checklists are lists of features to switch on. The expensive
              mistakes are commercial: a shipping model that loses money on every
              distant order, a margin nobody calculated, analytics that were never
              verified. Forty-two checks, with the money questions first and the
              go-live QA last.
            </p>
            <div className="chklaunch-meta">
              {meta.map((m) => (
                <div className="chklaunch-meta-cell" key={m.label}>
                  <p className="chklaunch-meta-label">{m.label}</p>
                  <p className="chklaunch-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chklaunch-hero-btns">
              <Link href="#chklaunch-list" className="chklaunch-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Go to the checklist
              </Link>
              <Link href="/resources/checklists/" className="chklaunch-btn-outline">
                All checklists
              </Link>
            </div>
            <div className="chklaunch-hero-img">
              <Image
                src="/images/bigcommerce-hero.webp"
                width={1920}
                height={1280}
                alt="Online store owner checking a parcel beside a laptop and packed orders"
                priority
              />
              <p className="chklaunch-caption">
                The checks that matter most cost nothing to run and are almost never on
                a launch plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chklaunch-page chklaunch-before" id="chklaunch-before">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="Run this twice"
            lead="Once about a fortnight out, while there is still time to change something, and once the day before you go live."
          />
          <div className="chklaunch-before-row">
            <div className="chklaunch-before-img">
              <Image
                src="/images/chkx-howto.webp"
                width={1920}
                height={1280}
                alt="Working through a printed checklist with a pen in an office"
              />
            </div>
            <div className="chklaunch-before-text">
              <p className="chklaunch-before-body">
                The first pass is the one that matters. Almost everything in the first
                two sections is expensive or impossible to change after launch — a
                shipping threshold set wrong becomes a promise customers have already
                seen, and a URL structure becomes a redirect map.
              </p>
              <p className="chklaunch-before-body">
                The second pass is pure QA: click everything, buy something, refund it.
                It takes an afternoon and it catches the failures that would otherwise
                be found by your first real customer.
              </p>
              <ul className="chklaunch-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + six sections */}
      <section className="section chklaunch-page chklaunch-list-sec" id="chklaunch-list">
        <div className="container">
          <div className="chklaunch-list-row">
            <div className="chklaunch-index-col">
              <div className="chklaunch-index-card">
                <p className="chklaunch-index-label">THE CHECKLIST</p>
                <ul>
                  {blocks.map((b, i) => (
                    <li key={b.id}>
                      <Link href={`#${b.id}`}>
                        <strong>{`0${i + 1}`}</strong>
                        {"  "}
                        {b.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="chklaunch-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chklaunch-block-wrap">
                  {i > 0 && <div className="chklaunch-divider" aria-hidden="true" />}
                  <div className="chklaunch-block" id={b.id}>
                    <div className="chklaunch-block-eyebrow">
                      <p className="chklaunch-block-sec">{b.num}</p>
                      <p className="chklaunch-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chklaunch-block-intro">{b.intro}</p>
                    {b.img ? (
                      <div className="chklaunch-block-img">
                        <Image
                          src={b.img}
                          width={b.width}
                          height={b.height}
                          alt={b.alt ?? ""}
                        />
                        <p className="chklaunch-caption">{b.caption}</p>
                      </div>
                    ) : null}
                    <div className="chklaunch-check-list">
                      {b.checks.map((c) => (
                        <article className="chklaunch-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chklaunch-check-text">
                            <h3>{c.title}</h3>
                            <p>{c.body}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §4 Getting it wrong */}
      <section className="section chklaunch-page chklaunch-wrong" id="chklaunch-wrong">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Getting it wrong"
            h2="Six ways launches go wrong"
            lead="None of these are technical failures. All of them are decisions made without the numbers."
          />
          <div className="chklaunch-wrong-grid">
            {wrong.map((m) => (
              <article className="chklaunch-icon-card" key={m.title}>
                <div className="chklaunch-icon-head">
                  <span className="chklaunch-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chklaunch-closing">
            If the commercial section is where you are least confident, stop and fix
            that before anything else on this list.
          </p>
        </div>
      </section>

      {/* §5 Sequencing */}
      <section className="section chklaunch-page chklaunch-sequence" id="chklaunch-sequence">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Sequencing"
            h2="What to do when"
            lead="Ordered by how expensive each becomes if you leave it until after go-live."
          />
          <div className="chklaunch-table-wrap">
            <div className="chklaunch-table">
              <div className="chklaunch-row chklaunch-row-head">
                <div className="chklaunch-cell-a">
                  <p>When</p>
                </div>
                <div className="chklaunch-cell-b">
                  <p>What</p>
                </div>
                <div className="chklaunch-cell-c">
                  <p>Why then</p>
                </div>
                <div className="chklaunch-cell-d">
                  <p>Cost of delay</p>
                </div>
              </div>
              {sequenceRows.map((r) => (
                <div className="chklaunch-row" key={r[0]}>
                  <div className="chklaunch-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chklaunch-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chklaunch-cell-c">
                    <p>{r[2]}</p>
                  </div>
                  <div className="chklaunch-cell-d">
                    <p>{r[3]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chklaunch-footnote">
              The pattern is simple: the commercial decisions are irreversible and the
              technical ones are not. Spend your scarce pre-launch attention
              accordingly.
            </p>
          </div>
        </div>
      </section>

      {/* §6 Where to go from here */}
      <section className="section chklaunch-page chklaunch-path" id="chklaunch-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="What next"
            h2="Where to go from here"
            lead="Four routes depending on where you are in the build."
          />
          <div className="chklaunch-step-grid">
            {steps.map((s) => (
              <article className="chklaunch-step-card" key={s.num}>
                <div className="chklaunch-step-top">
                  <p className="chklaunch-step-num">{s.num}</p>
                  <p className="chklaunch-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chklaunch-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chklaunch-page chklaunch-faq" id="chklaunch-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Launch FAQs"
            lead="What founders ask in the last fortnight."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related reading */}
      <section className="section chklaunch-page chklaunch-related" id="chklaunch-related">
        <div className="container">
          <SectionHead icon="fa-forward" eyebrow="Keep going" h2="Related reading" />
          <div className="chklaunch-rel-grid">
            {related.map((r) => (
              <article className="chklaunch-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chklaunch-all-guides">
            <Link href="/guides/" className="chklaunch-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chklaunch-page chklaunch-cta-sec">
        <div className="container">
          <div className="chklaunch-head">
            <h2>About to launch, or just did?</h2>
            <p className="chklaunch-lead">
              The free audit is most valuable in the first month, while decisions are
              still cheap to change and before acquisition budget has been committed.
            </p>
            <div className="chklaunch-cta-btns">
              <Link href="/ecommerce-audit/" className="chklaunch-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request the Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="chklaunch-cta-btn-ghost">
                Book a Strategy Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
