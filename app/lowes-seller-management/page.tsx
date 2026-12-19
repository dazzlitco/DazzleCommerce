import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Lowe's Marketplace Seller Management Agency | US Home Improvement Growth",
  description: "Lowe's Marketplace seller management for US home improvement brands: curated onboarding readiness, project-led catalogue content, fulfilment and returns standards, seasonal promotions and retail media.",
  alternates: { canonical: "https://dazzlecommerce.com/lowes-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/lowes-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Lowe's Marketplace Seller Management Agency | US Home Improvement Growth",
    description: "Lowe's Marketplace seller management for US home improvement brands: curated onboarding readiness, project-led catalogue content, fulfilment and returns standards, seasonal promotions and retail media.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lowe's Marketplace Seller Management Agency | US Home Improvement Growth",
    description: "Lowe's Marketplace seller management for US home improvement brands: curated onboarding readiness, project-led catalogue content, fulfilment and returns standards, seasonal promotions and retail media.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Lowe's Marketplace?",
    "a": "No. It is a curated program for selected brands and sellers whose range fits the Lowe's home-improvement architecture. We build the category-fit case, catalogue and operations file so you present credibly if invited or reviewed, but acceptance is never guaranteed."
  },
  {
    "q": "What do we need to sell on Lowe's Marketplace in the US?",
    "a": "Plan for a US business entity, US tax and banking setup, product safety and compliance documentation for your category, and fulfilment — including bulky and freight items — that meets Lowe's delivery and returns standards. We map the requirements for your range first."
  },
  {
    "q": "How do Lowe's Marketplace fees work?",
    "a": "Expect category-dependent referral or commission fees, plus your own fulfilment, freight, returns and any advertising or promotional costs under the terms offered to you. There is no single published tariff, so we model net margin per SKU on the actual terms before committing range."
  },
  {
    "q": "What categories fit Lowe's best?",
    "a": "Tools and hardware, appliances, lighting and ceiling fans, bath and kitchen, flooring, paint and decor, outdoor living, seasonal and smart-home lines with clear specifications. Ranges with no home or project relevance rarely fit, and we will say so early."
  },
  {
    "q": "Who handles fulfilment, freight and returns?",
    "a": "Marketplace orders are fulfilled to the delivery promise on the listing, from your warehouse or a third-party provider, and returns must meet Lowe's standards. Bulky, fragile and freight items need damage and return costs planned into pricing from day one."
  },
  {
    "q": "Why are our products visible but not converting?",
    "a": "Usually project-fit gaps: missing dimensions, finish or compatibility detail, imagery that never shows scale or installation, or delivery terms that lose against first-party lines. Homeowners abandon listings that leave project questions unanswered."
  },
  {
    "q": "Who owns the Lowe's Marketplace account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Lowe's alongside Home Depot, Amazon and Walmart?",
    "a": "Yes. One catalogue and stock pool can serve several US channels, with assortment, pricing and promotions planned so channels complement rather than undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Invite-only",
    "label": "Curated onboarding"
  },
  {
    "icon": "fa-solid fa-house",
    "value": "Project-led",
    "label": "Home & pro demand"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Seasonal",
    "label": "Spring & holiday peaks"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Full-price sell-through"
  }
];

