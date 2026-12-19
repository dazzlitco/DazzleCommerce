import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BigBasket Seller Management | Planned Grocery in India",
  description: "BigBasket brand management: Tata-era online grocery, slotted weekly baskets, bbnow top-ups, private-label rivalry, unit pricing and city supply.",
  alternates: { canonical: "https://dazzlecommerce.com/bigbasket-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bigbasket-seller-management/",
    siteName: "Dazzle Commerce",
    title: "BigBasket Seller Management | Planned Grocery in India",
    description: "BigBasket brand management: Tata-era online grocery, slotted weekly baskets, bbnow top-ups, private-label rivalry, unit pricing and city supply.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BigBasket Seller Management | Planned Grocery in India",
    description: "BigBasket brand management: Tata-era online grocery, slotted weekly baskets, bbnow top-ups, private-label rivalry, unit pricing and city supply.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on BigBasket — can I just register as a seller?",
    "a": "BigBasket is an online grocer with a curated range, not an open marketplace with a sign-up button that puts you live. Brands and suppliers go through its category teams: product and pricing proposal, quality and compliance checks, commercial terms, then city-by-city ranging into its warehouses. We prepare that case and run what follows, but BigBasket decides what its shelves carry."
  },
  {
    "q": "Who is eligible to supply BigBasket?",
    "a": "Generally a GST-registered business with the licences its category needs — FSSAI for food above all — compliant labels and barcodes, dependable case supply into city warehouses, and pricing that survives comparison with BigBasket's own labels. Fresh and chilled suppliers face extra quality, grading and cold-chain scrutiny. Eligibility is practical as much as legal: can you fill orders, at spec, every week?"
  },
  {
    "q": "What are BigBasket seller fees?",
    "a": "There is no published commission table to quote. Supplier economics are negotiated and typically combine the margin BigBasket earns, promotion and visibility funding, and sometimes listing or activation support, varying by category and brand strength. We model your net per case — after offers, wastage allowances and logistics to their warehouses — before you sign, rather than inventing a fee percentage."
  },
  {
    "q": "How is BigBasket different from Zepto or Blinkit?",
    "a": "Tempo and basket. BigBasket was built on the planned weekly and monthly shop: big baskets, chosen delivery slots, staples by the kilo and careful unit-price comparison. bbnow adds a faster top-up layer, but the centre of gravity is still the household's main grocery order — which rewards value packs, subscriptions and reliability over midnight urgency."
  },
  {
    "q": "Will I be competing with BigBasket's own brands?",
    "a": "In many staples, yes. Labels such as Fresho and BB Royal sit exactly where a branded atta, dal or dry-fruit range wants to be, often at sharp unit prices. That is not a reason to stay away; it is a reason to arrive with a clear difference — origin, grade, fortification, regional taste — and packs that make the comparison fair."
  },
  {
    "q": "What does Tata ownership change for suppliers?",
    "a": "BigBasket sits within Tata Digital and the Tata Neu ecosystem, which brings loyalty currency, cross-promotion and a more corporate procurement discipline. Expect structured category reviews, service-level expectations and promotional calendars planned well ahead. Brands that treat it like a casual listing tend to be surprised; brands that plan quarterly tend to do well."
  },
  {
    "q": "Which pack sizes belong here?",
    "a": "The ones a household budgets for: monthly staples, family packs, buy-two formats and the sizes that win on price per kilo or litre. Keep the tiny trial pack for quick commerce if you must, but on BigBasket the shopper is doing arithmetic, and your ladder should help them do it in your favour."
  },
  {
    "q": "Who delivers, and who owns quality complaints?",
    "a": "BigBasket runs warehousing, slotted delivery and customer service. You own what arrives at their dock: grade, shelf life, pack integrity and honest weights. Fresh complaints in particular travel back to the supplier quickly, so quality discipline is commercial protection."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Slotted",
    "label": "Delivery windows shoppers plan around"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "bbnow",
    "label": "The faster top-up layer"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Tata Neu",
    "label": "The ecosystem around the basket"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Per kilo",
    "label": "How your price is really judged"
  }
];

