import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Secret Sales Seller Management Agency | UK Off-Price Outlet",
  description: "Secret Sales seller management for UK brands and retailers: off-price and outlet stock, brand authorisation, pricing, availability, dispatch and returns discipline.",
  alternates: { canonical: "https://dazzlecommerce.com/secret-sales-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_GB",
    url: "https://dazzlecommerce.com/secret-sales-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Secret Sales Seller Management Agency | UK Off-Price Outlet",
    description: "Secret Sales seller management for UK brands and retailers: off-price and outlet stock, brand authorisation, pricing, availability, dispatch and returns discipline.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Secret Sales Seller Management Agency | UK Off-Price Outlet",
    description: "Secret Sales seller management for UK brands and retailers: off-price and outlet stock, brand authorisation, pricing, availability, dispatch and returns discipline.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell branded stock on Secret Sales?",
    "a": "No. Expect checks on brand authorisation, stock quality and service capability. We prepare the evidence and range properly, but acceptance is the platform's decision and never guaranteed."
  },
  {
    "q": "What stock works best off-price?",
    "a": "Recognised brands with genuine reductions: end-of-season fashion and footwear, sport, beauty and home lines with enough depth or size coverage to satisfy demand. Single broken units rarely justify the effort."
  },
  {
    "q": "How do Secret Sales fees work?",
    "a": "Expect commission and commercial terms under your agreement, plus fulfilment, postage and returns. On clearance lines returns often matter more than commission, so we model net recovery per line."
  },
  {
    "q": "How must discounts be presented?",
    "a": "Reference prices and savings claims need a defensible basis under UK consumer protection rules. We keep the basis documented and condition and season stated clearly."
  },
  {
    "q": "Will it damage our full-price business?",
    "a": "It can if current lines, timing and pricing are careless. Governed assortment, channel exclusives and calendar discipline are how clearance protects rather than undermines the main range."
  },
  {
    "q": "Who handles dispatch and returns?",
    "a": "Plan on seller-led fulfilment unless your terms say otherwise, with tracked dispatch and a returns process that grades, relists or writes off quickly."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — seller relationship, product data and history. We operate with granted access and document everything for handover."
  },
  {
    "q": "Can you run it beside eBay, Amazon and our outlet?",
    "a": "Yes, with one stock pool governed carefully so the same unit is never promised twice, and pricing set per channel on purpose."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tags",
    "value": "Off-price",
    "label": "Recognised brands, reduced"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Authorised",
    "label": "Rights checked first"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Live stock",
    "label": "Availability is the product"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Returns",
    "label": "Modelled, not feared"
  }
];

