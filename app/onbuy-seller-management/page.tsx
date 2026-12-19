import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OnBuy Seller Management Agency | UK Marketplace Growth",
  description: "OnBuy seller management for UK businesses: verification readiness, barcode catalogue matching, offer pricing after fees, sponsored visibility, dispatch and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/onbuy-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/onbuy-seller-management/",
    siteName: "Dazzle Commerce",
    title: "OnBuy Seller Management Agency | UK Marketplace Growth",
    description: "OnBuy seller management for UK businesses: verification readiness, barcode catalogue matching, offer pricing after fees, sponsored visibility, dispatch and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OnBuy Seller Management Agency | UK Marketplace Growth",
    description: "OnBuy seller management for UK businesses: verification readiness, barcode catalogue matching, offer pricing after fees, sponsored visibility, dispatch and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on OnBuy?",
    "a": "OnBuy is for registered businesses, not private individuals, and sellers pass identity, business and payout verification before trading. We prepare the application and catalogue so you present credibly, but approval sits with OnBuy and we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do OnBuy fees work?",
    "a": "In general terms there is a monthly subscription plan plus a sales fee on completed orders that varies by category and is charged on the total including delivery, with optional sponsored-placement costs on top. We model net margin per product on the current published terms before listing, rather than quoting generic rates."
  },
  {
    "q": "Do we need barcodes for every product?",
    "a": "Effectively yes. OnBuy is a catalogue marketplace, so products are matched or created by barcode (GTIN/EAN). Ranges without clean barcodes need that fixed first, or offers land on the wrong page or nowhere at all."
  },
  {
    "q": "Why are our offers visible but not selling?",
    "a": "Usually the comparison: a higher delivered price, slower delivery estimate or weaker seller rating than the offer beside yours, or a listing matched to the wrong product page. OnBuy shoppers compare quickly, and the cheapest credible offer tends to win."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "You do. Sellers hold their own stock, dispatch orders and handle returns and customer messages to OnBuy's service standards. We coordinate dispatch, delivery performance and returns monitoring so the promises on the offer are kept."
  },
  {
    "q": "What UK compliance do we need ready?",
    "a": "Expect UK product safety, labelling and category requirements — electricals, toys, cosmetics and similar — to be evidenced, alongside accurate product data and correct VAT treatment on UK sales. We map them for your range before applying."
  },
  {
    "q": "Who owns the OnBuy account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run OnBuy alongside eBay and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several UK channels, with pricing planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-barcode",
    "value": "Barcode",
    "label": "Catalogue matching"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Sharper",
    "label": "Delivered-price offers"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Faster",
    "label": "Dispatch performance"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Seller ratings"
  }
];