const heroChecks = [
  "Planned grocery first: weekly and monthly baskets, chosen slots and unit-price arithmetic — with bbnow handled as the top-up layer it is",
  "Private label faced squarely: Fresho and BB Royal are on the shelf beside you, so differentiation is designed, not hoped for",
  "Warehouse-grade supply discipline — case specs, shelf life and fill rates that survive a Tata-era category review"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Pitched like quick commerce",
    "body": "Trial packs and urgency language sent to a grocer whose shoppers plan the month and compare price per kilo."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Beaten by the house label",
    "body": "A branded staple priced against BB Royal with no stated reason — grade, origin or quality — to pay more."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Unit price nobody checked",
    "body": "A pack that looks competitive until the per-100g figure beside it tells the shopper otherwise."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slots missed at the warehouse",
    "body": "Deliveries that arrive late, short or out of spec, so the chosen evening slot has nothing to pick."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Fresh quality drift",
    "body": "Grading and shelf life that slip a little each week until complaints and rejections do the talking."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Offers without a basket logic",
    "body": "Discounts on single lines while BigBasket shoppers respond to thresholds, combos and monthly savings."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Monthly cycle ignored",
    "body": "Promotions timed randomly instead of to salary week, when the big staple order is actually placed."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Search terms from the factory",
    "body": "Titles in trade language while households search by dish, region, diet and the name their mother uses."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Regional taste flattened",
    "body": "One national range for a grocer whose cities cook differently — rice, oils, spices and snacks included."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "bbnow treated as the whole shop",
    "body": "Chasing minutes while the planned basket, where the volume sits, goes unmanaged."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Category reviews unprepared",
    "body": "Arriving at a Tata-era review with anecdotes instead of fill rate, sell-through and complaint data."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Subscriptions and repeats neglected",
    "body": "Winning the first monthly order and doing nothing to become the default second one."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "BigBasket Supplier Onboarding",
    "body": "Category proposal, quality and compliance file, case specs and a city sequence buyers can approve.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Warehouse Availability & Fill Rate",
    "body": "Purchase orders, slot adherence and shelf-life cover tracked city by city, before salary week tests them."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Grocery Search & Smart Basket Presence",
    "body": "Titles and attributes for dish, diet and regional searches — and the repeat lists shoppers reorder from.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Monthly Offers & Visibility",
    "body": "Thresholds, combos and sponsored placements timed to the big shop, funded against case economics.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Salary-Week & Festival Planning",
    "body": "Monthly staples, Diwali, Pongal, Onam, Ramadan and regional calendars planned as supply events."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Pack and Label Creative",
    "body": "Imagery that shows grade, quantity and origin clearly enough to justify a premium over house labels.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Unit-Price & Pack Architecture",
    "body": "Family, monthly and combo formats arranged so the per-kilo comparison works for you.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Basket and Repeat Analytics",
    "body": "Sell-through, repeat intervals and offer payback read by city, category and basket role.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Study the household",
    "items": [
      "Weekly versus monthly missions by category",
      "House-label prices and pack sizes, line by line",
      "Regional preferences in rice, oil, spice and snacks"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Describe like a grocer",
    "items": [
      "Grade, origin, variety and net weight up front",
      "FSSAI, nutrition and allergen detail complete",
      "Storage and shelf life a home cook can use",
      "Regional names where shoppers search by them"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Build the monthly ladder",
    "items": [
      "Family and monthly formats as the heroes",
      "Combos that complete a dish or a week",
      "Case configurations warehouses can receive cleanly",
      "bbnow-suitable lines identified, not assumed"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Tend the shelf",
    "items": [
      "Out-of-stock and delisted lines caught weekly",
      "Unit prices rechecked as rivals and house labels move",
      "Slow regional lines rotated rather than left to age",
      "Repeat-list presence protected through availability"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "1. Qualify — GST, FSSAI or category licences, labels, barcodes, case specs",
    "2. Propose to the category team: range, cities, pricing versus house labels",
    "3. Pass quality checks and agree margin, offers and service levels"
  ],
  [
    "4. Set up catalogue data — weights, grades, shelf life, images, taxes",
    "5. Supply the first city warehouses and prove fill rate at spec",
    "6. Survive salary week without gaps before asking for more cities"
  ],
  [
    "7. Earn search and repeat-list presence through availability and ratings",
    "8. Layer monthly offers, combos and visibility where economics allow",
    "9. Add bbnow lines and new cities on sell-through evidence"
  ]
];

const organicLists: string[][] = [
  [
    "Dish, diet and regional search language in titles",
    "Variety, grade and weight attributes completed",
    "Category placement a home cook would browse"
  ],
  [
    "In stock for the chosen slot — visibility's first condition",
    "Repeat and smart-basket lists defended by reliability",
    "Ratings earned on freshness and honest weights"
  ],
  [
    "Unit price positioned deliberately against house labels",
    "Pack imagery that proves grade at a glance",
    "Rival and private-label moves tracked monthly"
  ]
];

const paidLists: string[][] = [
  [
    "Negotiated retail margin, varying by category and brand",
    "Possible listing, activation or sampling support in the deal",
    "Promotion funding for monthly offers and combos"
  ],
  [
    "Sponsored search and category visibility where offered",
    "Threshold and bank-offer participation, costed in advance",
    "Tata Neu-linked promotions assessed on net, not noise"
  ],
  [
    "Your logistics to city warehouses and quality rejections",
    "Wastage and near-expiry exposure, especially in fresh",
    "Net per case modelled before terms — no published fee card exists"
  ]
];

const healthLists: string[][] = [
  [
    "Fill rate and on-time, in-spec delivery by warehouse",
    "Availability through salary week and festival peaks",
    "Rejections and their causes, named and fixed"
  ],
  [
    "Shelf life on arrival; fresh grading consistency",
    "Complaints and ratings read by city and batch",
    "Near-expiry stock before it becomes a write-off"
  ],
  [
    "Unit-price gaps versus Fresho, BB Royal and branded rivals",
    "Offer spend against incremental cases, not gross sales",
    "A category-review pack ready before anyone asks"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "A courier carrying a cardboard box of fresh vegetables",
    "title": "Fresh, graded honestly"
  },
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Vegetables for the week"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Pantry shelves that compare well"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet subscription box packed with pastries, fruit and chocolate",
    "title": "The monthly combo box"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Household and personal care"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "Courier delivering packages to a customer at home",
    "title": "Slotted delivery at the door"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Coffee by the month"
  },
  {
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "A frying pan photographed flat lay with tomatoes",
    "title": "Kitchen lines beyond food"
  }
];

const creativeLists: string[][] = [
  [
    "Grade, variety and quantity visible without zooming",
    "Real colour for fresh and staples — no borrowed gloss",
    "Label panels shoppers check: nutrition, origin, FSSAI",
    "Combo imagery showing every item included"
  ],
  [
    "Regional and festival creative, not one national banner",
    "Recipe and usage imagery where it aids the weekly plan",
    "Pack changes updated before old images mislead",
    "Consistent shelf look across the whole range"
  ]
];

const journeyLabels = [
  "The list is made",
  "Slots chosen",
  "Monthly basket",
  "Reordered by habit"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Win the comparison",
    "items": [
      "Unit price that withstands arithmetic",
      "Grade and origin stated, not implied",
      "House-label gap explained in one glance"
    ]
  },
  {
    "title": "Fit the plan",
    "items": [
      "Monthly and family formats in stock",
      "Combos that finish a week of cooking",
      "Thresholds aligned to real basket sizes"
    ]
  },
  {
    "title": "Deserve trust",
    "items": [
      "Fresh quality that does not drift",
      "Honest weights and shelf life",
      "Complaints fixed at batch level"
    ]
  },
  {
    "title": "Become the default",
    "items": [
      "Availability every salary week",
      "Repeat-list presence protected",
      "Regional range that tastes like home"
    ]
  }
];

const campaignTimeline = [
  "Calendar set",
  "Stock committed",
  "Warehouses filled",
  "Salary week",
  "Festival peak",
  "Review with data"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "A grocer's calendar",
    "items": [
      "Salary week, month-end and school terms",
      "Diwali, Pongal, Onam, Ramadan, Christmas",
      "Regional harvests and fasting seasons"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Basket mechanics",
    "items": [
      "Threshold savings on the big shop",
      "Dish and week combos, not random pairs",
      "Bank and wallet offers costed before joining"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility with intent",
    "items": [
      "Sponsored places during planning hours",
      "Festival collections your range belongs in",
      "New lines introduced to existing repeat buyers"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "The honest debrief",
    "items": [
      "Incremental cases versus total funding",
      "Wastage and rejections the peak left behind",
      "What the category review should hear from us first"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Supplier readiness audit",
    "body": "Licences, labels, case specs, cold chain where relevant, and pricing versus house labels — tested before a buyer tests them."
  },
  {
    "num": "02",
    "title": "City and basket research",
    "body": "Which cities cook what, when the monthly order lands, and where your range genuinely beats the shelf."
  },
  {
    "num": "03",
    "title": "Proposal and economics",
    "body": "A category case with net-per-case maths, a festival and salary-week calendar, and named owners."
  },
  {
    "num": "04",
    "title": "Catalogue and first warehouses",
    "body": "Clean data, honest imagery and deep cover in the first cities rather than thin national hope."
  },
  {
    "num": "05",
    "title": "Trade the monthly cycle",
    "body": "Offers and visibility timed to planning moments, always behind confirmed warehouse stock."
  },
  {
    "num": "06",
    "title": "Expand on evidence",
    "body": "New cities, bbnow lines and regional variants added where repeat purchase proved the case."
  }
];

const fitRows = [
  {
    "goal": "Become a BigBasket supplier",
    "fit": "Eligibility, quality file and a category proposal priced against the house labels."
  },
  {
    "goal": "Stop losing to private label",
    "fit": "Grade, origin and pack architecture that justify the premium in one glance."
  },
  {
    "goal": "Hold availability at salary week",
    "fit": "Warehouse fill-rate discipline and peak cover planned a month out."
  },
  {
    "goal": "Grow the monthly basket",
    "fit": "Combos, thresholds and formats designed for the big shop."
  },
  {
    "goal": "Fix fresh complaints",
    "fit": "Grading, shelf-life and batch-level quality work at source."
  },
  {
    "goal": "Enter new regions properly",
    "fit": "Regional ranges and search language, city by city."
  },
  {
    "goal": "Prepare for category reviews",
    "fit": "Fill rate, sell-through and complaint data assembled before the meeting."
  },
  {
    "goal": "Balance planned and instant",
    "fit": "BigBasket for the month, quick commerce for the moment, packs kept apart."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "We respect the list",
    "body": "BigBasket shoppers plan. We design for the household list and the salary-week order, not impulse."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Private label is in the plan",
    "body": "Fresho and BB Royal are priced into every recommendation, never discovered later."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Arithmetic before advertising",
    "body": "Unit price, net per case and offer funding settled before visibility is bought."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Warehouse realism",
    "body": "Case specs, slots and rejections managed as marketing problems, because empty shelves are."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Regional fluency",
    "body": "Cities cook differently. Ranges and search terms follow the kitchen, not the head office."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Review-ready reporting",
    "body": "The data a Tata-era category team will ask for, prepared before they ask."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "No invented fee tables",
    "body": "Terms are negotiated. We model your deal instead of quoting someone else's."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Repeat over reach",
    "body": "Becoming the default monthly choice beats one discounted trial, every time."
  }
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Illustrative: a staples brand",
    "sub": "BigBasket — against the house label",
    "img": "/images/daraz-case-nutriblend.webp",
    "alt": "A black jar with a plain white label",
    "gallery": "Grade made visible",
    "challenge": "Branded pulses priced above BB Royal with nothing on the listing explaining why a careful shopper should pay it.",
    "services": "Pack architecture, catalogue content and unit-price work.",
    "strategy": "State variety, grade and origin; resize packs so per-kilo maths is fair; time offers to salary week.",
    "result": "An illustrative scenario, not a client result: the premium becomes a choice shoppers can understand.",
    "metrics": [
      {
        "value": "Per kilo",
        "label": "Comparison faced"
      },
      {
        "value": "Salary week",
        "label": "Offer timing"
      },
      {
        "value": "Grade first",
        "label": "Listing logic"
      }
    ]
  },
  {
    "name": "Illustrative: a regional foods label",
    "sub": "BigBasket — cities that cook differently",
    "img": "/images/ind-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "gallery": "Regional range planning",
    "challenge": "One national assortment underperforming in cities whose rice, oil and spice habits it never matched.",
    "services": "City research, regional ranging and search language.",
    "strategy": "Rebuild the range city by city, with the names households actually search by.",
    "result": "Illustrative only: fewer lines, each at home in its city, instead of a long list ageing in warehouses.",
    "metrics": [
      {
        "value": "City by city",
        "label": "Range logic"
      },
      {
        "value": "Local names",
        "label": "Search terms"
      },
      {
        "value": "Shorter",
        "label": "But faster list"
      }
    ]
  },
  {
    "name": "Illustrative: a fresh supplier",
    "sub": "BigBasket — quality as the contract",
    "img": "/images/fdb-insight-retention.webp",
    "alt": "A table of packaged food and drink products",
    "gallery": "Fill rate and grading",
    "challenge": "Good produce, inconsistent grading, and rejections that arrive as surprises at the warehouse dock.",
    "services": "Quality discipline, slot planning and review reporting.",
    "strategy": "Grade specs agreed in writing, shelf-life cover tracked, complaint patterns traced to batches.",
    "result": "An example of method, not measured results: fewer surprises for the buyer, which is how fresh ranges survive.",
    "metrics": [
      {
        "value": "In spec",
        "label": "Delivery standard"
      },
      {
        "value": "Batch level",
        "label": "Complaint tracing"
      },
      {
        "value": "Ready",
        "label": "For category review"
      }
    ]
  }
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="bgb-card-head">
      <span className="bgb-tile bgb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bgb-list-card">
      <div className="bgb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BigBasketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bgb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">BigBasket, planned</Pill>
              <h1>BigBasket Seller Management for the Planned Indian Grocery Basket</h1>
              <p className="lead">BigBasket is where urban India does the serious shop: the weekly list, the monthly staples, a delivery slot chosen around family life — now inside Tata Digital and Tata Neu, with bbnow for the gaps. Suppliers win here on unit price, grade, availability and habit. That is the operation we run.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bgb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a BigBasket supplier review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  Pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bgb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/cs-verdano-hero.webp"
                  alt="Packaged food products displayed on a retail shelf"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bgb-hero-stats">
                {heroStats.map((s) => (
                  <div className="bgb-hero-stat" key={s.label}>
                    <span className="bgb-hero-stat-icon">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Where suppliers slip</Pill>
            <h2>Why brands lose the weekly shop on BigBasket</h2>
            <p className="lead">Nobody impulse-buys five kilos of atta. Brands stall on BigBasket because the arithmetic, the warehouse or the house label beat them long before advertising enters the story.</p>
          </div>
          <div className="bgb-prob-grid">
            {problems.map((pr) => (
              <article className="bgb-prob-card" key={pr.title}>
                <span className="bgb-tile bgb-tile-orange bgb-tile-lg">
                  <i className={pr.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-layer-group" center>Our grocery work</Pill>
            <h2>BigBasket services for suppliers, not storefronts</h2>
            <p className="lead">Eight services shaped for a curated grocer: supplier readiness and warehouse reliability first, visibility once the slot can be honoured.</p>
          </div>
          <div className="bgb-services-grid">
            {services.map((sv) => (
              <article className="bgb-service-card" key={sv.num}>
                <p className="bgb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bgb-closing">Running the instant apps alongside? See <Link href="/blinkit-seller-management/">Blinkit</Link>, or <Link href="/platforms/">every platform we support</Link> for how the jobs divide.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-globe" center>Becoming a supplier</Pill>
            <h2>How to sell on BigBasket, from quality file to warehouse</h2>
            <p className="lead">There is no open seller registration that puts you live. Category teams, quality checks and city warehouses stand between a good product and a household list — here is the path in order.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bgb-closing">It is our <Link href="/ecommerce-management/">eCommerce management</Link> discipline, retimed to salary weeks and delivery slots.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-box-open" center>Shelf & data</Pill>
            <h2>A catalogue that withstands unit-price arithmetic</h2>
            <p className="lead">Shoppers compare per kilo, read grades and remember last month's quality. Catalogue work here is evidence, presented tidily.</p>
          </div>
          <div className="bgb-ops-grid">
            {catalogCards.map((c) => (
              <article className="bgb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bgb-closing">The commonest quiet loss we find is a pack size that makes a fair product look expensive. Resizing beats discounting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Found on the list</Pill>
            <h2>Search, repeat lists and the smart basket</h2>
            <p className="lead">Discovery is search, browsing and — most valuable — the repeat list. Reliability is what keeps you on the third one.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bgb-closing">Google is a different shelf; our method there is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-bullseye" center>Margins & offers</Pill>
            <h2>BigBasket seller fees, margins and monthly offers</h2>
            <p className="lead">No public fee card exists. Margin, promotion funding and visibility are negotiated, and your true cost includes logistics, rejections and wastage. Here is the full bill, so terms can be judged properly.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bgb-closing">Broader paid-media thinking sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-camera" center>Honest imagery</Pill>
            <h2>Imagery that proves grade, not gloss</h2>
            <p className="lead">A household budgeting for the month wants proof of grade and quantity, not atmosphere. Eight image types, in the order they persuade.</p>
          </div>
          <div className="bgb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bgb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bgb-bullets-card">
            <div className="bgb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bgb-closing">The full studio approach is on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bgb-page bgb-navy">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">The monthly decision</Pill>
            <h2>Conversion when a household is budgeting</h2>
            <p className="lead">BigBasket owns slots, vans and service. You own the comparison on screen and the quality in the bag — the two moments that decide next month.</p>
          </div>
          <div className="bgb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bgb-journey-item">
                <h4 className="bgb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bgb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bgb-conv-grid">
            {conversionCards.map((c) => (
              <article className="bgb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bgb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bgb-closing bgb-closing-navy">Missing one salary week teaches a household to reorder the house label instead. Availability here compounds.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-shield-halved" center>Warehouse discipline</Pill>
            <h2>Fill rates, freshness and category-review discipline</h2>
            <p className="lead">The monitoring a Tata-era category team expects, done before the review rather than during it.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-compass" center>Salary week & festivals</Pill>
            <h2>Salary week to Diwali: trading a grocer's calendar</h2>
            <p className="lead">Salary week, festivals that differ by state, fasting seasons and school terms: a grocer's year has a shape, and stock must be committed to it early.</p>
          </div>
          <div className="bgb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bgb-timeline-item">
                <h4 className="bgb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bgb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bgb-ops-grid">
            {campaignCards.map((c) => (
              <article className="bgb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bgb-closing">A festival offer cannot rescue a warehouse that was never filled. Peaks are supply decisions wearing marketing clothes.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-diagram-project" center>Sequence</Pill>
            <h2>How we would build your BigBasket supply</h2>
            <p className="lead">Six stages from quality file to repeat list, sequenced so spend never runs ahead of stock.</p>
          </div>
          <div className="bgb-steps-grid">
            {steps.map((st) => (
              <article className="bgb-step-card" key={st.num}>
                <p className="bgb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bgb-closing">Discounting a line the warehouse cannot supply is the expensive habit this sequence prevents.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Your situation</Pill>
            <h2>Start from the grocery problem you actually have</h2>
            <p className="lead">Choose the row nearest your quarter. Most suppliers need two fixes, and we will name them before selling eight.</p>
          </div>
          <div className="bgb-compare-head">
            <h4>Your grocery problem</h4>
            <h4>The supplier work</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bgb-compare-row${i % 2 === 1 ? " bgb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-award" center>Why us, plainly</Pill>
            <h2>Why suppliers trust us with the monthly basket</h2>
            <p className="lead">Eight reasons grounded in how this grocer actually buys, stocks and reviews.</p>
          </div>
          <div className="bgb-why-grid">
            {whyUs.map((w) => (
              <article className="bgb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative scenarios</Pill>
            <h2>What BigBasket work looks like in practice</h2>
            <p className="lead">Three illustrative scenarios, labelled as such — method shown honestly instead of percentages invented.</p>
          </div>
          <div className="bgb-case-grid">
            {cases.map((c) => (
              <article className="bgb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bgb-case-sub">{c.sub}</p>
                <Image className="bgb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bgb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bgb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bgb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bgb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bgb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bgb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bgb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bgb-case-btns">
            <Link className="btn" href="/case-studies/">
              Read our case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Browse the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section bgb-page">
        <div className="container">
          <div className="bgb-head">
            <Pill icon="fa-solid fa-circle-question" center>Supplier questions</Pill>
            <h2>BigBasket questions, answered like a supplier</h2>
            <p className="lead">Eligibility, fees, private label and Tata-era reviews. Wider questions live on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bgb-page final-cta-blue bgb-cta">
        <div className="container">
          <h2>Find out if your range can beat the house label</h2>
          <p className="lead">Ask for a BigBasket supplier review. We will price your range against the house labels, check licences, case specs and city fit, and tell you whether to propose now or fix the packs first.</p>
          <div className="btn-row bgb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a BigBasket supplier review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See engagement pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
