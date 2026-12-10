import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marketplace Selling & Growth Guide | Dazzle Commerce",
  description:
    "An eight-chapter, evergreen guide to selling and growing on marketplaces: whether a channel fits your business at all, what the fees do to your margin, how listings rank, how retail media works, and the operational load nobody quotes for.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/marketplace-selling/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/marketplace-selling/",
    siteName: "Dazzle Commerce",
    title: "Marketplace Selling & Growth Guide | Dazzle Commerce",
    description:
      "An eight-chapter marketplace selling guide: channel fit, fees and margin, choosing a channel, listing quality, ranking, retail media, operations and reporting.",
    modifiedTime: "2026-09-19T02:10:59-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/mpg-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "Team packing marketplace orders together in a small eCommerce fulfilment workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketplace Selling & Growth Guide | Dazzle Commerce",
    description:
      "An eight-chapter marketplace selling guide: channel fit, fees and margin, choosing a channel, listing quality, ranking, retail media, operations and reporting.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/mpg-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="mpg-head">
      <p className="mpg-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="mpg-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="mpg-takeaway">
      <p className="mpg-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="mpg-bullets">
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
    <Tag className="mpg-steps">
      {items.map((item, i) => (
        <div className="mpg-step" key={item.lead}>
          <p className="mpg-step-num">{i + 1}</p>
          <p className="mpg-step-text">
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
    <div className="mpg-table">
      <div className="mpg-trow mpg-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="mpg-trow" key={row[0]}>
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
    anchor: "#ch-fit",
    title: "Whether a marketplace fits you at all",
    desc: "Five tests, answered in a spreadsheet, before anybody argues about which channel to open.",
    time: "5 min",
  },
  {
    num: "02",
    anchor: "#ch-economics",
    title: "The economics: fees, margin and price",
    desc: "Six cost lines, not one. Model them per product, because the answer differs between two items on the same shelf.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-choose",
    title: "Choosing the channel",
    desc: "Not a ranking by size. Where your category\u2019s buyers already are, how crowded the shelf is, and what each option asks of operations.",
    time: "4 min",
  },
  {
    num: "04",
    anchor: "#ch-catalogue",
    title: "Catalogue and listing quality",
    desc: "The listing is the landing page, the search result and the advert at once. It caps everything downstream.",
    time: "6 min",
  },
  {
    num: "05",
    anchor: "#ch-ranking",
    title: "Ranking inside a marketplace",
    desc: "Marketplace search optimises for the probability that this shopper buys now. That narrows what works considerably.",
    time: "5 min",
  },
  {
    num: "06",
    anchor: "#ch-ads",
    title: "Retail media, coupled to ranking",
    desc: "Advertised sales feed rank, rank feeds organic sales. Paid and organic cannot sensibly be judged apart on a marketplace.",
    time: "4 min",
  },
  {
    num: "07",
    anchor: "#ch-operations",
    title: "Operations, returns and account health",
    desc: "The load nobody quotes for. Any one of these can stop a channel earning while every marketing number still looks fine.",
    time: "5 min",
  },
  {
    num: "08",
    anchor: "#ch-measure",
    title: "Measuring a marketplace honestly",
    desc: "Gross revenue is the most misleading number on a marketplace. Contribution after fees is the only one worth reporting.",
    time: "4 min",
  },
];

const summaryItems = [
  "Work out contribution after marketplace fees before anything else. A product that funds its own acquisition on your store can be loss-making on a marketplace at the same price.",
  "Operational load arrives on day one. Revenue arrives in month four, if the catalogue and the ranking work were done properly.",
  "On a marketplace the listing is the landing page, the search engine and the advert all at once. Listing quality caps everything downstream.",
  "Paid and organic are coupled: advertised sales feed ranking, which is why launch periods justify targets you would never accept as a steady state.",
  "You do not own the customer. Plan the unit economics without the repeat value you get on your own store, and treat anything you do get as upside.",
];

const indexEntries = [
  { num: "01", anchor: "#ch-fit", title: "Whether a marketplace fits you at all" },
  { num: "02", anchor: "#ch-economics", title: "The economics: fees, margin and price" },
  { num: "03", anchor: "#ch-choose", title: "Choosing the channel" },
  { num: "04", anchor: "#ch-catalogue", title: "Catalogue and listing quality" },
  { num: "05", anchor: "#ch-ranking", title: "Ranking inside a marketplace" },
  { num: "06", anchor: "#ch-ads", title: "Retail media, coupled to ranking" },
  { num: "07", anchor: "#ch-operations", title: "Operations, returns and account health" },
  { num: "08", anchor: "#ch-measure", title: "Measuring a marketplace honestly" },
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Founders and heads of eCommerce",
    desc: "You are deciding whether to open a marketplace at all, and want the margin answer before the strategy conversation.",
  },
  {
    icon: "fa-store",
    title: "Marketplace and channel managers",
    desc: "You are running one or more channels and want a structure for listings, advertising and account health that holds up.",
  },
  {
    icon: "fa-truck-fast",
    title: "Operations and supply chain leads",
    desc: "Chapter seven is your half, and it decides whether any of the rest of the guide matters.",
  },
];

