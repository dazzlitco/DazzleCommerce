import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Amazon vs Walmart Marketplace | Dazzle Commerce",
  description:
    "Amazon or Walmart Marketplace? A seller-side comparison of demand, fees, listings, advertising, fulfilment and the operational load each channel adds.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/comparisons/amazon-vs-walmart-marketplace/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/comparisons/amazon-vs-walmart-marketplace/",
    siteName: "Dazzle Commerce",
    title: "Amazon vs Walmart Marketplace | Dazzle Commerce",
    description:
      "Amazon or Walmart Marketplace? A seller-side comparison of demand, fees, listings, advertising, fulfilment and the operational load each channel adds.",
    modifiedTime: "2026-09-05T21:16:33-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/dzph-vnmbc9szse.jpg",
        width: 1200,
        height: 800,
        alt: "A warehouse of boxes and pallets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon vs Walmart Marketplace | Dazzle Commerce",
    description:
      "Amazon or Walmart Marketplace? A seller-side comparison of demand, fees, listings, advertising, fulfilment and the operational load each channel adds.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/dzph-vnmbc9szse.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="cmpaw-head">
      <p className="cmpaw-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="cmpaw-lead">{lead}</p> : null}
    </div>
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
    <div className="cmpaw-table">
      <div className="cmpaw-trow cmpaw-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="cmpaw-trow" key={row[0]}>
          <p>{row[0]}</p>
          <p>{row[1]}</p>
          <p>{row[2]}</p>
        </div>
      ))}
    </div>
  );
}

