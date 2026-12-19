import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Secret Sales Seller Management | UK Off-Price Outlet",
  description: "Secret Sales seller management for excess branded stock: authorisation, dropship listings, outlet pricing, live availability and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/secret-sales-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_GB",
    url: "https://dazzlecommerce.com/secret-sales-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Secret Sales Seller Management | UK Off-Price Outlet",
    description: "Secret Sales seller management for excess branded stock: authorisation, dropship listings, outlet pricing, live availability and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Secret Sales Seller Management | UK Off-Price Outlet",
    description: "Secret Sales seller management for excess branded stock: authorisation, dropship listings, outlet pricing, live availability and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Secret Sales?",
    "a": "Apply as a brand, retailer or authorised supplier rather than opening a public self-service shop. The usual route is an assortment and commercial review, agreement on terms and fulfilment, product-feed or catalogue onboarding, then live listings you keep replenished and accurate. We prepare that application and run the feed afterwards; approval rests with Secret Sales."
  },
  {
    "q": "What are the Secret Sales seller fees?",
    "a": "There is no single published rate card to quote responsibly. Commercial terms are generally negotiated and may involve commission or margin arrangements, alongside your own picking, carriage, packaging and returns costs. We cost each SKU from the signed terms before it goes live, because a cheap trainer can lose money on postage alone."
  },
  {
    "q": "What are the Secret Sales eligibility and requirements for sellers?",
    "a": "Expect a registered business, provable rights to the brands offered, genuine new stock, usable product data and imagery, reliable availability, tracked UK dispatch and a workable returns process. VAT, labelling and product-safety duties remain yours. Requirements vary by category, so we confirm the current checklist before applying."
  },
  {
    "q": "Does Secret Sales use a dropship or marketplace model?",
    "a": "Much of the assortment is partner-supplied: stock commonly stays with the brand or retailer until an order arrives, rather than Secret Sales buying every line outright. The exact arrangement, dispatch promise and who is seller of record sit in your agreement, and we build operations around that document, not an assumption."
  },
  {
    "q": "Which surplus lines suit Secret Sales best?",
    "a": "Recognisable labels with a real saving and enough units to survive being found: past-season clothing and trainers with a usable size run, sportswear, beauty, accessories and homeware. One-off oddments and unknown labels at a modest reduction seldom earn their onboarding cost."
  },
  {
    "q": "How should reference prices work on Secret Sales?",
    "a": "A was-price needs evidence that it was genuinely charged or is a legitimate recommended price, presented so UK shoppers are not misled. We keep the source and date against each SKU and say plainly if a line is past season, ex-display or otherwise not standard retail stock."
  },
  {
    "q": "Who dispatches Secret Sales orders and handles returns?",
    "a": "Under partner-fulfilled arrangements, usually you or your warehouse. That means cut-off times, tracking uploads, size returns, inspection and fast relisting are part of the channel economics, not back-office detail. We monitor late dispatch and cancellation causes weekly."
  },
  {
    "q": "Can Secret Sales sit beside our own outlet and eBay shop?",
    "a": "Yes, if one inventory pool feeds them all. We ring-fence or synchronise available-to-promise quantities, stagger price ladders so channels do not undercut each other by accident, and keep current-season lines out of the outlet feed altogether."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tags",
    "value": "Always-on",
    "label": "Outlet, not a one-off event"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Authorised",
    "label": "Brand rights evidenced"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Live feed",
    "label": "Stock synced to the unit"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Dropship",
    "label": "You pick, pack and post"
  }
];