const fitRows: [string, string, string][] = [
  [
    "Margin headroom",
    "Contribution survives referral and fulfilment fees with room left",
    "The product only works at full price on your own store",
  ],
  [
    "Demand exists on the channel",
    "People already search for this category inside the marketplace",
    "You would be creating demand on somebody else\u2019s platform",
  ],
  [
    "Catalogue data is ready",
    "Attributes, images and identifiers complete",
    "Half the range has no dimensions and one photo",
  ],
  [
    "Operations can absorb it",
    "Stock, dispatch and returns can take another channel",
    "You are already missing dispatch cut-offs on one channel",
  ],
  [
    "Brand control is acceptable",
    "You can live with the presentation and the competition next to you",
    "Price presentation and adjacency matter commercially",
  ],
];

const fitBullets = [
  {
    lead: "Reaching buyers who start their search inside it,",
    rest: "which in several categories is now most of them.",
  },
  {
    lead: "Removing the trust barrier",
    rest: "for a brand nobody has heard of, at the cost of the relationship afterwards.",
  },
  {
    lead: "Testing demand cheaply,",
    rest: "in a new country or a new category, without building anything.",
  },
  {
    lead: "Absorbing surplus stock",
    rest: "without discounting your own storefront in public.",
  },
];

const stackCards = [
  {
    h4: "Referral or commission fee",
    label: "Percentage of sale price",
    note: "Varies by category, not by seller",
  },
  {
    h4: "Fulfilment fee",
    label: "Per unit, by size and weight",
    note: "Where bulky low-value products die",
  },
  {
    h4: "Storage",
    label: "Per unit per month, often seasonal",
    note: "Punishes slow-moving stock hard",
  },
  {
    h4: "Returns handling",
    label: "Per return, plus unsellable units",
    note: "Category-dependent and routinely underestimated",
  },
  {
    h4: "Advertising",
    label: "Effectively mandatory for visibility",
    note: "Treat as a cost of sale, not a growth budget",
  },
  {
    h4: "Account and software",
    label: "Subscription, integration, listing tools",
    note: "Small, but real, and usually forgotten",
  },
];

const priceBullets = [
  {
    lead: "Pricing to protect your own store",
    rest: "usually means pricing above the marketplace norm, which means low visibility. Decide deliberately which channel is the price leader.",
  },
  {
    lead: "Automated repricing races to the floor",
    rest: "unless it is bounded by a contribution figure rather than a competitor\u2019s number.",
  },
  {
    lead: "Bundles and multipacks",
    rest: "are the honest way to change the comparison, and they also improve fulfilment economics on small items.",
  },
  {
    lead: "Watch the margin after promotions and coupons,",
    rest: "which stack with fees and are the most common cause of a profitable-looking channel losing money.",
  },
];

const chooseSteps = [
  {
    lead: "Where does this category\u2019s demand already sit?",
    rest: "Search inside each candidate channel for your own products before assuming the largest is the right one.",
  },
  {
    lead: "How crowded is the shelf, and by whom?",
    rest: "A category dominated by the marketplace\u2019s own brand is a different proposition from one dominated by small sellers.",
  },
  {
    lead: "What does this channel ask of operations?",
    rest: "Dispatch cut-offs, service level requirements, label formats and returns policy vary considerably.",
  },
  {
    lead: "What is the cost of being wrong?",
    rest: "A channel you can close in a month is a cheaper experiment than one requiring inventory to be shipped into its network first.",
  },
];

const fulfilmentRows: [string, string, string][] = [
  [
    "Marketplace fulfilment",
    "Speed badges matter and units are small and fast-moving",
    "Margin, stock visibility, and storage fees on slow lines",
  ],
  [
    "Seller fulfilment",
    "Products are bulky, slow-moving or need care in packing",
    "Ranking advantage, and you must hit their service metrics",
  ],
  [
    "Split by product",
    "Your range genuinely has both shapes",
    "Complexity \u2014 but usually the right answer at scale",
  ],
];

const elementRows: [string, string, string][] = [
  [
    "Title",
    "Which searches you are eligible for",
    "The internal product name, missing the attributes buyers search by",
  ],
  [
    "Main image",
    "Click-through rate from the search grid",
    "A lifestyle crop where the category convention is product on white",
  ],
  [
    "Supporting images",
    "Conversion and returns rate",
    "Too few, no scale reference, no detail or in-use shot",
  ],
  [
    "Attributes and category",
    "Filter eligibility and classification",
    "Left blank, so the listing never appears in a refined search",
  ],
  [
    "Bullets and description",
    "Objection handling at the decision point",
    "Adjectives where dimensions and compatibility should be",
  ],
  [
    "Identifiers and variation family",
    "Matching, and whether reviews pool correctly",
    "Variants listed separately, splitting reviews across children",
  ],
];

const reviewBullets = [
  {
    lead: "Reviews are the ranking and conversion asset you least control",
    rest: "and the one that most decides both. Earn them through the product and the packing insert, within the channel\u2019s rules.",
  },
  {
    lead: "Never buy or incentivise reviews.",
    rest: "Suspension risk aside, it corrupts the only honest signal you have about the product.",
  },
  {
    lead: "Read the one-star reviews as a product brief.",
    rest: "They name the expectation your listing is setting wrongly, which is a returns cost and a conversion cost at once.",
  },
  {
    lead: "Structure variations correctly from the start.",
    rest: "Merging families later is painful, and splitting reviews across children is a self-inflicted ranking problem.",
  },
];

const rankingBullets = [
  {
    lead: "Relevance from structured data.",
    rest: "Title, attributes and category, which is why chapter four comes first. You cannot rank for a term you are not eligible for.",
  },
  {
    lead: "Conversion rate on the listing.",
    rest: "Images, price, reviews and availability. A listing that converts gets shown more, which is a compounding loop in both directions.",
  },
  {
    lead: "Sales velocity,",
    rest: "recent more than lifetime. This is why launches need a deliberate push and why going out of stock is more damaging here than on your own store.",
  },
  {
    lead: "Fulfilment promise.",
    rest: "Speed and reliability badges are a ranking input, not just a trust signal.",
  },
  {
    lead: "Account health.",
    rest: "Late dispatch, defects and cancellations suppress visibility before they ever trigger a warning.",
  },
];

