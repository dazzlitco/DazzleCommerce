import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Satu.kz Seller Management Agency | Kazakhstan Marketplace Growth",
  description: "Satu.kz seller management for brands in Kazakhstan: Kazakh and Russian listings, B2B and B2C catalogue, local entity and tax readiness, logistics across a vast country, and a clear-eyed view of Kaspi competition.",
  alternates: { canonical: "https://dazzlecommerce.com/satu-kz-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/satu-kz-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Satu.kz Seller Management Agency | Kazakhstan Marketplace Growth",
    description: "Satu.kz seller management for brands in Kazakhstan: Kazakh and Russian listings, B2B and B2C catalogue, local entity and tax readiness, logistics across a vast country, and a clear-eyed view of Kaspi competition.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satu.kz Seller Management Agency | Kazakhstan Marketplace Growth",
    description: "Satu.kz seller management for brands in Kazakhstan: Kazakh and Russian listings, B2B and B2C catalogue, local entity and tax readiness, logistics across a vast country, and a clear-eyed view of Kaspi competition.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on Satu.kz directly?",
    "a": "In practice you need a workable local setup — a Kazakh entity or a local partner/importer, tenge pricing, local payment and returns handling, and tax and customs compliance for imported goods. We map the route before building anything, and we cannot guarantee account acceptance or category access, which sit with the platform."
  },
  {
    "q": "How do Satu.kz fees work?",
    "a": "Costs typically combine a subscription or placement model with category-dependent charges and any paid promotion you choose, and they change over time. Rather than quote generic rates, we model net margin per product on the current terms for your category, including delivery across regions and returns."
  },
  {
    "q": "Should we choose Satu.kz or Kaspi?",
    "a": "Often both, with different jobs. Kaspi is the dominant consumer ecosystem for payments and instalments; Satu.kz offers broad horizontal catalogue reach including business and long-tail demand. We will tell you where your range fits each channel rather than selling you both by default."
  },
  {
    "q": "Do listings need Kazakh and Russian versions?",
    "a": "Both matter. Kazakh is the state language and growing in commerce, while Russian remains widely used in search and business. We write for both audiences rather than picking one and hoping."
  },
  {
    "q": "How does delivery work across Kazakhstan?",
    "a": "Distances are the story: Almaty and Astana are not the whole country, and delivery times and costs vary sharply by region. We set promises region by region and monitor carrier performance instead of quoting capital-city times nationwide."
  },
  {
    "q": "Why are our products listed but not selling?",
    "a": "Usually discoverability and trust: titles missing Kazakh and Russian search terms, thin attributes, no delivery or payment clarity, or prices that ignore local competitors — including Kaspi."
  },
  {
    "q": "Who owns the Satu.kz account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business or your local entity. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Satu.kz alongside Kaspi and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several Kazakh channels, with pricing and promotions planned so channels do not undercut each other. See our Kaspi page for the other half of the picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "Kazakh + Russian",
    "label": "Listings & search"
  },
  {
    "icon": "fa-solid fa-industry",
    "value": "B2B + B2C",
    "label": "Two buying motions"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Nationwide",
    "label": "Regional delivery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Catalogue sell-through"
  }
];

