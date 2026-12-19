import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ruten Seller Management Agency | Taiwan Marketplace & Auctions",
  description: "Ruten seller management for Taiwan: local entity and Traditional Chinese listings, auctions and fixed-price trading, convenience-store pickup, campaigns and honest market advice.",
  alternates: { canonical: "https://dazzlecommerce.com/ruten-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ruten-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ruten Seller Management Agency | Taiwan Marketplace & Auctions",
    description: "Ruten seller management for Taiwan: local entity and Traditional Chinese listings, auctions and fixed-price trading, convenience-store pickup, campaigns and honest market advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruten Seller Management Agency | Taiwan Marketplace & Auctions",
    description: "Ruten seller management for Taiwan: local entity and Traditional Chinese listings, auctions and fixed-price trading, convenience-store pickup, campaigns and honest market advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can an overseas brand sell on Ruten?",
    "a": "Not directly in any practical sense. Ruten is built for Taiwan: local registration and identity or business arrangements, local payments, Traditional Chinese service and domestic fulfilment. Without a Taiwanese entity or partner we will say so plainly and point you to a cross-border channel first."
  },
  {
    "q": "Is Ruten auctions or fixed price?",
    "a": "Both. Ruten grew up on auctions and C2C trading and now carries huge fixed-price and store volume alongside them. Auctions still suit collectibles, clearance and price discovery; most brand ranges trade fixed-price with campaign support."
  },
  {
    "q": "How do Ruten fees work?",
    "a": "Plan around transaction fees plus optional listing, store and advertising costs, payment and delivery. Rates and tools vary by category and seller type, so we model net margin per line on your actual setup rather than quote a flat tariff."
  },
  {
    "q": "Why does convenience-store pickup matter?",
    "a": "Taiwanese shoppers expect to collect parcels at a convenience store near home or work, often paying there too. Listings without the pickup and payment options shoppers trust quietly lose to identical lines that offer them."
  },
  {
    "q": "Do listings and service need Traditional Chinese?",
    "a": "Yes. Search, questions, disputes and reviews all happen in Traditional Chinese, and model-number accuracy matters in 3C and collectibles. Simplified characters or English-only listings signal a seller shoppers should not trust."
  },
  {
    "q": "What sells best on Ruten?",
    "a": "3C electronics and accessories, toys and collectibles, home and living, beauty, auto and hobby goods, plus a deep second-hand market. Condition grading and honest photos decide ratings in used and collectible categories."
  },
  {
    "q": "Who owns the Ruten store and ratings?",
    "a": "Your Taiwanese business does, always. The store, ratings and trading history sit with you. We operate as your partner with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Ruten alongside Shopee Taiwan and PChome?",
    "a": "Yes, on one catalogue and stock pool, with pricing planned so channels do not undercut each other. See our platforms page for the wider Taiwan picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "Auctions",
    "label": "Plus fixed price"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Taiwan",
    "label": "Local, Traditional Chinese"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Store pickup",
    "label": "Convenience-store habit"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Price-sharp",
    "label": "Bargain-led demand"
  }
];