const launchSteps = [
  {
    lead: "Get the listing right before spending anything.",
    rest: "Advertising a bad listing buys expensive proof that it converts badly.",
  },
  {
    lead: "Fund a defined launch window,",
    rest: "with a budget and an end date agreed in advance, treated as an investment in rank rather than as performance media.",
  },
  {
    lead: "Drive external traffic carefully",
    rest: "where the channel rewards it, and only to a listing that is ready to convert.",
  },
  {
    lead: "Hold stock through the window.",
    rest: "Running out mid-launch wastes the entire spend.",
  },
  {
    lead: "Judge the window on rank and organic share afterwards,",
    rest: "not on the ROAS inside it.",
  },
];

const mediaBullets = [
  {
    lead: "Separate by intent.",
    rest: "Defending your own brand terms, competing on category terms and discovery are three different jobs with three different acceptable costs.",
  },
  {
    lead: "Separate by contribution tier,",
    rest: "exactly as on any other paid channel. One target across a mixed-margin range overspends on the thin products.",
  },
  {
    lead: "Separate launch from steady state.",
    rest: "A launch campaign with a deliberately loose target should never sit in the same reporting line as a mature one.",
  },
  {
    lead: "Keep a harvesting loop.",
    rest: "Search terms that convert become their own targeted campaigns; terms that do not become negatives. This is still manual and still where the waste is.",
  },
];

const opsRows: [string, string, string][] = [
  [
    "Inventory",
    "Stock is committed per channel, and often physically moved",
    "Overselling on one channel, dead stock on another",
  ],
  [
    "Dispatch",
    "Their cut-off, their carrier requirements, their tracking",
    "Late dispatch metrics, which suppress ranking quietly",
  ],
  [
    "Returns",
    "Their policy applies, not yours, and often at your cost",
    "Margin, and a returns rate that flags the listing",
  ],
  [
    "Account health",
    "Defect, cancellation and response-time metrics",
    "Visibility first, then suspension \u2014 usually without warning",
  ],
];

const catalogueBullets = [
  {
    lead: "Hold one source of truth for product data",
    rest: "and push to channels from it. Three hand-maintained catalogues diverge within a quarter, every time.",
  },
  {
    lead: "Automate stock sync before launch, not after the first oversell.",
    rest: "Overselling costs an account metric as well as a customer.",
  },
  {
    lead: "Keep pricing rules in one place,",
    rest: "bounded by contribution rather than by a competitor\u2019s price.",
  },
  {
    lead: "Decide who owns the channel internally.",
    rest: "A marketplace with no named owner degrades slowly and invisibly, which is the most common way we find them.",
  },
];

const viewsRows: [string, string, string][] = [
  [
    "Channel contribution after all fees",
    "Did this channel make money?",
    "Monthly",
  ],
  [
    "Total ad cost over total channel revenue",
    "Is dependence on advertising falling?",
    "Monthly",
  ],
  [
    "Organic share of sales by product",
    "Is ranking actually building?",
    "Monthly",
  ],
  [
    "Contribution per product after fees",
    "Which items should still be listed?",
    "Quarterly",
  ],
];

const measureBullets = [
  {
    lead: "Month one:",
    rest: "listings live, operational problems surface, almost no revenue. This is normal and is not a signal.",
  },
  {
    lead: "Months two to three:",
    rest: "early reviews, first ranking movement, advertising doing most of the work.",
  },
  {
    lead: "Months four to six:",
    rest: "organic share becomes visible; this is the first honest read on whether the channel works.",
  },
  {
    lead: "Beyond six months:",
    rest: "either advertising dependence is falling and contribution is positive, or the channel is a fee-heavy way to sell at a loss. Both answers are useful.",
  },
];

const listTestRows: [string, string, string][] = [
  [
    "Contribution after fees",
    "Positive with room for advertising",
    "Do not list it",
  ],
  [
    "Fulfilment economics",
    "Size and weight do not eat the margin",
    "List it seller-fulfilled, or not at all",
  ],
  [
    "Demand on the channel",
    "People search for this category here",
    "Park it; you are not going to create demand here",
  ],
  [
    "Data completeness",
    "Attributes, images and identifiers ready",
    "Fix the data first \u2014 it is cheaper than advertising around it",
  ],
];

const prioritySteps = [
  {
    lead: "Economics.",
    rest: "Contribution per product after all six fee lines. This decides what is listed at all.",
  },
  {
    lead: "Operations.",
    rest: "Stock sync, dispatch against their cut-off, returns handling. A channel with broken operations cannot be marketed out of trouble.",
  },
  {
    lead: "Account health.",
    rest: "Metrics inside threshold, because suppression removes every other advantage silently.",
  },
  {
    lead: "Listing quality.",
    rest: "Titles, images, attributes and variation structure. Caps ranking, advertising and conversion together.",
  },
  {
    lead: "Ranking.",
    rest: "Velocity, reviews and availability, with a funded launch window where one is needed.",
  },
  {
    lead: "Retail media.",
    rest: "Structured by intent and contribution tier, judged on total channel contribution.",
  },
  {
    lead: "Expansion.",
    rest: "A second channel or a second country, only once the first is stable.",
  },
];

