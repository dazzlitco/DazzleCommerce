import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "eCommerce PPC Checklist: 42 Account Checks",
  description:
    "A 42-check eCommerce PPC audit checklist for Google Ads: measurement, account structure, search terms, Shopping feeds, Performance Max and profitability.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/ecommerce-ppc-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/ecommerce-ppc-checklist/",
    siteName: "Dazzle Commerce",
    title: "eCommerce PPC Checklist: 42 Account Checks",
    description:
      "A 42-check eCommerce PPC audit checklist for Google Ads: measurement, account structure, search terms, Shopping feeds, Performance Max and profitability.",
    modifiedTime: "2026-09-13T07:31:28-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/uk-paid-media.jpg",
        width: 1400,
        height: 927,
        alt: "Laptop showing paid media performance analytics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce PPC Checklist: 42 Account Checks",
    description:
      "A 42-check eCommerce PPC audit checklist for Google Ads: measurement, account structure, search terms, Shopping feeds, Performance Max and profitability.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/uk-paid-media.jpg",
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
    <div className="chkppc-head">
      <p className="chkppc-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="chkppc-lead">{lead}</p> : null}
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "42 checks" },
  { label: "TIME TO RUN", value: "One day" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Marketer or in-house PPC" },
];

const beforeChecks = [
  "Google Ads at admin level, with change history access",
  "Google Analytics 4 and Merchant Center for the same store",
  "Your actual gross margin, or at least a defensible estimate",
  "Ninety days of data, or the account is too new to audit",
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
    id: "chkppc-measure",
    num: "SECTION 01",
    count: "7 checks",
    title: "Measurement you can trust",
    intro:
      "This section comes first because it invalidates the rest. An account bidding toward a conversion value that is wrong will reliably optimise itself toward the wrong customers, and it will do so confidently.",
    checks: [
      {
        title: "Confirm there is exactly one primary purchase conversion action",
        body: "Multiple purchase actions marked primary double-count revenue and inflate every ROAS figure in the account. It is the single most common measurement fault we find.",
      },
      {
        title: "Check the conversion value passed is revenue, not basket value before discount",
        body: "If the value sent ignores discount codes, the account believes promotional traffic is more valuable than it is and bids accordingly.",
      },
      {
        title: "Verify the conversion count matches the orders in your platform",
        body: "Pull one week from Google Ads and the same week from your store admin. A gap larger than a few per cent needs explaining before anything else on this list matters.",
      },
      {
        title: "Check which secondary actions are included in Conversions",
        body: "Newsletter signups and add-to-basket counted as conversions will pull an automated bidding strategy away from revenue toward cheap events.",
      },
      {
        title: "Review the attribution model and know which one is in force",
        body: "It changes every comparison you are about to make. You do not need a particular model; you need to know which one produced the numbers on screen.",
      },
      {
        title: "Confirm consent mode and tag behaviour in your largest markets",
        body: "Consent handling decides how much of your conversion data is measured rather than modelled. Modelled data is legitimate, but you should know what proportion it is.",
      },
      {
        title: "Check for cross-domain or subdomain tracking breaks at checkout",
        body: "If the checkout sits on a different domain and tracking is not linked, the account loses the conversion and the session that produced it.",
      },
    ],
  },
  {
    id: "chkppc-structure",
    num: "SECTION 02",
    count: "7 checks",
    title: "Account structure and hygiene",
    intro:
      "Structure exists to make the account controllable and readable, not to satisfy a rule about how many keywords belong in an ad group. Most inherited accounts are structured around a theory nobody remembers.",
    checks: [
      {
        title: "Read the change history for the last ninety days",
        body: "Before judging performance, find out what was changed and when. Most sudden shifts have a cause sitting in the log rather than in the market.",
      },
      {
        title: "Check campaigns are separated by anything you would budget separately",
        body: "Brand and non-brand at minimum, then whatever you would genuinely move money between: margin tiers, categories, territories. If you would never budget them apart, they do not need separating.",
      },
      {
        title: "Confirm brand traffic is isolated and measured on its own",
        body: "Brand campaigns flatter every blended figure they are mixed into. They are often worth running; they are never worth hiding inside a non-brand average.",
      },
      {
        title: "Check geographic targeting is set to presence, not presence or interest",
        body: "The default setting serves ads to people merely interested in your location. On a store that cannot ship there, it is pure waste.",
      },
      {
        title: "Review ad schedules and device modifiers for rules nobody remembers setting",
        body: "Inherited accounts collect these. Each one is a decision made against data that may be years old.",
      },
      {
        title: "Confirm the account, not the agency, owns the data and the assets",
        body: "Conversion actions, audiences and historical data should live in an account you own. If they do not, that is a commercial problem, not a technical one.",
      },
      {
        title: "Look for campaigns with no spend, no impressions and no end date",
        body: "Dormant campaigns hide budget, confuse reporting and occasionally reactivate themselves when a shared budget frees up.",
      },
    ],
  },
  {
    id: "chkppc-search",
    num: "SECTION 03",
    count: "7 checks",
    title: "Search campaigns and search terms",
    intro:
      "The search terms report is the only place in the account where you can read what people actually typed. It is also the report most often skipped, because it is long and the conclusions are uncomfortable.",
    checks: [
      {
        title: "Read ninety days of search terms sorted by cost, not by conversions",
        body: "Sorting by conversions shows what worked. Sorting by cost shows what you paid for. The second list is where the money is.",
      },
      {
        title: "Check the proportion of spend on terms containing your brand",
        body: "If most of the non-brand budget is quietly buying brand variants, the account is cheaper than it looks and smaller than it claims.",
      },
      {
        title: "Look for research-intent terms being paid for at purchase-intent prices",
        body: "How to, what is, and versus queries convert differently. They are not worthless, but they should not be funded from the same bid as a product query.",
      },
      {
        title: "Confirm a negative keyword list exists and is maintained at account level",
        body: "A negative list that has not been updated in six months is a list of last years waste.",
      },
      {
        title: "Check match types against what broad match is actually matching",
        body: "Broad match with a strong signal works. Broad match without conversion data or negatives is an unrestricted budget.",
      },
      {
        title: "Confirm every ad group has at least three assets and a pinned headline where it matters",
        body: "Responsive search ads with two headlines are not being tested. Pinning matters for price claims, delivery promises and anything legally constrained.",
      },
      {
        title: "Check the landing page for each ad group is the page that answers the query",
        body: "Category queries should not land on the homepage, and product queries should not land on a category. This one check often explains a poor conversion rate entirely.",
      },
    ],
  },
  {
    id: "chkppc-shopping",
    num: "SECTION 04",
    count: "7 checks",
    title: "Shopping, the feed and Merchant Center",
    intro:
      "Shopping is the one channel where the ad copy is your catalogue data. An account with a neglected feed cannot be optimised through bidding, because the bidding is working with the wrong material.",
    img: "/images/resx-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    caption:
      "In Shopping, the product feed is the campaign. Everything else is a budget instruction.",
    checks: [
      {
        title: "Check the Merchant Center diagnostics for disapprovals and warnings",
        body: "Disapproved products cannot serve at any bid. Warnings are the disapprovals of next quarter.",
      },
      {
        title: "Compare the number of products submitted against the number actually serving",
        body: "The gap is usually missing attributes, price mismatches or out-of-stock items, and it is invisible from inside Google Ads.",
      },
      {
        title: "Confirm feed titles lead with the terms people search, not internal naming",
        body: "The title is the single strongest relevance signal in Shopping. Brand plus product type plus the defining attribute, in that order, beats a catalogue code every time.",
      },
      {
        title: "Check GTIN, brand, condition and product type are populated",
        body: "Missing identifiers restrict eligibility and comparison. Product type is your own taxonomy and is the attribute most often left empty.",
      },
      {
        title: "Verify feed price and availability match the live product page",
        body: "Mismatches cause disapproval, and a shopper who lands on a different price than advertised is lost and annoyed.",
      },
      {
        title: "Confirm the feed refreshes often enough for your rate of change",
        body: "A daily feed on a store that reprices hourly will spend money on prices that no longer exist.",
      },
      {
        title: "Segment Shopping by product rather than bidding the whole catalogue equally",
        body: (
          <>
            A flat structure spends the same on your best margin item and your worst.
            The{" "}
            <Link href="/blog/feed-optimisation-google-shopping/">
              feed optimisation guide
            </Link>{" "}
            covers how to split it.
          </>
        ),
      },
    ],
  },
  {
    id: "chkppc-pmax",
    num: "SECTION 05",
    count: "7 checks",
    title: "Performance Max and automation",
    intro:
      "Automated campaign types are not the problem people say they are. The problem is handing them a bad signal, no exclusions and no way to see what they did, and then judging them on a blended number.",
    checks: [
      {
        title: "Check what Performance Max is actually being credited with",
        body: "Run the asset group and listing group reports rather than the campaign total. A campaign that mostly serves against brand queries is reporting your existing demand back to you.",
      },
      {
        title: "Confirm brand terms are excluded where you want them measured separately",
        body: "Brand exclusions are available at campaign level. Without them, no meaningful comparison between Performance Max and anything else is possible.",
      },
      {
        title: "Review the search themes and audience signals you are supplying",
        body: "These are instructions, not targeting. A weak or generic signal produces a campaign that finds the cheapest conversions rather than the best ones.",
      },
      {
        title: "Check the asset groups have real creative, not one image and a logo",
        body: "Thin asset groups restrict which inventory the campaign can serve on, which usually means it collapses back to Shopping inventory.",
      },
      {
        title: "Confirm account-level and campaign-level exclusions for placements and content",
        body: "Without them, video and display inventory absorbs budget on placements nobody would buy deliberately.",
      },
      {
        title: "Check whether Performance Max is competing with your own Search campaigns",
        body: "Where both are eligible, the one with the stronger signal wins the auction. That is fine if it is a decision and expensive if it is an accident.",
      },
      {
        title: "Set a review period before judging any automated campaign",
        body: "Automated bidding needs a learning period, and changing the target mid-learning restarts it. Decide the window in advance and leave it alone.",
      },
    ],
  },
  {
    id: "chkppc-profit",
    num: "SECTION 06",
    count: "7 checks",
    title: "Budget, bidding and profitability",
    intro:
      "ROAS is a ratio of revenue to spend, and revenue is not margin. This section is about whether the account is targeting a number that leaves any money behind, and whether the media plan has anywhere to grow.",
    checks: [
      {
        title: "Calculate your break-even ROAS from gross margin, not from revenue",
        body: (
          <>
            Break-even ROAS is one divided by gross margin. Until you know it, every
            target in the account is a guess dressed as a decision. The{" "}
            <Link href="/tools/break-even-roas-calculator/">
              break-even ROAS calculator
            </Link>{" "}
            does the arithmetic.
          </>
        ),
      },
      {
        title: "Check the target ROAS in each campaign against that break-even figure",
        body: "A target below break-even is a decision to buy revenue at a loss. Sometimes that is deliberate; it should never be accidental.",
      },
      {
        title: "Include returns in the margin you are bidding against",
        body: "A category returning a quarter of its units has a materially different break-even from one that returns nothing. Blended margin hides this completely.",
      },
      {
        title: "Compare platform-reported revenue with revenue in your own accounts",
        body: "Every ad platform claims conversions that other platforms also claim. Your store admin is the only figure that reconciles.",
      },
      {
        title: "Check whether campaigns are limited by budget or by target",
        body: "A campaign limited by budget has demand you are not buying. A campaign limited by target is bidding itself out of the auction. The fix is different in each case.",
      },
      {
        title: "Look at how much spend sits on products that cannot be profitable",
        body: "Low-margin and heavily-returned lines will absorb whatever budget the structure lets them. Excluding them is usually worth more than any bid adjustment.",
      },
      {
        title: "Decide the one number the account is managed against, and publish it",
        body: "Contribution after media is the honest candidate. Whatever it is, it should be agreed with whoever owns the P and L rather than chosen inside the ad account.",
      },
    ],
  },
];

