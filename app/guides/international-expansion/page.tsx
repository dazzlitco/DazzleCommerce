import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "International eCommerce Expansion Guide | Dazzle",
  description:
    "An eight-chapter, evergreen guide to international eCommerce expansion: whether you are ready, how to choose a market, what landed cost really is, which operating model to use, and how to localise beyond translation.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/international-expansion/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/international-expansion/",
    siteName: "Dazzle Commerce",
    title: "International eCommerce Expansion Guide | Dazzle",
    description:
      "An eight-chapter international eCommerce guide: readiness, market selection, landed cost and duty, operating model, hreflang, localisation and logistics.",
    modifiedTime: "2026-09-19T23:35:10-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/iex-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "Container ship docked under port cranes, the physical reality behind cross-border eCommerce",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "International eCommerce Expansion Guide | Dazzle",
    description:
      "An eight-chapter international eCommerce guide: readiness, market selection, landed cost and duty, operating model, hreflang, localisation and logistics.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/iex-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: string }) {
  return (
    <div className="iex-head">
      <p className="iex-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="iex-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="iex-takeaway">
      <p className="iex-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="iex-bullets">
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
    <Tag className="iex-steps">
      {items.map((item, i) => (
        <div className="iex-step" key={item.lead}>
          <p className="iex-step-num">{i + 1}</p>
          <p className="iex-step-text">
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
    <div className="iex-table">
      <div className="iex-trow iex-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="iex-trow" key={row[0]}>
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
    anchor: "#ch-ready",
    title: "Whether you are ready to expand at all",
    desc: "Expansion multiplies whatever is already fragile. Five tests, answered honestly, before a market is even chosen.",
    time: "5 min",
  },
  {
    num: "02",
    anchor: "#ch-select",
    title: "Choosing the market on evidence",
    desc: "Six criteria, scored the same way for every candidate. The largest market is rarely the right first one.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-landed",
    title: "Landed cost, duty and tax",
    desc: "Six lines, not one. Get this wrong and you lose the order at the door rather than a little margin.",
    time: "6 min",
  },
  {
    num: "04",
    anchor: "#ch-model",
    title: "Choosing the operating model",
    desc: "Four models, not a spectrum. Pick the cheapest that can prove the market, and set the trigger for moving up in advance.",
    time: "5 min",
  },
  {
    num: "05",
    anchor: "#ch-architecture",
    title: "Site architecture, hreflang and currency",
    desc: "One of the few genuinely hard-to-reverse decisions. Settle it before the first market launches.",
    time: "5 min",
  },
  {
    num: "06",
    anchor: "#ch-localisation",
    title: "Localisation beyond translation",
    desc: "Payment methods, delivery expectations, sizing conventions and returns law decide conversion far more than the words do.",
    time: "4 min",
  },
  {
    num: "07",
    anchor: "#ch-logistics",
    title: "Logistics, returns and after-sales",
    desc: "Where the plan meets a parcel. Returns are a line in the business case, not an afterthought.",
    time: "4 min",
  },
  {
    num: "08",
    anchor: "#ch-measure",
    title: "Measuring a market honestly",
    desc: "Four views and a stop rule agreed before launch. Closing a market cleanly is a legitimate outcome.",
    time: "4 min",
  },
];

const summaryItems = [
  "Expansion multiplies every existing weakness. If your domestic operation is fragile, a second country makes the same problem more expensive in a currency you do not report in.",
  "Choose a market on landed cost and fulfilment feasibility first, market size second. Most shortlists are built in the opposite order.",
  "Duty, import VAT and the de minimis threshold change the arithmetic more than shipping does, and they are the part almost nobody models before launch.",
  "Pick one operating model per market and commit. Half-cross-border, half-local is where margin and accountability both disappear.",
  "Localisation is not translation. Payment methods, delivery expectations, sizing conventions and returns law decide conversion far more than the words do.",
];

const indexEntries = [
  { num: "01", anchor: "#ch-ready", title: "Whether you are ready to expand at all" },
  { num: "02", anchor: "#ch-select", title: "Choosing the market on evidence" },
  { num: "03", anchor: "#ch-landed", title: "Landed cost, duty and tax" },
  { num: "04", anchor: "#ch-model", title: "Choosing the operating model" },
  { num: "05", anchor: "#ch-architecture", title: "Site architecture, hreflang and currency" },
  { num: "06", anchor: "#ch-localisation", title: "Localisation beyond translation" },
  { num: "07", anchor: "#ch-logistics", title: "Logistics, returns and after-sales" },
  { num: "08", anchor: "#ch-measure", title: "Measuring a market honestly" },
];

const readinessRows: [string, string, string][] = [
  [
    "Domestic margin",
    "Contribution has headroom for higher delivery and returns cost",
    "The home market only works at full price with free shipping",
  ],
  [
    "Operational stability",
    "Dispatch, stock accuracy and support are under control",
    "You are already missing cut-offs or running out of stock",
  ],
  [
    "Catalogue readiness",
    "Weights, dimensions, materials and commodity codes exist",
    "Half the range has no dimensions, let alone a tariff code",
  ],
  [
    "Cash",
    "You can fund stock, duty and a slow first year",
    "Growth is already consuming all available working capital",
  ],
  [
    "Ownership",
    "One named person owns the market and its numbers",
    "It is somebody\u2019s third priority",
  ],
];

const signalBullets = [
  {
    lead: "Unfulfilled demand you already see.",
    rest: "Traffic, enquiries or orders from a country you do not serve properly is the strongest single signal available, and it is free.",
  },
  {
    lead: "Search demand for your category in the local language,",
    rest: "not just in English. English-language volume from a non-English market usually overstates the opportunity.",
  },
  {
    lead: "A distribution route that already exists",
    rest: "\u2014 a marketplace you already sell on operating there, or a 3PL you already use with a facility in the region.",
  },
  {
    lead: "A product that travels.",
    rest: "High value per kilogram, low return rate, no regulatory complexity. Bulky, heavy or regulated products make every later chapter harder.",
  },
];

const criteriaRows: [string, string, string][] = [
  [
    "Demand",
    "Search and marketplace volume for your category, in local language",
    "Search tools, marketplace search, your own analytics",
  ],
  [
    "Deliverability",
    "Cost and transit time to the customer, not to the border",
    "Carrier and 3PL quotes against real parcel dimensions",
  ],
  [
    "Duty and tax",
    "Rate, thresholds and who is liable",
    "Tariff schedules and a tax adviser, not a blog post",
  ],
  [
    "Payment fit",
    "Whether your checkout offers what people actually use",
    "Local payment method share, by country",
  ],
  [
    "Competition",
    "Who already owns the shelf and on what basis",
    "Local search results and the main marketplace",
  ],
  [
    "Operational load",
    "Language support, returns address, regulation",
    "Your own team\u2019s honest answer",
  ],
];

const testSteps = [
  {
    lead: "Open on a marketplace already operating in the market,",
    rest: "where one exists. It is the cheapest way to see real demand and real return rates.",
  },
  {
    lead: "Or run paid traffic to your existing site with honest delivery terms,",
    rest: "and measure what happens at the point where the shipping cost appears.",
  },
  {
    lead: "Read the returns,",
    rest: "not just the orders. Sizing, expectations and product fit all show up there first.",
  },
  {
    lead: "Give the test a defined window and a stop rule,",
    rest: "agreed before it starts.",
  },
];

const stackCards = [
  { h4: "Product cost", label: "Your cost of goods", note: "Unchanged" },
  {
    h4: "Outbound freight",
    label: "To the customer, not to the border",
    note: "Quote against real dimensions and weight",
  },
  {
    h4: "Duty",
    label: "Set by commodity code and origin",
    note: "Zero in some trade agreements, significant in others",
  },
  {
    h4: "Import VAT or sales tax",
    label: "Charged on the landed value, often including freight",
    note: "Recoverable or not depending on the model you choose",
  },
  {
    h4: "Broker and handling fees",
    label: "Per shipment, sometimes per line",
    note: "Punishes low-value parcels hardest",
  },
  {
    h4: "Returns",
    label: "Outbound cost, inbound cost, and unsellable units",
    note: "The line most often left out entirely",
  },
];

const landedBullets = [
  {
    lead: "Charge duty and tax at checkout, or absorb it.",
    rest: "Both work. Surprising the customer does not. Pick one and say so plainly on the product page.",
  },
  {
    lead: "Classify your catalogue properly.",
    rest: "Commodity codes decide the duty rate and getting them wrong is both a margin error and a compliance risk. This is a one-off piece of work on the top of the range.",
  },
  {
    lead: "Check the low-value threshold in each market",
    rest: "and whether it still applies. Several have changed in recent years, and a model built on an old threshold quietly stops working.",
  },
];

const modelRows: [string, string, string][] = [
  [
    "Cross-border from home",
    "Ship from your existing warehouse, customer imports",
    "Testing a market, high-value low-weight products",
  ],
  [
    "Marketplace",
    "Sell on a platform already operating there",
    "Demand exists on the platform and you want speed over control",
  ],
  [
    "Local stock, no entity",
    "Stock held in-market via a 3PL, still your home company",
    "Volume justifies faster delivery but not a subsidiary",
  ],
  [
    "Local entity",
    "Registered company, local everything",
    "The market is material and long term",
  ],
];

const modelBullets = [
  {
    lead: "Delivery time,",
    rest: "which is the largest single conversion input in most markets \u2014 often larger than price.",
  },
  {
    lead: "Returns friction.",
    rest: "A local returns address changes return rates, conversion and support load all at once.",
  },
  {
    lead: "Tax treatment.",
    rest: "Where tax is collected and whether it is recoverable changes materially between models, and it is worth taking advice on before committing.",
  },
  {
    lead: "Working capital.",
    rest: "Local stock means paying for inventory twice before selling it once.",
  },
  {
    lead: "Accountability.",
    rest: "Every model needs an owner; the local entity needs one who is awake in that timezone.",
  },
];

const structureRows: [string, string, string][] = [
  [
    "Subdirectories",
    "One domain accumulating authority; cheapest to run",
    "Weaker local signal; one platform has to serve every market",
  ],
  [
    "Subdomains",
    "Cleaner separation, easier to host separately",
    "Authority is shared less readily than on subdirectories",
  ],
  [
    "Country domains",
    "Strongest local trust signal, especially offline",
    "Each domain starts from nothing and needs its own authority",
  ],
];

const architectureBullets = [
  {
    lead: "Hreflang annotations that reciprocate.",
    rest: "Every version points at every other version including itself, or the whole set is ignored.",
  },
  {
    lead: "A self-referencing canonical per version.",
    rest: "Canonicalising a market page to the home-market page tells search engines the local page should not exist.",
  },
  {
    lead: "An x-default for the fallback,",
    rest: "so visitors from unmapped countries land somewhere sensible.",
  },
  {
    lead: "No automatic redirect based on IP.",
    rest: "It breaks crawling and infuriates travellers. Suggest the local version; let the person choose.",
  },
  {
    lead: "Currency and language decoupled.",
    rest: "A customer in Belgium may want euros in French, Dutch or English, and forcing the pair loses orders.",
  },
];

const localisationBullets = [
  {
    lead: "Payment methods people actually use.",
    rest: "Card share varies enormously by country, and the locally dominant method is frequently not a card at all. This is usually the single largest conversion lever in a new market.",
  },
  {
    lead: "A delivery promise in local terms.",
    rest: "A date beats a duration, and the expected standard differs sharply between markets.",
  },
  {
    lead: "Returns that feel local.",
    rest: "A domestic returns address, and terms that at least meet local consumer law, which in several regions is stricter than yours.",
  },
  {
    lead: "Sizing and units in local convention.",
    rest: "Centimetres or inches, local size charts, local voltage and plug types. Getting this wrong shows up as a returns cost.",
  },
  {
    lead: "Prices that look right.",
    rest: "Rounded local prices, correct currency formatting, and tax shown the way that market expects \u2014 inclusive in some, exclusive in others.",
  },
  {
    lead: "Support in the language,",
    rest: "or a clearly stated policy about which language you support and when.",
  },
];

const translationSteps = [
  {
    lead: "Translate the commercially important pages with a human.",
    rest: "Category pages, top products, delivery, returns and checkout. That is a small, affordable set.",
  },
  {
    lead: "Machine-translate the long tail if you must,",
    rest: "but mark it, and never leave a machine translation on a page that has to close a sale.",
  },
  {
    lead: "Research keywords in the target language rather than translating your own.",
    rest: "Direct translations of category terms are frequently not what local buyers search.",
  },
  {
    lead: "Have a native speaker review the checkout and the returns policy,",
    rest: "which is where a clumsy phrase costs the most.",
  },
];

const logisticsBullets = [
  {
    lead: "Quote against real parcel dimensions,",
    rest: "not product weight. Volumetric weight decides the price on most international services and it is where quotes go wrong.",
  },
  {
    lead: "Compare delivered cost, not carriage.",
    rest: "Handling, fuel, remote-area surcharges and customs brokerage all belong in the comparison.",
  },
  {
    lead: "Check tracking quality in-market.",
    rest: "A cheap service with poor final-mile tracking generates support tickets that cost more than the saving.",
  },
  {
    lead: "Hold a second carrier.",
    rest: "Cross-border single-carrier dependence is how a peak season goes wrong.",
  },
];

const returnsSteps = [
  {
    lead: "Decide the returns policy per market before launch,",
    rest: "including who pays and where it goes. In several regions the minimum is set by consumer law rather than by you.",
  },
  {
    lead: "Provide a local returns address once volume justifies it.",
    rest: "It improves conversion and reduces the cost of each return.",
  },
  {
    lead: "Work out what to do with returned stock.",
    rest: "Shipping it home often costs more than it is worth; local liquidation or refurbishment is usually the answer.",
  },
  {
    lead: "Reduce returns at source.",
    rest: "Sizing guides, better imagery and accurate specifications are cheaper than any reverse logistics contract.",
  },
];

const viewsRows: [string, string, string][] = [
  [
    "Contribution per market after landed cost",
    "Is this market making money?",
    "Monthly",
  ],
  ["Return rate by market", "Is the product landing as expected?", "Monthly"],
  [
    "Delivery performance against the promise",
    "Are we keeping the thing that sells?",
    "Weekly at first",
  ],
  [
    "Repeat rate by market cohort",
    "Is this a market or a one-off flurry?",
    "Quarterly",
  ],
];

const measureBullets = [
  {
    lead: "Months one to three:",
    rest: "operational problems surface, delivery performance is worse than quoted, revenue is small. Normal, and not a signal.",
  },
  {
    lead: "Months four to six:",
    rest: "return rate stabilises and contribution becomes readable. This is the first honest read.",
  },
  {
    lead: "Months six to twelve:",
    rest: "repeat behaviour appears. A market with poor repeat rates is a market you are renting, not building.",
  },
  {
    lead: "At the stop rule:",
    rest: "decide. Closing a market cleanly is a legitimate outcome and considerably cheaper than defending it for another year.",
  },
];

const ladderRows: [string, string, string][] = [
  [
    "Cross-border from home",
    "Starting point for almost every test",
    "Slow delivery, duty friction, weak local signal",
  ],
  [
    "Marketplace in-market",
    "Demand clearly sits on the platform",
    "Fees and the customer relationship",
  ],
  [
    "Local stock via 3PL",
    "Delivery time is demonstrably costing conversion",
    "Working capital and forecasting difficulty",
  ],
  [
    "Local entity",
    "The market is material and long term",
    "Compliance, accounting and management attention",
  ],
];

const prioritySteps = [
  {
    lead: "Readiness.",
    rest: "Domestic margin, operations, catalogue data and cash. Expansion multiplies whatever is already fragile.",
  },
  {
    lead: "Market selection.",
    rest: "Scored on the same six criteria, weighted for deliverability and duty rather than size.",
  },
  {
    lead: "Landed cost.",
    rest: "Modelled per product per market, including returns. This decides whether anything below is worth doing.",
  },
  {
    lead: "Operating model.",
    rest: "One per market, chosen deliberately, with a written trigger for moving up.",
  },
  {
    lead: "Site architecture.",
    rest: "URL model, hreflang and canonicals settled before launch, not retrofitted.",
  },
  {
    lead: "Localisation.",
    rest: "Payment methods first, then delivery promise, returns, sizing and finally words.",
  },
  {
    lead: "Demand.",
    rest: "Paid and organic, once a customer in that market can actually buy without friction.",
  },
];

const takeawayItems = [
  "Expansion multiplies existing weakness. Test readiness on margin, operations, catalogue data, cash and ownership before choosing anywhere.",
  "Score candidate markets on the same six criteria, and weight deliverability and duty above market size.",
  "Model landed cost per product per market across six lines, including returns. It is the number that decides everything else.",
  "Never ship delivered duty unpaid. Customers do not object to paying; they object to being surprised by a carrier at the door.",
  "Pick one operating model per market and set the volume trigger for moving up before launch.",
  "Settle the URL model, hreflang and canonicals before the first market goes live. Retrofitting it is among the most expensive technical work in eCommerce.",
  "Localisation is payment methods, delivery promise, returns and sizing. Translation is the last and least of it.",
  "Report markets separately on contribution after landed cost and on repeat rate, and honour the stop rule you wrote at the start.",
];

const checklistCards = [
  {
    h3: "Before you choose a market",
    sub: "A day with a spreadsheet and two carrier quotes.",
    items: [
      "Domestic margin, operations and cash tested against the five readiness questions",
      "Candidate markets scored on the same six criteria",
      "Landed cost modelled per product for the top two candidates",
      "Duty rates and low-value thresholds checked, not assumed",
      "Locally dominant payment methods identified",
      "A named owner and a written stop rule agreed",
    ],
  },
  {
    h3: "Before the first market goes live",
    sub: "The decisions that are expensive to reverse.",
    items: [
      "URL structure chosen: subdirectory, subdomain or country domain",
      "Hreflang reciprocal across every version, including self",
      "Self-referencing canonical on each market version",
      "x-default set for unmapped countries",
      "No automatic IP redirect; a suggestion banner instead",
      "Currency and language selectable independently",
    ],
  },
  {
    h3: "Before the first parcel ships",
    sub: "Fifteen minutes that prevents a month of tickets.",
    items: [
      "Commodity codes assigned across the range you are listing",
      "Duty and tax charged at checkout, or absorbed and stated",
      "Delivery promise given as a date and achievable by the carrier quoted",
      "Returns policy written per market, meeting local law",
      "Returns address and disposition decided for returned stock",
      "Support language and hours published on the site",
    ],
  },
];

const exampleCards = [
  {
    label: "MARKET CHOICE",
    h3: "Picking the biggest market first",
    before: "Largest addressable market chosen on size alone",
    after: "Smaller neighbouring market chosen on landed cost and transit time",
    outcome:
      "The larger market could not be served inside a week at a price the margin supported. The smaller one could, and it reached positive contribution in month four.",
  },
  {
    label: "DUTY",
    h3: "Shipping delivered duty unpaid",
    before: "Duty and import tax collected by the carrier at the door",
    after: "Landed cost calculated and charged at checkout, stated on the product page",
    outcome:
      "Refused deliveries and chargebacks were costing more than the duty. Customers do not object to paying; they object to being surprised by a stranger at their door.",
  },
  {
    label: "SITE STRUCTURE",
    h3: "Duplicating the store on a new domain",
    before: "Second country on its own domain, same English content, no hreflang",
    after: "Subdirectory per market with reciprocal hreflang and self-referencing canonicals",
    outcome:
      "Two copies of the same catalogue competed with each other and neither ranked. Consolidating recovered the authority and made the second market findable.",
  },
];

const serviceCards = [
  {
    icon: "fa-globe",
    title: "International Expansion",
    href: "/international-ecommerce-expansion/",
    desc: "Market selection, landed cost modelling, operating model and localisation run as one programme.",
  },
  {
    icon: "fa-map-location-dot",
    title: "Markets We Serve",
    href: "/locations-we-serve/",
    desc: "The markets we work in, with what changes commercially and operationally in each one.",
  },
  {
    icon: "fa-code",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    desc: "The URL model, hreflang, currency and payment integration work chapter five depends on.",
  },
];

const relatedCards = [
  {
    img: "/images/gdx-mpg.webp",
    alt: "Team packing marketplace orders together in a small eCommerce fulfilment workspace",
    time: "Complete guide \u00b7 38 min",
    title: "Marketplace Selling & Growth Guide",
    href: "/guides/marketplace-selling/",
    desc: "The fastest way into a new market, and what running a marketplace properly asks of you.",
  },
  {
    img: "/images/gdx-ecs.webp",
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    time: "Complete guide \u00b7 38 min",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    desc: "The organic work the URL model in chapter five sits on top of, in every language.",
  },
  {
    img: "/images/gdx-mkg.webp",
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    time: "Complete guide \u00b7 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    desc: "Where a new market sits in the order of work, and when it is the wrong next move.",
  },
];

export default function InternationalExpansionGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="iex-page iex-hero" id="iex-hero">
        <div className="container">
          <nav className="iex-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>International Expansion</span>
          </nav>
          <div className="iex-pills">
            <Link href="/guides/" className="iex-pill">
              Complete guide
            </Link>
            <Link href="/international-ecommerce-expansion/" className="iex-pill">
              International Expansion
            </Link>
          </div>
          <h1>International eCommerce Expansion Guide</h1>
          <p className="iex-hero-intro">
            Selling into another country is a landed cost, tax and fulfilment decision long before it is a
            marketing one. This guide covers how to tell whether you are ready, how to choose a market on
            evidence rather than enthusiasm, what a parcel actually costs to deliver across a border, and
            what localisation means once translation is finished.
          </p>
          <div className="iex-meta">
            <div className="iex-meta-item">
              <p className="iex-meta-label">CHAPTERS</p>
              <p className="iex-meta-value">8 chapters</p>
            </div>
            <div className="iex-meta-item">
              <p className="iex-meta-label">READING TIME</p>
              <p className="iex-meta-value">38 min read</p>
            </div>
            <div className="iex-meta-item">
              <p className="iex-meta-label">LAST UPDATED</p>
              <p className="iex-meta-value">19 September 2026</p>
            </div>
            <div className="iex-meta-item">
              <p className="iex-meta-label">LEVEL</p>
              <p className="iex-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="iex-hero-btns">
            <Link href="#ch-ready" className="iex-btn">
              Start reading
            </Link>
            <Link href="#iex-checklists" className="iex-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="iex-hero-img">
            <Image
              src="/images/iex-hero.webp"
              alt="Container ship docked under port cranes, the physical reality behind cross-border eCommerce"
              width={1536}
              height={1024}
              priority
            />
            <p className="iex-caption">
              Most failed expansions were decided in a spreadsheet nobody opened, months before the first
              order shipped.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="iex-page section" id="iex-summary">
        <div className="container">
          <p className="iex-plain-eyebrow">EXECUTIVE SUMMARY</p>
          <h2>What this guide argues, in five points</h2>
          <p className="iex-summary-intro">
            International expansion is usually presented as a marketing opportunity and is actually an
            operations and finance decision. The countries that work are rarely the ones with the largest
            market; they are the ones where a parcel can be delivered, taxed and returned at a cost your
            margin can absorb.
          </p>
          <ul className="iex-summary-list">
            {summaryItems.map((item) => (
              <li key={item.slice(0, 24)}>
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="iex-summary-close">
            The eight chapters below are the detail behind those five points, in the order we work through
            them when a store asks us about a new market.
          </p>
        </div>
      </section>

      {/* Contents */}
      <section className="iex-page section" id="iex-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part."
          />
          <div className="iex-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="iex-contents-card" key={entry.num}>
                <p className="iex-contents-num">{entry.num}</p>
                <div className="iex-contents-text">
                  <h3>
                    <Link href={entry.anchor}>{entry.title}</Link>
                  </h3>
                  <p className="iex-contents-desc">{entry.desc}</p>
                  <p className="iex-contents-time">{entry.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="iex-page section" id="iex-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for the people who will own a new market and its numbers."
          />
          <div className="iex-audience-grid">
            <div className="iex-audience-card">
              <h3>Founders and heads of eCommerce</h3>
              <p>
                You are deciding whether a second market is the right next move, and want the landed cost
                answer before the strategy conversation.
              </p>
            </div>
            <div className="iex-audience-card">
              <h3>Operations and supply chain leads</h3>
              <p>
                Chapters three, four and seven are your half, and they decide whether the rest of the plan
                survives.
              </p>
            </div>
            <div className="iex-audience-card">
              <h3>Marketing and merchandising teams</h3>
              <p>
                Localisation is not a translation project, and chapter six is the list of things that
                actually move conversion.
              </p>
            </div>
          </div>
          <div className="iex-not-for">
            <p className="iex-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a country recommendation. There is not one here, because the right market
              depends on your product&rsquo;s weight, margin, regulation and return rate. Chapter two is
              how to work it out for yourself.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="iex-page section" id="iex-chapters">
        <div className="container">
          <div className="iex-chapters-row">
            <div className="iex-index">
              <div className="iex-index-card">
                <p className="iex-index-label">CHAPTERS</p>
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
            <div className="iex-chapters-col">
              {/* Chapter 01 */}
              <article className="iex-chapter" id="ch-ready">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="iex-chapter-time">5 min</span>
                </p>
                <h2>Whether you are ready to expand at all</h2>
                <p className="iex-standfirst">
                  Expansion multiplies whatever is already fragile. Five tests, answered honestly, before a
                  market is even chosen.
                </p>
                <p>
                  Expansion is the most common answer to a growth question and frequently the wrong one. A
                  second market does not diversify risk in the way founders expect; it multiplies whatever
                  is already fragile, in a currency you do not report in and a language your support team
                  does not speak.
                </p>
                <h3>Five readiness tests</h3>
                <div className="iex-table-block">
                  <DivTable
                    head={["Test", "Ready when", "Not ready when"]}
                    rows={readinessRows}
                  />
                  <p className="iex-after-para">
                    Fail two and the launch will consume a year. Fail on cash alone and it does not matter
                    how well everything else scores.
                  </p>
                </div>
                <Takeaway>
                  The cheapest expansion test is the one you can stop. Before committing to a market,
                  decide what evidence after six months would make you close it &mdash; and write that down
                  while everybody is still optimistic.
                </Takeaway>
                <h3>Signals that a market is asking for you</h3>
                <Bullets items={signalBullets} />
                <div className="iex-link-row">
                  <p>
                    If you are not yet sure growth is the constraint at all, our twelve-point growth
                    assessment names it before you commit a market budget.
                  </p>
                  <Link href="/ecommerce-growth-assessment/" className="iex-btn-outline">
                    Run the growth assessment
                  </Link>
                </div>
              </article>

              {/* Chapter 02 */}
              <article className="iex-chapter" id="ch-select">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="iex-chapter-time">5 min</span>
                </p>
                <h2>Choosing the market on evidence</h2>
                <p className="iex-standfirst">
                  Six criteria, scored the same way for every candidate. The largest market is rarely the
                  right first one.
                </p>
                <p>
                  Market selection is where enthusiasm does the most damage. The largest market is rarely
                  the right first market, because size says nothing about whether you can deliver into it
                  profitably, be paid in it, or be found in it at a cost you can afford.
                </p>
                <div className="iex-chapter-img">
                  <Image
                    src="/images/iex-select.webp"
                    alt="World map marked with pins and model ships, representing market selection for international eCommerce"
                    width={1536}
                    height={1024}
                  />
                  <p className="iex-caption">
                    Score markets against the same criteria. A shortlist built on instinct is a shortlist
                    built on the founder&rsquo;s holidays.
                  </p>
                </div>
                <h3>Score every candidate on the same six criteria</h3>
                <div className="iex-table-block">
                  <DivTable
                    head={["Criterion", "What you are testing", "Where to find it"]}
                    rows={criteriaRows}
                  />
                  <p className="iex-after-para">
                    Score each one, weight them for your business, and rank. The exercise takes a day and
                    routinely reorders the shortlist.
                  </p>
                </div>
                <Takeaway>
                  Deliverability and duty should be weighted above market size. A smaller market you can
                  serve profitably beats a larger one where every parcel loses money.
                </Takeaway>
                <h3>Test before you commit</h3>
                <Steps items={testSteps} />
                <div className="iex-link-row">
                  <p>
                    Our international expansion template holds the scoring model and the contribution maths
                    from the next chapter in one working file.
                  </p>
                  <Link
                    href="/resources/templates/international-expansion-template/"
                    className="iex-btn-outline"
                  >
                    Open the expansion template
                  </Link>
                </div>
              </article>

              {/* Chapter 03 */}
              <article className="iex-chapter" id="ch-landed">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="iex-chapter-time">6 min</span>
                </p>
                <h2>Landed cost, duty and tax</h2>
                <p className="iex-standfirst">
                  Six lines, not one. Get this wrong and you lose the order at the door rather than a
                  little margin.
                </p>
                <p>
                  Landed cost is what it actually costs to put a product in a customer&rsquo;s hands in
                  another country, including everything the customer is charged on the way. Get it wrong
                  and you do not lose a little margin; you lose the order at the door, when a carrier asks
                  for a duty payment nobody mentioned at checkout.
                </p>
                <div className="iex-chapter-img">
                  <Image
                    src="/images/iex-customs.webp"
                    alt="Hands holding an export parcel with a customs declaration attached"
                    width={1536}
                    height={1024}
                  />
                  <p className="iex-caption">
                    The line on a customs declaration decides the duty rate. It is a commercial decision,
                    not an admin one.
                  </p>
                </div>
                <h3>The stack, in full</h3>
                <div className="iex-table-block">
                  <div className="iex-stack-grid">
                    {stackCards.map((card) => (
                      <div className="iex-stack-card" key={card.h4}>
                        <h4>{card.h4}</h4>
                        <p className="iex-stack-label">{card.label}</p>
                        <p className="iex-stack-note">{card.note}</p>
                      </div>
                    ))}
                  </div>
                  <p className="iex-after-para">
                    Model this per product per market. The answer routinely differs between two items in
                    the same range.
                  </p>
                </div>
                <Takeaway>
                  Delivered duty unpaid is the single most reliable way to lose an international customer.
                  If the carrier asks for money at the door, you have not sold them anything; you have sent
                  them a problem.
                </Takeaway>
                <h3>Three decisions that follow</h3>
                <Bullets items={landedBullets} />
                <p>
                  Nothing in this chapter is tax advice, and rates and thresholds change. The point is that
                  these lines belong in the model before launch rather than in a surprise reconciliation
                  afterwards &mdash; and that somebody qualified should check the specifics for the markets
                  you pick.
                </p>
              </article>

              {/* Chapter 04 */}
              <article className="iex-chapter" id="ch-model">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="iex-chapter-time">5 min</span>
                </p>
                <h2>Choosing the operating model</h2>
                <p className="iex-standfirst">
                  Four models, not a spectrum. Pick the cheapest that can prove the market, and set the
                  trigger for moving up in advance.
                </p>
                <p>
                  There are four ways to sell into a market and they are not points on a spectrum. Each has
                  a different margin, a different setup cost and a different level of commitment, and the
                  most common expensive mistake is drifting between two of them without deciding.
                </p>
                <div className="iex-table-block">
                  <DivTable head={["Model", "What it is", "Best when"]} rows={modelRows} />
                  <p className="iex-after-para">
                    Each step up buys delivery speed and conversion, and costs setup, compliance and
                    commitment. Move up when volume forces it, not before.
                  </p>
                </div>
                <Takeaway>
                  Start at the cheapest model that can prove the market, and set the volume trigger for
                  moving up before you launch. Deciding under pressure after a good quarter is how
                  businesses end up with an entity they do not need.
                </Takeaway>
                <h3>What changes at each step</h3>
                <Bullets items={modelBullets} />
                <p>
                  Marketplaces deserve a specific note: they are the fastest way into a market and the
                  least likely to build anything you own. That is a fine trade for a test and a poor one
                  for a long-term position. The{" "}
                  <Link href="/guides/marketplace-selling/">marketplace selling guide</Link> covers what
                  running one properly asks of you.
                </p>
              </article>

              {/* Chapter 05 */}
              <article className="iex-chapter" id="ch-architecture">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="iex-chapter-time">5 min</span>
                </p>
                <h2>Site architecture, hreflang and currency</h2>
                <p className="iex-standfirst">
                  One of the few genuinely hard-to-reverse decisions. Settle it before the first market
                  launches.
                </p>
                <p>
                  The URL model for international is one of the few decisions that is genuinely hard to
                  reverse. Get it wrong and you spend the following year either migrating or explaining why
                  two versions of the same page compete with each other in search.
                </p>
                <h3>Three structures, and what each costs</h3>
                <div className="iex-table-block">
                  <DivTable
                    head={["Structure", "Strength", "Cost"]}
                    rows={structureRows}
                  />
                  <p className="iex-after-para">
                    For most businesses under a handful of markets, subdirectories are the defensible
                    default. Country domains earn their cost when the market is material and local trust
                    matters commercially.
                  </p>
                </div>
                <Takeaway>
                  Settle the URL and hreflang model before the first market launches. Retrofitting it
                  across a live catalogue is one of the most expensive pieces of technical work in
                  eCommerce.
                </Takeaway>
                <h3>The technical set that has to be right</h3>
                <Bullets items={architectureBullets} />
                <p>
                  The broader organic work &mdash; category architecture, indexation and content depth in
                  each language &mdash; is the same discipline covered in our{" "}
                  <Link href="/guides/ecommerce-seo/">eCommerce SEO guide</Link>. International adds the
                  URL model on top; it does not replace any of it.
                </p>
              </article>

              {/* Chapter 06 */}
              <article className="iex-chapter" id="ch-localisation">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="iex-chapter-time">4 min</span>
                </p>
                <h2>Localisation beyond translation</h2>
                <p className="iex-standfirst">
                  Payment methods, delivery expectations, sizing conventions and returns law decide
                  conversion far more than the words do.
                </p>
                <p>
                  Translation is the part of localisation that gets budgeted and the part that matters
                  least. A perfectly translated store with the wrong payment methods, an unfamiliar
                  delivery promise and sizes nobody recognises will convert badly in flawless local
                  grammar.
                </p>
                <h3>What actually moves conversion in a new market</h3>
                <Bullets items={localisationBullets} />
                <Takeaway>
                  If you only do one thing in a new market, add the locally dominant payment method. It
                  reliably outperforms every other localisation change we have measured.
                </Takeaway>
                <h3>Translation, done properly</h3>
                <Steps items={translationSteps} />
              </article>

              {/* Chapter 07 */}
              <article className="iex-chapter" id="ch-logistics">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="iex-chapter-time">4 min</span>
                </p>
                <h2>Logistics, returns and after-sales</h2>
                <p className="iex-standfirst">
                  Where the plan meets a parcel. Returns are a line in the business case, not an
                  afterthought.
                </p>
                <p>
                  Everything earlier in this guide converts into a parcel that has to cross a border,
                  arrive when you said it would, and sometimes come back. Logistics is where international
                  plans meet reality, and where the margin modelled in chapter three is either confirmed or
                  quietly lost.
                </p>
                <div className="iex-chapter-img">
                  <Image
                    src="/images/iex-logistics.webp"
                    alt="Delivery van loaded with cardboard boxes for cross-border shipping"
                    width={1536}
                    height={1024}
                  />
                  <p className="iex-caption">
                    The promise on the product page is a logistics decision. Make it one you can keep at
                    the cost you modelled.
                  </p>
                </div>
                <h3>Getting it there</h3>
                <Bullets items={logisticsBullets} />
                <Takeaway>
                  Returns are not an afterthought in international; they are a line in the business case.
                  A cross-border return frequently costs more than the margin on the original order.
                </Takeaway>
                <h3>Getting it back</h3>
                <Steps items={returnsSteps} />
                <p>
                  After-sales matters more here than at home, because a customer with a problem in another
                  country has fewer ways to reach you and more reasons to assume they will not be helped.
                  Publish the support hours and the language, and meet them.
                </p>
              </article>

              {/* Chapter 08 */}
              <article className="iex-chapter" id="ch-measure">
                <p className="iex-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="iex-chapter-time">4 min</span>
                </p>
                <h2>Measuring a market honestly</h2>
                <p className="iex-standfirst">
                  Four views and a stop rule agreed before launch. Closing a market cleanly is a legitimate
                  outcome.
                </p>
                <p>
                  A new market reports badly for longer than anybody expects, and the temptation is either
                  to cut it too early or to defend it too long. Both are avoidable with a small number of
                  views and a stop rule agreed before launch rather than argued about afterwards.
                </p>
                <h3>The four views worth building</h3>
                <div className="iex-table-block">
                  <DivTable
                    head={["View", "Question it answers", "Cadence"]}
                    rows={viewsRows}
                  />
                  <p className="iex-after-para">
                    Report markets separately from the start. A market folded into group revenue is a
                    market nobody can evaluate.
                  </p>
                </div>
                <Takeaway>
                  Judge a new market on contribution after landed cost and on repeat rate, not on revenue.
                  Cross-border revenue with a 30% return rate and negative contribution is an expensive way
                  to look like you are growing.
                </Takeaway>
                <h3>What to expect, and when</h3>
                <Bullets items={measureBullets} />
                <div className="iex-expert">
                  <p className="iex-expert-label">EXPERT VIEW</p>
                  <p className="iex-expert-quote">
                    &ldquo;The best expansion decision we have been part of was a closure. Six months of
                    honest reporting showed the market could not clear landed cost at any realistic price,
                    and the budget went to the home market instead. That is the system working.&rdquo;
                  </p>
                  <p className="iex-expert-attr">
                    <strong>Dazzle Commerce</strong> &middot; International team
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="iex-page section" id="iex-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="The three arguments that come up on almost every expansion we are brought into."
          />
          <div className="iex-examples-grid">
            {exampleCards.map((card) => (
              <div className="iex-example-card" key={card.label}>
                <p className="iex-example-eyebrow">{card.label}</p>
                <h3>{card.h3}</h3>
                <div className="iex-before-after">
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
          <p className="iex-examples-disclaimer">
            Anonymised from expansions we have run. The shapes recur; the specifics depend on your product
            and markets.
          </p>
        </div>
      </section>

      {/* Three checklists */}
      <section className="iex-page section" id="iex-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="iex-checklists-grid">
            {checklistCards.map((card) => (
              <div className="iex-checklist-card" key={card.h3}>
                <h3>{card.h3}</h3>
                <p className="iex-checklist-sub">{card.sub}</p>
                <ul className="iex-checklist-list">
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
          <p className="iex-checklists-close">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="iex-page section" id="iex-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="iex-frameworks-wrap">
            <p className="iex-framework-label">FRAMEWORK ONE</p>
            <h3>The model escalation ladder</h3>
            <p className="iex-framework-intro">
              Each rung buys delivery speed and conversion, and costs setup, compliance and commitment. Set
              the volume trigger for climbing before you launch, so the decision is made when everybody is
              calm rather than after one good quarter.
            </p>
            <div className="iex-table-block">
              <DivTable
                head={["Rung", "Climb when", "What it costs"]}
                rows={ladderRows}
              />
              <p className="iex-fw-note">
                Skipping rungs is occasionally right and always expensive. Climbing without a trigger is
                how businesses acquire a subsidiary they cannot staff.
              </p>
            </div>
            <p className="iex-framework-close">
              Tax treatment differs at every rung. Take advice for the specific market before climbing
              rather than after.
            </p>
            <div className="iex-framework-two">
              <p className="iex-framework-label">FRAMEWORK TWO</p>
              <h3>The expansion priority order</h3>
              <p className="iex-framework-intro">
                When a market needs everything doing, the order matters more than the list. Each step
                assumes the one above it has cleared, because translating at step six is wasted while step
                one is wrong.
              </p>
              <Steps items={prioritySteps} />
              <p className="iex-framework-close">
                Most expansions we are asked to rescue started at step seven, with a translated site and an
                advertising budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* In summary */}
      <section className="iex-page section" id="iex-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="iex-takeaways-card">
            <div className="iex-steps">
              {takeawayItems.map((item, i) => (
                <div className="iex-step" key={item.slice(0, 20)}>
                  <p className="iex-step-num">{i + 1}</p>
                  <p className="iex-step-text">{item}</p>
                </div>
              ))}
            </div>
            <p className="iex-takeaways-close">
              If you want a single first action: take your best-selling product and model what it costs to
              deliver to a customer in your top candidate market, including duty, tax and one return.
            </p>
          </div>
        </div>
      </section>

      {/* Go deeper */}
      <section className="iex-page section" id="iex-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="iex-services-grid">
            {serviceCards.map((card) => (
              <div className="iex-service-card" key={card.title}>
                <div className="iex-service-head">
                  <span className="iex-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="iex-read-more">
                  Read more &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="iex-page section" id="iex-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead="The rest of the guide library, all published in full."
          />
          <div className="iex-related-grid">
            {relatedCards.map((card) => (
              <div className="iex-related-card" key={card.title}>
                <Image src={card.img} alt={card.alt} width={1792} height={1344} />
                <h4>{card.time}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="iex-all-guides">
            <Link href="/guides/" className="iex-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="iex-page section final-cta-blue iex-cta" id="iex-cta">
        <div className="container">
          <div className="iex-cta-head">
            <h2>Want this run on your business rather than read about it?</h2>
            <p className="iex-cta-lead">
              Our expansion engagements open by modelling landed cost per market, then choosing the
              operating model before anything is translated.
            </p>
            <div className="iex-cta-btns">
              <Link href="/contact/" className="iex-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request an expansion review
              </Link>
              <Link href="/international-ecommerce-expansion/" className="iex-cta-btn-ghost">
                How our expansion work works
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