const takeawayItems = [
  "Model contribution after all six fee lines before choosing a channel. A product that works on your store can be loss-making on a marketplace at the same price.",
  "Operational load arrives on day one; revenue arrives in month four at the earliest. Plan the cash and the staffing for that gap.",
  "Most catalogues should not be listed in full. Score each product and list only what passes all four tests.",
  "The listing is the landing page, the search result and the advert at once. Fix it before spending anything on advertising it.",
  "Marketplace search optimises for the probability of a purchase now, which is why velocity, reviews and availability outrank clever copy.",
  "Going out of stock costs ranking that took months to build. Stock planning on a marketplace is a marketing decision.",
  "Judge advertising on total channel contribution, and watch total ad cost over total channel revenue fall as ranking builds.",
  "Never sum marketplace and storefront revenue when judging marketing. Different fees and different customer ownership make the total meaningless.",
];

const checklistCards = [
  {
    icon: "fa-calculator",
    h3: "Before you open a channel",
    sub: "Half a day with a spreadsheet.",
    items: [
      "Contribution modelled per product after all six fee lines",
      "Break-even ROAS recalculated on post-fee contribution",
      "Demand checked by searching your own category inside the channel",
      "Catalogue data completeness audited against the channel requirements",
      "Fulfilment model chosen per product, not for the whole range",
      "A named internal owner for the channel agreed",
    ],
  },
  {
    icon: "fa-rectangle-list",
    h3: "Every listing",
    sub: "Run this on the top twenty by revenue.",
    items: [
      "Title ordered brand, product type, then distinguishing attributes",
      "Title checked for truncation on a phone",
      "Main image matches the category convention",
      "Supporting images include scale, detail and in-use shots",
      "Attributes and category fully populated",
      "Variations grouped into one family so reviews pool",
    ],
  },
  {
    icon: "fa-heart-pulse",
    h3: "Monthly account review",
    sub: "An hour with the seller dashboard open.",
    items: [
      "Account health metrics inside threshold, causes fixed not excused",
      "Stock cover checked against velocity on ranked listings",
      "Returns reasons read and fed back into listings",
      "Search terms harvested into campaigns and negatives",
      "Organic share of sales tracked per product",
      "Channel contribution after all fees reported to the business",
    ],
  },
];

const exampleCards = [
  {
    label: "CATALOGUE SCOPE",
    h3: "Listing the whole range",
    before: "Full catalogue uploaded, including bulky low-value lines",
    after: "Range cut to the products that clear contribution after fulfilment and storage fees",
    outcome:
      "The bulky lines were paying more in fulfilment than they made. Removing them raised channel contribution while revenue fell, which is the right trade.",
  },
  {
    label: "LISTINGS",
    h3: "Bidding harder on a weak listing",
    before: "Advertising budget raised on listings with one image and empty attributes",
    after: "Titles, images and attributes rebuilt first; budget held flat through the rebuild",
    outcome:
      "The listings were not losing auctions, they were converting badly once shown. Advertising a bad listing buys expensive proof that it is a bad listing.",
  },
  {
    label: "REPORTING",
    h3: "Judging the channel on gross revenue",
    before: "Marketplace reported alongside storefront revenue in one growth number",
    after: "Channel contribution after referral, fulfilment, storage, returns and ad cost",
    outcome:
      "Gross revenue made the channel look like the fastest-growing part of the business. After fees it was the least profitable, and the budget moved accordingly.",
  },
];

const serviceCards = [
  {
    icon: "fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    desc: "Listings, pricing, retail media and account health run as one programme across every channel you sell on.",
  },
  {
    icon: "fa-boxes-packing",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    desc: "The catalogue, stock and fulfilment work chapter seven puts ahead of any advertising budget.",
  },
  {
    icon: "fa-globe",
    title: "International Expansion",
    href: "/international-ecommerce-expansion/",
    desc: "When the next channel is a new country rather than a new marketplace, and landed cost decides it.",
  },
];

const relatedCards = [
  {
    img: "/images/gdx-iex.webp",
    alt: "Container ship docked under port cranes, the physical reality behind cross-border eCommerce",
    time: "Complete guide \u00b7 38 min",
    title: "International eCommerce Expansion Guide",
    href: "/guides/international-expansion/",
    desc: "When the next channel is a new country: landed cost, operating model and localisation.",
  },
  {
    img: "/images/gdx-epp.webp",
    alt: "Marketer reviewing an eCommerce paid advertising performance dashboard on a laptop",
    time: "Complete guide \u00b7 38 min",
    title: "eCommerce PPC & Paid Advertising Guide",
    href: "/guides/ecommerce-ppc/",
    desc: "Retail media in the context of every other paid channel, with the profit maths that sets the targets.",
  },
  {
    img: "/images/gdx-mkg.webp",
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    time: "Complete guide \u00b7 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    desc: "Where a second sales channel sits in the order of work, and when it is the wrong next move.",
  },
];

