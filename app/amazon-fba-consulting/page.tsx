import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon FBA Consultant & Consulting | Dazzle Commerce",
  description: "An Amazon FBA consultant for fees, inventory, shipments and margin: practical FBA consulting before stock, storage and returns eat the profit.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-fba-consulting/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-fba-consulting/",
    siteName: "Dazzle Commerce",
    title: "Amazon FBA Consultant & Consulting | Dazzle Commerce",
    description: "An Amazon FBA consultant for fees, inventory, shipments and margin: practical FBA consulting before stock, storage and returns eat the profit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon FBA Consultant & Consulting | Dazzle Commerce",
    description: "An Amazon FBA consultant for fees, inventory, shipments and margin: practical FBA consulting before stock, storage and returns eat the profit.",
  },
};

const heroChecks = [
  "Fee and margin modelling by ASIN before stock moves",
  "Replenishment planned around lead times, limits and seasons",
  "Advice you can implement, or implementation if you prefer"
];

const problems = [
  {
    "title": "Packaging in the wrong size tier",
    "body": "A box slightly too large, void fill doing nothing, dimensional weight quietly taxing every unit. Small packaging changes can matter more than hard negotiations elsewhere.",
    "icon": "fa-solid fa-box"
  },
  {
    "title": "Stock sent on optimism",
    "body": "A launch quantity based on hope, followed by aged-inventory fees, markdowns and removal orders. Amazon warehouses are expensive places to store a forecast error.",
    "icon": "fa-solid fa-chart-line"
  },
  {
    "title": "Heroes stocking out",
    "body": "The best ASIN empty during a promotion while slow lines fill the storage limit. Rank, advertising learning and revenue all reset together.",
    "icon": "fa-solid fa-triangle-exclamation"
  },
  {
    "title": "Inbound costs ignored",
    "body": "Placement, splitting shipments, carrier choices and prep requirements treated as admin rather than a per-unit cost that belongs in the margin model.",
    "icon": "fa-solid fa-truck"
  },
  {
    "title": "Returns nobody analyses",
    "body": "Return reasons unread, unsellable units accumulating, reimbursement claims unfiled. Returns are product feedback and a fee line; most sellers use neither.",
    "icon": "fa-solid fa-rotate-left"
  },
  {
    "title": "Limits discovered late",
    "body": "Storage and capacity limits met at the moment a seasonal shipment is ready, forcing expensive workarounds in the worst week of the year.",
    "icon": "fa-solid fa-gauge-high"
  }
];

const services = [
  {
    "title": "FBA Fee & Margin Modelling",
    "body": "True per-unit economics by ASIN: referral, fulfilment, storage, inbound, returns and advertising against price. You learn which products FBA makes richer and which it slowly bankrupts.",
    "icon": "fa-solid fa-calculator",
    "img": "/images/tli-margin.webp",
    "alt": "Margin calculations for Amazon FBA products on a screen",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Packaging & Size-Tier Review",
    "body": "Dimensions, weight, prep requirements and packaging redesign opportunities, checked against Amazon’s measurement of your products — including remeasurement cases where Amazon’s data looks wrong.",
    "icon": "fa-solid fa-ruler",
    "img": "/images/1688-tile-packaging.webp",
    "alt": "Product packaging measured for Amazon FBA size tiers",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Inventory & Replenishment Planning",
    "body": "Reorder points and quantities built from velocity, lead times, seasonality, promotions and capacity limits, with safety stock where stockouts are expensive and restraint where they are not.",
    "icon": "fa-solid fa-boxes-stacked",
    "img": "/images/international-ecommerce-expansion-area-warehouse.webp",
    "alt": "Warehouse aisle illustrating Amazon FBA inventory planning",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Inbound & Shipment Strategy",
    "body": "Shipment splitting, placement options, carrier and prep choices, labelling and compliance checks, so inbound is a planned cost rather than a series of surprises at check-in.",
    "icon": "fa-solid fa-truck",
    "img": "/images/tvv-warehouse.webp",
    "alt": "Pallets prepared for an inbound Amazon FBA shipment",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Aged, Excess & Stranded Stock",
    "body": "A triage for the stock already hurting you: promote, reprice, remove, dispose or liquidate where available, decided unit by unit against fees rather than sentiment.",
    "icon": "fa-solid fa-broom",
    "img": "/images/ecommerce-growth-assessment-checklist.webp",
    "alt": "Excess stock counted during an FBA inventory review",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Returns, Removals & Reimbursements",
    "body": "Return-reason analysis feeding listing and product fixes, unsellable inventory decisions, and reimbursement claims for lost or damaged stock pursued with evidence.",
    "icon": "fa-solid fa-rotate-left",
    "img": "/images/mpg-ops.webp",
    "alt": "Returns and reimbursement cases tracked in a dashboard",
    "imgW": 1536,
    "imgH": 1024
  }
];