const heroChecks = [
  "Honest model first: Ruten is Taiwan-local — local registration or a partner, Traditional Chinese listings and service, and local fulfilment decide whether you can trade at all",
  "Auction and fixed-price listings written for shoppers who compare model numbers, condition, ratings and pickup options in seconds",
  "Pricing modelled after transaction, listing and advertising fees, payment, delivery and returns, so Double 11 volume is also profit"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No local presence",
    "body": "Trying to trade without Taiwanese registration, payments or fulfilment."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Wrong Chinese, wrong terms",
    "body": "Simplified or translated titles shoppers neither search nor trust."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "Model numbers missing",
    "body": "3C listings without the exact model and spec buyers filter by."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock photos for used goods",
    "body": "Condition hidden until the parcel opens, and ratings paying for it."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "No store pickup",
    "body": "Courier-only delivery where shoppers expect convenience-store collection."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Auctions misused",
    "body": "Core range auctioned at a loss, clearance left at fixed price."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Fee-blind pricing",
    "body": "Transaction, advertising and delivery costs discovered after Double 11."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Double 11 unplanned",
    "body": "Taiwan's biggest sale arriving with no stock or campaign plan."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions unanswered",
    "body": "Traditional Chinese enquiries sitting while rivals reply in minutes."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak, dead variants still listed."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Aged stock never auctioned, bundled or marked down."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cases, cables and consumables never sold with the main line."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ruten Account Management",
    "body": "Taiwan seller registration readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed to Ruten standard, in Traditional Chinese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ruten SEO & Discovery",
    "body": "Keyword research for how Taiwanese marketplace shoppers actually search and browse inside Ruten.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Lunar New Year, Mother's Day, Double 11 and Double 12 planned with stock, content and capacity ready well ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in a Ruten grid.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Ruten, Shopee Taiwan, PChome and momo.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Taiwanese marketplace shoppers search behaviour, in Traditional Chinese",
      "Competitor range and price analysis across 3C electronics, collectibles, home and everyday goods",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Traditional Chinese titles with brand, model and specification shoppers search for",
      "Full specification, condition, warranty and compatibility detail on every listing",
      "Convenience-store pickup, courier options and returns explained before purchase",
      "Copy written for Taiwanese marketplace shoppers, not translated catalogue text"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or option",
      "Category placement matched to Ruten architecture",
      "Imagery and content standards for direct comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns and enquiry analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — Taiwan seller registration file, range and shop presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Taiwanese online retail"
  ],
  [
    "Customer service coordination in Traditional Chinese, within Ruten response standards",
    "Operational monitoring — convenience-store pickup, courier dispatch and returns",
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
    "Keyword research from Taiwanese marketplace shoppers search behaviour",
    "Title optimization with product and option terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings, reviews and repeat buyers as standing visibility inputs"
  ],
  [
    "Price position against comparable Taiwanese online retail ranges, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Ruten, Shopee Taiwan, PChome and momo"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches complementary lines"
  ],
  [
    "Campaign timing built around Lunar New Year, Mother's Day, Double 11 and Double 12",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against transaction and listing or advertising fees, payment and delivery costs",
    "Channel-level budget split across Ruten and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking — convenience-store pickup, courier dispatch and returns"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Taiwanese online retail competitors"
  ],
  [
    "Product compliance and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and audio devices displayed on light wooden shelves",
    "title": "3C and audio range"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing cameras and electronics in a busy store",
    "title": "Electronics retail imagery"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a grey sofa and garden windows",
    "title": "Home and living lines"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a boutique studio",
    "title": "Fashion range presentation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jar and jade roller laid out flat",
    "title": "Beauty presentation"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "A product photography studio with softbox lights and plants",
    "title": "Listing photography setup"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Handmade rings displayed on stands in a jewellery studio",
    "title": "Collectible and jewellery lines"
  },
  {
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "A warm kitchen with copper pans, ceramics and plants",
    "title": "Kitchen and home goods"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that shows scale and material, not just a packshot",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and option visuals",
    "Lifestyle context shoppers can picture at home"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign creative prepared ahead of peak",
    "Shop presentation maintained to Ruten standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Price search",
  "Rating check",
  "Store pickup",
  "Repeat bargain"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Taiwanese online retail ranges, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, material and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Convenience-store pickup, courier options and returns explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Collectibles and hobby ranges buyers check weekly",
      "Consumables and accessories that repeat",
      "Seller ratings that bring bargain hunters back"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Double 11 peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Taiwan Retail Calendar",
    "items": [
      "Lunar New Year, Mother's Day, Double 11 and Double 12 planned well ahead, not the week before",
      "Ranges built around seasonal demand in this market",
      "Stock and delivery capacity planned against peak demand"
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
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after transaction and listing or advertising fees, payment and delivery costs",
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
    "body": "Taiwan entity and registration readiness, catalogue quality, pricing, condition grading and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Taiwanese online retail keyword research, competitor range analysis, plus a margin model with transaction and listing or advertising fees, payment and delivery costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Lunar New Year, Mother's Day, Double 11 and Double 12, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into real demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or Ruten, Shopee Taiwan, PChome and momo."
  }
];