const heroChecks = [
  "Built for overstock that still has a name on the label — end-of-line, cancelled orders and past seasons, cleared continuously rather than in a single burst",
  "Authorisation letters, invoices and RRP evidence assembled before we approach the buying team",
  "Feed accuracy treated as the headline KPI: no unit promised to Secret Sales, eBay and your outlet at once"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Rights you cannot paper",
    "body": "Grey or undocumented branded units that stall onboarding the moment compliance asks for proof."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "A feed updated weekly",
    "body": "Marketplace listings still selling sizes the warehouse shipped out on Tuesday."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Discounts with no ladder",
    "body": "Everything at one blanket reduction, so strong lines give away margin and weak ones still sit."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "One size left, full hero shot",
    "body": "Broken curves drawing clicks that cannot convert and teaching shoppers to skip you."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Season quietly hidden",
    "body": "Two-year-old stock described as though it dropped this spring."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Postage eating the recovery",
    "body": "Low-ticket accessories where carriage and a return wipe out what the unit fetched."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Returns in a cage",
    "body": "Size swaps back in the building for a fortnight while the listing reads sold out."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Current lines leaking in",
    "body": "This season's bestseller discounted a click away from your full-price site."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Coats listed in March",
    "body": "Weather-dependent surplus reaching the outlet after its moment has passed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Supplier spreadsheet copy",
    "body": "Abbreviated titles with no fit, fabric, model year or sizing guidance."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Wrong colourway imagery",
    "body": "Photography inherited from a distributor for a variant you no longer hold."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Residue with no date",
    "body": "The last eleven units drifting indefinitely instead of a planned final markdown."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Secret Sales Account Management",
    "body": "Application, commercial terms and day-to-day trading of an always-on partner account, from first assortment review to steady replenishment.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Feed & Catalogue Management",
    "body": "SKU onboarding, attribute mapping and inventory synchronisation for fashion, footwear, sport, beauty and home surplus."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Secret Sales SEO & Discovery",
    "body": "Brand-plus-size and brand-plus-category search behaviour: these shoppers arrive knowing the label and hunting the price.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Outlet Promotions",
    "body": "Extra-off codes, featured placements and sale participation where offered, tested line by line against recovery.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Sale-Season Planning",
    "body": "Stock positioned ahead of January, summer sale, Black Friday and payday surges instead of dumped afterwards."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Outlet Photography & Content",
    "body": "Honest, colour-true imagery that shows the actual past-season article, not this year's campaign shot.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Size guidance, delivery clarity and multi-buy logic that stop a bargain basket being abandoned.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Recovery Analytics & Expansion",
    "body": "Cash recovered per unit by age of stock, then sequencing into eBay, Amazon Outlet-style routes and your own clearance site.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Assortment Audit",
    "items": [
      "Age, depth and size-curve analysis of every surplus line before anything is submitted",
      "Checking what the same brands already fetch across UK off-price and resale routes",
      "Compliance sweep: brand rights, UK VAT, fibre and safety labelling, cosmetics and electrical duties where relevant"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Copy",
    "items": [
      "Brand, model, season and key size in the title, because that is how outlet shoppers search",
      "Fit notes, fabric, fastening, heel height or ingredients — the details that prevent a return",
      "Condition and provenance stated without euphemism",
      "Dispatch cut-off and returns route spelled out on the page"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Feed Structure",
    "items": [
      "Size and colour variants grouped so filters never show a sold-out combination",
      "Categories mapped to Secret Sales taxonomy, not your warehouse codes",
      "Barcodes and SKUs reconciled against the stock system",
      "Core replenishable lines separated from true one-off parcels"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Continuous Tuning",
    "items": [
      "Weekly markdown ladder reviews by weeks of cover",
      "Return reasons turned into sizing or imagery fixes",
      "Dead lines re-photographed, re-priced or withdrawn",
      "Sold-out heroes replaced so category pages stay shoppable"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account administration and buyer communication",
    "Inventory feed checks, error queues and rejected SKU fixes",
    "Price checks against other UK outlet routes"
  ],
  [
    "Order flow into your warehouse with cut-offs respected",
    "Tracking uploads and late-dispatch alerts",
    "Returns inspection, grading and same-week relisting"
  ],
  [
    "Extra-off and sale participation set up and checked",
    "Recovery reporting by stock age, brand and size",
    "A weekly fix list ordered by cash at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Brand, model and size terms shoppers type when hunting a reduction",
    "Titles front-loaded with the label, not adjectives",
    "Complete attributes so size and colour filters include you"
  ],
  [
    "Correct category placement for browsers who never search",
    "First images that read clearly in a dense discount grid",
    "In-stock depth, because unavailable lines earn nothing"
  ],
  [
    "Delivered price compared with rival outlets, postage included",
    "Past-season lines resurfaced when weather turns",
    "Competitor reductions watched before they strand your stock"
  ]
];

const paidLists: string[][] = [
  [
    "Featured and campaign slots where the platform offers them",
    "Extra-off mechanics reserved for lines with cover to spare",
    "Bundles that move a slow accessory with a strong shoe"
  ],
  [
    "Weight behind January, summer sale and Black Friday windows",
    "Payday-weekend price checks rather than permanent cuts",
    "New surplus parcels launched while sizes are still intact"
  ],
  [
    "Every promotion costed after commission, carriage and likely returns",
    "Spend split between Secret Sales and your other clearance routes",
    "Judged on cash recovered, never gross sales alone"
  ]
];

const healthLists: string[][] = [
  [
    "Cancellation and late-dispatch rates watched daily in peak",
    "Rejected or suppressed SKUs cleared from the error queue",
    "Tracking validity and delivery scan checks"
  ],
  [
    "Returns by reason, size and brand",
    "Weeks of cover and ageing stock by parcel",
    "Undercutting alerts from rival UK outlets"
  ],
  [
    "Authorisation, RRP evidence and labelling files kept current",
    "Cut-off and carrier capacity checked before sale weeks",
    "Exceptions reported plainly, with an owner and a date"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/sft-hero.webp",
    "alt": "People training with resistance bands in a dark gym",
    "title": "Sportswear in use"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and resistance bands on weathered wood",
    "title": "Equipment, clearly shown"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women shopping on a phone with a payment card at a cafe",
    "title": "Bargain hunting on mobile"
  },
  {
    "img": "/images/uk-land-peak.webp",
    "alt": "A London shopping street with Christmas garlands and wet pavements",
    "title": "Sale-season demand"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Tracked dispatch"
  },
  {
    "img": "/images/sft-acquisition.webp",
    "alt": "A running shoe striking the road in close-up",
    "title": "Footwear detail"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare bottle, dropper and jade roller on a pale surface",
    "title": "Beauty clearance"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Trainers, wallet, sunglasses and folded tee on dark ground",
    "title": "Complete-the-look sets"
  }
];

const creativeLists: string[][] = [
  [
    "Grid-first hero shots where the brand and silhouette read at thumbnail size",
    "Size charts and on-body scale to cut fit returns",
    "Sole, lining, fastening and label close-ups for footwear and bags",
    "Flat lays for beauty and home lines showing exactly what ships"
  ],
  [
    "True colour across every remaining variant",
    "Sale banners that do not overstate the saving",
    "Brand assets used only within the rights you hold",
    "Short clips for drape, stretch or finish where stills mislead"
  ]
];

const journeyLabels = [
  "Knows the brand",
  "Filters by size",
  "Checks delivered price",
  "Returns for new drops"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price Ladder",
    "items": [
      "Reductions set by age and cover, not one flat percentage",
      "Delivered cost benchmarked against rival outlets",
      "Final markdown dates agreed when stock arrives"
    ]
  },
  {
    "title": "Availability",
    "items": [
      "Only sizes actually in the building are shown",
      "Returned units back on sale within days",
      "Hero lines withdrawn once the curve breaks"
    ]
  },
  {
    "title": "Candour",
    "items": [
      "Past season said out loud",
      "RRP basis held on file for every claim",
      "Realistic dispatch and returns information"
    ]
  },
  {
    "title": "Habit",
    "items": [
      "Fresh parcels landing regularly, not twice a year",
      "Adjacent brands for shoppers who came for one label",
      "Reliability that makes the outlet a first stop"
    ]
  }
];

const campaignTimeline = [
  "Stock audit",
  "Rights & feed",
  "Listings live",
  "Sale windows",
  "Peak trading",
  "Residue exit"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Outlet Year",
    "items": [
      "January and summer sales, Black Friday, back to school and Christmas stocked in advance",
      "Weather-led lines timed to when Britain actually needs them",
      "Warehouse capacity booked before the surge, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Markdown Mechanics",
    "items": [
      "Stepped reductions by weeks of cover",
      "Extra-off codes aimed at heavy parcels only",
      "Rival prices checked through each event"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility",
    "items": [
      "Featured placements chased while size runs are whole",
      "Titles and images refreshed ahead of peak traffic",
      "New parcels introduced into existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Sale",
    "items": [
      "Cash recovered per unit after fees, carriage and returns",
      "What is left, how old it is and where it goes next",
      "Buying lessons fed back so less stock strands next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Stock & Rights Audit",
    "body": "We age your surplus, test size depth and check the paper trail behind each brand. You keep the findings either way."
  },
  {
    "num": "02",
    "title": "Recovery Model",
    "body": "Likely selling prices set against negotiated terms, postage and return rates, SKU by SKU."
  },
  {
    "num": "03",
    "title": "Application & Terms",
    "body": "Assortment presentation to Secret Sales, commercial terms reviewed, fulfilment promises you can actually keep."
  },
  {
    "num": "04",
    "title": "Feed & Listings",
    "body": "Catalogue onboarded, inventory synced, imagery and sizing fixed before launch."
  },
  {
    "num": "05",
    "title": "Trade the Ladder",
    "body": "Weekly markdown and promotion decisions driven by cover and weather, not panic."
  },
  {
    "num": "06",
    "title": "Exit & Expand",
    "body": "Residue cleared to a date, fresh parcels in, and adjacent routes added where they pay."
  }
];

const fitRows = [
  {
    "goal": "Shift a warehouse of overstock",
    "fit": "Parcel-by-parcel plan: what Secret Sales can take, what goes elsewhere, and what is not worth listing at all."
  },
  {
    "goal": "Get approved as a partner",
    "fit": "Authorisation file, assortment case and operational evidence prepared for the buying team."
  },
  {
    "goal": "Stop overselling sizes",
    "fit": "One synced inventory pool across outlet, eBay and your own site, with buffers on fast lines."
  },
  {
    "goal": "Recover more per unit",
    "fit": "Stepped markdowns and timing, replacing the single desperate cut."
  },
  {
    "goal": "Cut fit returns",
    "fit": "Size guidance, model detail and honest imagery on the lines that keep coming back."
  },
  {
    "goal": "Protect full-price trade",
    "fit": "Season rules and exclusion lists so current lines never enter the feed."
  },
  {
    "goal": "Clear to a deadline",
    "fit": "Dated exit plan for aged parcels, with a final route agreed up front."
  },
  {
    "goal": "Add other clearance routes",
    "fit": "Secret Sales sequenced with eBay, Amazon and your own outlet on shared stock."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Outlet Shoppers, Understood",
    "body": "They search by label and size and compare delivered prices. Listings are built for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Straight About Approval",
    "body": "Secret Sales curates its partners. If your brands or depth will not pass, we say so before invoicing you."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Feed Discipline",
    "body": "Inventory accuracy is the channel. We treat error queues as lost cash, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Dispatch Watched",
    "body": "Partner fulfilment means your warehouse is the brand experience; cut-offs and tracking get monitored."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasons Respected",
    "body": "Coats in October, swimwear in May — surplus timed to demand rather than discovered late."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Age-Based Decisions",
    "body": "Weeks of cover and stock age set the markdown, not whoever shouts loudest."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Recovery Reporting",
    "body": "Cash back per unit after every cost. Less flattering than revenue, far more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One Stock Pool",
    "body": "Secret Sales, eBay and your outlet drawing on synced quantities, so nothing sells twice."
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
    "name": "Branded footwear retailer",
    "sub": "Secret Sales — footwear",
    "img": "/images/sft-community.webp",
    "alt": "Five women lifting small dumbbells in a bright studio",
    "gallery": "Size-curve clearance",
    "challenge": "Past-season trainers shared across three channels, with cancellations whenever a size sold twice.",
    "services": "Inventory sync, feed rebuild and price ladder.",
    "strategy": "Available-to-promise buffers, size-led titles and dated markdown steps.",
    "result": "Steadier trading with far fewer cancelled orders.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Cleaner",
        "label": "Size availability"
      },
      {
        "value": "Healthier",
        "label": "Unit recovery"
      }
    ]
  },
  {
    "name": "Fashion brand outlet",
    "sub": "Secret Sales — fashion",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded shirts packed neatly in an open cardboard box",
    "gallery": "Returns back on sale",
    "challenge": "Returned sizes sat ungraded while listings showed sold out in the very sizes in the cage.",
    "services": "Returns loop, fit content and range rules.",
    "strategy": "Inspection within days, sizing notes on repeat offenders, season exclusions.",
    "result": "Stock earning again instead of ageing in a corner.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Relisting"
      },
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Steadier",
        "label": "Availability"
      }
    ]
  },
  {
    "name": "Sport and outdoor seller",
    "sub": "Secret Sales — sport",
    "img": "/images/uk-ind-sports.webp",
    "alt": "A group training with resistance bands under purple gym lights",
    "gallery": "Weather-timed surplus",
    "challenge": "Winter kit reached clearance in spring, at whatever price was left.",
    "services": "Calendar, pricing and promotions.",
    "strategy": "Parcels positioned before cold snaps, margin floors and bundle offers.",
    "result": "Better recovery simply from listing earlier.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Listing"
      },
      {
        "value": "Better",
        "label": "Recovery"
      },
      {
        "value": "Clearer",
        "label": "Price floors"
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
    <div className="ssc-card-head">
      <span className="ssc-tile ssc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ssc-list-card">
      <div className="ssc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SecretSalesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ssc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Secret Sales Seller Management</Pill>
              <h1>Turn Excess Branded Stock Into an Always-On Secret Sales Outlet</h1>
              <p className="lead">Secret Sales is a UK off-price marketplace where brands, retailers and authorised suppliers sell excess stock direct to shoppers hunting recognised labels for less — clothing, trainers, sportswear, beauty, accessories and homeware. Because partners commonly hold and dispatch the stock themselves, success is an operations discipline: documented brand rights, a feed that matches the warehouse to the unit, reference prices you can evidence, and returns turned around fast. We run it as a permanent, governed outlet that recovers cash without training your full-price customers to wait.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ssc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Secret Sales audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ssc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-fashion.webp"
                  alt="Clothing rails of patterned garments in a boutique with fashion sketches"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ssc-hero-stats">
                {heroStats.map((s) => (
                  <div className="ssc-hero-stat" key={s.label}>
                    <span className="ssc-hero-stat-icon">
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
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Secret Sales partners usually come unstuck</h2>
            <p className="lead">Few partners fail here on price alone. They fail on paperwork, stale inventory or a warehouse that cannot meet the dispatch promise.</p>
          </div>
          <div className="ssc-prob-grid">
            {problems.map((pr) => (
              <article className="ssc-prob-card" key={pr.title}>
                <span className="ssc-tile ssc-tile-orange ssc-tile-lg">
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
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Secret Sales services</h2>
            <p className="lead">Eight services covering application to residue exit. Rights, feed accuracy and fulfilment gate everything, so they come first.</p>
          </div>
          <div className="ssc-services-grid">
            {services.map((sv) => (
              <article className="ssc-service-card" key={sv.num}>
                <p className="ssc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ssc-closing">Clearing through other UK routes as well? See <Link href="/platforms/">all platforms we support</Link> before parcels are split up.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running the partner account day to day</h2>
            <p className="lead">The unglamorous daily work — error queues, cut-offs, tracking and returns — that decides whether an outlet account keeps its standing.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ssc-closing">The same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, pointed at surplus stock.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Feed, listings &amp; catalogue accuracy</h2>
            <p className="lead">Your catalogue is judged twice: by Secret Sales onboarding, then by shoppers comparing you with every other discounted label.</p>
          </div>
          <div className="ssc-ops-grid">
            {catalogCards.map((c) => (
              <article className="ssc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssc-closing">Most feeds we inherit never mention fit, season or dispatch cut-off. Adding those three things is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found by brand-and-size shoppers</h2>
            <p className="lead">Discovery is mostly brand search, size filters and category browsing. Attribute completeness matters more than clever copy.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ssc-closing">Outlet search is not Google. Our web methodology lives on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Promotions inside an always-on outlet</h2>
            <p className="lead">There is no auction to win; visibility comes from sale participation, featured slots and price mechanics timed to the UK calendar.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ssc-closing">For paid media beyond the outlet, see our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Imagery for past-season stock</h2>
            <p className="lead">A past-season line must look like itself, clearly. Eight asset types, in the order they usually pay.</p>
          </div>
          <div className="ssc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ssc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ssc-bullets-card">
            <div className="ssc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ssc-closing">Process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ssc-page ssc-navy">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Converting bargain hunters without deeper cuts</h2>
            <p className="lead">Checkout is not yours to redesign. Availability, candour and delivered price do the persuading upstream.</p>
          </div>
          <div className="ssc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ssc-journey-item">
                <h4 className="ssc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssc-conv-grid">
            {conversionCards.map((c) => (
              <article className="ssc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ssc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ssc-closing ssc-closing-navy">Trust here is concrete: genuine labels, sizes that exist and savings you can evidence. That outsells another five per cent off.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Seller performance &amp; dispatch health</h2>
            <p className="lead">Cancellations, late dispatch and return rates — the numbers that quietly decide how much trade a partner is trusted with.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Sale seasons and the markdown ladder</h2>
            <p className="lead">January, summer sale, Black Friday and payday weekends reward stock positioned early and punish parcels discovered late.</p>
          </div>
          <div className="ssc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ssc-timeline-item">
                <h4 className="ssc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ssc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ssc-ops-grid">
            {campaignCards.map((c) => (
              <article className="ssc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssc-closing">Sale weeks are won in the warehouse and the feed, weeks earlier — not by cutting prices on the day.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How we onboard and trade Secret Sales</h2>
            <p className="lead">Six steps, starting with the stock and the paperwork, because no promotion fixes an unapproved brand or a broken feed.</p>
          </div>
          <div className="ssc-steps-grid">
            {steps.map((st) => (
              <article className="ssc-step-card" key={st.num}>
                <p className="ssc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ssc-closing">Promoting a stale feed harder only produces cancellations faster. Accuracy first, visibility second.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Secret Sales help by business goal</h2>
            <p className="lead">Start with the problem in the warehouse this quarter. Most partners need two of these, not eight.</p>
          </div>
          <div className="ssc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ssc-compare-row${i % 2 === 1 ? " ssc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands hand us their surplus</h2>
            <p className="lead">Eight claims you can test in a first call. Ask us to evidence any of them.</p>
          </div>
          <div className="ssc-why-grid">
            {whyUs.map((w) => (
              <article className="ssc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Secret Sales engagement patterns</h2>
            <p className="lead">Three illustrative patterns from branded footwear, fashion and sport surplus in the UK — directional, never a promise of identical results.</p>
          </div>
          <div className="ssc-case-grid">
            {cases.map((c) => (
              <article className="ssc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ssc-case-sub">{c.sub}</p>
                <Image className="ssc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ssc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ssc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ssc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ssc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ssc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ssc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ssc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ssc-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Secret Sales FAQs</h2>
            <p className="lead">How to sell on Secret Sales, what it costs and who qualifies — the questions brands ask us first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ssc-page final-cta-blue ssc-cta">
        <div className="container">
          <h2>What could your overstock recover on Secret Sales?</h2>
          <p className="lead">Book a Secret Sales audit and we will age your surplus, check brand rights and size depth, model recovery after fees and returns, and name the first two fixes — hired or not.</p>
          <div className="btn-row ssc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Secret Sales audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
