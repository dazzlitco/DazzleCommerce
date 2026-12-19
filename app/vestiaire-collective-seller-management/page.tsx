import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Vestiaire Collective Seller Management | Luxury Resale Growth",
  description: "Vestiaire Collective seller management for pre-loved luxury: authentication-ready listings, condition grading, resale pricing, offers, consignment support and sell-through.",
  alternates: { canonical: "https://dazzlecommerce.com/vestiaire-collective-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/vestiaire-collective-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Vestiaire Collective Seller Management | Luxury Resale Growth",
    description: "Vestiaire Collective seller management for pre-loved luxury: authentication-ready listings, condition grading, resale pricing, offers, consignment support and sell-through.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vestiaire Collective Seller Management | Luxury Resale Growth",
    description: "Vestiaire Collective seller management for pre-loved luxury: authentication-ready listings, condition grading, resale pricing, offers, consignment support and sell-through.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Vestiaire Collective?",
    "a": "Sellers can list, but the platform is curated: listings are reviewed, designer pieces go through authentication and quality-control checks, and acceptance of any item sits with Vestiaire Collective. We prepare authentication-ready files and honest condition evidence, but we cannot guarantee a listing is accepted or verified."
  },
  {
    "q": "How do Vestiaire Collective fees and terms work?",
    "a": "Selling fees and shipping or authentication route costs depend on the item, its price, the seller model — direct listing or consignment-style services where offered — and the markets involved. We model net payout per piece on the actual terms before prices are set, rather than quoting generic rates."
  },
  {
    "q": "What pieces fit Vestiaire Collective best?",
    "a": "Authentic designer pieces with provable provenance and honest condition — icons, seasonal statement pieces and well-kept classics. If provenance cannot be evidenced, we will tell you before you spend on listing it."
  },
  {
    "q": "Why are our pieces visible but not selling?",
    "a": "Usually condition trust and price: thin detail, flaws hidden rather than photographed, or asking prices set against retail instead of comparable pre-loved sales. Resale buyers compare quickly, and listings that withhold detail get skipped or low-balled."
  },
  {
    "q": "How do authentication and consignment work?",
    "a": "Depending on the route, pieces may be checked by the platform's experts before reaching the buyer, and consignment-style services can handle photography, listing and shipping for a share of the sale. We help you choose the route per piece and prepare evidence so checks pass first time."
  },
  {
    "q": "What do we need ready before listing?",
    "a": "Expect proof of authenticity where available — receipts, serials, date codes, dust bags and cards — plus measurements, material detail and clear condition photography. We build that file per piece before listing rather than discovering gaps during verification."
  },
  {
    "q": "Who owns the seller account and closet?",
    "a": "You do, always. The seller account, closet, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Vestiaire Collective alongside other resale channels?",
    "a": "Yes. One catalogue and stock pool can serve several resale channels, with pricing and offers planned so channels do not undercut each other. See our Vinted and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Verified",
    "label": "Authentication checks"
  },
  {
    "icon": "fa-solid fa-recycle",
    "value": "Pre-loved",
    "label": "Designer resale"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Sell-through rate"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Seller ratings"
  }
];