const wrong = [
  {
    icon: "fa-chart-column",
    title: "Auditing performance before auditing measurement",
    body: "Every judgement made about a campaign inherits the conversion data underneath it. Check the data first or spend a day being precisely wrong.",
  },
  {
    icon: "fa-tag",
    title: "Reading blended ROAS with brand inside it",
    body: "Brand search converts at a rate no acquisition campaign can match. Mixed into an average, it makes a failing account look adequate and hides which half is which.",
  },
  {
    icon: "fa-scissors",
    title: "Pausing everything that looks inefficient",
    body: "Upper-funnel and category terms rarely convert last-click. Cutting them improves the report for a month and reduces the demand feeding everything else.",
  },
  {
    icon: "fa-gauge-high",
    title: "Changing targets during the learning period",
    body: "Each change restarts learning. An account edited weekly never leaves it, and its performance data never becomes trustworthy.",
  },
  {
    icon: "fa-circle-dollar-to-slot",
    title: "Treating ROAS as if it were profit",
    body: "A 4x ROAS on a 20 per cent margin loses money. Break-even ROAS is one divided by gross margin, and it is the only target that means anything.",
  },
  {
    icon: "fa-triangle-exclamation",
    title: "Auditing the ad account and ignoring the feed",
    body: "In Shopping the feed is the ad. An account audit that never opens Merchant Center has skipped most of the campaign.",
  },
];