const heroChecks = [
  "Honest model first: Lowe's Marketplace is curated and invite-led — acceptance, category access and timing sit with Lowe's, and we never guarantee an invitation",
  "Listings built for project planning — dimensions, compatibility, finish and installation detail clear before the shopper commits",
  "Pricing modelled after referral fees, freight, returns and promotional funding, so a spring event is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No invitation strategy",
    "body": "Waiting for an invite with no category-fit case, range story or operations file ready to show."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing safety, energy or installation documentation stalling seller review."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the size, finish and use terms homeowners type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Packshots with no scale, room context or installation view beside rich first-party content."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on seasonal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Freight promises broken",
    "body": "Delivery windows for bulky items that do not match the promise on the listing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Spring peak missed",
    "body": "Spring Black Friday and patio season arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Damaged, bulky and project-leftover returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Compatibility and installation questions answered late, costing ratings and project sales."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in season while slow finishes tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Discontinued finishes never marked down or re-presented as ranges refresh."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Project parts unattached",
    "body": "Fittings, fasteners, filters and care products never merchandised with the main item."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Lowe's Account Management",
    "body": "Invitation readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, dimensions, finishes, compatibility and imagery to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Lowe's SEO & Discovery",
    "body": "Keyword research for how US homeowners and pros search projects and parts.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Seasonal events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring, patio, holiday and pro events planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Room-context imagery, dimension graphics and installation content.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Project clarity, parts attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across US retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from US homeowner and pro search behaviour",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, size, finish and use case clear",
      "Full dimensions, materials, compatibility and care detail",
      "Installation, warranty and what-is-in-the-box information",
      "Copy written for shoppers planning a project, not just a product"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, finish, colour",
      "Category placement matched to Lowe's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, finish and price band",
      "Returns-reason analysis feeding listing fixes",
      "Discontinued-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — invitation file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across US home-improvement retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, freight, delivery and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and seasonal-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from US homeowner search behaviour",
    "Title optimization with size, finish and project terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable US home ranges",
    "Seasonal content refreshed ahead of spring and holiday",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Seasonal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches parts, fittings and care products"
  ],
  [
    "Campaign timing built around spring, patio season and holiday",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against freight and returns costs",
    "Channel-level budget split across Lowe's and other US channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, freight and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across US home-improvement competitors"
  ],
  [
    "Safety, installation and product-data maintenance",
    "Spring and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Living-room ranges"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Furniture & decor"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "title": "Room-context presentation"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky-item logistics"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Finishes & materials"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Folded fabric swatches in bright colours arranged in rows",
    "title": "Colour & finish detail"
  },
  {
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "title": "Kitchen ranges"
  }
];

const creativeLists: string[][] = [
  [
    "Room-context hero imagery, not just packshots",
    "Dimension and scale graphics that prevent returns",
    "Finish, material and installation visuals",
    "Lifestyle context for seasonal and outdoor lines"
  ],
  [
    "Colour-accurate imagery across every finish",
    "Spring and holiday campaign creative",
    "Brand presentation maintained to retail standard",
    "Short installation clips for project-led lines"
  ]
];