function IconList({ items }: { items: string[] }) {
  return (
    <ul className="cmpaw-icon-list">
      {items.map((item) => (
        <li key={item}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Verdict({ label, children }: { label: string; children: string }) {
  return (
    <div className="cmpaw-verdict">
      <p className="cmpaw-verdict-label">{label}</p>
      <p>{children}</p>
    </div>
  );
}

type Round = {
  id: string;
  num: string;
  time: string;
  h2: string;
  intro: string;
  caption: string;
  img: string;
  imgAlt: string;
  imgW: number;
  imgH: number;
  amazon: string[];
  amazonWatch: string;
  walmart: string[];
  walmartWatch: string;
  verdictLabel: string;
  verdict: string;
  costHead?: [string, string, string];
  costRows?: [string, string, string][];
  costFootnote?: string;
  modelLabel?: string;
  modelText?: ReactNode;
  afterPara?: string;
  afterButton?: { text: string; href: string };
  sequence?: string[];
};

const rounds: Round[] = [
  {
    id: "aw-demand",
    num: "01",
    time: "2 min",
    h2: "Demand, traffic and category fit",
    intro:
      "Marketplace success is mostly a demand question. A brilliant listing in a channel where nobody searches for your category will lose to an average listing where they do.",
    caption: "Start from where your category already sells, not from which platform you prefer.",
    img: "/images/ecommerce-growth-assessment-analyst.webp",
    imgAlt: "Analyst reviewing eCommerce performance charts on a tablet",
    imgW: 1920,
    imgH: 1280,
    amazon: [
      "The default starting point for United States product search",
      "Deep demand in almost every consumer category",
      "Buyers arrive ready to purchase rather than to browse",
      "Established categories mean predictable search behaviour",
    ],
    amazonWatch:
      "Demand and competition arrive together. High search volume in your category usually means high advertising costs too.",
    walmart: [
      "A large and growing audience, weighted toward everyday categories",
      "Strong performance in grocery, household, home and value segments",
      "Shoppers who cross over from a physical retail relationship",
      "Fewer competing sellers chasing the same search terms",
    ],
    walmartWatch:
      "Some premium and niche categories have materially thinner demand here. Check yours before you invest in listings.",
    verdictLabel: "THE EDGE — AMAZON",
    verdict:
      "On raw demand this is not close. The useful question is not which channel is bigger, but whether your specific category has enough demand on Walmart to justify the setup work. For most mainstream consumer categories it now does.",
  },
  {
    id: "aw-fees",
    num: "02",
    time: "3 min",
    h2: "Fees, margin and the real economics",
    intro:
      "Referral rates on the two marketplaces are broadly comparable by category. The difference in what you actually keep comes from the account cost, the fulfilment model and how much advertising it takes to be seen.",
    caption: "Model the full landed cost per order before you list anything on either channel.",
    img: "/images/tnr-charts.webp",
    imgAlt: "Team reviewing financial charts and channel reporting on tablets in an office",
    imgW: 1920,
    imgH: 1280,
    amazon: [
      "A monthly professional selling plan on top of referral fees",
      "Referral fees vary by category and are published openly",
      "FBA storage and fulfilment fees, including long-term storage charges",
      "Advertising is close to mandatory in competitive categories",
    ],
    amazonWatch:
      "The line that surprises people is advertising. In a crowded category it can exceed the referral fee.",
    walmart: [
      "No monthly seller subscription, which lowers the cost of testing",
      "Referral fees by category, in a similar range to Amazon",
      "WFS fees if you use Walmart fulfilment, or your own logistics cost",
      "Advertising is optional for longer, and usually cheaper per click",
    ],
    walmartWatch:
      "Pricing rules mean an item priced higher than elsewhere online can be suppressed, which quietly caps your margin.",
    costHead: ["Cost line", "Amazon", "Walmart Marketplace"],
    costRows: [
      ["Account fee", "Monthly professional plan", "None"],
      ["Referral fee", "By category, published", "By category, published"],
      ["Fulfilment", "FBA fees or your own logistics", "WFS fees or your own logistics"],
      ["Storage", "Monthly and long-term storage charges", "Storage charges under WFS"],
      ["Advertising", "Effectively required to rank in most categories", "Optional for longer, generally cheaper"],
      ["Returns", "Handled, at a cost, under FBA", "Handled, at a cost, under WFS"],
    ],
    costFootnote:
      "Fee structure rather than fee amounts. Both marketplaces publish current rates and revise them; model your own numbers from their published schedules.",
    modelLabel: "MODEL IT PROPERLY",
    modelText: (
      <>
        The mistake we correct most often is modelling marketplace margin on referral fees alone.
        Add fulfilment, storage, returns and the advertising cost of actually being visible, then
        decide whether the channel works. Our article on{" "}
        <Link href="/blog/why-roas-reports-hide-margin-problems/">
          why ROAS reports hide margin problems
        </Link>{" "}
        covers the same trap in advertising reporting.
      </>
    ),
    verdictLabel: "THE EDGE — WALMART ON COST TO ENTER",
    verdict:
      "Walmart is cheaper to test and cheaper to be visible on. Amazon usually returns more per unit of effort once you are established. If capital is tight, the lower entry cost is a real advantage rather than a rounding difference.",
  },
  {
    id: "aw-onboarding",
    num: "03",
    time: "2 min",
    h2: "Getting approved and getting listed",
    intro:
      "Amazon lets almost anyone start and then gates the categories that matter. Walmart reviews you first and is more forgiving afterwards. Both punish poor catalogue data, in different ways.",
    caption: "Catalogue data quality decides how painful the first ninety days are on either channel.",
    img: "/images/tvv-warehouse.webp",
    imgAlt: "Operations worker checking catalogue details against a clipboard beside packed cartons",
    imgW: 1920,
    imgH: 1280,
    amazon: [
      "Registration is open and you can be listing quickly",
      "Category gating and brand approvals sit behind that",
      "Brand Registry unlocks the tools you actually need",
      "Matching against existing catalogue entries can create conflicts",
    ],
    amazonWatch:
      "Getting listed is fast. Getting listed correctly, with your brand controlling the detail page, takes longer.",
    walmart: [
      "An application is reviewed before you are approved to sell",
      "Business documentation and product data are assessed up front",
      "Item setup is strict about attributes and required fields",
      "Fewer sellers means less catalogue collision on your items",
    ],
    walmartWatch:
      "Item setup failures are the standard first-month problem. Clean, complete product data is not optional here.",
    verdictLabel: "THE EDGE — AMAZON ON SPEED",
    verdict:
      "Amazon gets you trading sooner; Walmart gets you a cleaner catalogue. Whichever you choose, the work that pays for itself is fixing product data before you upload rather than after items are rejected.",
  },
  {
    id: "aw-content",
    num: "04",
    time: "2 min",
    h2: "Listings, content and catalogue quality",
    intro:
      "Both marketplaces rank on relevance and convert on content. Amazon has the deeper toolset. Walmart is more transparent about what it wants from you.",
    caption: "The same product data feeds both channels, but each rewards different detail.",
    img: "/images/gdx-feed.webp",
    imgAlt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    imgW: 1408,
    imgH: 938,
    amazon: [
      "Enhanced brand content and brand stores for registered brands",
      "Structured titles, bullets and backend search terms",
      "Video, comparison modules and rich media on the detail page",
      "Reviews carry enormous weight in both ranking and conversion",
    ],
    amazonWatch:
      "You share the detail page. Other sellers, and Amazon itself, can affect how your product is presented.",
    walmart: [
      "A published listing quality score that tells you what to fix",
      "Attributes and specification completeness drive discoverability",
      "Rich media support has improved substantially",
      "Fewer competing listings means good content stands out longer",
    ],
    walmartWatch:
      "Review volume builds more slowly here, so early conversion depends more on content than social proof.",
    verdictLabel: "THE EDGE — AMAZON ON TOOLING",
    verdict:
      "Amazon gives a brand more ways to control presentation. Walmart gives clearer feedback on what is wrong. Teams that struggle with prioritisation often make faster progress on Walmart because the scorecard tells them where to start.",
  },
  {
    id: "aw-ads",
    num: "05",
    time: "2 min",
    h2: "Advertising and paid visibility",
    intro:
      "Marketplace advertising is now the main lever for visibility on both channels. The platforms differ in maturity, in cost, and in how much reporting you get back.",
    caption: "Advertising cost is the difference between a marketplace that works and one that only looks busy.",
    img: "/images/ecommerce-ppc-hero.webp",
    imgAlt: "Advertising performance dashboard on a laptop",
    imgW: 1920,
    imgH: 1280,
    amazon: [
      "The most developed retail media platform available to sellers",
      "Sponsored product, brand and display formats with real targeting",
      "Reporting deep enough to manage to a target ACoS by product",
      "Off-platform and audience options for established brands",
    ],
    amazonWatch:
      "Competitive categories bid costs to a level where only strong margin or strong conversion survives.",
    walmart: [
      "Walmart Connect covers the core sponsored formats",
      "Cost per click is generally lower than the Amazon equivalent",
      "Less competition means modest budgets still buy visibility",
      "Reporting and targeting are less granular than Amazon",
    ],
    walmartWatch:
      "Fewer controls means less ability to fix a campaign that is spending in the wrong place. Watch it more closely.",
    afterPara:
      "If marketplace advertising is already running and you are not sure it is profitable at the contribution line, that is the first thing worth measuring.",
    afterButton: { text: "See our marketplace advertising work", href: "/marketplace-management-marketing/" },
    verdictLabel: "THE EDGE — AMAZON ON CAPABILITY, WALMART ON COST",
    verdict:
      "A large budget with a skilled team goes further on Amazon. A small budget goes further on Walmart. For brands entering a channel with limited spend, cheaper visibility is often worth more than better tooling.",
  },
  {
    id: "aw-fulfil",
    num: "06",
    time: "2 min",
    h2: "Fulfilment and delivery expectations",
    intro:
      "Both channels reward fast, reliable delivery and both offer their own fulfilment programme to provide it. The commitment you make here shapes your working capital as much as your logistics.",
    caption: "Delivery speed is a ranking and conversion factor on both marketplaces, not just a service level.",
    img: "/images/amazon-hero.webp",
    imgAlt: "Cardboard shipping boxes stacked in a delivery van",
    imgW: 1920,
    imgH: 1280,
    amazon: [
      "FBA is the practical default in most competitive categories",
      "Prime eligibility materially affects conversion",
      "Returns and customer service are absorbed by the programme",
      "Seller-fulfilled options exist but carry stricter performance metrics",
    ],
    amazonWatch:
      "Inventory sitting in FBA is capital you cannot redeploy, and storage charges rise the longer it stays.",
    walmart: [
      "WFS provides an equivalent hands-off fulfilment route",
      "Delivery speed programmes visibly affect placement",
      "Self-fulfilment remains genuinely viable if you are fast",
      "Fewer sellers competing on identical delivery promises",
    ],
    walmartWatch:
      "Speed expectations are enforced. If your own logistics cannot meet them consistently, budget for WFS.",
    verdictLabel: "THE EDGE — AMAZON",
    verdict:
      "FBA is the more mature network and Prime is a stronger conversion signal than anything Walmart currently offers. Walmart is the better option if you want to keep control of your inventory while still competing on delivery.",
  },
  {
    id: "aw-brand",
    num: "07",
    time: "2 min",
    h2: "Brand control, competition and the buy box",
    intro:
      "Both marketplaces are shared shelves. The difference is how many other people are standing on yours, and what you can do about them.",
    caption: "How much of your brand presentation you control differs sharply between the two channels.",
    img: "/images/walmart-hero.webp",
    imgAlt: "Retail store aisle with fully stocked shelves",
    imgW: 1920,
    imgH: 1280,
    amazon: [
      "Brand Registry gives real tools for protecting your listings",
      "The shared detail page means competitors can attach to your item",
      "Buy box competition is constant and price-sensitive",
      "Unauthorised sellers and counterfeits require active policing",
    ],
    amazonWatch:
      "Brand protection on Amazon is an ongoing operational task, not a one-off setup step.",
    walmart: [
      "Fewer sellers per item, so the shelf is less crowded",
      "Less unauthorised reselling activity in most categories",
      "Pricing rules push you toward parity with your other channels",
      "A good listing holds its position for longer",
    ],
    walmartWatch:
      "Price parity rules can force pricing decisions across all your channels, not just this one.",
    verdictLabel: "THE EDGE — WALMART",
    verdict:
      "Walmart is currently the calmer channel for brand control, largely because there are fewer sellers on each item. That advantage narrows as more sellers arrive, so it is a reason to establish yourself now rather than a permanent property of the channel.",
  },
  {
    id: "aw-ops",
    num: "08",
    time: "2 min",
    h2: "Operational load and running both",
    intro:
      "This is the round to read if you are tempted to launch both at once. Marketplaces do not fail because the strategy was wrong; they fail because nobody had time to run them.",
    caption: "The channel you can staff properly beats the channel that looks better on paper.",
    img: "/images/how-we-work-hero.webp",
    imgAlt: "eCommerce team discussing strategy and reporting around a meeting table",
    imgW: 1920,
    imgH: 1280,
    amazon: [
      "Account health, policy compliance and case work are continuous",
      "Inventory planning against storage limits needs real attention",
      "Advertising needs weekly management to stay profitable",
      "Competitor and pricing monitoring is effectively a standing job",
    ],
    amazonWatch:
      "Amazon punishes neglect faster than any other channel. A suppressed listing can cost a month of momentum.",
    walmart: [
      "Lower day-to-day intensity once the catalogue is clean",
      "Listing quality and item setup issues are the main workload",
      "Fewer competitive fires to fight week to week",
      "Performance standards on delivery and cancellation still apply",
    ],
    walmartWatch:
      "Lower intensity encourages neglect. Accounts that are left alone here stall quietly rather than dramatically.",
    sequence: [
      "Launch one channel properly and get it to a stable, profitable baseline first.",
      "Fix catalogue data centrally, once, so the second channel inherits clean product information.",
      "Add the second channel only when the first no longer needs daily intervention.",
      "Keep pricing decisions in one place, because both channels enforce competitiveness rules.",
    ],
    verdictLabel: "THE EDGE — WALMART ON LOAD",
    verdict:
      "Walmart asks less of a team week to week. That is exactly why brands with limited resource often do better there, and why sequencing one channel after the other beats launching both in the same quarter.",
  },
];

const tocEntries = [
  { num: "01", anchor: "#aw-demand", title: "Demand, traffic and category fit" },
  { num: "02", anchor: "#aw-fees", title: "Fees, margin and the real economics" },
  { num: "03", anchor: "#aw-onboarding", title: "Getting approved and getting listed" },
  { num: "04", anchor: "#aw-content", title: "Listings, content and catalogue quality" },
  { num: "05", anchor: "#aw-ads", title: "Advertising and paid visibility" },
  { num: "06", anchor: "#aw-fulfil", title: "Fulfilment and delivery expectations" },
  { num: "07", anchor: "#aw-brand", title: "Brand control, competition and the buy box" },
  { num: "08", anchor: "#aw-ops", title: "Operational load and running both" },
];

const matrixHead: [string, string, string] = ["Dimension", "Amazon", "Walmart Marketplace"];
const matrixRows: [string, string, string][] = [
  ["Buyer demand", "The largest source of product search in the United States", "Substantial and growing, but smaller"],
  ["Seller competition", "Very high in most established categories", "Lower, with more room for a good listing"],
  ["Account cost", "Monthly professional selling plan plus referral fees", "No monthly seller subscription, referral fees only"],
  ["Getting started", "Open registration, with category and brand gating", "Application reviewed before approval"],
  ["Listing tools", "Mature: brand registry, enhanced content, deep reporting", "Improving quickly, with a transparent listing quality score"],
  ["Advertising", "The most developed marketplace ad platform there is", "Less mature, and usually cheaper per click"],
  ["Fulfilment", "FBA is the default expectation for most categories", "WFS or seller fulfilment, with speed expectations enforced"],
  ["Pricing rules", "Competitive pricing influences buy box eligibility", "Pricing rules can unpublish items priced higher elsewhere"],
  ["Operational load", "High: account health, reviews, competitors, cases", "Moderate, but catalogue data quality is unforgiving"],
  ["Best first move", "Where the demand already exists for your category", "Where margin is tight and Amazon is saturated"],
];

const frameworkHead: [string, string, string] = [
  "If this is true of you",
  "How heavily to weight it",
  "Which way it points",
];
const frameworkRows: [string, string, string][] = [
  ["Your category has thin demand outside Amazon", "Decisive", "Amazon"],
  ["Contribution margin after fees is already under pressure", "High", "Walmart"],
  ["You need volume within one or two quarters", "High", "Amazon"],
  ["You have limited budget for marketplace advertising", "High", "Walmart"],
  ["You want fulfilment and returns handled end to end", "Medium", "Amazon"],
  ["Unauthorised resellers are already a problem for you", "Medium", "Walmart"],
  ["Your product data is incomplete or inconsistent", "Medium", "Fix this first"],
  ["You have no dedicated marketplace resource internally", "Medium", "Walmart, or one channel only"],
];

const frameworkCards = [
  {
    icon: "fa-magnifying-glass-dollar",
    title: "Check demand before anything else",
    body: "Look at whether your specific category has real search volume on each channel. Everything downstream depends on that answer, and it is the cheapest thing to check.",
  },
  {
    icon: "fa-calculator",
    title: "Model contribution, not revenue",
    body: "Build the unit economics with referral, fulfilment, storage, returns and advertising included. If the number is negative at realistic ad cost, the channel is not ready for you yet.",
  },
  {
    icon: "fa-people-group",
    title: "Be honest about capacity",
    body: "A marketplace needs a named owner and a weekly rhythm. If you cannot name that person today, launch one channel rather than two.",
  },
];

const nextSteps = [
  {
    num: "01",
    kicker: "IF YOU CHOSE AMAZON",
    title: "Amazon agency services",
    body: "Listing optimisation, advertising, account health and inventory planning for brands selling on Amazon.",
    linkText: "See Amazon services →",
    href: "/amazon-agency/",
  },
  {
    num: "02",
    kicker: "IF YOU CHOSE WALMART",
    title: "Walmart marketplace management",
    body: "Item setup, listing quality, Walmart Connect advertising and performance management.",
    linkText: "See Walmart services →",
    href: "/walmart-marketplace-management/",
  },
  {
    num: "03",
    kicker: "IF YOU ARE RUNNING BOTH",
    title: "Marketplace management",
    body: "Multi-channel catalogue, pricing and advertising management across marketplaces without duplicating the work.",
    linkText: "See marketplace services →",
    href: "/marketplace-management-marketing/",
  },
  {
    num: "04",
    kicker: "IF YOU ARE STILL UNSURE",
    title: "Free eCommerce audit",
    body: "We review your catalogue, margins and channels and tell you which marketplace is worth your effort first.",
    linkText: "Request an audit →",
    href: "/ecommerce-audit/",
  },
];

const faqs = [
  {
    q: "Is Walmart Marketplace easier to succeed on than Amazon?",
    a: "It is less competitive, which is not the same as easier. There are fewer sellers on each item and cheaper advertising, so good work is more visible. But the demand pool is smaller, item setup is stricter, and delivery expectations are enforced. Brands that succeed there tend to have clean catalogue data and realistic pricing rather than a bigger budget.",
  },
  {
    q: "Should I sell on both at the same time?",
    a: "Usually not at the same time. Launching two marketplaces in one quarter splits attention exactly when both need it most. Get one to a stable, profitable baseline, fix your product data centrally while you do it, then add the second. Most brands we work with are a year apart on the two launches.",
  },
  {
    q: "Which one has lower fees?",
    a: "Referral rates are broadly comparable by category. Walmart has no monthly seller subscription, which lowers the cost of entry, and advertising there is generally cheaper per click. Amazon typically returns more per unit of effort once you are established. Model both with fulfilment, storage, returns and realistic ad spend included before deciding.",
  },
  {
    q: "Do I need to use FBA or WFS?",
    a: "On Amazon, FBA is close to a practical requirement in competitive categories because Prime eligibility affects conversion so strongly. On Walmart, self-fulfilment remains viable if you can consistently meet delivery speed expectations. Both programmes tie up working capital in inventory, so the decision is financial as much as logistical.",
  },
  {
    q: "How long does approval take on Walmart?",
    a: "Walmart reviews applications before approving sellers, so it is slower to start than Amazon, where registration is open. Timelines vary and Walmart does not commit to a fixed window publicly. Having your business documentation and product data ready before applying is the part you control.",
  },
  {
    q: "Will selling on Walmart hurt my Amazon performance?",
    a: "No, but pricing rules connect the two. Walmart can suppress items priced higher than they are elsewhere online, which means your pricing decisions have to be made across channels rather than per channel. That is a planning constraint rather than a performance penalty.",
  },
  {
    q: "What about our own store, does a marketplace cannibalise it?",
    a: "Some overlap is real, but marketplaces mostly reach customers who were never going to find your site. The sensible approach is to treat the marketplace as an acquisition channel and use packaging, inserts and post-purchase email to move repeat purchases to your own store, where the margin is better.",
  },
  {
    q: "Can you manage both channels for us?",
    a: (
      <>
        Yes. <Link href="/amazon-agency/">Amazon</Link> and{" "}
        <Link href="/walmart-marketplace-management/">Walmart</Link> are run by the same
        marketplace team, which is deliberate: catalogue, pricing and advertising decisions are far
        easier to keep consistent when one team owns both.
      </>
    ),
  },
];

const serviceCards = [
  {
    icon: "fa-brands fa-amazon",
    title: "Amazon agency",
    body: "Listings, advertising, account health and inventory planning for brands selling on Amazon.",
    href: "/amazon-agency/",
  },
  {
    icon: "fa-store",
    title: "Walmart marketplace management",
    body: "Item setup, listing quality, Walmart Connect campaigns and performance management.",
    href: "/walmart-marketplace-management/",
  },
  {
    icon: "fa-diagram-project",
    title: "Marketplace management & marketing",
    body: "Multi-channel marketplace strategy, catalogue governance and advertising across every channel you sell on.",
    href: "/marketplace-management-marketing/",
  },
];

const relatedCards = [
  {
    label: "COMPARISON",
    title: "Shopify vs WooCommerce",
    body: "The store platform equivalent of this decision, compared on cost, control, SEO, checkout and exit.",
    href: "/guides/comparisons/shopify-vs-woocommerce/",
    img: "/images/tli-roas.webp",
    imgAlt: "Working on a laptop beside a cup of coffee",
    imgW: 1920,
    imgH: 1280,
  },
  {
    label: "INSIGHT",
    title: "The marketplace expansion checklist",
    body: "What to have in place before you open a second marketplace channel, from catalogue data to pricing rules.",
    href: "/blog/marketplace-expansion-checklist/",
    img: "/images/gdx-mkt.webp",
    imgAlt: "Warehouse team preparing marketplace orders for dispatch",
    imgW: 1792,
    imgH: 1344,
  },
  {
    label: "INSIGHT",
    title: "Cutting Amazon ACoS with campaign architecture",
    body: "How to bring advertising cost down on a mature Amazon account without giving up the sales it is buying.",
    href: "/blog/cut-amazon-acos-campaign-architecture/",
    img: "/images/tli-acos.webp",
    imgAlt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    imgW: 1920,
    imgH: 1280,
  },
];

export default function AmazonVsWalmartMarketplacePage() {
  return (
    <main>
      {/* Hero */}
      <section className="cmpaw-page cmpaw-hero" id="cmpaw-hero">
        <div className="container">
          <nav className="cmpaw-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/comparisons/">Comparisons</Link>
            <span aria-hidden="true">›</span>
            <span>Amazon vs Walmart Marketplace</span>
          </nav>
          <div className="cmpaw-pills">
            <Link href="/guides/comparisons/" className="cmpaw-pill">
              Comparisons
            </Link>
            <Link href="/marketplace-management-marketing/" className="cmpaw-pill">
              Marketplaces
            </Link>
          </div>
          <h1>Amazon vs Walmart Marketplace: which channel should you sell on first?</h1>
          <p className="cmpaw-hero-intro">
            For most brands selling in the United States this is not really a choice between two
            marketplaces. It is a choice about sequencing, margin and how much operational load
            your team can absorb. Here is how the two channels compare on the eight things that
            decide whether a marketplace makes you money.
          </p>
          <div className="cmpaw-meta">
            <div className="cmpaw-meta-item">
              <p className="cmpaw-meta-label">COMPARED ON</p>
              <p className="cmpaw-meta-value">8 dimensions</p>
            </div>
            <div className="cmpaw-meta-item">
              <p className="cmpaw-meta-label">READING TIME</p>
              <p className="cmpaw-meta-value">14 min read</p>
            </div>
            <div className="cmpaw-meta-item">
              <p className="cmpaw-meta-label">LAST UPDATED</p>
              <p className="cmpaw-meta-value">September 2026</p>
            </div>
            <div className="cmpaw-meta-item">
              <p className="cmpaw-meta-label">WRITTEN FOR</p>
              <p className="cmpaw-meta-value">Brands &amp; sellers</p>
            </div>
          </div>
          <div className="cmpaw-hero-btns">
            <Link href="#cmpaw-verdict" className="cmpaw-btn">
              <i className="fa-solid fa-scale-balanced" aria-hidden="true" />
              Jump to the short answer
            </Link>
            <Link href="#cmpaw-matrix" className="cmpaw-btn-outline">
              See the full matrix
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="cmpaw-hero-img">
            <Image
              src="/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp"
              alt="A warehouse of boxes and pallets"
              width={1920}
              height={1280}
              priority
            />
            <p className="cmpaw-hero-cap">
              Marketplace choice is a demand and margin decision before it is a listing decision.
            </p>
          </div>
        </div>
      </section>

      {/* Short answer */}
      <section className="cmpaw-page section cmpaw-verdict" id="cmpaw-verdict">
        <div className="container">
          <p className="cmpaw-plain-eyebrow">THE SHORT ANSWER</p>
          <h2>Amazon is where the demand is. Walmart is where the head-room is.</h2>
          <p className="cmpaw-sa-intro">
            If you need volume and your category is already established online, Amazon is almost
            always the first channel, because that is where the buyers are searching. If your
            margin is thin, your category is competitive, or you want a channel where a well-run
            listing still stands out, Walmart is the better place to put your effort. Most brands
            we work with end up on both, in that order, roughly a year apart.
          </p>
          <div className="cmpaw-sa-grid">
            <div className="cmpaw-sa-col">
              <div className="cmpaw-sa-head">
                <h3>Start with Amazon if</h3>
                <span className="cmpaw-chip cmpaw-chip-green">More demand</span>
              </div>
              <p className="cmpaw-sa-sub">
                You need volume quickly and your product can carry the fee and advertising load
                that comes with a crowded channel.
              </p>
              <IconList
                items={[
                  "Your category has clear, established search demand on Amazon",
                  "Your margin can absorb referral fees plus meaningful ad spend",
                  "You want fulfilment and delivery expectations handled for you",
                  "You have the content and imagery to compete on a busy results page",
                  "You are ready to manage reviews, account health and competitors closely",
                  "International marketplaces are on your roadmap after the United States",
                ]}
              />
              <p className="cmpaw-sa-link">
                <Link href="/amazon-agency/">How we run Amazon accounts →</Link>
              </p>
            </div>
            <div className="cmpaw-sa-col">
              <div className="cmpaw-sa-head">
                <h3>Start with Walmart if</h3>
                <span className="cmpaw-chip cmpaw-chip-purple">Less crowded</span>
              </div>
              <p className="cmpaw-sa-sub">
                You want a channel where good listing work and sensible pricing still move the
                needle without an advertising arms race.
              </p>
              <IconList
                items={[
                  "Your category is saturated on Amazon and margin is already tight",
                  "Your products suit a mainstream, price-aware customer base",
                  "You want a channel with fewer sellers competing for the same buy box",
                  "You can meet the delivery speed expectations the channel enforces",
                  "You have the catalogue data quality the listing system rewards",
                  "You are prepared for a slower start in exchange for cheaper visibility",
                ]}
              />
              <p className="cmpaw-sa-link">
                <Link href="/walmart-marketplace-management/">How we run Walmart accounts →</Link>
              </p>
            </div>
          </div>
          <p className="cmpaw-sa-close">
            Running both is normal and often correct. If you are considering it, read round 08 on
            operational load before you commit.
          </p>
        </div>
      </section>

      {/* At a glance */}
      <section className="cmpaw-page section cmpaw-matrix" id="cmpaw-matrix">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "At a glance" }}
            h2="The comparison in one table"
            lead="A summary of the eight rounds below, written from the seller side rather than the shopper side."
          />
          <div className="cmpaw-table-block">
            <DivTable head={matrixHead} rows={matrixRows} />
            <p className="cmpaw-after-para">
              Summary only. Fee structures and programme rules change; both marketplaces publish
              current terms and you should check them before modelling margin.
            </p>
          </div>
        </div>
      </section>

      {/* Rounds with sticky TOC */}
      <section className="cmpaw-page section cmpaw-rounds" id="cmpaw-rounds">
        <div className="container">
          <div className="cmpaw-rounds-row">
            <div className="cmpaw-index">
              <div className="cmpaw-index-card">
                <p className="cmpaw-index-label">COMPARED ON</p>
                <ul>
                  {tocEntries.map((entry) => (
                    <li key={entry.num}>
                      <Link href={entry.anchor}>
                        <strong>{entry.num}</strong> {entry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="cmpaw-rounds-col">
              {rounds.map((round) => (
                <article className="cmpaw-round" id={round.id} key={round.id}>
                  <p className="cmpaw-round-eyebrow">
                    <span>ROUND {round.num}</span>
                    <span className="cmpaw-round-time">{round.time}</span>
                  </p>
                  <h2>{round.h2}</h2>
                  <p className="cmpaw-round-intro">{round.intro}</p>
                  <div className="cmpaw-round-img">
                    <Image
                      src={round.img}
                      alt={round.imgAlt}
                      width={round.imgW}
                      height={round.imgH}
                    />
                    <p className="cmpaw-round-cap">{round.caption}</p>
                  </div>
                  <div className="cmpaw-round-grid">
                    <div className="cmpaw-round-col">
                      <h3>Amazon</h3>
                      <IconList items={round.amazon} />
                      <p className="cmpaw-callout">
                        <strong>Watch out:</strong> {round.amazonWatch}
                      </p>
                    </div>
                    <div className="cmpaw-round-col">
                      <h3>Walmart Marketplace</h3>
                      <IconList items={round.walmart} />
                      <p className="cmpaw-callout">
                        <strong>Watch out:</strong> {round.walmartWatch}
                      </p>
                    </div>
                  </div>
                  {round.costHead && round.costRows ? (
                    <div className="cmpaw-table-block">
                      <DivTable head={round.costHead} rows={round.costRows} />
                      {round.costFootnote ? (
                        <p className="cmpaw-after-para">{round.costFootnote}</p>
                      ) : null}
                    </div>
                  ) : null}
                  {round.modelLabel && round.modelText ? (
                    <div className="cmpaw-model">
                      <p className="cmpaw-model-label">{round.modelLabel}</p>
                      <p>{round.modelText}</p>
                    </div>
                  ) : null}
                  {round.afterPara ? <p className="cmpaw-after-text">{round.afterPara}</p> : null}
                  {round.afterButton ? (
                    <div className="cmpaw-link-wrap">
                      <Link href={round.afterButton.href} className="cmpaw-btn-outline">
                        {round.afterButton.text}
                      </Link>
                    </div>
                  ) : null}
                  {round.sequence ? (
                    <div className="cmpaw-steps">
                      {round.sequence.map((step, i) => (
                        <div className="cmpaw-step" key={step}>
                          <p className="cmpaw-step-num">{i + 1}</p>
                          <p className="cmpaw-step-text">{step}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <Verdict label={round.verdictLabel}>{round.verdict}</Verdict>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Decision framework */}
      <section className="cmpaw-page section cmpaw-framework" id="cmpaw-framework">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-scale-balanced", text: "Decision framework" }}
            h2="Weight the factors that apply to your business"
            lead="Score your own situation rather than the channels. The right answer is usually visible in three or four rows."
          />
          <div className="cmpaw-table-block">
            <DivTable head={frameworkHead} rows={frameworkRows} />
            <p className="cmpaw-after-para">
              A framework, not a scoring formula. Category, margin structure and team capacity
              change the answer more than any platform feature does.
            </p>
          </div>
          <div className="cmpaw-fw-grid">
            {frameworkCards.map((card) => (
              <div className="cmpaw-fw-card" key={card.title}>
                <span className="cmpaw-fw-icon">
                  <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="cmpaw-page section cmpaw-next" id="cmpaw-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Next steps" }}
            h2="Where to go once you have decided"
            lead="These pages pick up where the comparison stops, and assume you have chosen a direction."
          />
          <div className="cmpaw-ns-grid">
            {nextSteps.map((card) => (
              <div className="cmpaw-ns-card" key={card.num}>
                <p className="cmpaw-ns-num">{card.num}</p>
                <p className="cmpaw-ns-kicker">{card.kicker}</p>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <p className="cmpaw-ns-link">
                  <Link href={card.href}>{card.linkText}</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cmpaw-page section cmpaw-faq" id="cmpaw-faqs">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="Amazon vs Walmart Marketplace FAQs"
            lead="The questions brands ask us most often when they are choosing a first or second marketplace."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Related services */}
      <section className="cmpaw-page section cmpaw-services" id="cmpaw-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-signs-post", text: "Related services" }}
            h2="The teams behind either choice"
            lead="Whichever channel you start with, these are the services that make it profitable."
          />
          <div className="cmpaw-services-grid">
            {serviceCards.map((card) => (
              <div className="cmpaw-service-card" key={card.title}>
                <span className="cmpaw-service-icon">
                  <i className={card.icon} aria-hidden="true" />
                </span>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
                <p className="cmpaw-service-link">
                  <Link href={card.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keep reading */}
      <section className="cmpaw-page section cmpaw-related" id="cmpaw-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides and comparisons"
            lead="Where to go next if this answered your question but raised another."
          />
          <div className="cmpaw-related-grid">
            {relatedCards.map((card) => (
              <div className="cmpaw-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.imgAlt}
                  width={card.imgW}
                  height={card.imgH}
                  className="cmpaw-related-img"
                />
                <div className="cmpaw-related-body">
                  <p className="cmpaw-related-label">{card.label}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p>{card.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="cmpaw-related-cta">
            <Link href="/guides/" className="cmpaw-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cmpaw-page section final-cta-blue cmpaw-cta" id="cmpaw-cta">
        <div className="container">
          <h2>Not sure which channel is worth your effort first?</h2>
          <p>
            Send us your catalogue and margins. We will tell you which marketplace suits your
            category, what it will cost to be visible there, and whether it is worth doing at all
            this year.
          </p>
          <div className="cmpaw-cta-btns">
            <Link href="/ecommerce-audit/" className="cmpaw-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Get your free eCommerce audit
            </Link>
            <Link href="/contact/" className="cmpaw-btn-ghost">
              Talk to our team
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