const heroChecks = [
  "Honest model first: listings are curated and checked — we prepare authentication-ready product files and condition evidence, and Vestiaire Collective decides what is accepted and verified",
  "Listings written for resale shoppers comparing condition, price against retail, and seller trust signals",
  "Pricing modelled after selling fees, authentication and shipping routes and offer behaviour, so pre-loved margin stays real"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Authentication evidence missing",
    "body": "No receipts, serials, date codes or detail photos, so listings stall in checks or never get accepted."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Condition overstated",
    "body": "'Excellent' pieces with visible wear, leading to disputes, returns and damaged seller ratings."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Priced against retail, not resale",
    "body": "Asking near boutique prices for pre-loved pieces the market values far lower."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below trust bar",
    "body": "Dark phone photos beside clear, detailed sets, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin product detail",
    "body": "Missing size, material, measurements and flaw disclosure that resale buyers need."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Offers unmanaged",
    "body": "Low offers ignored or accepted in panic, with no floor price or counter-offer discipline."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Slow dispatch",
    "body": "Pieces shipped late against platform expectations, delaying verification and payout."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Seasonal timing missed",
    "body": "Winter coats listed in spring and occasion pieces after the event season."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Fees unmodelled",
    "body": "Selling fees, shipping routes and authentication costs discovered after the price is set."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Closet uncurated",
    "body": "Random pieces with no edit, story or price architecture for followers to browse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Stale listings never repriced, re-photographed or refreshed, cash stuck in the closet."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Counterfeit risk unmanaged",
    "body": "Sourcing without provenance checks on a platform with zero tolerance for fakes."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Vestiaire Collective Account Management",
    "body": "Seller setup, closet strategy and the weekly trading rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, measurements and condition detail completed to resale standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Vestiaire Collective SEO & Discovery",
    "body": "Keyword and designer-search research for how resale shoppers browse brands and categories.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Offer Management",
    "body": "Resale price architecture, offer floors and counter-offer discipline by piece.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Drop Management",
    "body": "Seasonal closet drops and occasion edits listed ahead of demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Trust-building imagery — labels, serials, hardware and flaws shown clearly.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Condition clarity, price-versus-retail framing and seller trust that complete sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by brand, category and condition, plus a route across resale channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Designer and category search behaviour among resale shoppers",
      "Comparable sold-price analysis by brand, model and condition",
      "Category, attribute and authentication-evidence mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with designer, model and key detail clear",
      "Condition grading with flaws disclosed and photographed",
      "Measurements, material and provenance stated plainly",
      "Copy written for buyers comparing pre-loved against retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Closet edited the way shoppers browse — brand, category, occasion",
      "Category placement matched to platform architecture",
      "Imagery standards for trust comparison",
      "Seasonal architecture, icons versus seasonal pieces"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by brand, category and condition",
      "Dispute and return-reason analysis feeding listing fixes",
      "Stale listing repricing and re-photography cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — seller profile, closet presentation and assortment plan",
    "Catalogue maintenance, condition data and seasonal refreshes included",
    "Resale price monitoring across designer categories"
  ],
  [
    "Offer and message coordination within platform response standards",
    "Operational monitoring — dispatch, verification outcomes and disputes",
    "Authentication evidence files kept ready for every listing"
  ],
  [
    "Price-drop and promotion maintenance",
    "Performance reporting on sell-through, fees and net payout",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from resale shopper search behaviour",
    "Title optimization with designer and model terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category and edit placement done properly",
    "Imagery quality as a click-through factor in grids",
    "Condition and price position as standing visibility inputs"
  ],
  [
    "Price against comparable pre-loved listings",
    "Seasonal content refreshed ahead of occasion peaks",
    "Competitor tracking across luxury resale platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Price-drop construction by margin and stock age",
    "Sponsored placements where eligible, tested by category",
    "Closet-drop support separated from evergreen listings"
  ],
  [
    "Campaign timing built around seasonal wardrobe changeovers",
    "Trust-grade creative and copy for every edit",
    "Launch support for new closets and consignment intakes"
  ],
  [
    "Discount depth modelled against fees and offer behaviour",
    "Channel-level budget split across Vestiaire Collective and other resale channels",
    "Promotion measured against net payout, not headline price"
  ]
];

const healthLists: string[][] = [
  [
    "Seller ratings, reviews and message-response monitoring",
    "Listing status — rejected, flagged or held in checks",
    "Dispatch time and verification-outcome tracking"
  ],
  [
    "Dispute and return tracking with cause analysis by piece",
    "Stock and sell-through monitoring by brand and condition",
    "Resale pricing monitoring across comparable listings"
  ],
  [
    "Authentication-evidence and condition-data maintenance",
    "Seasonal and occasion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Clothing rails of colourful garments in a bright boutique",
    "title": "Curated closet presentation"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a fashion boutique with a mezzanine staircase",
    "title": "Designer rail edit"
  },
  {
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Pre-loved fine jewellery"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Luxury packaging presentation"
  },
  {
    "img": "/images/ebay-tile-detail.webp",
    "alt": "A necklace and ring photographed in close detail",
    "title": "Authentication detail close-ups"
  },
  {
    "img": "/images/usa-ind-jewelry.webp",
    "alt": "Gold bracelets and rings displayed on stands in a jewellery boutique",
    "title": "Designer jewellery edit"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Flat-lay condition photography"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Mobile resale shopping"
  }
];

const creativeLists: string[][] = [
  [
    "Clear hero imagery on a clean background",
    "Label, serial, hardware and flaw close-ups",
    "On-model or flat-lay sets for every key piece",
    "Scale and measurement visuals that prevent disputes"
  ],
  [
    "Colour-accurate imagery showing true condition",
    "Seasonal closet-drop campaign creative",
    "Seller presentation maintained to trust standard",
    "Short condition walkthrough clips for high-value pieces"
  ]
];

