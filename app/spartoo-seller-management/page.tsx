import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Spartoo Seller Management Agency | European Footwear & Fashion Growth",
  description: "Spartoo seller management for footwear and fashion brands in Europe: curated marketplace onboarding, size-rich catalogue content, localised listings, promotions and returns control.",
  alternates: { canonical: "https://dazzlecommerce.com/spartoo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/spartoo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Spartoo Seller Management Agency | European Footwear & Fashion Growth",
    description: "Spartoo seller management for footwear and fashion brands in Europe: curated marketplace onboarding, size-rich catalogue content, localised listings, promotions and returns control.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spartoo Seller Management Agency | European Footwear & Fashion Growth",
    description: "Spartoo seller management for footwear and fashion brands in Europe: curated marketplace onboarding, size-rich catalogue content, localised listings, promotions and returns control.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Spartoo?",
    "a": "No. Spartoo is a curated European footwear and fashion retailer with a marketplace alongside its own range, and brand acceptance, category access and range fit sit with Spartoo. We prepare the brand case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Spartoo fees work?",
    "a": "Expect category-dependent commission and possible service or fulfilment costs under the terms Spartoo offers you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per style after commission, delivery and size-related returns before any range is committed."
  },
  {
    "q": "What do we need for selling across Europe?",
    "a": "Plan for EU VAT arrangements as applicable to the countries you ship to, localised listings and customer care in the languages you trade in, and packaging and textile producer-responsibility registrations where they apply. We map them market by market before applying."
  },
  {
    "q": "What categories fit Spartoo best?",
    "a": "Footwear first — trainers, boots, sandals, heels and children's shoes — plus bags, clothing and fashion accessories with a clear size, material and fit story. Lines outside fashion rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our styles visible but not selling?",
    "a": "Usually fit and size clarity: missing size guides, material detail or on-foot imagery, broken size runs, or delivery and returns terms that lose against established brands. Footwear shoppers abandon quickly when sizing feels like a gamble."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with Spartoo, but footwear returns — wrong size, wrong fit — are a structural cost of the category. We build size guidance into listings and plan returns handling and resale of returned pairs into pricing from day one."
  },
  {
    "q": "Who owns the Spartoo account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Spartoo alongside Zalando and Amazon?",
    "a": "Yes. One catalogue and stock pool can serve several European fashion channels, with size availability, pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-shoe-prints",
    "value": "Footwear-first",
    "label": "Fashion marketplace"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Europe-wide",
    "label": "Localised trading"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Returns-aware",
    "label": "Size & fit focus"
  }
];