const sequenceRows: [string, string, string, string][] = [
  [
    "First",
    "Fix conversion tracking and reconcile it with your store",
    "Nothing below this line is trustworthy until it is done, and it is usually a day of work. Every other item on the list depends on it.",
    "A day",
  ],
  [
    "Second",
    "Separate brand from non-brand and establish break-even ROAS",
    "Together these decide what good looks like. Without them you cannot tell an efficient account from a flattered one.",
    "One to two days",
  ],
  [
    "Third",
    "Clear the feed: disapprovals, titles, identifiers, availability",
    "Highest-return work in most eCommerce accounts, because it raises eligibility and relevance at once rather than shifting budget around.",
    "Three to ten days",
  ],
  [
    "Fourth",
    "Work the search terms report and build the negative list",
    "Direct waste reduction, and it compounds. Slower than it looks because it deserves to be read rather than skimmed.",
    "Two to three days",
  ],
  [
    "Last",
    "Restructure campaigns and retune bidding targets",
    "Restructuring resets learning, so it should happen once, after the measurement and the feed are sound, not as a first instinct.",
    "One to two weeks",
  ],
];

const steps = [
  {
    num: "01",
    label: "TARGETS LOOK WRONG",
    title: "Work out what break-even actually is",
    href: "/tools/break-even-roas-calculator/",
    body: "Enter your margin and it returns the ROAS below which every additional order costs you money. Prints the formula so you can check it.",
    link: "Open the calculator →",
  },
  {
    num: "02",
    label: "FEED IS THE PROBLEM",
    title: "Go deeper on Shopping",
    href: "/blog/feed-optimisation-google-shopping/",
    body: "Titles, attributes, structure and the segmentation that lets you bid differently on products that earn differently.",
    link: "Read the guide →",
  },
  {
    num: "03",
    label: "TRAFFIC IS FINE, SALES ARE NOT",
    title: "Audit where it lands",
    href: "/resources/checklists/product-page-optimization-checklist/",
    body: "Paid traffic arriving on a product page that does not answer objections is an expensive way to fund a bounce.",
    link: "Product page checklist →",
  },
  {
    num: "04",
    label: "WANT IT DONE",
    title: "Have us run it",
    href: "/ecommerce-ppc/",
    body: "The same audit run by the specialists who manage these accounts daily, with the account, the data and the assets staying in your name.",
    link: "See PPC services →",
  },
];