const journeyLabels = [
  "Discover",
  "Product page",
  "Offer & verification",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable pre-loved listings",
      "Closet architecture, icons beside seasonal pieces",
      "Price drops planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives resale grid comparison",
      "Condition and flaw clarity",
      "Measurements kept honest on every piece"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentication evidence ready before listing",
      "Dispatch promises kept into verification",
      "Seller ratings protected by honest grading"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal closet drops followers return for",
      "Curated edits that reward loyal buyers",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Intake & authentication",
  "Listings ready",
  "Closet drop",
  "Price-drop window",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Resale Calendar",
    "items": [
      "Wardrobe changeovers and gifting peaks planned ahead",
      "Closet drops built around seasonal demand",
      "Intake and authentication planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price-drop construction with modelled net payout",
      "Repricing cadence by piece, not blanket cuts",
      "Offer monitoring across comparable listings during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-closet support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net payout after fees, shipping and returns",
      "Sell-through quality from price-drop buyers",
      "Learnings fed into the next closet drop"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller readiness, closet quality, authentication evidence, pricing, imagery, dispatch and disputes. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Resale keyword research, comparable sold-price analysis, plus a payout model with fees and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the resale calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, imagery and condition detail before pushing price drops."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Closet drops and visibility timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Verification, dispatch and disputes monitored weekly, then scaling — more categories, or adjacent resale channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a professional closet",
    "fit": "Seller readiness — authentication files, condition grading and closet edit."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — condition detail, imagery, titles and measurements."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Vestiaire Collective SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price resale",
    "fit": "Catalogue optimization plus presentation plus pricing, in that order."
  },
  {
    "goal": "Win wardrobe changeover",
    "fit": "Intake, content and price-drop planning for seasonal peaks."
  },
  {
    "goal": "Protect seller ratings",
    "fit": "Honest grading, dispatch discipline and verification promises kept."
  },
  {
    "goal": "Clear stale listings",
    "fit": "Repricing cadence, re-photography and bundle offers for aged pieces."
  },
  {
    "goal": "Expand across resale channels",
    "fit": "Multi-channel strategy across Vestiaire Collective, Vinted and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "Authentication-First Focus",
    "body": "Vestiaire Collective buyers compare on condition, provenance and price, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance and verification sit with Vestiaire Collective; we prepare evidence properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Grading Discipline",
    "body": "Flaws photographed and disclosed, not hidden."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Verification, dispatch and disputes monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Resale Calendar Discipline",
    "body": "Wardrobe changeovers planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, offer behaviour and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net payout after fees and shipping — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Vestiaire Collective alongside Vinted and your own store, with catalogue and pricing kept in harmony."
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
    "name": "The Kensington Closet",
    "sub": "Vestiaire Collective — designer womenswear",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "A fashion collection on rails in a bright studio",
    "gallery": "Kensington seasonal closet drop",
    "challenge": "Beautiful pieces, weak evidence: no serial photos and condition claims buyers did not trust.",
    "services": "Catalogue, imagery and pricing.",
    "strategy": "Rebuild listings with authentication detail and honest grading, then plan seasonal drops a quarter out.",
    "result": "Conversion and sell-through up, with disputes down on core pieces.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Archive Menswear Co.",
    "sub": "Vestiaire Collective — designer menswear",
    "img": "/images/fsh-hero.webp",
    "alt": "Clothing rails with colourful garments inside a fashion studio showroom",
    "gallery": "Archive menswear edit",
    "challenge": "Stale listings tying up cash and occasion moments missed because drops were never ready.",
    "services": "Closet operations, campaigns and analytics.",
    "strategy": "Repricing cadence, seasonal drops planned ahead, and re-photography of aged pieces.",
    "result": "Aged stock cleared faster and payout per season improved on the same closet.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Payout/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Aurelia Pre-Loved",
    "sub": "Vestiaire Collective — bags & accessories",
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "gallery": "Aurelia gifting edit creative",
    "challenge": "Sales only on deep price drops, with icon pieces unavailable in gifting peaks.",
    "services": "Merchandising, availability and offer management.",
    "strategy": "Gifting edit placement, peak intake planning, and offer floors matched to resale demand.",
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
    <div className="vst-card-head">
      <span className="vst-tile vst-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="vst-list-card">
      <div className="vst-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function VestiaireCollectiveSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vst-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">Vestiaire Collective Seller Management</Pill>
              <h1>Vestiaire Collective Seller Management for Pre-Loved Luxury</h1>
              <p className="lead">Vestiaire Collective is the global marketplace for pre-loved designer fashion, where authentication, condition honesty and resale pricing decide what sells — and at what margin. Sellers list directly, buyers make offers, and quality control checks stand between a sale and a payout. We run professional seller operations on it: authentication-ready listings, disciplined pricing, offer management and consignment support for brands, boutiques and serious closets.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vst-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vestiaire Collective audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vst-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-returns.webp"
                  alt="Folded clothing packed into a box ready for delivery or return"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vst-hero-stats">
                {heroStats.map((s) => (
                  <div className="vst-hero-stat" key={s.label}>
                    <span className="vst-hero-stat-icon">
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
      <section className="section vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Vestiaire Collective seller challenges we solve</h2>
            <p className="lead">Vestiaire Collective rewards authentic pieces, honestly graded and priced against the resale market. Most stalled sellers have an authentication-evidence, condition or pricing problem long before demand is the issue.</p>
          </div>
          <div className="vst-prob-grid">
            {problems.map((pr) => (
              <article className="vst-prob-card" key={pr.title}>
                <span className="vst-tile vst-tile-orange vst-tile-lg">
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
      <section className="section section-soft vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Vestiaire Collective services</h2>
            <p className="lead">Eight services covering the whole pre-loved luxury operation. On Vestiaire Collective, authentication readiness, condition honesty and resale pricing gate everything else, so that is where the work starts.</p>
          </div>
          <div className="vst-services-grid">
            {services.map((sv) => (
              <article className="vst-service-card" key={sv.num}>
                <p className="vst-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="vst-closing">Selling pre-loved elsewhere too? See <Link href="/vinted-seller-management/">Vinted</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch speed into verification and offer responsiveness are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="vst-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Vestiaire Collective.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because authentication checks and resale comparison both judge the listing before the buyer does.</p>
          </div>
          <div className="vst-ops-grid">
            {catalogCards.map((c) => (
              <article className="vst-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vst-closing">On the last few resale closets we reviewed, most listings hid their flaws instead of photographing them. Disclosing them clearly is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Vestiaire Collective search &amp; organic visibility</h2>
            <p className="lead">Vestiaire Collective discovery mixes designer search, category browsing, curated edits and price-drop alerts. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="vst-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Vestiaire Collective advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Vestiaire Collective centre on price drops, curated edits and sponsored visibility where eligible. Timing them to resale demand matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="vst-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the trust signal in resale comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="vst-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="vst-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="vst-bullets-card">
            <div className="vst-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="vst-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section vst-page vst-navy">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or verification, so optimization means everything upstream — and on Vestiaire Collective, condition honesty, resale price and seller trust do much of the selling.</p>
          </div>
          <div className="vst-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vst-journey-item">
                <h4 className="vst-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vst-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vst-conv-grid">
            {conversionCards.map((c) => (
              <article className="vst-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vst-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vst-closing vst-closing-navy">A seller who only moves pieces on deep price drops quietly trains buyers to wait and offer low. Building full-price resale demand is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Verification outcomes, dispatch performance and dispute rates affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The resale calendar concentrates around seasonal wardrobe changeovers, occasion dressing, gifting peaks and designer drop aftershocks. Planning closet drops around them decides a large share of the year.</p>
          </div>
          <div className="vst-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="vst-timeline-item">
                <h4 className="vst-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vst-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vst-ops-grid">
            {campaignCards.map((c) => (
              <article className="vst-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vst-closing">Peak moments are won on intake, authentication evidence and listing preparation, not last-minute price cuts. Treating wardrobe changeover as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Vestiaire Collective growth process</h2>
            <p className="lead">Six steps. Authentication readiness, condition honesty and resale pricing sit at the front, because nothing else can start until pieces are accepted and listable.</p>
          </div>
          <div className="vst-steps-grid">
            {steps.map((st) => (
              <article className="vst-step-card" key={st.num}>
                <p className="vst-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="vst-closing">Promoting thin, poorly evidenced listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Vestiaire Collective services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="vst-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`vst-compare-row${i % 2 === 1 ? " vst-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Vestiaire Collective</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="vst-why-grid">
            {whyUs.map((w) => (
              <article className="vst-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Vestiaire Collective results &amp; case studies</h2>
            <p className="lead">Three pre-loved luxury sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="vst-case-grid">
            {cases.map((c) => (
              <article className="vst-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="vst-case-sub">{c.sub}</p>
                <Image className="vst-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="vst-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="vst-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vst-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vst-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vst-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vst-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vst-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vst-case-btns">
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
      <section className="section vst-page">
        <div className="container">
          <div className="vst-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Vestiaire Collective FAQs</h2>
            <p className="lead">Eight questions that come up in most Vestiaire Collective conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section vst-page final-cta-blue vst-cta">
        <div className="container">
          <h2>Find out what your closet could do on Vestiaire Collective</h2>
          <p className="lead">Book a Vestiaire Collective audit. We will review seller readiness, authentication evidence, condition grading, pricing, imagery, dispatch and disputes, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row vst-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vestiaire Collective audit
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