const heroChecks = [
  "Business sellers only: we prepare verification, payout and VAT details properly, and OnBuy decides who is approved to trade",
  "Catalogue matched by barcode to the right product pages, with titles and specifications written for UK shoppers comparing offers",
  "Pricing modelled after subscription, category sales fees, delivery and returns, so winning the comparison is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-id-card",
    "title": "Verification stalled",
    "body": "Business, identity or payout documents incomplete, so the account never gets to trade."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "Barcode mismatches",
    "body": "Offers matched to the wrong product page, or duplicates splitting reviews and traffic."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Delivered price uncompetitive",
    "body": "Headline price looks fine until delivery is added and the comparison is lost."
  },
  {
    "icon": "fa-solid fa-calculator",
    "title": "Fees not in the margin",
    "body": "Subscription and category sales fees ignored until the first payout disappoints."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and specification terms UK shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "One packshot beside complete image sets, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dispatch promises broken",
    "body": "Handling times that slip, denting ratings with cashback shoppers who compare service too."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock feed out of date",
    "body": "Overselling lines that are gone, then cancellations that hurt seller standing."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Return postage and refund costs unplanned in pricing, turning busy weeks into losses."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer messages",
    "body": "Questions answered late while a rival offer answers first and takes the sale."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Boost spend untested",
    "body": "Sponsored placements switched on everywhere with no category-level margin test."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday arriving with no stock cover, content refresh or price plan."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OnBuy Account Management",
    "href": "/ecommerce-management/",
    "body": "Verification readiness, catalogue setup and the weekly trading rhythm once you are live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Barcode matching, titles, specifications and attributes completed so offers land on the right pages."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OnBuy SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how UK shoppers search products, brands and specifications."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sponsored Placements & Promotions",
    "href": "/ecommerce-ppc/",
    "body": "Boost-style visibility and cashback-season offers, tested by category against net margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, Christmas and January sales planned with stock and delivery cover ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Complete image sets and specification graphics that survive offer comparison."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Offer Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Delivered price, delivery estimate and rating — the three levers that win the product page."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Margin by line after fees, plus a route across UK marketplaces on one catalogue."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from UK shopper search behaviour",
      "Competitor offer and delivered-price analysis by category",
      "Barcode, safety and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Delivery and returns information stated plainly",
      "Copy written for shoppers comparing seller offers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Products matched by barcode to the correct product pages",
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Duplicate pages merged so reviews gather in one place",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Offer win-rate tracking by line and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line repricing and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — verification file, catalogue and offer setup",
    "Feed and stock accuracy checks so offers never oversell",
    "Pricing and competitor-offer monitoring across UK marketplaces"
  ],
  [
    "Customer message handling within marketplace response standards",
    "Operational monitoring — dispatch time, cancellations and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and sponsored-placement maintenance",
    "Performance reporting on margin after fees, delivery and returns",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from UK shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Correct barcode matching so offers inherit the right page",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Delivered-price position against rival offers on the page",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across UK marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placements tested category by category",
    "Offer construction around cashback and deal events",
    "Bundle pricing that lifts basket size above delivery thresholds"
  ],
  [
    "Campaign timing built around Black Friday, Christmas and January sales",
    "Creative and copy refreshed for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Boost cost modelled inside net margin, not on top of it",
    "Channel-level budget split across OnBuy and other UK channels",
    "Promotion measured against profit per order, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-message monitoring",
    "Listing status — rejected, flagged or mismatched products",
    "Dispatch time and cancellation-rate tracking"
  ],
  [
    "Returns and dispute tracking with cause analysis by product",
    "Stock accuracy and oversell monitoring by line",
    "Delivered-price monitoring against rival offers"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Peak calendar and delivery cut-off awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers arranged on wooden retail shelving",
    "title": "Electronics category presentation"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars arranged on white bathroom shelves",
    "title": "Beauty range presentation"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and shoe laid out flat",
    "title": "Fashion flat-lay content"
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "Supplement bottles lined up on a shelf against a green wall",
    "title": "Health & wellbeing lines"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Reliable home delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing a shoe order among stacked cardboard boxes",
    "title": "Seller fulfilment operations"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "A shopper browsing a clothing product on her phone at home",
    "title": "Mobile-first shopping"
  }
];