const processSteps = [
  {
    "num": "01",
    "title": "Fee & Stock Audit",
    "body": "ASIN economics, inventory age, capacity, returns and inbound costs pulled together. The leaks are ranked by money, not by how annoying they feel."
  },
  {
    "num": "02",
    "title": "Decide What Belongs in FBA",
    "body": "Each ASIN assigned: FBA, merchant-fulfilled, redesigned, repriced or retired. Some of these conversations are uncomfortable and all of them are cheaper early."
  },
  {
    "num": "03",
    "title": "Fix Packaging & Data",
    "body": "Size-tier opportunities, measurement corrections, prep and labelling standards documented so warehouses and suppliers stop improvising."
  },
  {
    "num": "04",
    "title": "Build the Replenishment Model",
    "body": "Velocity, lead times, seasonality and limits turned into reorder points your team can run without a spreadsheet whisperer."
  },
  {
    "num": "05",
    "title": "Clear the Backlog",
    "body": "Aged, stranded and unsellable stock actioned, reimbursements claimed, and promotions planned for stock that needs velocity."
  },
  {
    "num": "06",
    "title": "Review Monthly",
    "body": "Fees, stock cover and forecast accuracy reviewed against sales and advertising, because FBA economics drift every time Amazon or your supplier changes something."
  }
];

const scopeGroups = [
  {
    "title": "Economics",
    "icon": "fa-solid fa-coins",
    "items": [
      "Fee modelling by ASIN",
      "Size and weight tiers",
      "Price and margin floors",
      "FBA versus merchant-fulfilled"
    ]
  },
  {
    "title": "Inventory",
    "icon": "fa-solid fa-warehouse",
    "items": [
      "Reorder points",
      "Seasonal planning",
      "Capacity limits",
      "Aged and excess stock"
    ]
  },
  {
    "title": "Inbound",
    "icon": "fa-solid fa-truck",
    "items": [
      "Shipment strategy",
      "Prep and labelling",
      "Placement choices",
      "Supplier standards"
    ]
  },
  {
    "title": "Recovery",
    "icon": "fa-solid fa-rotate-left",
    "items": [
      "Returns analysis",
      "Removals and disposal",
      "Reimbursement claims",
      "Stranded listings"
    ]
  }
];

const whyUs = [
  {
    "title": "Willing to say less FBA",
    "body": "Merchant-fulfilled, smaller shipments or discontinuing a line are all respectable answers. Our fee does not depend on your storage bill.",
    "icon": "fa-solid fa-scale-balanced"
  },
  {
    "title": "Connected to advertising",
    "body": "Stock cover and media spend planned together, so campaigns do not accelerate a stockout or starve a line that needs velocity.",
    "icon": "fa-solid fa-bullhorn"
  },
  {
    "title": "Supplier-ready standards",
    "body": "Packaging, labelling and carton requirements written so factories and prep centres can follow them without interpretation.",
    "icon": "fa-solid fa-file-lines"
  },
  {
    "title": "Fee changes tracked",
    "body": "Amazon revises fees and policies regularly. Models are updated when it does, not left as historical documents.",
    "icon": "fa-solid fa-bell"
  },
  {
    "title": "Operators, not theorists",
    "body": "The same team manages accounts daily, so advice survives contact with Seller Central, check-in delays and real lead times.",
    "icon": "fa-solid fa-screwdriver-wrench"
  },
  {
    "title": "No invented savings",
    "body": "We show the arithmetic and its assumptions. If a packaging change saves little, we will say little, in numbers you can check.",
    "icon": "fa-solid fa-calculator"
  }
];

