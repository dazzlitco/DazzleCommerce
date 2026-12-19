import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Best Buy Marketplace Seller Management Agency | US Electronics Growth",
  description: "Best Buy Marketplace seller management for US electronics and appliance brands: invite-only onboarding readiness, specification-led catalog content, fulfilment and returns standards, promotions and retail media.",
  alternates: { canonical: "https://dazzlecommerce.com/best-buy-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/best-buy-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Best Buy Marketplace Seller Management Agency | US Electronics Growth",
    description: "Best Buy Marketplace seller management for US electronics and appliance brands: invite-only onboarding readiness, specification-led catalog content, fulfilment and returns standards, promotions and retail media.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Buy Marketplace Seller Management Agency | US Electronics Growth",
    description: "Best Buy Marketplace seller management for US electronics and appliance brands: invite-only onboarding readiness, specification-led catalog content, fulfilment and returns standards, promotions and retail media.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Best Buy Marketplace?",
    "a": "No. Best Buy Marketplace is a curated, invite-only program for selected brands and sellers whose range fits its electronics, appliance and smart-home architecture. We build the category-fit case, catalogue and operations file so you present credibly if invited or reviewed, but acceptance is never guaranteed."
  },
  {
    "q": "What do we need to sell on Best Buy Marketplace in the US?",
    "a": "Plan for a US business entity, US tax and banking setup, product liability and compliance documentation for your category, and fulfilment that meets Best Buy delivery and returns standards. We map the requirements for your range before any application or introduction."
  },
  {
    "q": "How do Best Buy Marketplace fees work?",
    "a": "Expect category-dependent referral or commission fees, plus your own fulfilment, returns and any advertising or promotional costs under the terms offered to you. Rates are agreed per seller and category rather than one published tariff, so we model net margin per SKU on the actual terms before committing range."
  },
  {
    "q": "What categories fit Best Buy best?",
    "a": "Consumer electronics, computing and accessories, TVs and audio, major and small appliances, smart home, gaming and related accessories with clear specifications and warranty support. Lines outside technology and the home rarely fit, and we will say so early."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "Marketplace orders are fulfilled to the delivery promise on the listing, whether from your warehouse or a third-party provider, and returns must meet Best Buy standards for speed and condition handling. Bulky appliance returns need planning in pricing, not discovery after launch."
  },
  {
    "q": "Why are our products visible but not converting?",
    "a": "Usually specification and trust gaps: missing compatibility, dimensions or warranty detail, thin imagery beside Best Buy first-party content, or delivery terms that lose the comparison. Best Buy shoppers research before they buy, and the listing has to answer like a good salesperson."
  },
  {
    "q": "Who owns the Best Buy Marketplace account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Best Buy alongside Amazon, Walmart and Newegg?",
    "a": "Yes. One catalogue and stock pool can serve several US channels, with pricing, promotions and assortment planned so channels complement rather than undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Invite-only",
    "label": "Curated onboarding"
  },
  {
    "icon": "fa-solid fa-tv",
    "value": "Tech-led",
    "label": "US category authority"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Spec-led",
    "label": "Comparison shopping"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Peak sell-through"
  }
];

const heroChecks = [
  "Honest model first: Best Buy Marketplace is invite-only and curated — acceptance, category access and timing sit with Best Buy, and we never guarantee an invitation",
  "Listings built for specification comparison — model numbers, compatibility, dimensions and warranty clear before the shopper has to ask",
  "Pricing modelled after referral fees, fulfilment, returns and promotional funding, so a holiday deal is also a profitable one"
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
    "body": "Missing safety, energy or warranty documentation stalling seller review for electrical products."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the model, size and specification terms US shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich Best Buy first-party content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on deal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Ship times that do not match the promise on the listing, especially on bulky items."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Holiday peak missed",
    "body": "Black Friday and the holiday season arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Open-box electronics and appliance returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Compatibility and warranty questions answered late, costing ratings and repeat sales."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero models out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-line models never marked down or re-presented as successors launch."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cables, mounts, cases, protection plans and consumables never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Best Buy Account Management",
    "body": "Invitation readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, compatibility and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Best Buy SEO & Discovery",
    "body": "Keyword research for how US shoppers search models, sizes and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Deal events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, holiday and back-to-school planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery, dimension graphics and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, accessory attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by model and season, plus a route across US retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from US shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key specification clear",
      "Full dimensions, capacity, compatibility and energy detail",
      "Warranty, installation and what-is-in-the-box information",
      "Copy written for shoppers comparing across US electronics retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, capacity, colour",
      "Category placement matched to Best Buy range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core models versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — invitation file, range and brand presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across US electronics retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery, installation and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from US shopper search behaviour",
    "Title optimization with model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable US electronics ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and protection"
  ],
  [
    "Campaign timing built around Black Friday, holiday and back-to-school",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Best Buy and other US channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and installation performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by model and season",
    "Pricing monitoring across US electronics competitors"
  ],
  [
    "Safety, energy and product-data maintenance",
    "Deal-event and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Audio & TV range"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "title": "Headphone hero imagery"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "A case filled with cables and electronic accessories",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Smart-home & audio"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "title": "Computing setups"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Four orange braided USB cables against a blue background",
    "title": "Accessory detail"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and capacity graphics that prevent returns",
    "Compatibility and what-is-in-the-box visuals",
    "Lifestyle context for appliance and smart-home lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Holiday and peak-season campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led models"
  ]
];