const faqs: Faq[] = [
  {
    q: "How often should I audit a PPC account?",
    a: "A full audit twice a year, and a short measurement check every quarter. Accounts drift through accumulated small decisions rather than sudden failures, and the drift is only visible against a baseline.",
  },
  {
    q: "What is a good ROAS for eCommerce?",
    a: "There is no general answer, and anyone offering one is guessing at your margin. Break-even ROAS is one divided by your gross margin: at 25 per cent margin it is 4x, at 50 per cent it is 2x. Good means comfortably above your own break-even after returns.",
  },
  {
    q: "Should I run Performance Max?",
    a: "Usually yes, with brand excluded so you can measure it, real assets in every asset group, and a defined review window. The complaints about it are mostly complaints about running it without those three things.",
  },
  {
    q: "Why does Google Ads report more revenue than my store?",
    a: "Attribution windows and cross-platform double-counting. Every platform claims conversions other platforms also claim. Your store admin is the only figure that reconciles, and it is the one to manage against.",
  },
  {
    q: "Do I need to separate brand campaigns?",
    a: "Yes, if you want to know anything about acquisition. Brand converts at rates non-brand cannot approach, so any average containing both describes neither.",
  },
  {
    q: "How long should I leave a change before judging it?",
    a: "Long enough for the bidding strategy to exit learning and accumulate conversions, which on most eCommerce accounts means two to four weeks. Decide the window before you make the change, not after you see the first week.",
  },
  {
    q: "Does this checklist cover Amazon ads or paid social?",
    a: (
      <>
        No. Amazon has different economics and is covered by the{" "}
        <Link href="/tools/break-even-acos-calculator/">
          break-even ACoS calculator
        </Link>
        . Paid social is not audited here, though the profitability section applies to
        any channel unchanged.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/resx-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    label: "GUIDE",
    title: "Google Shopping feed optimisation",
    href: "/blog/feed-optimisation-google-shopping/",
    body: "Titles, attributes and structure, and why the feed is the campaign rather than an input to it.",
  },
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "TOOL",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "The ROAS below which every extra order costs you money, from your own margin and return rate.",
  },
  {
    img: "/images/tpm-acos.webp",
    width: 1920,
    height: 1200,
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    label: "TOOL",
    title: "Break-even ACoS calculator",
    href: "/tools/break-even-acos-calculator/",
    body: "The Amazon equivalent, with referral fees and FBA costs taken out before the target is set.",
  },
];

