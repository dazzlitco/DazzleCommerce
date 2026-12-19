import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Swiggy Instamart Seller Management Agency | India Quick Commerce Growth",
  description: "Swiggy Instamart seller management for Indian brands: quick-commerce onboarding readiness, dark-store assortment, pack-size and pricing strategy, search visibility and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/swiggy-instamart-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/swiggy-instamart-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Swiggy Instamart Seller Management Agency | India Quick Commerce Growth",
    description: "Swiggy Instamart seller management for Indian brands: quick-commerce onboarding readiness, dark-store assortment, pack-size and pricing strategy, search visibility and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swiggy Instamart Seller Management Agency | India Quick Commerce Growth",
    description: "Swiggy Instamart seller management for Indian brands: quick-commerce onboarding readiness, dark-store assortment, pack-size and pricing strategy, search visibility and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand list on Instamart?",
    "a": "No. Assortment, city rollout and dark-store space are curated by Instamart around velocity and category fit. We build the commercial case and supply readiness, but acceptance and timing sit with them."
  },
  {
    "q": "How do Instamart fees and terms work?",
    "a": "There is no single rate card to quote honestly: margins, placement and promotional costs vary by category, city and agreement. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic percentages."
  },
  {
    "q": "What categories fit Instamart best?",
    "a": "Lines that match how Indian quick-commerce shoppers already use the platform — groceries, snacks, beverages, personal care, home care, baby and pet essentials among them — with a clear price and presentation story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin detail, weak imagery, or price and availability that lose against established sellers. Indian quick-commerce shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but standards are set by dark-store replenishment and minutes-level last-mile delivery. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What pack sizes work in quick commerce?",
    "a": "Trial, top-up and instant-need sizes usually outperform family packs, but it depends on category and city. We model pack architecture against basket behaviour before listing."
  },
  {
    "q": "Who owns the Instamart account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "What food compliance is needed?",
    "a": "FSSAI licensing and labelling, legal metrology declarations and shelf-life discipline are baseline for food categories. We map the file before onboarding starts."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "Minutes",
    "label": "Delivery promise"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Dark-store",
    "label": "Assortment planning"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Basket attach"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Steadier",
    "label": "In-stock rates"
  }
];