const heroChecks = [
  "Honest model first: Spartoo marketplace access is curated — brand fit, range quality and service standards decide acceptance, and Spartoo makes that call",
  "Catalogue built around size, fit and material clarity, localised for the European markets you trade in, with delivery promises kept honest",
  "Pricing modelled after commission, delivery and footwear returns, so a busy sales period is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Spartoo with a generic deck and no brand-fit or range case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size guidance missing",
    "body": "No size charts, fit notes or conversion help, so shoppers guess — and return."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the shoe type, material and occasion terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Single packshots with no on-foot, sole or detail views beside rich brand content."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during sales events because full-price styles never earned visibility."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Broken size runs",
    "body": "Core sizes sold out while fringe sizes sit, quietly killing conversion on hero styles."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "Boots, sandals and back-to-school arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size-related returns and refurbishment of returned pairs unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Sizing and delivery questions answered late, or only in one language."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero styles out of stock in peak while slow colourways tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-season styles never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "One language for Europe",
    "body": "The same listing copy pushed into every market, converting in none of them."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Spartoo Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Localised titles, size and material data and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spartoo SEO & Discovery",
    "body": "Keyword research for how European shoppers search footwear and fashion.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sales events plus sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Management",
    "body": "Spring, summer, back-to-school and winter boot seasons planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "On-foot imagery, detail shots and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Size clarity, availability and accessory attachment that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style, size and season, plus a route across European fashion channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from European shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, size-system and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, style, shoe type and material clear",
      "Size guides, fit notes and width information on every style",
      "Material, lining, sole and care detail shoppers check",
      "Copy localised for each market you trade in"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, width",
      "Category placement matched to Spartoo's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core styles versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, size and price band",
      "Returns-reason analysis feeding size-guide fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, size data and seasonal refreshes included",
    "Pricing and competitor monitoring across European fashion retail"
  ],
  [
    "Customer service coordination in the languages you trade in",
    "Operational monitoring — dispatch, delivery, returns and ratings",
    "Returns handling and root-cause tracking by style and size"
  ],
  [
    "Promotion and sales-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from European shopper search behaviour",
    "Title optimization with shoe type and material terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable European fashion ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across European marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sales-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches bags, care products and accessories"
  ],
  [
    "Campaign timing built around seasonal fashion moments",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Spartoo and other European channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and returns performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by style and season",
    "Pricing monitoring across comparable competitors"
  ],
  [
    "Compliance, product-data and localisation maintenance",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded sweatshirt, sunglasses, cap and navy trainers on a pink background",
    "title": "Footwear flat-lay imagery"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Shirt, wallet, glasses, watch and suede shoe arranged as a flat lay",
    "title": "Accessories merchandising"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey trainers, wallet, sunglasses and folded tee on a dark surface",
    "title": "Trainer range presentation"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing rails with colourful garments in a bright boutique",
    "title": "Fashion retail presentation"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded shirts packed neatly in an open cardboard box",
    "title": "Returns-ready packaging"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands in a fitness class",
    "title": "Sports footwear context"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery boutique",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "Hand holding a phone showing a fashion shopping app",
    "title": "Mobile fashion shopping"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "On-foot and scale photography that prevents size returns",
    "Size-guide and material-detail visuals",
    "Lifestyle context for seasonal lines"
  ],
  [
    "Colour-accurate imagery across every colourway",
    "Sales-event and peak-season campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for fit-led styles"
  ]
];