const heroChecks = [
  "Kazakh and Russian listings written for how buyers in Kazakhstan actually search, not translated from an English master file",
  "A clear-eyed channel role beside Kaspi: where Satu.kz wins for your range — breadth, B2B demand, long-tail catalogue — and where it does not",
  "Local entity, tax, import and delivery questions mapped before launch, with promises set by region rather than copied from Almaty"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No local entity plan",
    "body": "Launching before deciding who imports, invoices, pays tax and handles returns in Kazakhstan."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One-language listings",
    "body": "Kazakh-only or Russian-only content missing a large share of search demand."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "No Kaspi comparison",
    "body": "Pricing and presentation set without checking what buyers see on the dominant ecosystem."
  },
  {
    "icon": "fa-solid fa-industry",
    "title": "B2B buyers ignored",
    "body": "No quantity pricing, specifications or invoice readiness for business demand."
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "title": "Capital-city delivery promises",
    "body": "Almaty delivery times promised nationwide across a very large country."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in catalogue search",
    "body": "Thin attributes and generic titles buried under complete competitor listings."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without local costs",
    "body": "Tenge prices converted from a foreign list, ignoring fees, delivery and returns."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Supplier packshots with no scale or specification context to build trust."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock that is not really there",
    "body": "Listings live for products that cannot be replenished on the stated terms."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow buyer responses",
    "body": "Questions answered late, denting ratings and conversion."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal peaks missed",
    "body": "Nauryz, back-to-school, heating season and New Year arriving with no plan."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow lines never repriced or re-presented while cash sits in the wrong stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Satu.kz Account Management",
    "body": "Store setup, category placement and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Kazakh and Russian titles, attributes and specifications for B2B and B2C buyers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Satu.kz SEO & Discovery",
    "body": "Keyword research in Kazakh and Russian for how buyers search products and specs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Paid placement and promotion mechanics where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-building",
    "title": "B2B Sales Readiness",
    "body": "Quantity offers, specification sheets and invoice-ready processes for business buyers."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that builds trust with buyers who cannot inspect the product.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, payment options and bundles that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and region, plus a route across Kazakh channels including Kaspi.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Kazakh and Russian search behaviour",
      "Competitor range and tenge price analysis, Kaspi included",
      "Category, attribute and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, brand and key specification clear in both languages",
      "Full specifications, compatibility and quantity options for B2B",
      "Delivery, payment and returns terms stated plainly by region",
      "Copy written for buyers comparing across Kazakh marketplaces"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way buyers filter — size, capacity, compatibility",
      "Category placement matched to how Satu.kz organises its catalogue",
      "Separate presentation paths for retail and wholesale offers",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and region",
      "Returns-reason analysis feeding listing fixes",
      "Slow line repricing and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — store setup, categories and brand presentation",
    "Catalogue maintenance in Kazakh and Russian, seasonal refreshes included",
    "Pricing and competitor monitoring across Kazakh marketplaces"
  ],
  [
    "Buyer service coordination within response standards",
    "Operational monitoring — dispatch, carrier performance and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and paid-placement maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Kazakh and Russian search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds catalogue filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges, Kaspi included",
    "Seasonal content refreshed ahead of peak demand",
    "Competitor tracking across Kazakh marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Paid placement tested by category against net margin",
    "Promotion and discount construction by margin and stock position",
    "Bundle and quantity pricing for business buyers"
  ],
  [
    "Campaign timing built around Kazakh seasonal demand",
    "Kazakh and Russian creative and copy for every campaign",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against delivery and returns costs",
    "Budget split across Satu.kz, Kaspi and your own store",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across local marketplace competitors"
  ],
  [
    "Documentation, labelling and product-data maintenance",
    "Campaign and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic working under the open bonnet of a car",
    "title": "Auto parts & service"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room with a grey sofa and garden views",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "Health and supplement bottles arranged on a shelf",
    "title": "Health & personal care"
  },
  {
    "img": "/images/ind-channel-market.webp",
    "alt": "Warehouse shelving stacked with boxed stock",
    "title": "Wholesale catalogue depth"
  },
  {
    "img": "/images/ind-cross-van.webp",
    "alt": "A delivery van loaded with parcels, rear doors open",
    "title": "Regional delivery"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, mouse, stylus and keyboard on a desk",
    "title": "Electronics specification"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers arranged on slatted wooden shelving",
    "title": "Tech category edit"
  },
  {
    "img": "/images/b2b-acquisition.webp",
    "alt": "Business colleagues discussing documents around a table",
    "title": "B2B buyer conversations"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that shows the product clearly, not just packshots",
    "Specification and scale graphics that prevent returns",
    "Quantity, packaging and pallet information for B2B lines",
    "Lifestyle context for consumer categories"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign creative in Kazakh and Russian",
    "Brand presentation maintained across the catalogue",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Delivery check",
  "Repeat & B2B orders"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Tenge price against comparable ranges, Kaspi included",
      "Retail and wholesale offers presented without confusion",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives catalogue comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest by region"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive buyer care in both languages",
      "Delivery promises that match regional reality",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges buyers return for",
      "Consumable and spare-part replenishment",
      "B2B relationships that reorder on schedule"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & import",
  "Catalogue ready",
  "Store launch",
  "Seasonal peak",
  "Review & expand"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Kazakh Retail Calendar",
    "items": [
      "Nauryz, back-to-school, heating season and New Year planned ahead",
      "Ranges built around seasonal and business demand",
      "Stock and carrier planning by region, not just the capitals"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount construction with modelled net margin",
      "Quantity pricing that wins business orders profitably",
      "Price monitoring across channels, Kaspi included"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Paid visibility scaled for demand windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin after fees, delivery and returns",
      "Sell-through quality by region and audience",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Entity and import readiness, catalogue quality, bilingual content, pricing against Kaspi, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Kazakh and Russian keyword research, competitor analysis, plus a margin model with fees and regional delivery in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Kazakh seasonal demand and the channel role beside Kaspi, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, language and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Paid visibility and promotions timed to demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Kazakh channels."
  }
];