const journeyLabels = [
  "Project search",
  "Fit check",
  "Delivery check",
  "Repeat project"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable US home ranges",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that shows scale and room context",
      "Dimension, finish and compatibility clarity",
      "Stock availability kept honest in season"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Freight and delivery promises kept",
      "Warranty and returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges homeowners return for",
      "Filter, parts and care replenishment",
      "Quality that earns the next project"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Spring launch",
  "Season peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Home Calendar",
    "items": [
      "Spring Black Friday, patio season, holiday and pro events planned ahead",
      "Ranges built around seasonal project demand",
      "Stock and freight capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across US channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of season",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, freight and returns",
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
    "body": "Invitation readiness, range fit, catalogue quality, pricing, imagery, freight and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor range analysis, plus a margin model with fees, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the US home calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and dimension detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal events and visibility timed to demand, scaled into peak."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get invited and launch",
    "fit": "Invitation readiness — range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — dimensions, finishes, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Lowe's SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win spring season",
    "fit": "Stock, content and deal planning for spring and patio peaks."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, freight discipline and delivery promises kept."
  },
  {
    "goal": "Clear discontinued lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Lowe's, Home Depot, Amazon and Walmart on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-house",
    "title": "Home Improvement Focus",
    "body": "Lowe's shoppers plan projects, and we build listings that answer fit, finish and installation questions."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Invitations",
    "body": "Acceptance sits with Lowe's; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Dimensions and compatibility treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, freight and returns monitored weekly, because trust gates project buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Spring and holiday planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Lowe's alongside Home Depot, Amazon and Walmart, with catalogue and pricing kept in harmony."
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
    "name": "Hearthline Kitchen",
    "sub": "Lowe's Marketplace — kitchen & appliances",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Hearthline dimension rebuild",
    "challenge": "Strong product, thin content: no dimension or finish detail and packshots that lost every comparison.",
    "services": "Catalogue, imagery and seasonal planning.",
    "strategy": "Rebuild listings with full dimensions and room-context imagery, then plan spring stock a quarter out.",
    "result": "Conversion and seasonal sell-through up, with returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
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
    "name": "Casa Living",
    "sub": "Lowe's Marketplace — furniture & decor",
    "img": "/images/fur-insight-seo.webp",
    "alt": "A spacious apartment living room with floor-to-ceiling windows at sunset",
    "gallery": "Casa seasonal range edit",
    "challenge": "Slow finishes tying up cash and spring moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Finish-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "NorthPeak Home",
    "sub": "Lowe's Marketplace — smart home & lighting",
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sectional sofa in a living room with botanical wallpaper",
    "gallery": "NorthPeak event creative",
    "challenge": "Sales only on seasonal events, with parts unattached and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Parts attachment, peak availability planning, and promotion timing matched to the home calendar.",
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
    <div className="low-card-head">
      <span className="low-tile low-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="low-list-card">
      <div className="low-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LowesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero low-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Lowe's Marketplace Seller Management</Pill>
              <h1>Lowe's Marketplace Seller Management for Home Brands</h1>
              <p className="lead">Lowe's Marketplace extends the Lowe's range online for US homeowners and pros planning projects — tools, appliances, lighting, bath, flooring, outdoor living and the parts that finish the job. It is curated and invite-led rather than open sign-up: category fit, a US selling entity and fulfilment standards decide who trades. We prepare brands for that review and run the catalogue around how projects actually get bought.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row low-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lowe's audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="low-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-ind-home.webp"
                  alt="Apartment living room with grey sofa and city-view windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="low-hero-stats">
                {heroStats.map((s) => (
                  <div className="low-hero-stat" key={s.label}>
                    <span className="low-hero-stat-icon">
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
      <section className="section low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Lowe's Marketplace seller challenges we solve</h2>
            <p className="lead">Lowe's rewards brands that fit its project architecture and can match its fulfilment standards. Most stalled sellers have an invitation, dimension or freight problem long before price is the issue.</p>
          </div>
          <div className="low-prob-grid">
            {problems.map((pr) => (
              <article className="low-prob-card" key={pr.title}>
                <span className="low-tile low-tile-orange low-tile-lg">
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
      <section className="section section-soft low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Lowe's Marketplace services</h2>
            <p className="lead">Eight services covering the whole US home-improvement operation. On Lowe's Marketplace, acceptance, specification depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="low-services-grid">
            {services.map((sv) => (
              <article className="low-service-card" key={sv.num}>
                <p className="low-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="low-closing">Selling in the US elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in season and freight and returns reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="low-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Lowe's Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and project-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="low-ops-grid">
            {catalogCards.map((c) => (
              <article className="low-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="low-closing">On the last few home brands we took on, most listings had no dimension or installation information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Lowe's Marketplace search &amp; organic visibility</h2>
            <p className="lead">Lowe's discovery mixes site search, category browsing, seasonal events and project inspiration. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="low-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Lowe's Marketplace advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Lowe's centre on seasonal events and sponsored visibility where eligible. Timing them to the US home calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="low-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in home comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="low-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="low-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="low-bullets-card">
            <div className="low-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="low-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section low-page low-navy">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Lowe's, fit clarity, price and delivery do much of the selling.</p>
          </div>
          <div className="low-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="low-journey-item">
                <h4 className="low-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right low-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="low-conv-grid">
            {conversionCards.map((c) => (
              <article className="low-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list low-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="low-closing low-closing-navy">A brand that only trades on seasonal events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  low-page">
        <div className="container">
          <div className="low-head">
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
      <section className="section low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US home calendar concentrates around spring, patio season and the holiday period. Planning range, stock and freight capacity around them decides a large share of the year.</p>
          </div>
          <div className="low-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="low-timeline-item">
                <h4 className="low-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right low-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="low-ops-grid">
            {campaignCards.map((c) => (
              <article className="low-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="low-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating spring as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Lowe's Marketplace growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="low-steps-grid">
            {steps.map((st) => (
              <article className="low-step-card" key={st.num}>
                <p className="low-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="low-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Lowe's Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="low-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`low-compare-row${i % 2 === 1 ? " low-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Lowe's Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="low-why-grid">
            {whyUs.map((w) => (
              <article className="low-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Lowe's Marketplace results &amp; case studies</h2>
            <p className="lead">Three home brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="low-case-grid">
            {cases.map((c) => (
              <article className="low-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="low-case-sub">{c.sub}</p>
                <Image className="low-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="low-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="low-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="low-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="low-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="low-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="low-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="low-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row low-case-btns">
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
      <section className="section low-page">
        <div className="container">
          <div className="low-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Lowe's Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Lowe's Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section low-page final-cta-blue low-cta">
        <div className="container">
          <h2>Find out what your brand could do on Lowe's Marketplace</h2>
          <p className="lead">Book a Lowe's audit. We will review invitation readiness, range fit, catalogue quality, pricing, imagery, freight and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row low-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Lowe's audit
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