const heroChecks = [
  "Honest model first: assortment and city rollout are decided by Instamart — we build the case, pack architecture and supply plan, and they decide where you list",
  "Pack sizes and pricing built for instant baskets and dark-store shelves, not copied from general trade or a supermarket listing",
  "Margin modelled after trade margins, promotions, wastage and refunds, city by city, before volume is chased"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No dark-store case",
    "body": "Pitching Instamart like a supermarket buyer, with no city, velocity or pack-size logic."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Wrong pack sizes",
    "body": "Family packs on a minutes-delivery shelf where trial and top-up sizes move."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Out of stock at need",
    "body": "Hero SKUs missing in peak hours, training shoppers to pick a competitor."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Search terms missed",
    "body": "Titles without the pack, variant and need-state words shoppers type."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "FSSAI file gaps",
    "body": "Licence, labelling or metrology detail stalling food category onboarding."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Expiry & wastage",
    "body": "Short shelf life unmanaged across dark stores, eating margin quietly."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Offer dependence",
    "body": "Volume only on deep discounts because organic placement was never earned."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Festive season missed",
    "body": "Diwali and match evenings arriving with no stock, combos or placement plan."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Regional mismatch",
    "body": "One national assortment pushed into cities with different tastes and brands."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Refunds unpriced",
    "body": "Damage and quality refunds left out of the margin model."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Combos unbuilt",
    "body": "Adjacent essentials never bundled into the instant basket."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No velocity view",
    "body": "Slow SKUs holding dark-store shelf space that faster lines need."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Instamart Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live in India.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes and imagery completed to platform standard, in English with Hindi and regional search terms where they matter."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Instamart SEO & Discovery",
    "body": "Keyword and discovery research for how Indian quick-commerce shoppers actually search and browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Offer mechanics, combo packs and placement-led visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Festive season (diwali and regional festivals), ipl match evenings, month-start stock-up, monsoon and summer beverage season planned with stock, content and service ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that holds its own beside established brands and retail presentation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Presentation clarity and combos, multipacks and adjacent essentials attached to the instant basket to complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in India.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Indian quick-commerce shoppers search behaviour",
      "Competitor range and price analysis across groceries, snacks, beverages, personal care, home care, baby and pet essentials",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around product plus pack size, brand variants and need-state terms like breakfast or pooja essentials",
      "Full detail written in English with Hindi and regional search terms where they matter, not translated copy",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across India"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter and compare",
      "Category placement matched to platform architecture",
      "Imagery and content standards for side-by-side comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation for India",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across India"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — dark-store replenishment and minutes-level last-mile delivery",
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
    "Keyword research from Indian quick-commerce shoppers search behaviour",
    "Title optimization around product plus pack size, brand variants and need-state terms like breakfast or pooja essentials",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Discovery planning across app search, category aisles, home-screen placements and offer-led browsing",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in India",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offer mechanics, combo packs and placement-led visibility where eligible constructed by margin and stock position",
    "Sponsored or featured visibility where eligible, tested by category",
    "Offers that attach combos, multipacks and adjacent essentials attached to the instant basket"
  ],
  [
    "Campaign timing built around festive season (Diwali and regional festivals), IPL match evenings, month-start stock-up, monsoon and summer beverage season",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across Instamart and adjacent channels in India",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery and service performance tracking: dark-store replenishment and minutes-level last-mile delivery"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in India"
  ],
  [
    "Compliance maintenance: FSSAI licensing and labelling for food, legal metrology pack declarations, and category-specific safety rules",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-acquisition.webp",
    "alt": "Fresh produce and groceries ready for delivery",
    "title": "Fresh & grocery presentation"
  },
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "Fresh vegetables with water droplets",
    "title": "Freshness cues"
  },
  {
    "img": "/images/ind-ind-food.webp",
    "alt": "Indian food products arranged for online sale",
    "title": "Indian pantry range"
  },
  {
    "img": "/images/dub-ind-food.webp",
    "alt": "Packaged food products on display",
    "title": "Packaged essentials"
  },
  {
    "img": "/images/uk-ind-food.webp",
    "alt": "Groceries and fresh food in a kitchen setting",
    "title": "Everyday essentials"
  },
  {
    "img": "/images/aus-ind-food.webp",
    "alt": "Fresh food ingredients laid out on a table",
    "title": "Ingredient-led merchandising"
  },
  {
    "img": "/images/can-ind-food.webp",
    "alt": "A selection of food and beverage products",
    "title": "Beverage & snack edit"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A delivery rider handing over a grocery order",
    "title": "Minutes-level delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Detail and scale graphics that prevent returns",
    "What's-included and compatibility visuals",
    "Lifestyle context for groceries, snacks, beverages, personal care, home care, baby and pet essentials"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation in English with Hindi and regional search terms where they matter to platform standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & discovery",
  "Product page",
  "Availability & delivery",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in India",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Detail clarity in English with Hindi and regional search terms where they matter",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "In-stock reliability, honest pack sizes and freshness on perishables",
      "Delivery promises kept",
      "Returns explained before purchase: damaged, expired or wrong-item refunds and quality complaints"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Replenishment and combos, multipacks and adjacent essentials attached to the instant basket",
      "Quality that earns the second purchase"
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
    "title": "India Retail Calendar",
    "items": [
      "Festive season (diwali and regional festivals), ipl match evenings, month-start stock-up, monsoon and summer beverage season planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for India. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around festive season (Diwali and regional festivals), IPL match evenings, month-start stock-up, monsoon and summer beverage season, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to the festive season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in India."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for India."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — detail, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Instamart SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for the festive season."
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
    "goal": "Expand across India",
    "fit": "Multi-channel strategy across Instamart, Blinkit and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "India Focus",
    "body": "Indian quick-commerce shoppers compare on detail, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Assortment acceptance, city rollout and dark-store listing sit with instamart; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Catalogue and service in English with Hindi and regional search terms where they matter, written natively rather than translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Festive season (diwali and regional festivals), ipl match evenings, month-start stock-up, monsoon and summer beverage season planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Instamart alongside Blinkit and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Malabar Snack Co.",
    "sub": "Instamart — snacks & namkeen",
    "img": "/images/fdb-acquisition-2.webp",
    "alt": "Packaged snacks and fresh ingredients on a table",
    "gallery": "Pack-size architecture",
    "challenge": "Family packs listed nationally, moving slowly while trial sizes were never offered.",
    "services": "Assortment, pricing and promotions.",
    "strategy": "Rebuild pack architecture for instant baskets, prioritise high-velocity cities, and build match-evening combos.",
    "result": "Velocity and basket attach up, with wastage down on slow lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Velocity"
      },
      {
        "value": "Larger",
        "label": "Basket attach"
      },
      {
        "value": "Lower",
        "label": "Wastage"
      }
    ]
  },
  {
    "name": "Deccan Breakfast Foods",
    "sub": "Instamart — breakfast & pantry",
    "img": "/images/ind-case-nutriblend.webp",
    "alt": "Breakfast foods and pantry staples arranged together",
    "gallery": "Need-state search rebuild",
    "challenge": "Invisible in morning search because titles carried brand jargon, not breakfast need-state terms.",
    "services": "Catalogue, search and availability operations.",
    "strategy": "Rewrite titles around need states and pack sizes, and protect in-stock rates in morning peak hours.",
    "result": "Search visibility and repeat orders improved in launch cities.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Search visibility"
      },
      {
        "value": "More",
        "label": "Repeat orders"
      },
      {
        "value": "Steadier",
        "label": "In-stock rate"
      }
    ]
  },
  {
    "name": "Kaveri Personal Care",
    "sub": "Instamart — personal care",
    "img": "/images/case-nutriblend.webp",
    "alt": "Personal care and wellness products on a bright surface",
    "gallery": "Festive combo plan",
    "challenge": "Festive demand missed because gifting combos and stock were planned after the season started.",
    "services": "Campaigns, combos and analytics.",
    "strategy": "Festive combo architecture planned a quarter out, with placement timed to peak shopping windows.",
    "result": "Festive sell-through up without deeper discounting.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Festive sales"
      },
      {
        "value": "Steadier",
        "label": "Discount depth"
      },
      {
        "value": "More",
        "label": "Combo orders"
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
    <div className="swi-card-head">
      <span className="swi-tile swi-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="swi-list-card">
      <div className="swi-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SwiggyInstamartSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero swi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Swiggy Instamart Seller Management</Pill>
              <h1>Swiggy Instamart Seller Management for Quick Commerce Brands in India</h1>
              <p className="lead">Instamart, Swiggy's quick-commerce arm, sells groceries and everyday essentials in minutes from dark stores across Indian cities — and shelf space there is earned city by city, store by store. Brands win on availability, pack sizes built for instant baskets, and search visibility at the moment of need. We prepare brands for that model and run the assortment like a convenience shelf that restocks itself daily.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row swi-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Instamart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="swi-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fdb-hero.webp"
                  alt="Fresh groceries and packaged essentials arranged for quick delivery"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="swi-hero-stats">
                {heroStats.map((s) => (
                  <div className="swi-hero-stat" key={s.label}>
                    <span className="swi-hero-stat-icon">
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
      <section className="section swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Instamart seller challenges we solve</h2>
            <p className="lead">Instamart rewards brands that fit how Indian quick-commerce shoppers already shop and can service them at platform speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="swi-prob-grid">
            {problems.map((pr) => (
              <article className="swi-prob-card" key={pr.title}>
                <span className="swi-tile swi-tile-orange swi-tile-lg">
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
      <section className="section section-soft swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Instamart services</h2>
            <p className="lead">Eight services covering the whole operation in India. On Instamart, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="swi-services-grid">
            {services.map((sv) => (
              <article className="swi-service-card" key={sv.num}>
                <p className="swi-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="swi-closing">Selling in India elsewhere too? See <Link href="/blinkit-seller-management/">Blinkit</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="swi-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Instamart.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does — in English with Hindi and regional search terms where they matter.</p>
          </div>
          <div className="swi-ops-grid">
            {catalogCards.map((c) => (
              <article className="swi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="swi-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Instamart search &amp; organic visibility</h2>
            <p className="lead">Instamart discovery mixes app search, category aisles, home-screen placements and offer-led browsing. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="swi-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Instamart advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Instamart centre on offer mechanics, combo packs and placement-led visibility where eligible. Timing them to the local calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="swi-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in India comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="swi-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="swi-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="swi-bullets-card">
            <div className="swi-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="swi-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section swi-page swi-navy">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Instamart, detail clarity, price and availability do much of the selling.</p>
          </div>
          <div className="swi-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="swi-journey-item">
                <h4 className="swi-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right swi-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="swi-conv-grid">
            {conversionCards.map((c) => (
              <article className="swi-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list swi-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="swi-closing swi-closing-navy">A brand that only trades on promotions quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  swi-page">
        <div className="container">
          <div className="swi-head">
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
      <section className="section swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar in India concentrates around festive season (Diwali and regional festivals), IPL match evenings, month-start stock-up, monsoon and summer beverage season. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="swi-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="swi-timeline-item">
                <h4 className="swi-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right swi-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="swi-ops-grid">
            {campaignCards.map((c) => (
              <article className="swi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="swi-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating the festive season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Instamart growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="swi-steps-grid">
            {steps.map((st) => (
              <article className="swi-step-card" key={st.num}>
                <p className="swi-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="swi-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Instamart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="swi-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`swi-compare-row${i % 2 === 1 ? " swi-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Instamart</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="swi-why-grid">
            {whyUs.map((w) => (
              <article className="swi-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Instamart results &amp; case studies</h2>
            <p className="lead">Three brands in India with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="swi-case-grid">
            {cases.map((c) => (
              <article className="swi-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="swi-case-sub">{c.sub}</p>
                <Image className="swi-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="swi-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="swi-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="swi-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="swi-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="swi-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="swi-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="swi-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row swi-case-btns">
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
      <section className="section swi-page">
        <div className="container">
          <div className="swi-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Instamart FAQs</h2>
            <p className="lead">Eight questions that come up in most Instamart conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section swi-page final-cta-blue swi-cta">
        <div className="container">
          <h2>Find out what your brand could do on Instamart</h2>
          <p className="lead">Book an Instamart audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for India, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row swi-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Instamart audit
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