const fitRows = [
  {
    "goal": "Launch in Kazakhstan properly",
    "fit": "Entity, import and catalogue readiness before the store goes live."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — bilingual titles, specifications, imagery and variants."
  },
  {
    "goal": "Improve catalogue discovery",
    "fit": "Satu.kz SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Win business buyers",
    "fit": "Quantity offers, specification detail and invoice-ready processes."
  },
  {
    "goal": "Compete beside Kaspi",
    "fit": "Channel-role planning: breadth and B2B strength here, ecosystem demand there."
  },
  {
    "goal": "Protect ratings",
    "fit": "Buyer care in Kazakh and Russian, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Kazakhstan",
    "fit": "Multi-channel strategy across Satu.kz, Kaspi and your own store on one plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual by Default",
    "body": "Kazakh and Russian content written for search, not one language and a hope."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Clear-Eyed on Kaspi",
    "body": "We plan Satu.kz around what Kaspi does better, and compete where you can win."
  },
  {
    "icon": "fa-solid fa-industry",
    "title": "B2B + B2C Fluency",
    "body": "Both buying motions run on one catalogue without confusing either audience."
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "title": "Regional Logistics Honesty",
    "body": "Delivery promises set by region across a very large country."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, especially for business buyers."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Satu.kz alongside Kaspi and your own store, catalogue and pricing in harmony."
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
    "name": "Almaty Living Co.",
    "sub": "Satu.kz — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Seasonal range edit",
    "challenge": "Slow variants tying up cash and Nauryz and New Year demand missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level repricing, seasonal ranges planned ahead, and regional delivery terms stated honestly.",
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
    "name": "Astana Auto Supply",
    "sub": "Satu.kz — auto parts, B2B & B2C",
    "img": "/images/aut-fitment.webp",
    "alt": "A detailed view of a car engine with blue hoses",
    "gallery": "Fitment catalogue rebuild",
    "challenge": "Parts listed without fitment data, so workshops could not confirm compatibility and bought elsewhere.",
    "services": "Catalogue, bilingual content and B2B readiness.",
    "strategy": "Rebuild listings with vehicle fitment attributes, quantity pricing and invoice-ready trade ordering.",
    "result": "More trade orders and fewer compatibility returns on core lines.",
    "metrics": [
      {
        "value": "More",
        "label": "Trade orders"
      },
      {
        "value": "Fewer",
        "label": "Fitment returns"
      },
      {
        "value": "Higher",
        "label": "Repeat buying"
      }
    ]
  },
  {
    "name": "Shymkent Sound & Tech",
    "sub": "Satu.kz — consumer electronics",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "Specification-led relaunch",
    "challenge": "Strong products buried under thin single-language listings, priced without checking Kaspi.",
    "services": "Bilingual listings, imagery and channel pricing.",
    "strategy": "Rewrite titles and specifications in Kazakh and Russian, rebuild imagery, and set a deliberate price role beside Kaspi.",
    "result": "Visibility and conversion up, with steadier full-price sales.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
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
    <div className="sat-card-head">
      <span className="sat-tile sat-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sat-list-card">
      <div className="sat-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SatuKzSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sat-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Satu.kz Seller Management</Pill>
              <h1>Satu.kz Seller Management for Brands in Kazakhstan</h1>
              <p className="lead">Satu.kz is one of Kazakhstan's long-established horizontal marketplaces, where the same catalogue can serve household buyers and businesses sourcing equipment, parts and supplies. It does not operate in a vacuum: Kaspi sets buyer expectations for payments, instalments and delivery across the country, and Satu.kz sellers win by being findable, complete and reliable where they choose to compete. We build and run Satu.kz stores in Kazakh and Russian, priced in tenge with local costs modelled in, and honest about logistics across a very large country.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sat-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Satu.kz audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sat-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-channel-store.webp"
                  alt="A seller packing orders at a desk with a laptop and stacked boxes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sat-hero-stats">
                {heroStats.map((s) => (
                  <div className="sat-hero-stat" key={s.label}>
                    <span className="sat-hero-stat-icon">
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
      <section className="section sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Satu.kz seller challenges we solve</h2>
            <p className="lead">Satu.kz rewards complete bilingual catalogues, honest regional delivery and offers that work for households and businesses — in a market where Kaspi sets the service bar. Most stalled sellers have a language, entity or logistics problem long before price is the issue.</p>
          </div>
          <div className="sat-prob-grid">
            {problems.map((pr) => (
              <article className="sat-prob-card" key={pr.title}>
                <span className="sat-tile sat-tile-orange sat-tile-lg">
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
      <section className="section section-soft sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Satu.kz services</h2>
            <p className="lead">Eight services covering the whole Kazakh operation. Local setup, language and channel role beside Kaspi gate everything else, so that is where the work starts.</p>
          </div>
          <div className="sat-services-grid">
            {services.map((sv) => (
              <article className="sat-service-card" key={sv.num}>
                <p className="sat-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sat-closing">Selling on Kaspi too? See <Link href="/kaspi-seller-management/">Kaspi</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Buyer service in both languages and regional delivery honesty are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sat-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Satu.kz.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because bilingual search, attribute filtering and B2B specification needs all judge the listing before the buyer does.</p>
          </div>
          <div className="sat-ops-grid">
            {catalogCards.map((c) => (
              <article className="sat-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sat-closing">On the last few catalogues we took on, most listings existed in only one language. Adding the second is usually free discovery.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Satu.kz search &amp; organic visibility</h2>
            <p className="lead">Satu.kz discovery mixes catalogue search, category browsing, paid placement and seasonal demand. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sat-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Satu.kz advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Satu.kz centre on placement, promotions and seasonal campaigns. Timing them to Kazakh demand matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sat-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC & paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in catalogue comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sat-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sat-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sat-bullets-card">
            <div className="sat-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sat-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sat-page sat-navy">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Satu.kz, language, specification clarity and regional delivery honesty do much of the selling.</p>
          </div>
          <div className="sat-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sat-journey-item">
                <h4 className="sat-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sat-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sat-conv-grid">
            {conversionCards.map((c) => (
              <article className="sat-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sat-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sat-closing sat-closing-navy">A store that promises capital-city delivery nationwide trains buyers to distrust every listing. Honest regional terms convert better.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sat-page">
        <div className="container">
          <div className="sat-head">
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
      <section className="section sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Kazakh demand concentrates around Nauryz, back-to-school, heating season and New Year. Planning range, stock and carrier capacity by region decides a large share of the year.</p>
          </div>
          <div className="sat-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sat-timeline-item">
                <h4 className="sat-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sat-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sat-ops-grid">
            {campaignCards.map((c) => (
              <article className="sat-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sat-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating heating season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Satu.kz growth process</h2>
            <p className="lead">Six steps. Entity readiness, bilingual catalogue quality and channel role sit at the front, because nothing else can start until the store is legal, readable and shoppable.</p>
          </div>
          <div className="sat-steps-grid">
            {steps.map((st) => (
              <article className="sat-step-card" key={st.num}>
                <p className="sat-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sat-closing">Promoting a thin, single-language catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Satu.kz services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="sat-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sat-compare-row${i % 2 === 1 ? " sat-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Satu.kz</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sat-why-grid">
            {whyUs.map((w) => (
              <article className="sat-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Satu.kz results &amp; case studies</h2>
            <p className="lead">Three Kazakh sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sat-case-grid">
            {cases.map((c) => (
              <article className="sat-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sat-case-sub">{c.sub}</p>
                <Image className="sat-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sat-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sat-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sat-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sat-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sat-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sat-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sat-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sat-case-btns">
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
      <section className="section sat-page">
        <div className="container">
          <div className="sat-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Satu.kz FAQs</h2>
            <p className="lead">Eight questions that come up in most Satu.kz conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sat-page final-cta-blue sat-cta">
        <div className="container">
          <h2>Find out what your brand could do on Satu.kz</h2>
          <p className="lead">Book a Satu.kz audit. We will review entity and import readiness, catalogue quality, bilingual content, pricing against Kaspi, imagery, regional delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sat-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Satu.kz audit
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