const fitRows = [
  {
    "goal": "Register and launch in Taiwan",
    "fit": "Local readiness — entity or partner, registration, payments and a launch catalogue."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve in-platform discovery",
    "fit": "Ruten SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Lunar New Year, Mother's Day, Double 11 and Double 12."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand beyond one channel",
    "fit": "Multi-channel strategy across Ruten, Shopee Taiwan, PChome and momo on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Taiwan-Local Focus",
    "body": "Registration, payments, pickup and Traditional Chinese handled as the entry ticket they are."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "No local presence, no Ruten — we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Auction and Fixed Price",
    "body": "Each format used for what it is good at, not habit."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Condition honesty, dispatch and replies monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Taiwan Calendar",
    "body": "Lunar New Year, Mother's Day, Double 11 and Double 12 planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after fees, advertising, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Ruten alongside Shopee Taiwan, PChome and momo on one catalogue plan."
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
    "name": "Taipei 3C Outlet",
    "sub": "Ruten — electronics & accessories",
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves stocked with labelled packaged goods in neat rows",
    "gallery": "3C catalogue rebuild",
    "challenge": "Model numbers missing, courier-only delivery and accessories never attached.",
    "services": "Catalogue, fulfilment and merchandising.",
    "strategy": "Exact model and spec titles in Traditional Chinese, convenience-store pickup, and accessory bundles.",
    "result": "Conversion and basket size up on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Formosa Collectibles",
    "sub": "Ruten — toys & collectibles",
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace in a lit glass display case",
    "gallery": "Collectibles condition grading",
    "challenge": "Stock photos for used pieces, vague condition and disputes every week.",
    "services": "Grading, imagery and auctions.",
    "strategy": "Real photos, honest condition grades, and auctions for rare pieces instead of guessed prices.",
    "result": "Fewer disputes and better prices on rare stock.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Higher",
        "label": "Rare-piece prices"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Kaohsiung Living",
    "sub": "Ruten — home & everyday goods",
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "An illustrator drawing on a tablet at a book-lined desk",
    "gallery": "Seasonal campaign creative",
    "challenge": "Double 11 treated as a normal week, with aged stock piling up behind it.",
    "services": "Campaigns, stock and analytics.",
    "strategy": "Peak stock and offer planning, then auctions and bundles to clear aged lines.",
    "result": "Steadier full-price sales and a cleaner warehouse.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Peak sell-through"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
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
    <div className="rut-card-head">
      <span className="rut-tile rut-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rut-list-card">
      <div className="rut-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RutenSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rut-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ruten Seller Management</Pill>
              <h1>Ruten Seller Management for Brands Selling in Taiwan</h1>
              <p className="lead">Ruten is Taiwan's homegrown marketplace giant: decades of auctions and fixed-price trading across 3C electronics, collectibles, toys, home goods and everyday bargains, all in Traditional Chinese and built around local payment and convenience-store pickup habits. The honest constraint is that it is a local platform — Taiwanese registration, language and fulfilment are the price of entry. For brands with that presence, we run Ruten like the high-volume, price-sharp channel it is.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rut-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ruten audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rut-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="A crowded night market street lined with lit stalls at night"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rut-hero-stats">
                {heroStats.map((s) => (
                  <div className="rut-hero-stat" key={s.label}>
                    <span className="rut-hero-stat-icon">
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
      <section className="section rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ruten seller challenges we solve</h2>
            <p className="lead">Ruten rewards local, price-sharp sellers shoppers can trust. Most stalled stores have a registration, language or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="rut-prob-grid">
            {problems.map((pr) => (
              <article className="rut-prob-card" key={pr.title}>
                <span className="rut-tile rut-tile-orange rut-tile-lg">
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
      <section className="section section-soft rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ruten services</h2>
            <p className="lead">Eight services covering the whole Taiwan operation. Local presence, catalogue accuracy and pickup options gate everything else, so that is where the work starts.</p>
          </div>
          <div className="rut-services-grid">
            {services.map((sv) => (
              <article className="rut-service-card" key={sv.num}>
                <p className="rut-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rut-closing">Selling elsewhere in Taiwan too? See <Link href="/platforms/">all platforms we support</Link> for the wider Taiwan picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch speed and answering questions in Traditional Chinese are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rut-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ruten.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unforgiving here, because shoppers compare model numbers, condition and ratings across near-identical listings.</p>
          </div>
          <div className="rut-ops-grid">
            {catalogCards.map((c) => (
              <article className="rut-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rut-closing">On the last few Taiwan stores we took on, most listings lacked exact models or store pickup. Fixing that is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ruten search &amp; organic visibility</h2>
            <p className="lead">Ruten discovery mixes search, category browsing, auctions and campaign traffic. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rut-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ruten advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Ruten centre on listing visibility, store advertising and sale events. Timing them to Double 11 and Double 12 matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rut-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation decides which identical line wins. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="rut-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rut-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rut-bullets-card">
            <div className="rut-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rut-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rut-page rut-navy">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Ruten, price, ratings and pickup do much of the selling.</p>
          </div>
          <div className="rut-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rut-journey-item">
                <h4 className="rut-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rut-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rut-conv-grid">
            {conversionCards.map((c) => (
              <article className="rut-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rut-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rut-closing rut-closing-navy">A store that only trades on sale days quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch and dispute outcomes affect buyer trust and store standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Taiwan retail calendar concentrates around Lunar New Year, Mother's Day, Double 11 and Double 12. Planning stock around them decides a large share of the year.</p>
          </div>
          <div className="rut-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rut-timeline-item">
                <h4 className="rut-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rut-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rut-ops-grid">
            {campaignCards.map((c) => (
              <article className="rut-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rut-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Double 11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ruten growth process</h2>
            <p className="lead">Six steps. Local registration and catalogue accuracy sit at the front, because nothing else can start until you can legally and practically trade.</p>
          </div>
          <div className="rut-steps-grid">
            {steps.map((st) => (
              <article className="rut-step-card" key={st.num}>
                <p className="rut-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rut-closing">Advertising a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ruten services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="rut-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rut-compare-row${i % 2 === 1 ? " rut-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ruten</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="rut-why-grid">
            {whyUs.map((w) => (
              <article className="rut-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ruten results &amp; case studies</h2>
            <p className="lead">Three Taiwan stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="rut-case-grid">
            {cases.map((c) => (
              <article className="rut-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rut-case-sub">{c.sub}</p>
                <Image className="rut-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rut-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rut-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rut-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rut-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rut-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rut-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rut-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rut-case-btns">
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
      <section className="section rut-page">
        <div className="container">
          <div className="rut-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ruten FAQs</h2>
            <p className="lead">Eight questions that come up in most Ruten conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rut-page final-cta-blue rut-cta">
        <div className="container">
          <h2>Find out what your brand could do on Ruten</h2>
          <p className="lead">Book a Ruten audit. We will review local readiness, catalogue accuracy, pricing, condition grading and fulfilment, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row rut-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ruten audit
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