const scenarios = [
  {
    "label": "HOME GOODS · BULKY RANGE",
    "title": "Prime delivery, vanishing margin",
    "situation": "A bulky home range selling well through FBA while dimensional weight, storage and returns quietly consume the margin the sales report celebrates.",
    "approach": "Model every ASIN, redesign the worst packaging, move suitable lines merchant-fulfilled, and reprice where the product genuinely earns it — then watch conversion as carefully as fees.",
    "img": "/images/case-kitchenary.webp",
    "alt": "Home and kitchen products illustrating FBA margin review",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "SEASONAL · Q4-HEAVY",
    "title": "The limit arrives before the stock",
    "situation": "A seasonal brand that meets capacity limits and check-in delays every autumn, paying for workarounds in its most important quarter.",
    "approach": "Plan backwards from peak: earlier inbound waves, hero-first allocation, overflow arrangements and advertising paced to stock cover rather than to ambition.",
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "Warehouse illustrating seasonal Amazon FBA planning",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "APPLIANCES · RETURNS",
    "title": "Returns treated as weather",
    "situation": "An appliance brand with steady returns, unsellable units accumulating and nobody reading the reasons customers actually give.",
    "approach": "Analyse return reasons, fix the listing expectations and packaging causing them, triage unsellable stock, and claim reimbursements where Amazon lost or damaged units.",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Appliances illustrating Amazon FBA returns analysis",
    "imgW": 1920,
    "imgH": 1280
  }
];

const engagements = [
  {
    "title": "FBA Audit",
    "body": "A fixed-scope review of fees, stock, packaging and returns, with ranked actions your team can implement without us.",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "items": [
      "ASIN fee model",
      "Ranked leak list",
      "Walkthrough call"
    ]
  },
  {
    "title": "Consulting Rhythm",
    "body": "Monthly inventory and fee planning alongside your team, especially around launches, seasons and fee changes.",
    "icon": "fa-solid fa-calendar-days",
    "items": [
      "Replenishment planning",
      "Seasonal preparation",
      "Forecast reviews"
    ]
  },
  {
    "title": "Inside Account Management",
    "body": "FBA decisions made in the same team as catalog, health and advertising, with one accountable plan.",
    "icon": "fa-solid fa-layer-group",
    "items": [
      "Stock and media together",
      "Cases and claims handled",
      "Monthly margin reporting"
    ]
  }
];

