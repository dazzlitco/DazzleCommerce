import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "John Lewis Seller Management Agency | UK Department Store Growth",
  description: "John Lewis seller management for UK brands: curated supplier and marketplace readiness, catalogue content, search visibility, promotions and service standards that protect margin.",
  alternates: { canonical: "https://dazzlecommerce.com/john-lewis-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/john-lewis-seller-management/",
    siteName: "Dazzle Commerce",
    title: "John Lewis Seller Management Agency | UK Department Store Growth",
    description: "John Lewis seller management for UK brands: curated supplier and marketplace readiness, catalogue content, search visibility, promotions and service standards that protect margin.",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Lewis Seller Management Agency | UK Department Store Growth",
    description: "John Lewis seller management for UK brands: curated supplier and marketplace readiness, catalogue content, search visibility, promotions and service standards that protect margin.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on John Lewis?",
    "a": "No — and anyone who tells you otherwise is selling you something. John Lewis is the employee-owned department store at the heart of the John Lewis Partnership, and routes for third-party brands — supplier ranges and its curated marketplace — are selective rather than open to anyone with a barcode. Acceptance, category access and range fit sit with John Lewis; we build the case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do John Lewis fees and terms work?",
    "a": "Terms are agreed brand by brand: supplier arrangements and marketplace commission differ, and fulfilment, returns and promotional funding sit on top. There is no published one-size rate card to quote honestly, so we model net margin on the actual terms offered before a range is committed."
  },
  {
    "q": "What categories perform best on John Lewis?",
    "a": "Ranges that match why shoppers already come to John Lewis — home, electricals, fashion, beauty and nursery — with a clear specification, price and availability story. If your range does not fit that architecture, we will say so before you spend on onboarding, not after."
  },
  {
    "q": "Why are our products listed but not selling?",
    "a": "Usually presentation and comparison, not demand. Thin specifications, weak imagery, unclear sizing or compatibility, or price and availability that lose against established brands. John Lewis shoppers compare quickly, and listings that withhold the deciding detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "It depends on the model agreed with John Lewis, but standards are retail-grade either way: delivery, Click & Collect and installation or disposal options where the category calls for them. We coordinate dispatch, delivery performance, returns and customer-care monitoring so the promise on the listing is the experience delivered."
  },
  {
    "q": "What compliance do we need ready before applying?",
    "a": "Expect UK product safety, electrical and toy standards where relevant, textile and care labelling, energy information, and sustainability claims that can be substantiated to be evidenced during onboarding, alongside accurate product data. We map the requirements for your range first, because discovering gaps mid-process is how launches slip a season."
  },
  {
    "q": "Who owns the John Lewis account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history belong to your business. We operate with the access you grant, document what we do, and hand everything back cleanly if the relationship ends."
  },
  {
    "q": "Can you run John Lewis alongside our other channels?",
    "a": "Yes. One catalogue and stock pool can serve John Lewis, other marketplaces and your own store, with pricing and promotions planned so channels do not undercut each other. Start with eBay or our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Supplier & marketplace routes"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Trusted",
    "label": "Service-led shoppers"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Considered-purchase conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & returns"
  }
];