export default function MarketplaceSellingGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="mpg-page mpg-hero" id="mpg-hero">
        <div className="container">
          <nav className="mpg-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>Marketplace Selling</span>
          </nav>
          <div className="mpg-pills">
            <Link href="/guides/" className="mpg-pill">
              Complete guide
            </Link>
            <Link href="/marketplace-management-marketing/" className="mpg-pill">
              Marketplaces
            </Link>
          </div>
          <h1>Marketplace Selling &amp; Growth Guide</h1>
          <p className="mpg-hero-intro">
            A marketplace adds operational load immediately and revenue eventually. This guide covers how
            to work out whether a channel fits your business at all, what the fees actually do to your
            margin, how listings are ranked and advertised, and what running one properly asks of your team
            once the launch excitement has worn off.
          </p>
          <div className="mpg-meta">
            <div className="mpg-meta-item">
              <p className="mpg-meta-label">CHAPTERS</p>
              <p className="mpg-meta-value">8 chapters</p>
            </div>
            <div className="mpg-meta-item">
              <p className="mpg-meta-label">READING TIME</p>
              <p className="mpg-meta-value">38 min read</p>
            </div>
            <div className="mpg-meta-item">
              <p className="mpg-meta-label">LAST UPDATED</p>
              <p className="mpg-meta-value">19 September 2026</p>
            </div>
            <div className="mpg-meta-item">
              <p className="mpg-meta-label">LEVEL</p>
              <p className="mpg-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="mpg-hero-btns">
            <Link href="#ch-fit" className="mpg-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#mpg-checklists" className="mpg-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="mpg-hero-img">
            <Image
              src="/images/mpg-hero.webp"
              alt="Team packing marketplace orders together in a small eCommerce fulfilment workspace"
              width={1536}
              height={1024}
              priority
            />
            <p className="mpg-caption">
              The decision that matters most is made before the first listing goes live: whether this
              channel should exist for you at all.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="mpg-page section" id="mpg-summary">
        <div className="container">
          <div className="mpg-summary-card">
            <p className="mpg-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>What this guide argues, in five points</h2>
            <p className="mpg-summary-intro">
              Marketplaces are usually sold as a growth channel and bought as a distribution decision,
              which is why so many launches stall in month four. They are a different business with a
              different margin, a different customer relationship and a different operational shape,
              running alongside the one you already have.
            </p>
            <ul className="mpg-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mpg-summary-close">
              The eight chapters below are the detail behind those five points, in the order we work
              through them when a store asks us about a new channel.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="mpg-page section" id="mpg-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part."
          />
          <div className="mpg-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="mpg-contents-card" key={entry.num}>
                <p className="mpg-contents-num">{entry.num}</p>
                <div className="mpg-contents-text">
                  <h3>
                    <Link href={entry.anchor}>{entry.title}</Link>
                  </h3>
                  <p className="mpg-contents-desc">{entry.desc}</p>
                  <p className="mpg-contents-time">{entry.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="mpg-page section" id="mpg-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for the people who will carry the channel after the launch excitement wears off."
          />
          <div className="mpg-audience-grid">
            {audienceCards.map((card) => (
              <div className="mpg-audience-card" key={card.title}>
                <div className="mpg-audience-head">
                  <span className="mpg-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="mpg-not-for">
            <p className="mpg-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a quick revenue channel. A marketplace adds operational load on day one
              and revenue in month four at the earliest. If the base business is not stable, this is not
              the fix.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="mpg-page section" id="mpg-chapters">
        <div className="container">
          <div className="mpg-chapters-row">
            <div className="mpg-index">
              <div className="mpg-index-card">
                <p className="mpg-index-label">CHAPTERS</p>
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
            <div className="mpg-chapters-col">
              {/* Chapter 01 */}
              <article className="mpg-chapter" id="ch-fit">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="mpg-chapter-time">5 min</span>
                </p>
                <h2>Whether a marketplace fits you at all</h2>
                <p className="mpg-standfirst">
                  Five tests, answered in a spreadsheet, before anybody argues about which channel to open.
                </p>
                <p>
                  The first question is not which marketplace. It is whether a marketplace suits what you
                  sell, at the margin you sell it on, with the operation you currently have. Several
                  genuinely good businesses should not open one, and finding that out in a spreadsheet is
                  considerably cheaper than finding it out in month six.
                </p>
                <h3>Five tests, before the channel question</h3>
                <div className="mpg-table-block">
                  <DivTable
                    head={["Test", "Passes when", "Fails when"]}
                    rows={fitRows}
                  />
                  <p className="mpg-after-para">
                    Fail two of these and the launch will consume a quarter and produce a support queue.
                    Fail margin alone and it does not matter how well everything else scores.
                  </p>
                </div>
                <Takeaway>
                  A marketplace multiplies operational load immediately and revenue eventually. If the base
                  business is not stable, a second channel makes an existing problem more expensive rather
                  than diversifying it.
                </Takeaway>
                <h3>What a marketplace is actually good at</h3>
                <Bullets items={fitBullets} />
                <p>
                  What it is not good at is building a brand you own, or producing customers you can
                  market to again. Both of those stay on your own store, which is why the two channels
                  should be planned together rather than traded off against each other.
                </p>
              </article>

              {/* Chapter 02 */}
              <article className="mpg-chapter" id="ch-economics">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="mpg-chapter-time">5 min</span>
                </p>
                <h2>The economics: fees, margin and price</h2>
                <p className="mpg-standfirst">
                  Six cost lines, not one. Model them per product, because the answer differs between two
                  items on the same shelf.
                </p>
                <p>
                  Marketplace economics are not your economics with a commission on top. Several costs
                  change at once, and some of them do not appear on an invoice at all. Model the whole
                  stack per product before committing, because the answer frequently differs between two
                  products in the same range.
                </p>
                <h3>The cost stack, in full</h3>
                <div className="mpg-table-block">
                  <div className="mpg-stack-grid">
                    {stackCards.map((card) => (
                      <div className="mpg-stack-card" key={card.h4}>
                        <h4>{card.h4}</h4>
                        <p className="mpg-stack-label">{card.label}</p>
                        <p className="mpg-stack-note">{card.note}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mpg-after-para">
                    Six lines, not one. Model them per product: the answer often differs between two items
                    on the same shelf.
                  </p>
                </div>
                <Takeaway>
                  Recalculate break-even ROAS using contribution after marketplace fees. It is a materially
                  different number from the one on your own store, and using the wrong one is how
                  advertising budgets get approved that cannot pay back.
                </Takeaway>
                <h3>Price, and the trap underneath it</h3>
                <Bullets items={priceBullets} />
                <p>
                  The output of this chapter is a short list: which of your products should be on a
                  marketplace at all. On most catalogues it is a minority, and that is a good outcome
                  rather than a disappointing one.
                </p>
              </article>

              {/* Chapter 03 */}
              <article className="mpg-chapter" id="ch-choose">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="mpg-chapter-time">4 min</span>
                </p>
                <h2>Choosing the channel</h2>
                <p className="mpg-standfirst">
                  Not a ranking by size. Where your category&rsquo;s buyers already are, how crowded the
                  shelf is, and what each option asks of operations.
                </p>
                <p>
                  Once the economics say yes, the channel question becomes answerable. It is not a ranking
                  of marketplaces by size; it is a question of where your category&rsquo;s buyers already
                  are, how crowded that shelf is, and how much operational difference each option
                  introduces.
                </p>
                <h3>The four questions that decide it</h3>
                <Steps items={chooseSteps} />
                <Takeaway>
                  Open one channel properly before opening a second. Two half-run marketplaces reliably
                  produce less than one run well, and they produce twice the support load while doing it.
                </Takeaway>
                <h3>Fulfilment: theirs or yours</h3>
                <div className="mpg-table-block">
                  <DivTable
                    head={["Model", "Argues for itself when", "Costs you"]}
                    rows={fulfilmentRows}
                  />
                  <p className="mpg-after-para">
                    Model this per product alongside chapter two. Fulfilment choice changes contribution
                    more than price does on many items.
                  </p>
                </div>
                <div className="mpg-link-row">
                  <p>
                    Our Amazon versus Walmart Marketplace comparison works through where the demand
                    actually is and what each channel asks of a team.
                  </p>
                  <Link
                    href="/guides/comparisons/amazon-vs-walmart-marketplace/"
                    className="mpg-btn-outline"
                  >
                    Read the comparison
                  </Link>
                </div>
              </article>

              {/* Chapter 04 */}
              <article className="mpg-chapter" id="ch-catalogue">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="mpg-chapter-time">6 min</span>
                </p>
                <h2>Catalogue and listing quality</h2>
                <p className="mpg-standfirst">
                  The listing is the landing page, the search result and the advert at once. It caps
                  everything downstream.
                </p>
                <p>
                  On a marketplace the listing is the landing page, the search result and the advert at the
                  same time. It caps everything downstream: ranking, advertising efficiency, conversion
                  and returns. More marketplace programmes fail on listing quality than on any other single
                  thing, and it is the cheapest part to fix.
                </p>
                <div className="mpg-chapter-img">
                  <Image
                    src="/images/mpg-listing.webp"
                    alt="Seller preparing and photographing products for a marketplace listing"
                    width={1536}
                    height={1024}
                  />
                  <p className="mpg-caption">
                    Catalogue data is not admin. On a marketplace it is the product page, the targeting
                    and the shelf position.
                  </p>
                </div>
                <h3>What a listing has to carry</h3>
                <div className="mpg-table-block">
                  <DivTable
                    head={["Element", "What it decides", "Common failure"]}
                    rows={elementRows}
                  />
                  <p className="mpg-after-para">
                    A title and image rewrite across a catalogue routinely moves marketplace revenue more
                    than any bid change.
                  </p>
                </div>
                <Takeaway>
                  Write titles in the order buyers search: brand, product type, then the attributes that
                  distinguish it. Then check how the title truncates on a phone, because that is where
                  most of it will be read.
                </Takeaway>
                <h3>Reviews, and the thing nobody tells you</h3>
                <Bullets items={reviewBullets} />
                <div className="mpg-link-row">
                  <p>
                    Our marketplace listing template holds titles, bullets, attributes and character
                    limits per channel in one working file.
                  </p>
                  <Link
                    href="/resources/templates/marketplace-listing-template/"
                    className="mpg-btn-outline"
                  >
                    Open the listing template
                  </Link>
                </div>
              </article>

              {/* Chapter 05 */}
              <article className="mpg-chapter" id="ch-ranking">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="mpg-chapter-time">5 min</span>
                </p>
                <h2>Ranking inside a marketplace</h2>
                <p className="mpg-standfirst">
                  Marketplace search optimises for the probability that this shopper buys now. That narrows
                  what works considerably.
                </p>
                <p>
                  Every marketplace runs a search engine, and it optimises for something narrower than a
                  web search engine does: the probability that this shopper buys this item now. That single
                  difference explains most of what does and does not work when trying to rank inside one.
                </p>
                <h3>What marketplace ranking actually rewards</h3>
                <Bullets items={rankingBullets} />
                <Takeaway>
                  Going out of stock costs ranking that took months to build and does not come back when
                  the stock does. Stock planning on a marketplace is a marketing decision.
                </Takeaway>
                <h3>The launch problem, and how to handle it</h3>
                <p>
                  A new listing has no sales history, so it ranks nowhere, so it makes no sales. Breaking
                  that loop is what a launch budget is for, and it is the one period where a deliberately
                  unprofitable target is a defensible decision rather than a mistake.
                </p>
                <Steps items={launchSteps} />
              </article>

              {/* Chapter 06 */}
              <article className="mpg-chapter" id="ch-ads">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="mpg-chapter-time">4 min</span>
                </p>
                <h2>Retail media, coupled to ranking</h2>
                <p className="mpg-standfirst">
                  Advertised sales feed rank, rank feeds organic sales. Paid and organic cannot sensibly
                  be judged apart on a marketplace.
                </p>
                <p>
                  Marketplace advertising is not a growth channel bolted onto a shelf. It is part of how
                  the shelf works. Advertised sales feed ranking, ranking feeds organic sales, and organic
                  sales reduce how much advertising you need &mdash; which means paid and organic cannot
                  sensibly be judged separately.
                </p>
                <h3>A structure that survives</h3>
                <Bullets items={mediaBullets} />
                <Takeaway>
                  Judge marketplace advertising on total channel contribution, not on advertised cost of
                  sale alone. An account can improve its advertising metric while the channel earns less,
                  simply by advertising less on listings that were ranking anyway.
                </Takeaway>
                <h3>The number that matters</h3>
                <p>
                  Advertised cost of sale describes the advertising, not the business. The useful figure
                  is total advertising cost divided by total channel revenue &mdash; paid and organic
                  together &mdash; because that is the one that tells you whether the channel is becoming
                  less dependent on spend over time. On a healthy account it falls as ranking builds.
                </p>
                <div className="mpg-link-row">
                  <p>
                    Our article on cutting Amazon ACoS without losing volume covers the campaign
                    architecture behind this chapter in detail.
                  </p>
                  <Link
                    href="/blog/cut-amazon-acos-campaign-architecture/"
                    className="mpg-btn-outline"
                  >
                    Read the article
                  </Link>
                </div>
              </article>

              {/* Chapter 07 */}
              <article className="mpg-chapter" id="ch-operations">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="mpg-chapter-time">5 min</span>
                </p>
                <h2>Operations, returns and account health</h2>
                <p className="mpg-standfirst">
                  The load nobody quotes for. Any one of these can stop a channel earning while every
                  marketing number still looks fine.
                </p>
                <p>
                  The part of marketplace selling that nobody quotes for is the operational load. Stock has
                  to be in the right place, dispatch has to hit somebody else&rsquo;s cut-off, returns
                  arrive against a policy you did not write, and account health metrics decide whether any
                  of the previous chapters matter at all.
                </p>
                <div className="mpg-chapter-img">
                  <Image
                    src="/images/mpg-ops.webp"
                    alt="Two people packing and labelling parcels for marketplace fulfilment in a sunlit workspace"
                    width={1536}
                    height={1024}
                  />
                  <p className="mpg-caption">
                    A marketplace holds you to its service levels, not yours. That is an operations
                    decision before it is a marketing one.
                  </p>
                </div>
                <h3>The four operational realities</h3>
                <div className="mpg-table-block">
                  <DivTable
                    head={["Area", "What changes", "What it breaks if ignored"]}
                    rows={opsRows}
                  />
                  <p className="mpg-after-para">
                    Any one of these can stop a channel earning while every marketing number still looks
                    fine.
                  </p>
                </div>
                <Takeaway>
                  Account health is a marketing asset. Suppression from a late-dispatch metric costs more
                  visibility than any advertising budget will buy back, and it is invisible in the
                  advertising report.
                </Takeaway>
                <h3>Keeping one catalogue, not three</h3>
                <Bullets items={catalogueBullets} />
                <div className="mpg-link-row">
                  <p>
                    Our marketplace launch checklist covers the five readiness gates and the ninety-day
                    sequence before a channel opens.
                  </p>
                  <Link
                    href="/blog/marketplace-expansion-checklist/"
                    className="mpg-btn-outline"
                  >
                    Read the launch checklist
                  </Link>
                </div>
              </article>

              {/* Chapter 08 */}
              <article className="mpg-chapter" id="ch-measure">
                <p className="mpg-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="mpg-chapter-time">4 min</span>
                </p>
                <h2>Measuring a marketplace honestly</h2>
                <p className="mpg-standfirst">
                  Gross revenue is the most misleading number on a marketplace. Contribution after fees is
                  the only one worth reporting.
                </p>
                <p>
                  Marketplace reporting flatters in a specific way: the channel reports revenue gross of
                  fees, advertising reports its own cost of sale, and neither of them tells you what the
                  channel contributed after everything. Building the honest view takes an afternoon and
                  changes the decisions that follow it.
                </p>
                <div className="mpg-chapter-img">
                  <Image
                    src="/images/mpg-measure.webp"
                    alt="Laptop showing marketplace performance analytics on a white desk"
                    width={1536}
                    height={1024}
                  />
                  <p className="mpg-caption">
                    Report channel contribution after fees. Gross revenue on a marketplace is a
                    particularly misleading number.
                  </p>
                </div>
                <h3>The four views worth building</h3>
                <div className="mpg-table-block">
                  <DivTable
                    head={["View", "Question it answers", "Cadence"]}
                    rows={viewsRows}
                  />
                  <p className="mpg-after-para">
                    The fourth view usually shortens the catalogue, which is a good outcome. Delisting a
                    loss-making product is a margin improvement disguised as a revenue cut.
                  </p>
                </div>
                <Takeaway>
                  Never sum marketplace revenue with storefront revenue when judging marketing
                  performance. Different fee structures and different customer ownership make the combined
                  number meaningless.
                </Takeaway>
                <h3>What to expect, and when</h3>
                <Bullets items={measureBullets} />
                <div className="mpg-expert">
                  <p className="mpg-expert-label">EXPERT VIEW</p>
                  <p className="mpg-expert-quote">
                    &ldquo;The most valuable thing a marketplace programme produces in its first year is
                    not revenue. It is a defensible answer to whether this channel should be part of the
                    business at all &mdash; and we would rather deliver that in month five than in year
                    two.&rdquo;
                  </p>
                  <p className="mpg-expert-attr">
                    <strong>Dazzle Commerce</strong> &middot; Marketplace team
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="mpg-page section" id="mpg-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="The three arguments that come up on almost every marketplace account we take over."
          />
          <div className="mpg-examples-grid">
            {exampleCards.map((card) => (
              <div className="mpg-example-card" key={card.label}>
                <p className="mpg-example-eyebrow">{card.label}</p>
                <h3>{card.h3}</h3>
                <div className="mpg-before-after">
                  <p>
                    <strong>Before</strong>
                    <br />
                    {card.before}
                  </p>
                  <p>
                    <strong>After</strong>
                    <br />
                    {card.after}
                  </p>
                </div>
                <p>{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="mpg-examples-disclaimer">
            Anonymised from accounts we manage. The shapes recur; the numbers will not match yours
            exactly.
          </p>
        </div>
      </section>

      {/* Three checklists */}
      <section className="mpg-page section" id="mpg-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="mpg-checklists-grid">
            {checklistCards.map((card) => (
              <div className="mpg-checklist-card" key={card.h3}>
                <div className="mpg-checklist-head">
                  <span className="mpg-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.h3}</h3>
                </div>
                <p className="mpg-checklist-sub">{card.sub}</p>
                <ul className="mpg-checklist-list">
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
          <p className="mpg-checklists-close">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="mpg-page section" id="mpg-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="mpg-frameworks-wrap">
            <div className="mpg-framework-one">
              <p className="mpg-framework-label">FRAMEWORK ONE</p>
              <h3>The should-this-product-be-listed test</h3>
              <p className="mpg-framework-intro">
                Most catalogues should not be listed in full. Score each product on four tests and list
                only what passes all four. On a typical range this shortens the catalogue considerably,
                and raises channel contribution while doing it.
              </p>
              <div className="mpg-table-block">
                <DivTable
                  head={["Test", "Pass condition", "If it fails"]}
                  rows={listTestRows}
                />
                <p className="mpg-fw-note">
                  Delisting a loss-making product is a margin improvement that shows up in the reporting
                  as a revenue cut. Say so in advance.
                </p>
              </div>
              <p className="mpg-framework-close">
                Re-run this quarterly. Fee changes and fulfilment rate changes move products across the
                line without warning.
              </p>
            </div>
            <div className="mpg-framework-two">
              <p className="mpg-framework-label">FRAMEWORK TWO</p>
              <h3>The marketplace priority order</h3>
              <p className="mpg-framework-intro">
                When a channel needs everything doing, the order matters more than the list. Each step
                assumes the one above it has cleared, because advertising at step six is wasted while step
                one is wrong.
              </p>
              <Steps items={prioritySteps} />
              <p className="mpg-framework-close">
                Most failing marketplace accounts we inherit started at step six and have never been
                through steps one to three.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* In summary */}
      <section className="mpg-page section" id="mpg-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="mpg-takeaways-card">
            <div className="mpg-steps">
              {takeawayItems.map((item, i) => (
                <div className="mpg-step" key={item.slice(0, 20)}>
                  <p className="mpg-step-num">{i + 1}</p>
                  <p className="mpg-step-text">{item}</p>
                </div>
              ))}
            </div>
            <p className="mpg-takeaways-close">
              If you want a single first action: take your three best-selling products and calculate what
              they would contribute after referral, fulfilment, storage and returns fees.
            </p>
          </div>
        </div>
      </section>

      {/* Go deeper */}
      <section className="mpg-page section" id="mpg-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="mpg-services-grid">
            {serviceCards.map((card) => (
              <div className="mpg-service-card" key={card.title}>
                <div className="mpg-service-head">
                  <span className="mpg-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="mpg-read-more">
                  Read more &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="mpg-page section" id="mpg-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead={
              <>
                The rest of the guide library, all published in full &mdash; plus the{" "}
                <Link href="/tools/amazon-fba-profit-calculator/">FBA profit</Link> and{" "}
                <Link href="/tools/amazon-tacos-calculator/">Amazon TACoS</Link> calculators if you want
                this guide&rsquo;s arithmetic done for you.
              </>
            }
          />
          <div className="mpg-related-grid">
            {relatedCards.map((card) => (
              <div className="mpg-related-card" key={card.title}>
                <Image src={card.img} alt={card.alt} width={1792} height={1344} />
                <h4>{card.time}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="mpg-all-guides">
            <Link href="/guides/" className="mpg-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mpg-page section final-cta-blue mpg-cta" id="mpg-cta">
        <div className="container">
          <div className="mpg-cta-head">
            <h2>Want this run on your account rather than read about it?</h2>
            <p className="mpg-cta-lead">
              Our marketplace engagements open by modelling contribution after fees per product, then
              fixing the catalogue before anybody buys an advert.
            </p>
            <div className="mpg-cta-btns">
              <Link href="/contact/" className="mpg-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request a marketplace review
              </Link>
              <Link href="/marketplace-management-marketing/" className="mpg-cta-btn-ghost">
                How our marketplace work works
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