const faqs = [
  {
    "q": "What does an Amazon FBA consultant actually do?",
    "a": "Models your true FBA economics, decides what belongs in Amazon fulfilment and in what quantity, fixes packaging and inbound choices, plans replenishment around limits and seasons, and clears aged stock and unclaimed reimbursements. Less glamour, more margin."
  },
  {
    "q": "Is FBA still worth it as fees rise?",
    "a": "For many products yes — Prime conversion and handled service are real. For bulky, slow, low-priced or return-heavy lines, often not. The honest answer is per ASIN, which is exactly the arithmetic we do before recommending anything."
  },
  {
    "q": "Can you reduce our FBA fees?",
    "a": "Often, through packaging and size tiers, measurement corrections, inbound choices, storage discipline and removing stock that should not be there. We will not promise a percentage in advance; we show the model and let the numbers argue."
  },
  {
    "q": "Do you handle shipments and prep centres?",
    "a": "We plan shipments, set labelling and packaging standards and coordinate with your suppliers or prep centre. We do not operate warehouses ourselves, and we will help you judge prep partners on accuracy and total cost rather than headline rates."
  },
  {
    "q": "How much stock should we send to FBA?",
    "a": "Enough to cover lead time plus a safety margin sized to the cost of stocking out — no more. Velocity, seasonality, promotions, capacity limits and storage fees all move that number, which is why a model beats a rule of thumb."
  },
  {
    "q": "What about aged and excess inventory?",
    "a": "We triage it against upcoming fees: promote or reprice where velocity is realistic, remove or liquidate where it is not, and fix the forecasting that created it. Keeping stock because it might sell is usually the most expensive option."
  },
  {
    "q": "Can you claim FBA reimbursements?",
    "a": "Yes, for lost, damaged or incorrectly handled inventory where the evidence supports a claim, within Amazon policies and time limits. We also set up the rhythm so claims stop depending on someone remembering."
  },
  {
    "q": "Do you consult on new FBA launches?",
    "a": "Yes, and it is the cheapest moment to involve us: packaging, size tier, launch quantity, inbound route and price can all be set correctly before stock moves, rather than corrected at removal-order prices."
  }
];