const journeyLabels = [
  "Search",
  "Size check",
  "Fit confidence",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable European footwear ranges",
      "Range architecture, core styles beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, fit and material clarity",
      "Size availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive multilingual customer care",
      "Delivery and returns promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Care products and accessory replenishment",
      "Quality that earns the second pair"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Sales peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "European Fashion Calendar",
    "items": [
      "Spring, summer, back-to-school and winter planned ahead",
      "Ranges built around seasonal footwear demand",
      "Stock and size depth planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across European channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-season support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, catalogue quality, sizing content, pricing, imagery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "European keyword research, competitor range analysis, plus a margin model with fees, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and size guidance before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sales events and visibility timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, size availability and returns monitored weekly, then scaling — more categories, or adjacent European channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — brand-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix styles that do not convert",
    "fit": "Catalogue management — size guides, materials, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Spartoo SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win the season",
    "fit": "Stock, size depth, content and deal planning for seasonal peaks."
  },
  {
    "goal": "Protect ratings",
    "fit": "Multilingual customer care, delivery discipline and returns handled well."
  },
  {
    "goal": "Clear end-of-season styles",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Multi-channel strategy across Spartoo, Zalando and Amazon on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shoe-prints",
    "title": "Footwear & Fashion Focus",
    "body": "Spartoo shoppers compare on size, fit, material and returns, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Spartoo; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size & Fit Discipline",
    "body": "Size data treated as conversion and returns work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates fashion buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Seasonal peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Spartoo alongside Zalando and Amazon, with catalogue and pricing kept in harmony."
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
    "name": "Vela Footwear",
    "sub": "Spartoo — women's trainers & sandals",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral clothing rail beside a bright window in a calm studio",
    "gallery": "Vela size-guide rebuild",
    "challenge": "Strong styles, thin content: no size guidance or on-foot imagery and returns climbing on core lines.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with size guides, fit notes and retail-grade imagery, then plan seasonal size depth a quarter out.",
    "result": "Conversion and seasonal sell-through up, with size returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Nordwalk Boots",
    "sub": "Spartoo — boots & outdoor footwear",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "Model seated in a photography studio with lighting equipment",
    "gallery": "Nordwalk seasonal range edit",
    "challenge": "Slow colourways tying up cash and winter moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Atelier Cuir",
    "sub": "Spartoo — leather bags & accessories",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Woman in a silver strapless dress against a grey studio background",
    "gallery": "Atelier Cuir sales-event creative",
    "challenge": "Sales only on deal events, with accessories unattached and hero styles unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak size-availability planning, and promotion timing matched to the fashion calendar.",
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
    <div className="spt-card-head">
      <span className="spt-tile spt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="spt-list-card">
      <div className="spt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SpartooSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero spt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Spartoo Seller Management</Pill>
              <h1>Spartoo Seller Management for Footwear & Fashion Brands in Europe</h1>
              <p className="lead">Spartoo is a curated European footwear and fashion retailer, with a marketplace sitting alongside its own range across European markets. Brand fit, size-rich catalogue quality and returns handling decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a European fashion concession, sales season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row spt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spartoo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="spt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments in a loft-style fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="spt-hero-stats">
                {heroStats.map((s) => (
                  <div className="spt-hero-stat" key={s.label}>
                    <span className="spt-hero-stat-icon">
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
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Spartoo seller challenges we solve</h2>
            <p className="lead">Spartoo rewards brands that fit its footwear-first architecture and can handle fashion returns well. Most stalled sellers have an onboarding, sizing or availability problem long before price is the issue.</p>
          </div>
          <div className="spt-prob-grid">
            {problems.map((pr) => (
              <article className="spt-prob-card" key={pr.title}>
                <span className="spt-tile spt-tile-orange spt-tile-lg">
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
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Spartoo services</h2>
            <p className="lead">Eight services covering the whole European fashion operation. On Spartoo, acceptance, size depth and fit clarity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="spt-services-grid">
            {services.map((sv) => (
              <article className="spt-service-card" key={sv.num}>
                <p className="spt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="spt-closing">Selling in Europe elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider European picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Size availability in peak and returns handling are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="spt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Spartoo.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and size-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="spt-ops-grid">
            {catalogCards.map((c) => (
              <article className="spt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spt-closing">On the last few footwear brands we took on, most listings had no size guide at all. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Spartoo search &amp; organic visibility</h2>
            <p className="lead">Spartoo discovery mixes site search, category browsing, sales events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="spt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Spartoo advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Spartoo centre on sales events, seasonal campaigns and sponsored visibility where eligible. Timing them to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="spt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in footwear comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="spt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="spt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="spt-bullets-card">
            <div className="spt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="spt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section spt-page spt-navy">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Spartoo, specification clarity, price and service do much of the selling.</p>
          </div>
          <div className="spt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="spt-journey-item">
                <h4 className="spt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spt-conv-grid">
            {conversionCards.map((c) => (
              <article className="spt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list spt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="spt-closing spt-closing-navy">A brand that only trades during sales events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  spt-page">
        <div className="container">
          <div className="spt-head">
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
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The European fashion calendar concentrates around spring, summer, back-to-school, Black Friday and Christmas. Planning range, size depth and stock around them decides a large share of the year.</p>
          </div>
          <div className="spt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="spt-timeline-item">
                <h4 className="spt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spt-ops-grid">
            {campaignCards.map((c) => (
              <article className="spt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spt-closing">Peak moments are won on catalogue and size-depth preparation, not last-minute price cuts. Treating a sales event as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Spartoo growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and styles are shoppable.</p>
          </div>
          <div className="spt-steps-grid">
            {steps.map((st) => (
              <article className="spt-step-card" key={st.num}>
                <p className="spt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="spt-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Spartoo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="spt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`spt-compare-row${i % 2 === 1 ? " spt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Spartoo</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="spt-why-grid">
            {whyUs.map((w) => (
              <article className="spt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Spartoo results &amp; case studies</h2>
            <p className="lead">Three footwear and fashion brands in Europe with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="spt-case-grid">
            {cases.map((c) => (
              <article className="spt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="spt-case-sub">{c.sub}</p>
                <Image className="spt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="spt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="spt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="spt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="spt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="spt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="spt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="spt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row spt-case-btns">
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
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Spartoo FAQs</h2>
            <p className="lead">Eight questions that come up in most Spartoo conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section spt-page final-cta-blue spt-cta">
        <div className="container">
          <h2>Find out what your brand could do on Spartoo</h2>
          <p className="lead">Book a Spartoo audit. We will review onboarding readiness, range fit, catalogue quality, sizing content, pricing, imagery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row spt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spartoo audit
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
