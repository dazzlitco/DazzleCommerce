import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Skroutz Seller Management Agency | Greece Marketplace Growth",
  description: "Skroutz seller management for brands and merchants in Greece: Greek product feeds, price-comparison positioning, marketplace operations, delivery, ratings and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/skroutz-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/skroutz-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Skroutz Seller Management Agency | Greece Marketplace Growth",
    description: "Skroutz seller management for brands and merchants in Greece: Greek product feeds, price-comparison positioning, marketplace operations, delivery, ratings and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skroutz Seller Management Agency | Greece Marketplace Growth",
    description: "Skroutz seller management for brands and merchants in Greece: Greek product feeds, price-comparison positioning, marketplace operations, delivery, ratings and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Skroutz a marketplace or a price-comparison site?",
    "a": "Both. Skroutz built its name on price comparison across Greek merchants and now also offers marketplace checkout on many products. Either way, your offer is compared side by side with other merchants on total price, delivery and ratings — that comparison is the shopfront."
  },
  {
    "q": "How do Skroutz fees work?",
    "a": "Costs depend on the model you trade under — marketplace commission, referral or click-based charges can apply by category and arrangement rather than one flat tariff. We model net margin per product on the actual terms, including delivery and returns, before committing range."
  },
  {
    "q": "What do we need for Greece specifically?",
    "a": "Plan for Greek-language listings and customer care, an EU or Greek VAT setup as applicable to your model, Greek consumer-law compliance on pricing and returns, and producer-responsibility registrations — packaging EPR, and WEEE/battery where your products require it. We map them before onboarding."
  },
  {
    "q": "What categories fit Skroutz best?",
    "a": "Electronics, appliances, home, beauty, fashion, sports and most comparison-shopped categories where shoppers check prices before buying. Unique or unbranded lines with no comparison page need a different discovery plan; we will say so early."
  },
  {
    "q": "Why are our products listed but not selling?",
    "a": "Usually feed and offer issues: products not matching comparison pages, incomplete attributes failing filters, stale stock or prices, delivery charges that lose on total price, or ratings below rival merchants. Visibility without a competitive offer rarely converts."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on whether you fulfil yourself or use an available Skroutz fulfilment option, but Greek shoppers compare delivery cost and speed in the offer table. We coordinate operations so the promise shown is the service delivered."
  },
  {
    "q": "Who owns the Skroutz account and feed?",
    "a": "You do, always. The merchant account, feed, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Skroutz alongside Greek retailers and Amazon?",
    "a": "Yes. One feed and stock pool can serve several channels, with pricing planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Greece",
    "label": "Market focus"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Comparison",
    "label": "Price-led model"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Greek",
    "label": "Listings & care"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Feed-led",
    "label": "Data quality wins"
  }
];