const creativeLists: string[][] = [
  [
    "Complete image sets, not a single packshot",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home, beauty and tech lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained inside shared product pages",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Offer comparison",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against rival offers, not headline price",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned around cashback events"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid and page comparison",
      "Specification and compatibility clarity",
      "Stock and delivery estimates kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller rating and responsive customer messages",
      "Dispatch and delivery promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Verification",
  "Catalogue matched",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "UK Peak Calendar",
    "items": [
      "Black Friday, Christmas and January sales planned ahead",
      "Ranges built around seasonal demand",
      "Stock and dispatch planning against peak order volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin after fees",
      "Markdown cadence by line, not blanket cuts",
      "Delivered-price monitoring across UK channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after subscription, fees and returns",
      "Offer win-rate quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Verification readiness, barcode catalogue quality, offer pricing, imagery, dispatch and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "UK keyword research, competitor offer analysis, plus a margin model with subscription, fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the UK peak calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix barcode matches, catalogue and imagery before spending on visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sponsored placements and promotions timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and returns monitored weekly, then scaling — more categories, or adjacent UK channels."
  }
];

const fitRows = [
  {
    "goal": "Get verified and launch",
    "fit": "Account readiness — business verification, payout setup and barcode catalogue."
  },
  {
    "goal": "Fix offers that do not win",
    "fit": "Catalogue matching plus delivered-price and delivery-estimate work."
  },
  {
    "goal": "Improve site discovery",
    "fit": "OnBuy SEO plus attribute completeness and correct product pages."
  },
  {
    "goal": "Increase profitable sales",
    "fit": "Offer optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and Christmas."
  },
  {
    "goal": "Protect seller ratings",
    "fit": "Customer messages, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across UK marketplaces",
    "fit": "Multi-channel strategy across OnBuy, eBay and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "UK Marketplace Focus",
    "body": "OnBuy shoppers compare offers on shared product pages, and we build catalogue and pricing that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Verification",
    "body": "Approval sits with OnBuy; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "Barcode Discipline",
    "body": "Product data and matching treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, messages and returns monitored weekly, because trust gates the offer comparison."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black Friday and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Offer win rate, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after subscription, fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "OnBuy alongside eBay and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Northgate Audio",
    "sub": "OnBuy — headphones & audio",
    "img": "/images/uk-case-vac.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "Northgate offer rebuild",
    "challenge": "Good product matched to a thin product page, with a delivered price that lost to rival offers.",
    "services": "Catalogue, pricing and peak planning.",
    "strategy": "Re-match barcodes, rebuild specifications and imagery, then reprice to a margin floor ahead of Black Friday.",
    "result": "Offer win rate and peak sell-through up, with returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Offer win rate"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Hartfield Kitchen Co.",
    "sub": "OnBuy — cookware & home",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a gas hob in a bright kitchen",
    "gallery": "Hartfield seasonal range edit",
    "challenge": "Slow variants tying up cash and spring home-refresh demand missed because listings were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level repricing cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Meadowbrook Apparel",
    "sub": "OnBuy — fashion basics",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing packed inside an open cardboard box",
    "gallery": "Meadowbrook returns fix",
    "challenge": "Sales only on deal events, with size-related returns unplanned and hero lines out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Size guidance on listings, peak availability planning, and promotion timing matched to the retail calendar.",
    "result": "Steadier full-price sales and fewer avoidable returns through peak.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="onb-card-head">
      <span className="onb-tile onb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="onb-list-card">
      <div className="onb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OnBuySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero onb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-cart-shopping">OnBuy Seller Management</Pill>
              <h1>OnBuy Seller Management for UK Marketplace Sellers</h1>
              <p className="lead">OnBuy is a UK-founded online marketplace that sells no stock of its own, so sellers compete offer against offer on shared, barcode-matched product pages — with cashback pulling in price-conscious shoppers. That makes clean product data, a delivered price modelled after subscription and sales fees, and reliable dispatch the whole game. We set brands up for that comparison and run the account week to week.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row onb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OnBuy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="onb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-channel-store.webp"
                  alt="A smartphone, computer mouse and miniature shopping trolley on a teal background"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="onb-hero-stats">
                {heroStats.map((s) => (
                  <div className="onb-hero-stat" key={s.label}>
                    <span className="onb-hero-stat-icon">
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
      <section className="section onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OnBuy seller challenges we solve</h2>
            <p className="lead">OnBuy is a catalogue marketplace: shoppers land on a shared product page and choose between seller offers, so barcode accuracy, delivered price and dispatch speed decide the sale before brand storytelling gets a chance.</p>
          </div>
          <div className="onb-prob-grid">
            {problems.map((pr) => (
              <article className="onb-prob-card" key={pr.title}>
                <span className="onb-tile onb-tile-orange onb-tile-lg">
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
      <section className="section section-soft onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OnBuy services</h2>
            <p className="lead">Eight services for a UK marketplace that rewards clean product data and sharp offers. Verification, catalogue matching and margin after fees come first, because everything else sits on them.</p>
          </div>
          <div className="onb-services-grid">
            {services.map((sv) => (
              <article className="onb-service-card" key={sv.num}>
                <p className="onb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="onb-closing">Selling on other UK marketplaces too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work: offer pricing, stock accuracy and dispatch discipline, because a stale feed quietly hands the sale to the next seller on the page.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="onb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to OnBuy.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work starts with barcodes. Matching the right product page — or creating a clean new one where none exists — determines whether your offer is even in the comparison.</p>
          </div>
          <div className="onb-ops-grid">
            {catalogCards.map((c) => (
              <article className="onb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="onb-closing">Most stalled OnBuy accounts we audit have mismatched barcodes or duplicate product pages splitting their reviews. Fixing the match is usually the fastest win available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>OnBuy search &amp; organic visibility</h2>
            <p className="lead">OnBuy discovery runs through site search, category browsing and the offer comparison on each product page. Title terms get you found; the delivered price and service record get you chosen.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="onb-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>OnBuy advertising &amp; paid growth</h2>
            <p className="lead">Paid visibility on OnBuy centres on sponsored placements charged around the sale, plus cashback-led promotion. We test it by category against net margin, never as a blanket spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="onb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">On a shared product page your imagery competes inside someone else's listing, so content has to be complete, accurate and instantly comparable. Eight asset types, in the order they usually matter.</p>
          </div>
          <div className="onb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="onb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="onb-bullets-card">
            <div className="onb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="onb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section onb-page onb-navy">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the product page or checkout, so optimization means everything upstream — and on OnBuy, delivered price, delivery estimate and seller rating do much of the selling.</p>
          </div>
          <div className="onb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="onb-journey-item">
                <h4 className="onb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right onb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="onb-conv-grid">
            {conversionCards.map((c) => (
              <article className="onb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list onb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="onb-closing onb-closing-navy">Winning the offer comparison by pennies while losing money after fees is the classic OnBuy trap. Price to a margin floor, then compete on service.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Dispatch time, cancellation rate, ratings and dispute handling feed seller standing and buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">UK peak trading — Black Friday, Christmas, January sales, spring home and garden, back-to-school — concentrates demand, and cashback shoppers compare delivered prices hardest exactly then.</p>
          </div>
          <div className="onb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="onb-timeline-item">
                <h4 className="onb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right onb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="onb-ops-grid">
            {campaignCards.map((c) => (
              <article className="onb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="onb-closing">Peak is won on stock, feed accuracy and delivery promises kept, not last-minute price cuts that erase the margin you planned for.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OnBuy growth process</h2>
            <p className="lead">Six steps. Business verification, barcode catalogue quality and a margin model sit at the front, because offers cannot trade profitably until those three are right.</p>
          </div>
          <div className="onb-steps-grid">
            {steps.map((st) => (
              <article className="onb-step-card" key={st.num}>
                <p className="onb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="onb-closing">Boosting offers on mismatched product pages is the most common wasted spend on this platform. The catalogue match comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>OnBuy services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="onb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`onb-compare-row${i % 2 === 1 ? " onb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for OnBuy</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="onb-why-grid">
            {whyUs.map((w) => (
              <article className="onb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OnBuy results &amp; case studies</h2>
            <p className="lead">Three UK sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="onb-case-grid">
            {cases.map((c) => (
              <article className="onb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="onb-case-sub">{c.sub}</p>
                <Image className="onb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="onb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="onb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="onb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="onb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="onb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="onb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="onb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row onb-case-btns">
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
      <section className="section onb-page">
        <div className="container">
          <div className="onb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OnBuy FAQs</h2>
            <p className="lead">Eight questions that come up in most OnBuy conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section onb-page final-cta-blue onb-cta">
        <div className="container">
          <h2>Find out what your range could do on OnBuy</h2>
          <p className="lead">Book an OnBuy audit. We will review verification readiness, barcode catalogue quality, offer pricing against fees, imagery, dispatch and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row onb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OnBuy audit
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