const heroChecks = [
  "Honest model first: Secret Sales trades on genuine brands at a reduction — authorisation, stock quality and service decide acceptance, never guaranteed",
  "Reference pricing and discount claims kept defensible under UK consumer law, with condition and availability stated plainly",
  "Returns, size curves and clearance margin modelled before a line is priced to move"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Authorisation assumed",
    "body": "Branded stock listed without documented rights to sell it in this channel."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Reference prices invented",
    "body": "Was-prices nobody ever charged, inviting complaints and regulatory attention."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Stock that does not exist",
    "body": "Outlet inventory shared with three channels and oversold by lunchtime."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Broken size curves",
    "body": "Hero imagery for a line left in one size, wasting the click and the campaign."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Condition silence",
    "body": "Ex-display, seconds or older seasons sold in language that implies current full-price stock."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discount without margin",
    "body": "Commission, postage and returns ignored until clearance costs more than storage."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Returns unplanned",
    "body": "Fashion size returns arriving with no grading, relisting or write-off process."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Full-price cannibalisation",
    "body": "Current lines reduced beside the main business, training customers to wait."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Seasonal stock late",
    "body": "Winter coats cleared in March at a fraction of their January value."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue thinness",
    "body": "Brand and price only, with no fit, fabric or model detail to close the sale."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Imagery mismatch",
    "body": "Supplier shots in a colourway you no longer hold."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No exit plan",
    "body": "Residual units drifting for months instead of a dated markdown and exit route."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Secret Sales Account Management",
    "body": "Readiness, range planning and the trading rhythm once you are accepted and live, built around bargain-led shoppers hunting recognised brands.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for branded fashion, footwear, sportswear, beauty, accessories and home lines."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Secret Sales SEO & Discovery",
    "body": "Research around brand, size, category and discount terms shoppers use when they already know what they want cheaper.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and featured visibility where eligible, modelled against net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "January and summer sales, Black Friday, payday weekends, back to school and Christmas planned with stock, content and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of bargain-led shoppers hunting recognised brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Clarity, availability and basket building that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across your own outlet, eBay, Amazon and other UK clearance routes.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and browse research from brand, size, category and discount terms shoppers use when they already know what they want cheaper",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: UK VAT and consumer law, honest reference pricing and discount claims, brand authorisation and trademark rights, and product safety and labelling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles written for bargain-led shoppers hunting recognised brands, with the deciding detail up front",
      "Full detail on exact model, size and colour availability, condition, reference price basis and delivery and returns terms",
      "Delivery, returns and timing explained before purchase",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, finish or set",
      "Category placement matched to Secret Sales architecture",
      "Imagery and content standards for direct comparison",
      "Seasonal architecture, core lines versus event heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Seasonal refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation for Secret Sales",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across UK channels"
  ],
  [
    "Customer service coordination within Secret Sales response standards",
    "Operational monitoring — accurate available-to-promise stock, fast tracked dispatch and a returns process built for size exchanges",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Research from brand, size, category and discount terms shoppers use when they already know what they want cheaper",
    "Title optimization with the deciding terms up front",
    "Attribute completeness, which feeds search and filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against other UK outlet and clearance routes, delivery and returns cost included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock position",
    "Featured and campaign placements where eligible, tested by category",
    "Bundles and sets that lift basket value"
  ],
  [
    "Timing built around January and summer sales, Black Friday, payday weekends, back to school and Christmas",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, fulfilment and returns",
    "Budget split across Secret Sales and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across UK competitors"
  ],
  [
    "Compliance maintenance: UK VAT and consumer law, honest reference pricing and discount claims, brand authorisation and trademark rights, and product safety and labelling",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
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
    "Hero imagery that earns the click from bargain-led shoppers hunting recognised brands",
    "Scale, size and detail graphics that prevent returns",
    "What's included, set contents and packaging visuals",
    "Context imagery for branded fashion, footwear, sportswear, beauty, accessories and home lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for Black Friday and the January sale",
    "Brand presentation maintained to Secret Sales standard",
    "Short product clips where movement or finish sells the piece"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against other UK outlet and clearance routes, delivery and returns cost included",
      "Range architecture, core lines beside event heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Clarity on exact model, size and colour availability, condition, reference price basis and delivery and returns terms",
      "Availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Genuine brands, honest reductions and stock that actually exists",
      "Delivery and returns explained before purchase",
      "Responsive, human customer care"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat bargain hunting, new-drop alerts and adjacent categories",
      "Seasonal ranges customers return for",
      "Habit built on reliability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The UK Trading Calendar",
    "items": [
      "January and summer sales, Black Friday, payday weekends, back to school and Christmas planned well ahead",
      "Ranges built around seasonal demand",
      "Stock and capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New lines supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, VAT, fulfilment and returns",
      "Sell-through quality, not just quantity",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns for Secret Sales. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword and competitor research, plus a margin model with fees, VAT, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around January and summer sales, Black Friday, payday weekends, back to school and Christmas, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: UK VAT and consumer law, honest reference pricing and discount claims, brand authorisation and trademark rights, and product safety and labelling."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Secret Sales SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase profitable sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Black Friday and the January sale."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundles for aged lines, with guardrails."
  },
  {
    "goal": "Expand across the UK",
    "fit": "Multi-channel strategy across Secret Sales, your own outlet, eBay, Amazon and other UK clearance routes on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Secret Sales customers are bargain-led shoppers hunting recognised brands; we build for them, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is a brand-led off-price assortment, so authorisation, stock quality and service decide whether lines are accepted. We say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "January and summer sales, Black Friday, payday weekends, back to school and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, VAT, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Secret Sales alongside your own outlet, eBay, Amazon and other UK clearance routes, with catalogue and pricing kept in harmony."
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
    "challenge": "End-of-season trainers listed with broken sizes and stock shared across channels.",
    "services": "Stock governance, catalogue and pricing.",
    "strategy": "Available-to-promise discipline, size-led merchandising and dated markdowns.",
    "result": "Cleaner sell-through and far fewer cancellations.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Cleaner",
        "label": "Sell-through"
      },
      {
        "value": "Healthier",
        "label": "Recovery"
      }
    ]
  },
  {
    "name": "Fashion brand outlet",
    "sub": "Secret Sales — fashion",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded shirts packed neatly in an open cardboard box",
    "gallery": "Returns and relisting loop",
    "challenge": "Returns piling up ungraded while the same sizes showed as sold out.",
    "services": "Operations, returns and range planning.",
    "strategy": "Grade-and-relist cycle, fit detail on listings and seasonal exit dates.",
    "result": "Recovered stock value instead of warehouse drift.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Stock recovery"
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
    "gallery": "Calendar-led clearance",
    "challenge": "Winter lines cleared in spring at whatever price remained.",
    "services": "Calendar, pricing and promotions.",
    "strategy": "Sale-window planning with margin floors and bundle offers.",
    "result": "Better recovery per unit across the season.",
    "metrics": [
      {
        "value": "Better",
        "label": "Unit recovery"
      },
      {
        "value": "Earlier",
        "label": "Exit"
      },
      {
        "value": "Clearer",
        "label": "Margin floors"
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
              <h1>Secret Sales Seller Management for Brands Clearing Stock Well</h1>
              <p className="lead">Secret Sales is a UK off-price and outlet marketplace where shoppers come for recognised brands at a genuine reduction — fashion, footwear, sport, beauty, accessories and home. That makes it a useful stock-clearance channel and a demanding one: brand authorisation must be real, availability must be accurate, reference pricing must stand up, and returns will test your margin. We run it as a governed clearance route that protects the brand and the full-price business, rather than a place stock is dumped and forgotten.</p>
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
            <h2>Secret Sales seller challenges we solve</h2>
            <p className="lead">Secret Sales rewards brands that fit its customers and can meet its service standards. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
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
            <p className="lead">Eight services covering the whole Secret Sales operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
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
          <p className="ssc-closing">Selling elsewhere in the UK too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ssc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Secret Sales.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Secret Sales standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="ssc-ops-grid">
            {catalogCards.map((c) => (
              <article className="ssc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ssc-closing">On many ranges we review, most listings never properly explain exact model, size and colour availability, condition, reference price basis and delivery and returns terms. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Secret Sales search &amp; organic visibility</h2>
            <p className="lead">Secret Sales discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ssc-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Secret Sales advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Secret Sales centre on campaigns, seasonal events and featured visibility where eligible. Timing them to the UK calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ssc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Secret Sales ranges. Eight asset types below, in the order they usually matter.</p>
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
          <p className="ssc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ssc-page ssc-navy">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Secret Sales, clarity, price and trust do much of the selling.</p>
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
          <p className="ssc-closing ssc-closing-navy">Trust here is specific: genuine brands, honest reductions and stock that actually exists. Building that into every listing is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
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
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around January and summer sales, Black Friday, payday weekends, back to school and Christmas. Planning range, stock and capacity around them decides a large share of the year.</p>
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
          <p className="ssc-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday and the January sale as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Secret Sales growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are accepted, compliant and shoppable.</p>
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
          <p className="ssc-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ssc-page">
        <div className="container">
          <div className="ssc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Secret Sales services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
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
            <h2>Why choose us for Secret Sales</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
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
            <h2>Secret Sales results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for branded fashion, footwear, sportswear, beauty, accessories and home lines in the UK — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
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
            <p className="lead">Eight questions that come up in most Secret Sales conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ssc-page final-cta-blue ssc-cta">
        <div className="container">
          <h2>Find out what your brand could do on Secret Sales</h2>
          <p className="lead">Book a Secret Sales audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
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