const heroChecks = [
  "Honest model first: Skroutz began as Greece’s price-comparison engine and now combines comparison with marketplace checkout — your offer sits beside every other merchant selling the same product",
  "Feed and catalogue written in Greek with exact model names, EANs and attributes, because matching and filtering decide whether you appear at all",
  "Pricing modelled after marketplace or referral costs, delivery and returns, so winning the comparison table is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Feed never matches",
    "body": "Missing EANs and inconsistent model names keeping products off comparison pages entirely."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing Greek labelling, EPR registration or consumer-law pricing detail stalling setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot find",
    "body": "Translated or keyword-stuffed titles instead of exact Greek product and model names."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the table",
    "body": "Thin or wrong-variant images losing the click before offers are even compared."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Headline-price trap",
    "body": "Cheapest product price, most expensive delivery — losing on total price every time."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Stale stock and prices",
    "body": "Feed updates lagging reality, cancelling orders and damaging ratings."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday and Christmas arriving with no stock, feed or pricing plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Wrong-variant and changed-mind returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Delivery and product questions answered late or in English only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero products out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No offer view",
    "body": "Never checking where the offer ranks on total price, delivery and ratings."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Bundles invisible",
    "body": "Accessories and bundles never structured so comparison shoppers can find them."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Skroutz Account Management",
    "body": "Onboarding, feed setup and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Feed & Catalog Management",
    "body": "Greek titles, EANs, attributes and categories completed so products match and filter correctly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Skroutz SEO & Discovery",
    "body": "Research for how Greek shoppers search products, models and deals.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Deal visibility and sponsored placements where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, Christmas, summer sales and back-to-school planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Clean product imagery and graphics that win the click into the comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Offer Optimization",
    "body": "Total-price position, delivery promise and ratings that win the offer table.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by product and offer rank, plus a route across Greek retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Greek shopper search behaviour",
      "Competitor offer and total-price analysis in your category",
      "Category, attribute and EAN requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Greek titles with brand, exact model and key specification clear",
      "Full dimensions, compatibility and variant detail",
      "Delivery cost, dispatch time and returns stated plainly",
      "Copy written for shoppers comparing merchant offers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — capacity, colour, size",
      "Category placement matched to Skroutz taxonomy",
      "Feed fields completed for matching and filtering",
      "Seasonal architecture, core lines versus deal heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Match-rate and sell-through tracking by product",
      "Returns-reason analysis feeding feed fixes",
      "End-of-line markdown and re-presentation cycle",
      "Continuous feed updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding, feed health and brand presentation",
    "Feed maintenance, price and stock accuracy included",
    "Offer-rank and competitor monitoring across Greek retail"
  ],
  [
    "Customer service coordination in Greek within response standards",
    "Operational monitoring — dispatch, delivery, returns and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal maintenance",
    "Performance reporting on sell-through, offer rank and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Greek shopper search behaviour",
    "Title optimization with exact model terms up front",
    "Attribute completeness, which feeds category filtering"
  ],
  [
    "Correct matching onto comparison product pages",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Total-price position against rival merchant offers",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Greek marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that lifts basket value without losing comparison"
  ],
  [
    "Campaign timing built around Black Friday, Christmas and summer sales",
    "Clean creative and Greek copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against delivery and returns costs",
    "Budget split across Skroutz and other Greek channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Feed status — unmatched, rejected or flagged products",
    "Dispatch, delivery and cancellation performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock, price-accuracy and sell-through monitoring",
    "Offer-rank monitoring against rival merchants"
  ],
  [
    "Labelling, EPR and product-data maintenance",
    "Greek peak and sales-period calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers arranged on wooden shelving",
    "title": "Electronics comparison range"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Skincare tubes, bottles and jars arranged on white shelves",
    "title": "Beauty range presentation"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails with patterned dresses inside a fashion store",
    "title": "Fashion & accessories"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/cs-kit-hero.webp",
    "alt": "Steel pans and utensils on a kitchen counter beneath storage jars",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and resistance bands laid out on a wooden surface",
    "title": "Sport & fitness"
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "Supplement bottles arranged in a row on a shelf",
    "title": "Health & wellbeing"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Merchant fulfilment"
  }
];