export default function EcommercePpcChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkppc-page chkppc-hero" id="chkppc-hero">
        <div className="container">
          <div className="chkppc-hero-col">
            <p className="chkppc-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>eCommerce PPC</span>
            </p>
            <div className="chkppc-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/ecommerce-ppc/">Paid media</Link>
            </div>
            <h1>eCommerce PPC Checklist</h1>
            <p className="chkppc-hero-intro">
              Most eCommerce PPC audits start with campaign settings and end with a
              list of things to pause. This one starts with whether the numbers the
              account reports are true, because every optimisation after that inherits
              the answer. Forty-two checks, in the order they are worth running.
            </p>
            <div className="chkppc-meta">
              {meta.map((m) => (
                <div className="chkppc-meta-cell" key={m.label}>
                  <p className="chkppc-meta-label">{m.label}</p>
                  <p className="chkppc-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkppc-hero-btns">
              <Link href="#chkppc-list" className="chkppc-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Go to the checklist
              </Link>
              <Link href="/resources/checklists/" className="chkppc-btn-outline">
                All checklists
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="chkppc-hero-img">
              <Image
                src="/images/uk-acq-paid.webp"
                width={1920}
                height={1280}
                alt="Laptop showing paid media performance analytics"
                priority
              />
              <p className="chkppc-caption">
                An account optimised against the wrong conversion number gets
                efficiently worse.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chkppc-page chkppc-before" id="chkppc-scope">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="What this covers, and what it deliberately does not"
            lead="Scoped to Google Ads and the measurement underneath it. The channels it leaves out are covered properly elsewhere."
          />
          <div className="chkppc-before-row">
            <div className="chkppc-before-img">
              <Image
                src="/images/trk-team.webp"
                width={1920}
                height={1280}
                alt="Team reviewing financial charts and channel reporting on tablets in an office"
              />
            </div>
            <div className="chkppc-before-text">
              <p className="chkppc-before-body">
                This is a Google Ads account audit: Search, Shopping, Performance Max,
                and the conversion tracking and profitability maths that decide whether
                any of it is working. That is where the majority of eCommerce paid
                budget sits and where the majority of avoidable waste is.
              </p>
              <p className="chkppc-before-body2">
                Amazon advertising is a different system with different economics and
                is covered by the{" "}
                <Link href="/resources/checklists/amazon-listing-checklist/">
                  Amazon listing checklist
                </Link>{" "}
                and the{" "}
                <Link href="/tools/break-even-acos-calculator/">
                  break-even ACoS calculator
                </Link>
                . Paid social is not audited here, but the profitability section
                applies to it unchanged.
              </p>
              <ul className="chkppc-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkppc-before-closing">
                Run the sections in order. Everything from section two onward assumes
                section one passed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + six sections */}
      <section className="section chkppc-page chkppc-list-sec" id="chkppc-list">
        <div className="container">
          <div className="chkppc-list-row">
            <div className="chkppc-index-col">
              <div className="chkppc-index-card">
                <p className="chkppc-index-label">THE CHECKLIST</p>
                <ul>
                  {blocks.map((b, i) => (
                    <li key={b.id}>
                      <Link href={`#${b.id}`}>
                        <strong>{`0${i + 1}`}</strong>
                        {"  "}
                        {b.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="chkppc-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chkppc-block-wrap">
                  {i > 0 && <div className="chkppc-divider" aria-hidden="true" />}
                  <div className="chkppc-block" id={b.id}>
                    <div className="chkppc-block-eyebrow">
                      <p className="chkppc-block-sec">{b.num}</p>
                      <p className="chkppc-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chkppc-block-intro">{b.intro}</p>
                    {b.img ? (
                      <div className="chkppc-block-img">
                        <Image
                          src={b.img}
                          width={b.width}
                          height={b.height}
                          alt={b.alt ?? ""}
                        />
                        <p className="chkppc-caption">{b.caption}</p>
                      </div>
                    ) : null}
                    <div className="chkppc-check-list">
                      {b.checks.map((c) => (
                        <article className="chkppc-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chkppc-check-text">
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
      <section className="section chkppc-page chkppc-wrong" id="chkppc-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways PPC audits go wrong"
            lead="Not mistakes in the account — mistakes in the auditing, which are more expensive because they produce confident conclusions."
          />
          <div className="chkppc-wrong-grid">
            {wrong.map((m) => (
              <article className="chkppc-icon-card" key={m.title}>
                <div className="chkppc-icon-head">
                  <span className="chkppc-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkppc-closing">
            If several of these apply, redo the measurement section before acting on
            anything else you found.
          </p>
        </div>
      </section>

      {/* §5 Sequencing */}
      <section className="section chkppc-page chkppc-sequence" id="chkppc-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Sequencing"
            h2="What to fix first"
            lead="Ordered by how much each one changes the value of the work that follows it."
          />
          <div className="chkppc-table-wrap">
            <div className="chkppc-table">
              <div className="chkppc-row chkppc-row-head">
                <div className="chkppc-cell-a">
                  <p>Order</p>
                </div>
                <div className="chkppc-cell-b">
                  <p>What to do</p>
                </div>
                <div className="chkppc-cell-c">
                  <p>Why here</p>
                </div>
                <div className="chkppc-cell-d">
                  <p>Typical effort</p>
                </div>
              </div>
              {sequenceRows.map((r) => (
                <div className="chkppc-row" key={r[0]}>
                  <div className="chkppc-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkppc-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkppc-cell-c">
                    <p>{r[2]}</p>
                  </div>
                  <div className="chkppc-cell-d">
                    <p>{r[3]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkppc-footnote">
              Restructuring first is the most common sequencing error. It is visible,
              it feels like progress, and it costs you the learning period twice.
            </p>
          </div>
        </div>
      </section>

      {/* §6 Where to go from here */}
      <section className="section chkppc-page chkppc-path" id="chkppc-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="What next"
            h2="Where to go from here"
            lead="Four routes, depending on what the checklist turned up."
          />
          <div className="chkppc-step-grid">
            {steps.map((s) => (
              <article className="chkppc-step-card" key={s.num}>
                <div className="chkppc-step-top">
                  <p className="chkppc-step-num">{s.num}</p>
                  <p className="chkppc-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkppc-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkppc-page chkppc-faq" id="chkppc-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="eCommerce PPC FAQs"
            lead="What marketers ask while working through this."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related reading */}
      <section className="section chkppc-page chkppc-related" id="chkppc-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading" />
          <div className="chkppc-rel-grid">
            {related.map((r) => (
              <article className="chkppc-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkppc-all-guides">
            <Link href="/guides/" className="chkppc-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkppc-page chkppc-cta-sec">
        <div className="container">
          <div className="chkppc-head">
            <h2>Ran the audit and want it checked?</h2>
            <p className="chkppc-lead">
              The free audit covers the account and the feed with the specialists who
              manage eCommerce paid media daily, plus five other disciplines, ranked
              into one constraint.
            </p>
            <div className="chkppc-cta-btns">
              <Link href="/ecommerce-audit/" className="chkppc-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request the Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="chkppc-cta-btn-ghost">
                Book a Strategy Call
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
