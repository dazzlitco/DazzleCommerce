import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "eCommerce CRO Checklist (40 Checks) | Dazzle Commerce",
  description:
    "A 40-point conversion checklist for product pages, basket and checkout. Run it before you buy a testing tool, in the order revenue usually leaks.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/ecommerce-cro-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/ecommerce-cro-checklist/",
    siteName: "Dazzle Commerce",
    title: "eCommerce CRO Checklist (40 Checks) | Dazzle Commerce",
    description:
      "A 40-point conversion checklist for product pages, basket and checkout. Run it before you buy a testing tool, in the order revenue usually leaks.",
    modifiedTime: "2026-09-11T11:26:37-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/chk-cro-hero.jpg",
        width: 1400,
        height: 935,
        alt: "Online checkout screen on a laptop against a plain background",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce CRO Checklist (40 Checks) | Dazzle Commerce",
    description:
      "A 40-point conversion checklist for product pages, basket and checkout. Run it before you buy a testing tool, in the order revenue usually leaks.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/chk-cro-hero.jpg",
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
  lead: string;
}) {
  return (
    <div className="chkcro-head">
      <p className="chkcro-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="chkcro-lead">{lead}</p>
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "40 checks" },
  { label: "TIME TO RUN", value: "Half a day" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Marketers & owners" },
];

const beforeChecks = [
  "A real purchase on a phone, on mobile data rather than office wifi",
  "Analytics with funnel reporting from product view to order",
  "Session recordings or heatmaps if you already have them, not if you do not",
  "Your last three months of support tickets and delivery complaints",
  "The return reasons, if your platform records them",
];

type Check = { title: string; body: string };
type Block = {
  id: string;
  num: string;
  count: string;
  title: string;
  intro: string;
  img: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  checks: Check[];
  calloutLabel: string;
  callout: React.ReactNode;
};

const blocks: Block[] = [
  {
    id: "cro-product",
    num: "SECTION 01",
    count: "9 checks",
    title: "Product page",
    intro:
      "More conversion is won and lost here than anywhere else, because this is where a visitor decides whether the thing is right for them. Everything downstream is logistics.",
    img: "/images/tpd-reading.webp",
    width: 1920,
    height: 1280,
    alt: "Customer reviewing a product page on a laptop next to delivered parcels",
    caption:
      "The product page has to answer the questions that stop somebody buying, in the order they ask them.",
    checks: [
      {
        title: "Check the primary image communicates scale and context, not just the product",
        body: "A product photographed alone on white tells a shopper nothing about size, which is the most common pre-purchase doubt in most categories.",
      },
      {
        title: "Confirm the price, delivery cost and delivery date are all visible without scrolling",
        body: "Hiding any of the three moves the objection later in the journey, where it is more expensive to lose.",
      },
      {
        title: "Check that the specification a buyer needs is present, not just marketing copy",
        body: "Dimensions, materials, compatibility and capacity decide purchases in most categories, and are frequently buried below the fold or missing entirely.",
      },
      {
        title: "Verify variant selection makes the unavailable options obvious",
        body: "Letting somebody select a size you cannot ship, then failing at the basket, is the most avoidable abandonment there is.",
      },
      {
        title: "Look at where reviews sit and whether the negative ones are visible",
        body: "Suppressing critical reviews reduces trust rather than increasing it. Shoppers look for them specifically.",
      },
      {
        title: "Check whether the page answers your top three support questions",
        body: "If your inbox asks the same question four hundred times a year, that answer belongs on the page rather than in a reply.",
      },
      {
        title: "Confirm the add-to-basket action is unambiguous on a phone",
        body: "Sticky bars, hidden buttons and low-contrast secondary actions cost more on mobile than any copy change will recover.",
      },
      {
        title: "Check returns and exchange terms are stated near the buying decision",
        body: "A generous policy that nobody sees is money spent on nothing.",
      },
      {
        title: "Review load behaviour on a mid-range phone",
        body: "A page that scores well in a lab and stalls on a three-year-old Android is losing the half of your traffic that matters most.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout: (
      <>
        The nine elements that repeatedly move conversion on product pages, and four that
        usually do not, are covered in{" "}
        <Link href="/blog/nine-product-page-elements-that-move-conversion/">
          the product page standard
        </Link>
        .
      </>
    ),
  },
  {
    id: "cro-basket",
    num: "SECTION 02",
    count: "8 checks",
    title: "Basket and cart",
    intro:
      "Almost nobody designs the basket. It is usually whatever the theme shipped with, which is why it is often the cheapest place to find a real gain.",
    img: "/images/resx-cart.webp",
    width: 1536,
    height: 1024,
    alt: "Shopper pausing mid-purchase with a payment card and laptop at home",
    caption: "The basket is where a shopper reconsiders. Most stores treat it as a receipt.",
    checks: [
      {
        title: "Check the delivery cost and date are confirmed in the basket, not estimated",
        body: "The basket is the last comfortable place to state the total. After this, surprises become abandonment.",
      },
      {
        title: "Verify quantity, variant and removal controls work without a page reload",
        body: "Every reload is an opportunity to leave, and on mobile it frequently loses the shopper’s place.",
      },
      {
        title: "Check whether progress toward a free delivery threshold is shown",
        body: "When the threshold is close, saying so lifts average order value more reliably than most upsell widgets.",
      },
      {
        title: "Look at what the basket recommends, and whether it is relevant",
        body: "Irrelevant cross-sells at this point read as noise and delay the decision the shopper has already made.",
      },
      {
        title: "Confirm a returning visitor’s basket persists across devices",
        body: "Research on a phone and purchase on a laptop is normal behaviour. Losing the basket between them loses the order.",
      },
      {
        title: "Check discount code entry does not send people looking for a code",
        body: "A prominent empty field is an invitation to open a new tab, and many of those tabs never come back.",
      },
      {
        title: "Verify stock and price changes since adding are communicated clearly",
        body: "Silent changes discovered at payment destroy trust at the worst possible moment.",
      },
      {
        title: "Check the route from basket to checkout is a single obvious action",
        body: "Two competing buttons of equal weight is a decision the shopper should not have to make.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "If your abandoned basket recovery programme is doing the work the basket itself should do, you are paying to email people about a problem you could fix once.",
  },
  {
    id: "cro-checkout",
    num: "SECTION 03",
    count: "9 checks",
    title: "Checkout",
    intro:
      "By checkout the shopper has decided. Everything here is about not getting in their way, which means removing steps, fields and surprises rather than adding persuasion.",
    img: "/images/conversion-rate-optimization-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Online checkout screen showing payment details and cart",
    caption: "Checkout is the most measurable part of the journey and the least forgiving.",
    checks: [
      {
        title: "Count the fields and remove every one you do not genuinely need",
        body: "Company name, title, second address line and phone number are collected reflexively and rarely used.",
      },
      {
        title: "Check guest checkout exists and is not visually subordinate to registration",
        body: "Forcing account creation is still the most common self-inflicted checkout wound in eCommerce.",
      },
      {
        title: "Verify address lookup works and can be overridden",
        body: "Lookup speeds most people up and traps the ones with unusual addresses. Both need to work.",
      },
      {
        title: "Test payment failure behaviour with a declined card",
        body: "Most teams have never seen their own decline path. Some of them lose the basket entirely.",
      },
      {
        title: "Check which wallets are offered and how prominently",
        body: "Accelerated payment methods remove the typing that causes mobile abandonment, and their placement matters as much as their presence.",
      },
      {
        title: "Confirm error messages say what is wrong and how to fix it",
        body: "A red field with no explanation is the most common reason a shopper gives up at the final step.",
      },
      {
        title: "Look for anything that navigates the shopper away mid-checkout",
        body: "Links to terms, delivery information or support that open in the same tab lose people who never return.",
      },
      {
        title: "Check the total is visible at every step",
        body: "Shoppers want to verify the number before committing. Hiding it invites them to go back and check.",
      },
      {
        title: "Verify the confirmation page sets accurate expectations",
        body: "What happens next, and when, prevents the support contact that costs more than the margin on the order.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "Checkout changes are the easiest to measure and the easiest to break. Change one thing at a time here, even if you are not running a formal test.",
  },
  {
    id: "cro-trust",
    num: "SECTION 04",
    count: "8 checks",
    title: "Trust, mobile and speed",
    intro:
      "These checks cut across the journey. They rarely produce a single dramatic win and they consistently produce a broad one.",
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    caption: "Trust signals work when they are specific. Generic badges do very little.",
    checks: [
      {
        title: "Check that contact details are findable in under five seconds",
        body: "A store with no visible way to reach a human converts worse, particularly at higher order values.",
      },
      {
        title: "Look for specific trust signals rather than generic badges",
        body: "A named returns window, a real phone number and genuine reviews outperform a wall of security icons.",
      },
      {
        title: "Complete the whole journey one-handed on a phone",
        body: "Tap targets, sticky headers that eat the screen and forms that trigger the wrong keyboard are only visible this way.",
      },
      {
        title: "Measure real-world speed on product and checkout templates",
        body: "Field data, not a lab score. The templates that matter are the ones carrying money.",
      },
      {
        title: "Check how the site behaves on a slow or intermittent connection",
        body: "Most stores are tested on office wifi and used on a train.",
      },
      {
        title: "Verify the cookie or consent banner does not obstruct the buy action",
        body: "A banner covering the add-to-basket button on mobile is a conversion problem disguised as compliance.",
      },
      {
        title: "Check accessibility basics: contrast, focus states, form labels",
        body: "It is an obligation, and it also happens to fix usability problems that affect everybody.",
      },
      {
        title: "Review what a first-time visitor sees above the fold on the homepage",
        body: "If it does not say what you sell and who you sell it to, the rest of the journey starts at a disadvantage.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "Trust work is difficult to A/B test because the effect is diffuse and slow. That is an argument for doing it, not for skipping it.",
  },
  {
    id: "cro-measure",
    num: "SECTION 05",
    count: "6 checks",
    title: "Measurement, before any testing",
    intro:
      "The last section is the one to complete before buying anything. Testing on unreliable data is worse than not testing, because it converts uncertainty into false confidence.",
    img: "/images/ecommerce-growth-assessment-analyst.webp",
    width: 1920,
    height: 1280,
    alt: "Analyst reviewing eCommerce performance charts on a tablet",
    caption: "A testing tool on top of broken measurement produces confident wrong answers.",
    checks: [
      {
        title: "Confirm the funnel is tracked end to end and the numbers reconcile with orders",
        body: "If analytics and the platform disagree on order count, every conversion rate you calculate is wrong.",
      },
      {
        title: "Check conversion rate is segmented by device at minimum",
        body: "A blended rate hides the mobile problem that is usually the whole story.",
      },
      {
        title: "Calculate your realistic test capacity from current traffic",
        body: "Most stores cannot reach significance on a product page test in under a month. Knowing that changes what you should do instead.",
      },
      {
        title: "Check returns are visible in your conversion reporting",
        body: "A conversion that comes back is not a conversion, and in some categories it is a loss.",
      },
      {
        title: "Verify you can measure revenue per session, not only conversion rate",
        body: "Changes that raise conversion and lower order value are common, and invisible if you only watch one number.",
      },
      {
        title: "Agree what evidence would change your mind before you start",
        body: "Written down in advance, this is the difference between research and confirming what somebody already wanted to do.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "If your traffic cannot support testing, that is not a failure. It means you should be fixing the things on this checklist that are obviously broken, which does not require statistical significance.",
  },
];

const mistakes = [
  {
    icon: "fa-flask",
    title: "Testing before fixing",
    body: "A store with a broken mobile checkout does not need an A/B testing programme, it needs the checkout fixed. Testing is for questions where reasonable people disagree, not for things that are plainly wrong.",
  },
  {
    icon: "fa-palette",
    title: "Optimising the wrong page",
    body: "Homepage redesigns are visible, satisfying and rarely the constraint. The money is almost always on product pages, basket and checkout, where intent is highest.",
  },
  {
    icon: "fa-chart-line",
    title: "Reading conversion rate alone",
    body: "Conversion rate can rise while revenue falls, and frequently does when discounting is involved. Revenue per session, net of returns, is the number that decides whether the change was worth making.",
  },
];

const priorityRows: [string, string, string][] = [
  ["Delivery cost or date revealed late", "Very high", "Low"],
  ["Forced account creation at checkout", "Very high", "Low"],
  ["Unclear or broken mobile add-to-basket", "High", "Low"],
  ["Unhelpful errors or decline handling", "High", "Medium"],
  ["Missing specification or sizing information", "High", "High"],
  ["Excess checkout fields", "Medium", "Low"],
  ["Analytics that do not reconcile with orders", "Medium", "Medium"],
  ["Generic trust badges instead of specifics", "Low", "Low"],
  ["Homepage redesign", "Low", "Very high"],
];

const steps = [
  {
    num: "01",
    label: "ON PRODUCT PAGES",
    title: "The product page standard",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
    body: "Nine elements that repeatedly move conversion, and four that get attention without earning it.",
    link: "Read the article →",
  },
  {
    num: "02",
    label: "ON ABANDONED BASKETS",
    title: "The abandoned cart flow structure",
    href: "/blog/abandoned-cart-flow-structure/",
    body: "What to send, when, and why most recovery programmes are paid to fix a basket problem.",
    link: "Read the article →",
  },
  {
    num: "03",
    label: "IF YOU WANT IT RUN FOR YOU",
    title: "Conversion rate optimization",
    href: "/conversion-rate-optimization/",
    body: "Research-led testing across product, basket and checkout, sequenced so results are readable.",
    link: "See CRO services →",
  },
  {
    num: "04",
    label: "IF YOU WANT A SECOND OPINION",
    title: "Free eCommerce audit",
    href: "/ecommerce-audit/",
    body: "We run this checklist and eleven other disciplines against your store, ranked by revenue impact.",
    link: "Request an audit →",
  },
];

const faqs: Faq[] = [
  {
    q: "Do I need a testing tool to use this?",
    a: "No, and that is deliberate. Most of these checks identify things that are plainly wrong rather than things that need proving. Buy a testing platform when you have exhausted the obvious problems and have enough traffic to reach significance, not before.",
  },
  {
    q: "How much traffic do I need before A/B testing is worth it?",
    a: "It depends on your baseline conversion rate and the size of effect you are looking for, but most stores below a few thousand orders a month cannot run product page tests to significance in a sensible timeframe. Section five covers how to work out your own number.",
  },
  {
    q: "What is a good eCommerce conversion rate?",
    a: "The question is less useful than it sounds, because the number varies enormously by category, price point, traffic mix and device. Your own trend, segmented by device and traffic source, tells you more than any published benchmark, and it is the comparison you can actually act on.",
  },
  {
    q: "Should I fix the homepage first?",
    a: "Almost never. Homepage work is the most visible and least commercially significant conversion project available. Product pages, basket and checkout carry the intent, and that is where the checklist starts.",
  },
  {
    q: "How long does this take to run?",
    a: "About half a day, plus an hour beforehand buying something from your own store on a phone. The purchase is the part people skip and the part that produces the most findings.",
  },
  {
    q: "We already send abandoned basket emails. Is that enough?",
    a: "Recovery email is worth having, but it is treatment rather than cure. If the basket abandons because delivery cost appears late, you are paying to email people about a problem you could fix once. Fix the cause, keep the programme.",
  },
  {
    q: "Does this apply to marketplaces as well?",
    a: (
      <>
        Partly. Marketplace listings have their own constraints and far less control,
        which is why the{" "}
        <Link href="/resources/checklists/amazon-listing-checklist/">
          Amazon listing checklist
        </Link>{" "}
        covers that separately.
      </>
    ),
  },
  {
    q: "Can you run this on our store?",
    a: (
      <>
        Yes. The <Link href="/ecommerce-audit/">free eCommerce audit</Link> includes the
        conversion review alongside SEO, paid media, retention and marketplace health,
        with findings ranked by revenue impact. You keep them either way.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    label: "CHECKLIST",
    title: "eCommerce SEO Checklist",
    href: "/resources/checklists/ecommerce-seo-checklist/",
    body: "The traffic counterpart: forty-two checks across indexation, architecture, product pages and content.",
  },
  {
    img: "/images/tcb-hero.webp",
    width: 1600,
    height: 900,
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
    label: "INSIGHT",
    title: "The abandoned cart flow structure",
    href: "/blog/abandoned-cart-flow-structure/",
    body: "What a recovery programme should contain, and which basket problems it should never be asked to solve.",
  },
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    label: "INSIGHT",
    title: "eCommerce Growth Assessment: The 12-Point Framework",
    href: "/ecommerce-growth-assessment/",
    body: "How conversion work fits alongside traffic, retention and margin when you are deciding where to spend.",
  },
];

export default function EcommerceCroChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkcro-page chkcro-hero" id="chkcro-hero">
        <div className="container">
          <div className="chkcro-hero-col">
            <p className="chkcro-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>eCommerce CRO Checklist</span>
            </p>
            <div className="chkcro-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/conversion-rate-optimization/">Conversion</Link>
            </div>
            <h1>The eCommerce CRO Checklist to Run Before You Buy a Testing Tool</h1>
            <p className="chkcro-hero-intro">
              Forty checks across product page, basket, checkout, trust and measurement,
              ordered by where revenue usually leaks first. Most stores find enough in the
              first two sections to keep a development queue busy for a quarter, and none
              of it requires a testing platform.
            </p>
            <div className="chkcro-meta">
              {meta.map((m) => (
                <div className="chkcro-meta-cell" key={m.label}>
                  <p className="chkcro-meta-label">{m.label}</p>
                  <p className="chkcro-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkcro-hero-btns">
              <Link href="#cro-product" className="chkcro-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Start the checklist
              </Link>
              <Link href="#chkcro-priority" className="chkcro-btn-outline">
                What to fix first
              </Link>
            </div>
            <div className="chkcro-hero-img">
              <Image
                src="/images/tcb-cro.webp"
                width={1200}
                height={750}
                alt="Online checkout screen on a laptop against a plain background"
                priority
              />
              <p className="chkcro-caption">
                Walk the journey as a customer on your own phone before you open any
                analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chkcro-page chkcro-before" id="chkcro-before">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="Buy the journey before you audit it"
            lead="The single most useful hour in conversion work is spent buying something from your own store, on your own phone, paying with a real card."
          />
          <div className="chkcro-before-row">
            <div className="chkcro-before-text">
              <p className="chkcro-before-body">
                Do it before you open analytics, because analytics tells you where people
                leave and almost never tells you why. Complete a full purchase — including
                a return, if your category has them — and write down every moment you
                hesitated. That list usually predicts half of what follows.
              </p>
              <ul className="chkcro-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkcro-before-note">
                Support tickets are the most underrated conversion research available, and
                you already own them. Customers tell you exactly what confused them, in
                their own words, for free.
              </p>
            </div>
            <div className="chkcro-before-img">
              <Image
                src="/images/crg-checkout.webp"
                width={1536}
                height={1024}
                alt="Laptop showing an online checkout form during a conversion review"
              />
              <p className="chkcro-caption">
                The checks below are ordered by where money usually leaks, not by how easy
                they are to fix.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + five sections */}
      <section className="section chkcro-page chkcro-list-sec" id="chkcro-list">
        <div className="container">
          <div className="chkcro-list-row">
            <div className="chkcro-index-col">
              <div className="chkcro-index-card">
                <p className="chkcro-index-label">THE CHECKLIST</p>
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
            <div className="chkcro-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chkcro-block-wrap">
                  {i > 0 && <div className="chkcro-divider" aria-hidden="true" />}
                  <div className="chkcro-block" id={b.id}>
                    <div className="chkcro-block-eyebrow">
                      <p className="chkcro-block-sec">{b.num}</p>
                      <p className="chkcro-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chkcro-block-intro">{b.intro}</p>
                    <div className="chkcro-block-img">
                      <Image src={b.img} width={b.width} height={b.height} alt={b.alt} />
                      <p className="chkcro-caption">{b.caption}</p>
                    </div>
                    <div className="chkcro-check-list">
                      {b.checks.map((c) => (
                        <article className="chkcro-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chkcro-check-text">
                            <h3>{c.title}</h3>
                            <p>{c.body}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                    <div className="chkcro-callout">
                      <p className="chkcro-callout-label">{b.calloutLabel}</p>
                      <p className="chkcro-callout-body">{b.callout}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §4 Common mistakes */}
      <section className="section chkcro-page chkcro-mistakes" id="chkcro-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="What teams usually get wrong with conversion work"
            lead="Three patterns account for most of the conversion budget we see wasted."
          />
          <div className="chkcro-mistake-grid">
            {mistakes.map((m) => (
              <article className="chkcro-icon-card" key={m.title}>
                <div className="chkcro-icon-head">
                  <span className="chkcro-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkcro-closing">
            The fastest conversion gain available to most stores is stating delivery cost
            and date earlier. It requires no testing tool and no redesign.
          </p>
        </div>
      </section>

      {/* §5 What to fix first */}
      <section className="section chkcro-page chkcro-priority" id="chkcro-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What to fix first"
            h2="Ranking the findings"
            lead="A rough sequencing guide for a store with no previous conversion work."
          />
          <div className="chkcro-table-wrap">
            <div className="chkcro-table">
              <div className="chkcro-row chkcro-row-head">
                <div className="chkcro-cell-a">
                  <p>Finding</p>
                </div>
                <div className="chkcro-cell-b">
                  <p>Revenue impact</p>
                </div>
                <div className="chkcro-cell-c">
                  <p>Effort</p>
                </div>
              </div>
              {priorityRows.map((r) => (
                <div className="chkcro-row" key={r[0]}>
                  <div className="chkcro-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkcro-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkcro-cell-c">
                    <p>{r[2]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkcro-footnote">
              Impact and effort are judgements rather than measurements, and they change
              with category and order value. Use this as a starting order, not a formula.
            </p>
          </div>
        </div>
      </section>

      {/* §6 Next steps */}
      <section className="section chkcro-page chkcro-path" id="chkcro-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Next steps"
            h2="What to do with what you found"
            lead="Four routes, depending on how much of the work you intend to run yourself."
          />
          <div className="chkcro-step-grid">
            {steps.map((s) => (
              <article className="chkcro-step-card" key={s.num}>
                <div className="chkcro-step-top">
                  <p className="chkcro-step-num">{s.num}</p>
                  <p className="chkcro-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkcro-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkcro-page chkcro-faq" id="chkcro-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="eCommerce CRO checklist FAQs"
            lead="What people ask while working through it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related resources */}
      <section className="section chkcro-page chkcro-related" id="chkcro-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go next, depending on which section produced the most failures."
          />
          <div className="chkcro-rel-grid">
            {related.map((r) => (
              <article className="chkcro-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkcro-all-guides">
            <Link href="/guides/" className="chkcro-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkcro-page chkcro-cta-sec">
        <div className="container">
          <div className="chkcro-head">
            <h2>Not sure which of these is costing you the most?</h2>
            <p className="chkcro-lead">
              A free eCommerce audit puts your own numbers against every check on this
              page, plus SEO, paid media, retention and marketplace health, and ranks the
              findings by revenue impact.
            </p>
            <div className="chkcro-cta-btns">
              <Link href="/ecommerce-audit/" className="chkcro-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Get your free eCommerce audit
              </Link>
              <Link href="/conversion-rate-optimization/" className="chkcro-cta-btn-ghost">
                See our CRO services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