const heroChecks = [
  "Honest model first: routes onto John Lewis are curated — we build the range case and catalogue, and John Lewis decides who is accepted",
  "Catalogue written for UK shoppers who expect department-store service: considered purchases, guarantee and returns reassurance, and advice-led comparison, with delivery and collection promises kept honest",
  "Pricing modelled after fees, fulfilment and returns, so a busy peak is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No route-to-market case",
    "body": "Approaching John Lewis with a generic deck and no range-fit argument, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance file incomplete",
    "body": "Safety, labelling or product-data gaps stalling onboarding and listing approval."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot find",
    "body": "Brand jargon instead of the product, size and specification terms people actually search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the retail bar",
    "body": "Thin image sets beside rich retail content, quietly losing every side-by-side comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during events because full-price listings never earned visibility or trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised shoppers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak moments missed",
    "body": "Black Friday arriving with no stock, content or promotion plan in place."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating the margin",
    "body": "Considered-purchase returns, especially furniture, electricals and fashion sizing never priced in, turning a busy season into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late by shoppers used to retail service, denting ratings that gate future sales."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock at peak while slow variants tie up cash and warehouse space."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never marked down or re-presented, so the range ages in public."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Nothing attached to the basket",
    "body": "Guarantees, installation, accessories and care products never merchandised with the main product, leaving basket value behind."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "John Lewis Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live on John Lewis.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to the standard the category leader sets."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "John Lewis SEO & Discovery",
    "body": "Keyword research for how shoppers search home, electricals, fashion, beauty and nursery — product, brand and specification terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Event participation and sponsored visibility where eligible, modelled against net margin first.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, Christmas, the January sale, spring home refresh and back-to-school planned with stock, content and pricing ready ahead of demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, guarantees, installation, accessories and care products and honest availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route into adjacent channels beyond John Lewis.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from real John Lewis shopper search behaviour",
      "Competitor range, price and presentation analysis in your category",
      "Category, safety and attribute requirements mapped before listing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the deciding specification up front",
      "Full specifications, compatibility, sizing and what-is-included detail",
      "Guarantee, care and safety information stated plainly",
      "Copy written for shoppers comparing across retailers, not just within one"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity, finish",
      "Category placement matched to how John Lewis organises the range",
      "Imagery and content standards benchmarked against category leaders",
      "Seasonal architecture: core lines separated from promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracked by line, variant and price band",
      "Returns-reason analysis feeding listing fixes every week",
      "Slow-line markdown and re-presentation cycle",
      "Continuous updates on a documented, prioritised cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range case and brand presentation for John Lewis",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across comparable retailers"
  ],
  [
    "Customer-service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling with root-cause tracking by product"
  ],
  [
    "Promotion and event participation maintained to deadline",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly, prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour, not brand vocabulary",
    "Title optimization with product and specification terms first",
    "Attribute completeness, because filters are a search surface too"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality treated as a click-through factor in grids",
    "Ratings and review volume managed as standing visibility inputs"
  ],
  [
    "Price position checked against comparable UK retail ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across marketplaces and direct retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested category by category",
    "Bundle pricing that attaches guarantees, installation, accessories and care products"
  ],
  [
    "Campaign timing built around Black Friday, Christmas, the January sale, spring home refresh and back-to-school",
    "Retail-grade creative and copy for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against the returns rate",
    "Budget split across channels so events do not cannibalise each other",
    "Promotion judged on net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery-performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across retail competitors"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Event and peak-calendar awareness, with deadlines owned",
    "Operational reporting as an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & furniture presentation"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Kitchen & dining edit"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Fashion range imagery"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white pump bottles arranged on white shelves",
    "title": "Beauty counter presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Electricals specification detail"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Room-set merchandising"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Delivery & collection promise"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "UK fulfilment operations"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification, scale and sizing graphics that prevent returns",
    "What-is-included and compatibility visuals",
    "Lifestyle context that shows the product in use"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Availability check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable UK retail ranges",
      "Range architecture — core lines beside promotional heroes",
      "Promotion depth planned in advance, not panicked into"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, sizing and compatibility clarity",
      "Stock availability kept honest through peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by responsive customer care",
      "Delivery and collection promises actually kept",
      "Returns process explained before purchase, not after"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Guarantees, installation, accessories and care products replenishment and attachment",
      "Quality and service that earn the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Retail Calendar",
    "items": [
      "Black Friday, Christmas, the January sale, spring home refresh and back-to-school planned well ahead",
      "Ranges built around seasonal demand, not last year's leftovers",
      "Stock and fulfilment planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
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
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality, not just event revenue",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for John Lewis. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword and competitor-range research, plus a margin model with fees, fulfilment and returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Black Friday, Christmas, the January sale, spring home refresh and back-to-school, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before spending on promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events and visibility timed to peak demand, scaled into it rather than against it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling into more categories or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for John Lewis."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variant structure."
  },
  {
    "goal": "Improve on-site discovery",
    "fit": "John Lewis SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Grow full-price sales",
    "fit": "Catalogue optimization and presentation first, promotions second — in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and the moments after it."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand beyond John Lewis",
    "fit": "Multi-channel strategy across John Lewis, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "UK Retail Focus",
    "body": "John Lewis shoppers are UK shoppers who expect department-store service: considered purchases, guarantee and returns reassurance, and advice-led comparison; we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with John Lewis. We prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin to be rushed at upload."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black Friday, Christmas, the January sale, spring home refresh and back-to-school planned ahead rather than reacted to."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive the decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "John Lewis alongside eBay and your own store, catalogue and pricing kept in harmony."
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
    "name": "Wexford & Grey",
    "sub": "John Lewis — furniture & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Wexford room-set rebuild",
    "challenge": "Well-made furniture photographed like a warehouse catalogue, with dimensions buried and fabric detail missing, so shoppers admired it and bought elsewhere.",
    "services": "Catalogue, imagery and seasonal planning.",
    "strategy": "Rebuild listings around room sets, dimensions and fabric close-ups, then time new collections to spring and autumn home moments.",
    "result": "Conversion and average order value rose together, with fewer size-related returns.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Order value"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      }
    ]
  },
  {
    "name": "Alderbrook Electricals",
    "sub": "John Lewis — small appliances",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Alderbrook specification rebuild",
    "challenge": "Strong reviews but thin specifications; shoppers could not tell capacity, noise or warranty apart from rival models.",
    "services": "Listing content, search and promotions.",
    "strategy": "Full specification tables, comparison-led titles and guarantee messaging stated up front, with peak stock planned a quarter ahead.",
    "result": "Full-price sales steadied outside deal events and peak availability held.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Marenne Beauty",
    "sub": "John Lewis — skincare",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "Marenne routine-led content",
    "challenge": "A premium skincare range presented as isolated bottles, with no routine guidance and claims copy that risked overpromising.",
    "services": "Content, compliance review and campaigns.",
    "strategy": "Routine-based bundles, ingredient and usage detail, and claims rewritten to what the evidence supports.",
    "result": "Basket size grew through routines rather than discounting.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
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
    <div className="jle-card-head">
      <span className="jle-tile jle-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jle-list-card">
      <div className="jle-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JohnLewisSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jle-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">John Lewis Seller Management</Pill>
              <h1>John Lewis Seller Management for UK Retail Brands</h1>
              <p className="lead">John Lewis is the employee-owned department store at the heart of the John Lewis Partnership, and routes for third-party brands — supplier ranges and its curated marketplace — are selective rather than open to anyone with a barcode. That selectivity is the opportunity: shoppers arrive trusting the range, and presentation, availability and service decide who earns the sale. We prepare brands for that bar and run the John Lewis catalogue like a retail concession — home, electricals, fashion, beauty and nursery, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jle-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a John Lewis audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jle-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jle-hero-stats">
                {heroStats.map((s) => (
                  <div className="jle-hero-stat" key={s.label}>
                    <span className="jle-hero-stat-icon">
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
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>John Lewis seller challenges we solve</h2>
            <p className="lead">John Lewis rewards brands that fit its range architecture and can serve UK shoppers who expect department-store service: considered purchases, guarantee and returns reassurance, and advice-led comparison at retail speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="jle-prob-grid">
            {problems.map((pr) => (
              <article className="jle-prob-card" key={pr.title}>
                <span className="jle-tile jle-tile-orange jle-tile-lg">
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
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our John Lewis services</h2>
            <p className="lead">Eight services covering the whole John Lewis operation. Acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="jle-services-grid">
            {services.map((sv) => (
              <article className="jle-service-card" key={sv.num}>
                <p className="jle-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="jle-closing">Selling elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>John Lewis account &amp; store management</h2>
            <p className="lead">The daily operational work behind John Lewis trading. Availability at peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jle-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to John Lewis.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>John Lewis listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded on John Lewis, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="jle-ops-grid">
            {catalogCards.map((c) => (
              <article className="jle-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jle-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>John Lewis search &amp; organic visibility</h2>
            <p className="lead">John Lewis discovery mixes site search, category browsing, events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jle-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>John Lewis advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around John Lewis centre on events, seasonal campaigns and sponsored visibility where eligible. Timing them to Black Friday, Christmas, the January sale, spring home refresh and back-to-school matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jle-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in John Lewis comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="jle-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jle-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jle-bullets-card">
            <div className="jle-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jle-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jle-page jle-navy">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on John Lewis, specification clarity, price and availability do much of the selling.</p>
          </div>
          <div className="jle-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jle-journey-item">
                <h4 className="jle-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jle-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jle-conv-grid">
            {conversionCards.map((c) => (
              <article className="jle-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jle-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jle-closing jle-closing-navy">A brand that only trades during events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. On John Lewis, ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The John Lewis year concentrates around Black Friday, Christmas, the January sale, spring home refresh and back-to-school. Planning range and stock around those moments decides a large share of the year.</p>
          </div>
          <div className="jle-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="jle-timeline-item">
                <h4 className="jle-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jle-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jle-ops-grid">
            {campaignCards.map((c) => (
              <article className="jle-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jle-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our John Lewis growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else on John Lewis can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="jle-steps-grid">
            {steps.map((st) => (
              <article className="jle-step-card" key={st.num}>
                <p className="jle-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="jle-closing">Promoting a thin catalogue harder is the most common wasted effort on John Lewis. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>John Lewis services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="jle-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`jle-compare-row${i % 2 === 1 ? " jle-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for John Lewis</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="jle-why-grid">
            {whyUs.map((w) => (
              <article className="jle-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>John Lewis results &amp; case studies</h2>
            <p className="lead">Three UK brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="jle-case-grid">
            {cases.map((c) => (
              <article className="jle-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="jle-case-sub">{c.sub}</p>
                <Image className="jle-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="jle-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jle-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jle-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jle-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jle-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jle-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jle-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jle-case-btns">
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
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>John Lewis FAQs</h2>
            <p className="lead">Eight questions that come up in most John Lewis conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jle-page final-cta-blue jle-cta">
        <div className="container">
          <h2>Find out what your brand could do on John Lewis</h2>
          <p className="lead">Book a John Lewis audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row jle-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a John Lewis audit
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
