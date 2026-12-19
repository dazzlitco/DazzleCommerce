import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mudah Seller Management Agency | Malaysia Marketplace & Classifieds Growth",
  description: "Mudah seller management for Malaysian businesses: listing quality, search visibility, category strategy across cars, property, electronics and jobs, and lead handling that converts.",
  alternates: { canonical: "https://dazzlecommerce.com/mudah-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mudah-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mudah Seller Management Agency | Malaysia Marketplace & Classifieds Growth",
    description: "Mudah seller management for Malaysian businesses: listing quality, search visibility, category strategy across cars, property, electronics and jobs, and lead handling that converts.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mudah Seller Management Agency | Malaysia Marketplace & Classifieds Growth",
    description: "Mudah seller management for Malaysian businesses: listing quality, search visibility, category strategy across cars, property, electronics and jobs, and lead handling that converts.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Mudah a marketplace or classifieds?",
    "a": "Primarily classifieds-led: buyers enquire, negotiate and arrange collection or delivery with the seller. We optimise for enquiry quality and closed sales, not just listing views."
  },
  {
    "q": "How do Mudah fees and terms work?",
    "a": "There is no single rate card to quote honestly: listing, featured-placement and category costs vary by vertical and package. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic percentages."
  },
  {
    "q": "What categories fit Mudah best?",
    "a": "Lines that match how Malaysian buyers already use the platform — cars, property, electronics, phones, furniture, fashion, jobs and services among them — with a clear price and presentation story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin detail, weak imagery, or price and availability that lose against established sellers. Malaysian buyers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but standards are set by buyer collection, local delivery arrangements and enquiry-to-sale handling. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "Which categories fit Mudah best?",
    "a": "Cars, property, electronics, furniture, jobs and services are core strengths. If your category does not fit how Malaysians use Mudah, we will say so before you spend."
  },
  {
    "q": "Who owns the Mudah account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Should listings be in Bahasa Malaysia or English?",
    "a": "Both, matched to category behaviour. Many buyers search in Bahasa Malaysia, others in English; titles and descriptions should cover the terms each group uses."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Searchable",
    "label": "Listing quality"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Faster",
    "label": "Enquiry response"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "Location targeting"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Seller trust"
  }
];