const journeyLabels = [
  "Search",
  "Specification check",
  "Service check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable US electronics ranges",
      "Range architecture, core models beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, dimension and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery and installation promises kept",
      "Warranty and returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Retail Calendar",
    "items": [
      "Black Friday, holiday, back-to-school and Prime-season spillover planned ahead",
      "Ranges built around seasonal electronics demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across US channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-model support inside event traffic"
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
    "body": "Invitation readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor range analysis, plus a margin model with fees, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the US retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to peak, scaled into demand."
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
    "fit": "Catalogue management — specifications, compatibility, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Best Buy SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and holiday."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, delivery discipline and service promises kept."
  },
  {
    "goal": "Clear end-of-line models",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Best Buy, Amazon, Walmart and Newegg on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-tv",
    "title": "Electronics Focus",
    "body": "Best Buy shoppers compare on specification, compatibility and warranty, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Invitations",
    "body": "Acceptance sits with Best Buy; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates big-ticket buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Holiday Calendar Discipline",
    "body": "Black Friday and holiday planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Best Buy alongside Amazon, Walmart and Newegg, with catalogue and pricing kept in harmony."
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
    "name": "NorthPeak Audio",
    "sub": "Best Buy Marketplace — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "NorthPeak specification rebuild",
    "challenge": "Strong product, thin content: no compatibility or battery detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings with full specifications and retail-grade imagery, then plan holiday stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core models.",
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
    "name": "Hearthline Kitchen",
    "sub": "Best Buy Marketplace — small appliances",
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "gallery": "Hearthline seasonal range edit",
    "challenge": "Slow variants tying up cash and holiday moments missed because drops were never ready.",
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
    "name": "Casa Smart Living",
    "sub": "Best Buy Marketplace — smart home",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Casa deal-event creative",
    "challenge": "Sales only on deal events, with accessories unattached and hero models unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
    <div className="bst-card-head">
      <span className="bst-tile bst-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bst-list-card">
      <div className="bst-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BestBuySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bst-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Best Buy Marketplace Seller Management</Pill>
              <h1>Best Buy Marketplace Seller Management for Electronics Brands</h1>
              <p className="lead">Best Buy Marketplace puts third-party ranges in front of US shoppers who already trust Best Buy for TVs, computing, appliances and smart home. It is a curated, invite-led program rather than an open sign-up: category fit, a US selling entity and service standards decide who trades. We prepare brands for that review and run the catalogue to the standard a Best Buy shopper expects.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bst-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Best Buy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bst-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-ind-electronics.webp"
                  alt="Shelves of headphones and cameras in a dark electronics retail display"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bst-hero-stats">
                {heroStats.map((s) => (
                  <div className="bst-hero-stat" key={s.label}>
                    <span className="bst-hero-stat-icon">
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
      <section className="section bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Best Buy Marketplace seller challenges we solve</h2>
            <p className="lead">Best Buy rewards brands that fit its technology architecture and can match its service standards. Most stalled sellers have an invitation, specification or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="bst-prob-grid">
            {problems.map((pr) => (
              <article className="bst-prob-card" key={pr.title}>
                <span className="bst-tile bst-tile-orange bst-tile-lg">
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
      <section className="section section-soft bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Best Buy Marketplace services</h2>
            <p className="lead">Eight services covering the whole US electronics operation. On Best Buy Marketplace, acceptance, specification depth and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bst-services-grid">
            {services.map((sv) => (
              <article className="bst-service-card" key={sv.num}>
                <p className="bst-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bst-closing">Selling in the US elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and returns reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bst-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Best Buy Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="bst-ops-grid">
            {catalogCards.map((c) => (
              <article className="bst-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bst-closing">On the last few electronics brands we took on, most listings had no compatibility or warranty information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Best Buy Marketplace search &amp; organic visibility</h2>
            <p className="lead">Best Buy discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bst-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Best Buy Marketplace advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Best Buy centre on deal events, holiday promotions and sponsored visibility where eligible. Timing them to the US retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bst-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in electronics comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bst-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bst-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bst-bullets-card">
            <div className="bst-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bst-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bst-page bst-navy">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Best Buy, specification clarity, price and service do much of the selling.</p>
          </div>
          <div className="bst-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bst-journey-item">
                <h4 className="bst-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bst-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bst-conv-grid">
            {conversionCards.map((c) => (
              <article className="bst-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bst-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bst-closing bst-closing-navy">A brand that only trades on deal events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bst-page">
        <div className="container">
          <div className="bst-head">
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
      <section className="section bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US retail calendar concentrates around back-to-school, Black Friday and the holiday season. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="bst-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bst-timeline-item">
                <h4 className="bst-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bst-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bst-ops-grid">
            {campaignCards.map((c) => (
              <article className="bst-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bst-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Best Buy Marketplace growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="bst-steps-grid">
            {steps.map((st) => (
              <article className="bst-step-card" key={st.num}>
                <p className="bst-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bst-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Best Buy Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="bst-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bst-compare-row${i % 2 === 1 ? " bst-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Best Buy Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bst-why-grid">
            {whyUs.map((w) => (
              <article className="bst-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Best Buy Marketplace results &amp; case studies</h2>
            <p className="lead">Three electronics and appliance brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bst-case-grid">
            {cases.map((c) => (
              <article className="bst-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bst-case-sub">{c.sub}</p>
                <Image className="bst-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bst-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bst-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bst-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bst-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bst-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bst-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bst-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bst-case-btns">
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
      <section className="section bst-page">
        <div className="container">
          <div className="bst-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Best Buy Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Best Buy Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bst-page final-cta-blue bst-cta">
        <div className="container">
          <h2>Find out what your brand could do on Best Buy Marketplace</h2>
          <p className="lead">Book a Best Buy audit. We will review invitation readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bst-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Best Buy audit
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