/** Service + breadcrumb + FAQ structured data. No prices, ratings, partner status or review counts are claimed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/amazon-fba-consulting/#service",
      name: "Amazon FBA Consulting",
      serviceType: "Amazon FBA inventory and fulfilment consulting",
      url: "https://dazzlecommerce.com/amazon-fba-consulting/",
      description: "An Amazon FBA consultant for fees, inventory, shipments and margin: practical FBA consulting before stock, storage and returns eat the profit.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon FBA Consulting", item: "https://dazzlecommerce.com/amazon-fba-consulting/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function AmazonFbaConsultingPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amfbc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-warehouse">Amazon FBA Consulting</Pill>
              <h1>Amazon FBA Consultant for Margin, Stock and Sanity</h1>
              <p className="lead">Practical FBA consulting on what belongs in Amazon fulfilment centres, in what quantity, in what packaging — and what should never have been sent there at all.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amfbc-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get an FBA review</Link>
                <Link className="btn btn-outline" href="/amazon-account-management/">Account management <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/tli-fba.webp" alt="Fulfilment centre shelving reviewed by an Amazon FBA consultant" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section amfbc-page">
        <div className="container">
          <div className="amfbc-intro-grid">
            <div>
              <Pill icon="fa-solid fa-boxes-stacked">Fees Meet Reality</Pill>
              <h2 className="amfbc-intro-h2">FBA is a margin decision, repeated monthly</h2>
              <p className="amfbc-intro-p">Fulfilment by Amazon is a remarkable machine: Prime delivery, customer service and returns handled, conversion usually stronger. It is also a meter running on size, weight, storage duration, inbound placement and returns. As your Amazon FBA consultant, our job is to make sure the machine earns more than the meter takes, ASIN by ASIN.</p>
              <p className="amfbc-intro-p">That means unglamorous arithmetic done properly. Dimensional weight and packaging, referral and fulfilment fees, monthly and aged storage, inbound shipping choices, removal and disposal decisions, and the quiet cost of stockouts on rank and advertising. Our FBA consulting services connect that arithmetic to <Link href="/amazon-account-management/">account management</Link> and <Link href="/amazon-advertising-agency/">advertising</Link>, because inventory decisions made alone are usually wrong.</p>
              <p className="amfbc-intro-p">We are equally willing to recommend less FBA. Some products belong merchant-fulfilled, some in smaller and more frequent shipments, some redesigned into a better size tier, and some discontinued before aged-inventory fees finish the argument. A consultant who always recommends more stock in Amazon warehouses is not consulting. We also plan for the calendar Amazon actually imposes — peak storage periods, capacity announcements, check-in delays and fee revisions — so seasonal stock arrives early enough to sell without paying peak rates for the privilege of waiting. The model is revisited whenever fees, lead times or velocity change, not filed after the first shipment.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-growth-assessment-stock-check.webp" alt="Stock levels checked during Amazon FBA consulting" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Where FBA profit actually leaks</h2>
          <p className="lead">Rarely one big fee. Usually packaging, timing and optimism, compounding quietly.</p>
          <div className="amfbc-grid">
            {problems.map((it) => (
              <article className="amfbc-card amfbc-iconbox-card" key={it.title}>
                <span className="amfbc-icon-tile amfbc-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Amazon FBA consulting services</h2>
          <p className="lead">Six workstreams from fee modelling to returns, scoped to the leaks your account actually has.</p>
          <div className="amfbc-serv-grid">
            {services.map((it) => (
              <article className="amfbc-card amfbc-serv-card" key={it.title}>
                <Image className="amfbc-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="amfbc-serv-head">
                  <span className="amfbc-icon-tile amfbc-tile-blue amfbc-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="amfbc-serv-close">Returns often trace back to images and expectations, so FBA work pairs naturally with <Link href="/amazon-product-photography/">Amazon product photography</Link> and <Link href="/amazon-listing-optimization/">listing optimisation</Link>. Fixing the cause beats processing the consequence.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How an FBA engagement runs</h2>
          <p className="lead">Measure first, move stock second. In that order, every time.</p>
          <div className="amfbc-process-grid">
            {processSteps.map((it) => (
              <article className="amfbc-card amfbc-step-card" key={it.num}>
                <span className="amfbc-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we examine and fix</h2>
          <p className="lead">The concrete levers inside Seller Central, your packaging and your supply chain.</p>
          <div className="amfbc-scope-grid">
            {scopeGroups.map((g) => (
              <article className="amfbc-card amfbc-scope-card" key={g.title}>
                <div className="amfbc-scope-head">
                  <span className="amfbc-icon-tile amfbc-tile-blue amfbc-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why hire an FBA consultant at all</h2>
          <p className="lead">Because the fees are knowable in advance, and most sellers meet them afterwards.</p>
          <div className="amfbc-why-grid">
            {whyUs.map((it) => (
              <article className="amfbc-card amfbc-iconbox-card" key={it.title}>
                <span className="amfbc-icon-tile amfbc-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>FBA problems in their natural habitat</h2>
          <p className="lead">Three common situations and how we would approach each, without invented savings.</p>
          <div className="amfbc-proof-grid">
            {scenarios.map((c) => (
              <article className="amfbc-card amfbc-case-card" key={c.title}>
                <Image className="amfbc-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="amfbc-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="amfbc-case-label">THE SITUATION</h6>
                <p className="amfbc-case-problem">{c.situation}</p>
                <h6 className="amfbc-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="amfbc-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="amfbc-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. Amazon fees, limits and policies change by marketplace; models are built on current published rates at the time of work.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">A one-off review, a planning rhythm, or FBA inside full account management.</p>
          <div className="amfbc-grid">
            {engagements.map((e) => (
              <article className="amfbc-card amfbc-iconbox-card" key={e.title}>
                <span className="amfbc-icon-tile amfbc-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amfbc-serv-close">That wider engagement is <Link href="/amazon-account-management/">Amazon account management</Link>. For a standalone review, <Link href="/contact/">tell us your catalog and marketplaces</Link> and we will scope it plainly.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section amfbc-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon FBA consulting FAQs</h2>
          <p className="lead">Eight questions sellers ask before the next shipment, ideally.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="amfbc-faq-guide">Running the wider account too? See <Link href="/amazon-account-management/">account management</Link> and our <Link href="/amazon-agency/">Amazon agency</Link> page, or <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue amfbc-page amfbc-cta">
        <div className="container">
          <h2>Find out what FBA really costs you, by ASIN</h2>
          <p className="lead">Book a strategy call and we will look at fees, stock age, packaging and returns — then tell you which leaks are worth fixing first and which products should leave FBA.</p>
          <div className="btn-row amfbc-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