const heroChecks = [
  "Honest model first: Mudah is a classifieds-led marketplace — we optimise listings, placements and lead handling, and sales close through enquiry and negotiation",
  "Listings written the way Malaysians search, in Bahasa Malaysia and English, with location and condition stated plainly",
  "Placement spend judged on enquiry quality and closed sales, not views and vanity clicks"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Listings nobody finds",
    "body": "Titles missing brand, model and location terms buyers actually search."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Photos that hide condition",
    "body": "Dark, cropped or stock photos that kill trust in a used-goods marketplace."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Wrong category or location",
    "body": "Listings filed where the right buyers never browse."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Slow replies",
    "body": "Enquiries answered hours later, after the buyer has messaged three competitors."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price without context",
    "body": "No condition, warranty or negotiability signal, so buyers scroll past."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Duplicate listings",
    "body": "The same item posted repeatedly, hurting account standing and search."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Scam-adjacent signals",
    "body": "Vague descriptions and off-platform payment asks that make buyers wary."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Peak moments missed",
    "body": "Hari Raya and year-end demand arriving with stale listings and no placement plan."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No lead tracking",
    "body": "Enquiries untracked, so nobody knows which listings actually sell."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stale inventory",
    "body": "Sold items left live, wasting buyer time and seller ratings."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Language mismatch",
    "body": "English-only listings in categories that search in Bahasa Malaysia."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Featured spend wasted",
    "body": "Paid placements on weak listings that were never going to convert."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Mudah Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live in Malaysia.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes and imagery completed to platform standard, in Bahasa Malaysia and English, matched to how each category searches."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Mudah SEO & Discovery",
    "body": "Keyword and discovery research for how Malaysian buyers actually search and browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Featured and bumped placements where eligible, priced against enquiry quality, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Hari raya, chinese new year, year-end sales, school holidays and salary-week buying planned with stock, content and service ready."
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
    "body": "Presentation clarity and related items, accessories and services offered to the same buyer to complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in Malaysia.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Malaysian buyers search behaviour",
      "Competitor range and price analysis across cars, property, electronics, phones, furniture, fashion, jobs and services",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around brand, model, location and condition terms in Bahasa Malaysia and English",
      "Full detail written in Bahasa Malaysia and English, matched to how each category searches, not translated copy",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across Malaysia"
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
    "Account management — onboarding file, range and brand presentation for Malaysia",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Malaysia"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — buyer collection, local delivery arrangements and enquiry-to-sale handling",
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
    "Keyword research from Malaysian buyers search behaviour",
    "Title optimization around brand, model, location and condition terms in Bahasa Malaysia and English",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Discovery planning across search, category browsing, location filters and featured placements",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Malaysia",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Featured and bumped placements where eligible, priced against enquiry quality constructed by margin and stock position",
    "Sponsored or featured visibility where eligible, tested by category",
    "Offers that attach related items, accessories and services offered to the same buyer"
  ],
  [
    "Campaign timing built around Hari Raya, Chinese New Year, year-end sales, school holidays and salary-week buying",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across Mudah and adjacent channels in Malaysia",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery and service performance tracking: buyer collection, local delivery arrangements and enquiry-to-sale handling"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in Malaysia"
  ],
  [
    "Compliance maintenance: category rules, honest condition grading, and Malaysian consumer and advertising requirements",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-auto.webp",
    "alt": "A car presented for sale in bright light",
    "title": "Cars & motoring listings"
  },
  {
    "img": "/images/dub-ind-auto.webp",
    "alt": "Automotive products and vehicle accessories",
    "title": "Auto category edit"
  },
  {
    "img": "/images/ind-ind-auto.webp",
    "alt": "A vehicle interior and driving accessories",
    "title": "Vehicle detail photography"
  },
  {
    "img": "/images/can-ind-auto.webp",
    "alt": "Car accessories arranged for an online listing",
    "title": "Accessories & parts"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Furniture & home listings"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Property & home imagery"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Lifestyle products styled for a Southeast Asian marketplace",
    "title": "Lifestyle category edit"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Seller operations"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Detail and scale graphics that prevent returns",
    "What's-included and compatibility visuals",
    "Lifestyle context for cars, property, electronics, phones, furniture, fashion, jobs and services"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation in Bahasa Malaysia and English, matched to how each category searches to platform standard",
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
      "Price against comparable ranges in Malaysia",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Detail clarity in Bahasa Malaysia and English, matched to how each category searches",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Verified seller signals, honest condition photos and fast, polite replies",
      "Delivery promises kept",
      "Returns explained before purchase: misdescribed-item disputes and no-show buyers"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Replenishment and related items, accessories and services offered to the same buyer",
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
    "title": "Malaysia Retail Calendar",
    "items": [
      "Hari raya, chinese new year, year-end sales, school holidays and salary-week buying planned ahead",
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Malaysia. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Hari Raya, Chinese New Year, year-end sales, school holidays and salary-week buying, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to Hari Raya, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in Malaysia."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for Malaysia."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — detail, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Mudah SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Hari Raya."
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
    "goal": "Expand across Malaysia",
    "fit": "Multi-channel strategy across Mudah, Carousell and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Malaysia Focus",
    "body": "Malaysian buyers compare on detail, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Account standing, category rules and listing approval sit with mudah; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Catalogue and service in Bahasa Malaysia and English, matched to how each category searches, written natively rather than translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Hari raya, chinese new year, year-end sales, school holidays and salary-week buying planned well ahead rather than reactively."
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
    "body": "Mudah alongside Carousell and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Klang Valley Motors",
    "sub": "Mudah — used cars",
    "img": "/images/uk-case-vac.webp",
    "alt": "A clean vehicle prepared for a sales listing",
    "gallery": "Listing photo standard",
    "challenge": "Good stock, weak listings: dark photos, no service-history detail and slow replies losing buyers to rival dealers.",
    "services": "Listing quality, placements and lead handling.",
    "strategy": "Photo and description standard per car, location-led titles, and same-hour enquiry response.",
    "result": "Enquiry quality and test-drive bookings up on the same stock.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Enquiry quality"
      },
      {
        "value": "More",
        "label": "Test drives"
      },
      {
        "value": "Faster",
        "label": "Response time"
      }
    ]
  },
  {
    "name": "Penang Home Living",
    "sub": "Mudah — furniture & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Condition-grading rebuild",
    "challenge": "Returns of trust: buyers arriving to find condition worse than photos suggested.",
    "services": "Catalogue, condition grading and pricing.",
    "strategy": "Honest condition grades, dimension-led titles and delivery options stated up front.",
    "result": "Fewer disputes and faster sell-through on large items.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Steadier",
        "label": "Seller ratings"
      }
    ]
  },
  {
    "name": "Johor Gadget Exchange",
    "sub": "Mudah — phones & electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Model-led search titles",
    "challenge": "Phones listed under generic titles that model-searching buyers never saw.",
    "services": "Search, placements and analytics.",
    "strategy": "Model, storage and condition in every title, with featured spend only on proven listings.",
    "result": "Search visibility up and placement cost per sale down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Visibility"
      },
      {
        "value": "Lower",
        "label": "Cost per sale"
      },
      {
        "value": "More",
        "label": "Closed sales"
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
    <div className="mud-card-head">
      <span className="mud-tile mud-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mud-list-card">
      <div className="mud-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MudahSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mud-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Mudah Seller Management</Pill>
              <h1>Mudah Seller Management for Businesses Selling in Malaysia</h1>
              <p className="lead">Mudah.my is Malaysia's homegrown classifieds and marketplace platform, where shoppers hunt everything from cars and property to phones, furniture and jobs — and where listing quality, photos and response speed decide who gets the enquiry. It rewards sellers who treat it as a lead channel with retail discipline, not a noticeboard. We run Mudah listings that way: searchable, credible and answered fast, in the language the buyer wrote in.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mud-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mudah audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mud-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-sea-walkway.webp"
                  alt="A lively Southeast Asian market walkway with shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mud-hero-stats">
                {heroStats.map((s) => (
                  <div className="mud-hero-stat" key={s.label}>
                    <span className="mud-hero-stat-icon">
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
      <section className="section mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mudah seller challenges we solve</h2>
            <p className="lead">Mudah rewards brands that fit how Malaysian buyers already shop and can service them at platform speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="mud-prob-grid">
            {problems.map((pr) => (
              <article className="mud-prob-card" key={pr.title}>
                <span className="mud-tile mud-tile-orange mud-tile-lg">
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
      <section className="section section-soft mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mudah services</h2>
            <p className="lead">Eight services covering the whole operation in Malaysia. On Mudah, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mud-services-grid">
            {services.map((sv) => (
              <article className="mud-service-card" key={sv.num}>
                <p className="mud-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mud-closing">Selling in Malaysia elsewhere too? See <Link href="/carousell-seller-management/">Carousell</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mud-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mudah.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does — in Bahasa Malaysia and English, matched to how each category searches.</p>
          </div>
          <div className="mud-ops-grid">
            {catalogCards.map((c) => (
              <article className="mud-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mud-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mudah search &amp; organic visibility</h2>
            <p className="lead">Mudah discovery mixes search, category browsing, location filters and featured placements. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mud-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mudah advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Mudah centre on featured and bumped placements where eligible, priced against enquiry quality. Timing them to the local calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mud-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Malaysia comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mud-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mud-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mud-bullets-card">
            <div className="mud-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mud-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mud-page mud-navy">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Mudah, detail clarity, price and availability do much of the selling.</p>
          </div>
          <div className="mud-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mud-journey-item">
                <h4 className="mud-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mud-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mud-conv-grid">
            {conversionCards.map((c) => (
              <article className="mud-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mud-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mud-closing mud-closing-navy">A brand that only trades on promotions quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mud-page">
        <div className="container">
          <div className="mud-head">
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
      <section className="section mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar in Malaysia concentrates around Hari Raya, Chinese New Year, year-end sales, school holidays and salary-week buying. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="mud-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mud-timeline-item">
                <h4 className="mud-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mud-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mud-ops-grid">
            {campaignCards.map((c) => (
              <article className="mud-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mud-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Hari Raya as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mudah growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="mud-steps-grid">
            {steps.map((st) => (
              <article className="mud-step-card" key={st.num}>
                <p className="mud-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mud-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mudah services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mud-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mud-compare-row${i % 2 === 1 ? " mud-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mudah</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mud-why-grid">
            {whyUs.map((w) => (
              <article className="mud-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mudah results &amp; case studies</h2>
            <p className="lead">Three brands in Malaysia with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mud-case-grid">
            {cases.map((c) => (
              <article className="mud-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mud-case-sub">{c.sub}</p>
                <Image className="mud-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mud-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mud-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mud-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mud-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mud-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mud-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mud-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mud-case-btns">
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
      <section className="section mud-page">
        <div className="container">
          <div className="mud-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mudah FAQs</h2>
            <p className="lead">Eight questions that come up in most Mudah conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mud-page final-cta-blue mud-cta">
        <div className="container">
          <h2>Find out what your brand could do on Mudah</h2>
          <p className="lead">Book a Mudah audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Malaysia, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mud-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mudah audit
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