const creativeLists: string[][] = [
  [
    "Clean hero imagery on the exact variant sold",
    "Dimension and compatibility graphics that prevent returns",
    "What’s-in-the-box visuals for comparison shoppers",
    "Lifestyle context for home and beauty lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Black Friday and seasonal campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Compare offers",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Total price against rival merchant offers",
      "Range architecture, core lines beside deal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that wins the click into the table",
      "Exact model, variant and specification clarity",
      "Stock and price accuracy kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Greek customer care",
      "Delivery and returns promises kept",
      "Pricing and consumer terms explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Accessory and consumable replenishment",
      "Reliability that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Feed & compliance",
  "Offers live",
  "Season launch",
  "Black Friday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Greek Retail Calendar",
    "items": [
      "Black Friday, Christmas, summer sales and back-to-school planned ahead",
      "Ranges built around seasonal comparison demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by product, not blanket cuts",
      "Total-price monitoring against rival offers during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Feed and imagery refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Feed quality, match rate, offer competitiveness, delivery, ratings and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Greek keyword research, competitor offer analysis, plus a margin model with fees, delivery and EPR costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Greek retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix feed, matching and offer detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deals and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, feed health and offer rank monitored weekly, then scaling — more categories, or adjacent Greek channels."
  }
];

const fitRows = [
  {
    "goal": "Get listed and matched",
    "fit": "Onboarding readiness — Greek feed, EANs and compliance file."
  },
  {
    "goal": "Fix products that do not convert",
    "fit": "Feed management — titles, attributes, imagery and variants."
  },
  {
    "goal": "Improve comparison visibility",
    "fit": "Skroutz SEO plus matching, category placement and filters."
  },
  {
    "goal": "Win the offer table",
    "fit": "Total-price, delivery and ratings optimization, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, feed and deal planning for Black Friday and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "Greek customer care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-line stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand across Greece",
    "fit": "Multi-channel strategy across Skroutz and Greek retail on one feed plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Greek Comparison Focus",
    "body": "Skroutz shoppers compare total price, delivery and ratings, and we build offers that win that table."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Comparison means rivals sit beside you; we compete on total value, not headline tricks."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Feed Discipline",
    "body": "Product data treated as visibility work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because ratings gate the offer table."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black Friday, Christmas and summer sales planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Match rate, offer rank and returns reasons drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Skroutz alongside Greek retailers, with feed and pricing kept in harmony."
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
    "name": "Aegean Audio",
    "sub": "Skroutz — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and smartwatch",
    "gallery": "Aegean feed matching rebuild",
    "challenge": "Strong range, broken feed: missing EANs meant hero models never matched their comparison pages.",
    "services": "Feed rebuild, imagery and peak planning.",
    "strategy": "Rebuild the Greek feed with exact model names and attributes, then plan Black Friday stock a quarter out.",
    "result": "Matched visibility and peak sell-through up, with cancellations down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Match rate"
      },
      {
        "value": "Fewer",
        "label": "Cancellations"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Olive & Co",
    "sub": "Skroutz — beauty & personal care",
    "img": "/images/ecommerce-seo-verdant-skincare.webp",
    "alt": "Skincare oil and serum bottles beside green leaves on stone",
    "gallery": "Olive offer-position edit",
    "challenge": "Cheapest headline price, losing on delivery — and ratings below rival merchants.",
    "services": "Offer operations, campaigns and analytics.",
    "strategy": "Total-price restructuring, delivery promise fixes, and review care in Greek.",
    "result": "Offer rank and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Offer rank"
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
    "name": "Casa Hellas",
    "sub": "Skroutz — home & living",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and sculptural armchairs",
    "gallery": "Casa deal-event creative",
    "challenge": "Sales only on deal events, with hero lines unavailable in peak and variants mismatched.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Variant matching, peak availability planning, and promotion timing matched to the Greek calendar.",
    "result": "Steadier full-price sales and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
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
    <div className="skr-card-head">
      <span className="skr-tile skr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="skr-list-card">
      <div className="skr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SkroutzSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero skr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Skroutz Seller Management</Pill>
              <h1>Skroutz Seller Management for Brands Selling in Greece</h1>
              <p className="lead">Skroutz is Greece’s best-known shopping platform, built on price comparison and now combining comparison listings with marketplace checkout. That model changes everything: shoppers land on a product page, compare merchant offers on price, delivery and ratings, and buy from whoever looks safest and cheapest in total. Feed quality decides whether you are in that table; total price and trust decide whether you win it. We build Greek feeds and offers that do both.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row skr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Skroutz audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="skr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/artcat-hero.webp"
                  alt="A laptop showing marketplace product listings beside a coffee cup"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="skr-hero-stats">
                {heroStats.map((s) => (
                  <div className="skr-hero-stat" key={s.label}>
                    <span className="skr-hero-stat-icon">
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
      <section className="section skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Skroutz seller challenges we solve</h2>
            <p className="lead">Most stalled merchants have a feed, matching or total-price problem long before demand is the issue. A catalogue with wrong model names or stale stock simply never enters the comparison.</p>
          </div>
          <div className="skr-prob-grid">
            {problems.map((pr) => (
              <article className="skr-prob-card" key={pr.title}>
                <span className="skr-tile skr-tile-orange skr-tile-lg">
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
      <section className="section section-soft skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Skroutz services</h2>
            <p className="lead">Eight services covering the whole Greek operation. On Skroutz, feed accuracy, offer competitiveness and ratings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="skr-services-grid">
            {services.map((sv) => (
              <article className="skr-service-card" key={sv.num}>
                <p className="skr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="skr-closing">Selling in Greece elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Greek picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock and price accuracy, dispatch speed and Greek customer care are the things that most often hold a merchant back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="skr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Skroutz.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is feed work: exact titles, EANs, attributes and categories decide matching, filtering and which comparison pages you appear on.</p>
          </div>
          <div className="skr-ops-grid">
            {catalogCards.map((c) => (
              <article className="skr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="skr-closing">On the last few feeds we reviewed, a large share of products had missing EANs or model names that never matched a comparison page. Fixing matching is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Skroutz search &amp; organic visibility</h2>
            <p className="lead">Skroutz discovery is comparison discovery — product pages, category filters, price sorting and deal sections. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="skr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Skroutz advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Skroutz centre on offer competitiveness, deal visibility and sponsored placements where eligible. Total price position matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="skr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation still matters in a comparison table: the product image and title are what shoppers click before they compare offers. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="skr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="skr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="skr-bullets-card">
            <div className="skr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="skr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section skr-page skr-navy">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the comparison table, so optimization means everything around it — and on Skroutz, total price, delivery speed and ratings do much of the selling.</p>
          </div>
          <div className="skr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="skr-journey-item">
                <h4 className="skr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right skr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="skr-conv-grid">
            {conversionCards.map((c) => (
              <article className="skr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list skr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="skr-closing skr-closing-navy">A merchant that only wins on headline price quietly trains shoppers to ignore delivery and ratings. Winning on total price and trust is worth more than being cheapest by a cent.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and feed errors affect visibility and buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Greek retail calendar concentrates around Black Friday, Christmas, summer sales and back-to-school. Planning range, stock and pricing around them decides a large share of the year.</p>
          </div>
          <div className="skr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="skr-timeline-item">
                <h4 className="skr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right skr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="skr-ops-grid">
            {campaignCards.map((c) => (
              <article className="skr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="skr-closing">Peak moments are won on feed accuracy and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Skroutz growth process</h2>
            <p className="lead">Six steps. Feed quality, offer competitiveness and compliance sit at the front, because nothing else can start until products match and prices are live.</p>
          </div>
          <div className="skr-steps-grid">
            {steps.map((st) => (
              <article className="skr-step-card" key={st.num}>
                <p className="skr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="skr-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Skroutz services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most merchants need two of these, not eight.</p>
          </div>
          <div className="skr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`skr-compare-row${i % 2 === 1 ? " skr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Skroutz</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="skr-why-grid">
            {whyUs.map((w) => (
              <article className="skr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Skroutz results &amp; case studies</h2>
            <p className="lead">Three merchants selling in Greece with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="skr-case-grid">
            {cases.map((c) => (
              <article className="skr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="skr-case-sub">{c.sub}</p>
                <Image className="skr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="skr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="skr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="skr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="skr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="skr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="skr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="skr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row skr-case-btns">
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
      <section className="section skr-page">
        <div className="container">
          <div className="skr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Skroutz FAQs</h2>
            <p className="lead">Eight questions that come up in most Skroutz conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section skr-page final-cta-blue skr-cta">
        <div className="container">
          <h2>Find out what your brand could do on Skroutz</h2>
          <p className="lead">Book a Skroutz audit. We will review feed quality, matching, offer competitiveness, delivery, ratings and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row skr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Skroutz audit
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
