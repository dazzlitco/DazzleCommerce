import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Submarino Seller Management Agency | Brazil Marketplace Growth",
  description: "Submarino seller management for brands selling in Brazil: Portuguese listings, CNPJ and tax readiness, campaign and coupon mechanics, catalogue quality and marketplace operations.",
  alternates: { canonical: "https://dazzlecommerce.com/submarino-seller-management/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/submarino-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Submarino Seller Management Agency | Brazil Marketplace Growth",
    description: "Submarino seller management for brands selling in Brazil: Portuguese listings, CNPJ and tax readiness, campaign and coupon mechanics, catalogue quality and marketplace operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Submarino Seller Management Agency | Brazil Marketplace Growth",
    description: "Submarino seller management for brands selling in Brazil: Portuguese listings, CNPJ and tax readiness, campaign and coupon mechanics, catalogue quality and marketplace operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Submarino?",
    "a": "No. Marketplace acceptance, category access and range fit sit with Submarino, and sellers generally need a Brazilian entity with a CNPJ and the tax registrations to issue nota fiscal invoices; cross-border routes into Brazil are limited and heavily taxed. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Submarino fees work?",
    "a": "Expect category-dependent commission and possible fulfilment, delivery or campaign costs under the terms offered to you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per product — after commission, delivery, returns and taxes — on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for Brazil specifically?",
    "a": "Plan for a Brazilian entity with a CNPJ and the tax registrations to issue nota fiscal invoices; cross-border routes into Brazil are limited and heavily taxed, Portuguese-language listings and customer care, Brazil's layered taxes — ICMS by state plus federal taxes — and nota fiscal invoicing, and category requirements such as INMETRO or ANVISA rules where they apply. Pricing is a modelling exercise, not a currency conversion. We map the requirements for your range before applying."
  },
  {
    "q": "What categories fit Submarino best?",
    "a": "Books, media, games, electronics and general merchandise with clear specifications and competitive total cost. Lines outside that fit rarely perform; we will say so before you spend on onboarding, and point you to a better-fitting channel if one exists."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually total-cost and trust clarity: Brazilian shoppers weigh coupon and instalment terms, freight cost and delivery time as much as the product itself. Missing specification detail, thin imagery or unclear delivery and returns terms quietly lose every comparison."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with Submarino, but delivery coverage and returns handling set the bar shoppers judge you by, region by region. We coordinate operations so the promise on the listing is the service delivered, and returns are costed into pricing from the start."
  },
  {
    "q": "Who owns the Submarino account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Submarino alongside Americanas, Mercado Livre and Amazon.com.br?",
    "a": "Yes. One Portuguese catalogue and stock pool can serve several channels in Brazil, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Brazil",
    "label": "National e-commerce reach"
  },
  {
    "icon": "fa-solid fa-ticket",
    "value": "Coupon-led",
    "label": "Promotion-savvy shoppers"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "State by state",
    "label": "Freight & delivery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Peak sell-through"
  }
];

const heroChecks = [
  "Honest model first: selling on Submarino generally needs a Brazilian entity with a CNPJ and local tax registration — cross-border routes are limited, and acceptance and category access sit with the marketplace",
  "Catalogue written in Portuguese for shoppers comparing price, coupon terms, instalments and freight, with delivery estimates kept honest by region",
  "Pricing modelled after commission, freight, returns and Brazilian taxes, so a busy Black Friday is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Submarino with a generic deck and no category-fit, entity or tax case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Entity & tax gaps",
    "body": "Missing local entity, tax registration or invoicing setup stalling seller approval in Brazil."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in Portuguese",
    "body": "Machine-translated titles instead of the product terms Brazilian shoppers actually type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich retail content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during Black Friday and deal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Delivery times and costs that do not match what the listing promised, region by region."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday and the rest of the calendar arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Returns and failed deliveries unplanned in pricing, discovered after the season."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Product and delivery questions answered late, or not in Portuguese at all."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero products out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-line products never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Accessories, consumables and add-ons never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Submarino Account Management",
    "body": "Onboarding case, entity and tax readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Portuguese titles, specifications and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Submarino SEO & Discovery",
    "body": "Keyword research for how Brazilian shoppers search products and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Black Friday and deal events plus sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Black Friday, Dia do Consumidor, Dia das Mães, Natal and back-to-school planned with stock ready."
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
    "body": "Sell-through by product and season, plus a route across Brazilian retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Brazilian shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Portuguese titles with brand, model and key specification clear",
      "Full dimensions, capacity, materials and compatibility detail",
      "Warranty, delivery and what's-in-the-box information",
      "Copy written for shoppers comparing across Brazilian retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Submarino's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core products versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by product, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, entity and tax readiness, range presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Brazilian retail"
  ],
  [
    "Customer service coordination in Portuguese within retail response standards",
    "Operational monitoring — dispatch, delivery and ratings",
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
    "Keyword research from Brazilian shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Brazilian ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Brazil marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Black Friday, Dia do Consumidor, Dia das Mães, Natal and back-to-school",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Submarino and other Brazilian channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by product and season",
    "Pricing monitoring across Brazilian competitors"
  ],
  [
    "Tax, invoicing and product-data maintenance",
    "Black Friday and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics & audio range"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Product photography prepared for a main listing image",
    "title": "Main-image standards"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "In-context product photography for a marketplace listing",
    "title": "Lifestyle imagery"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Fashion flat lays"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "Campaign banner creative for a marketplace promotion",
    "title": "Campaign banners"
  },
  {
    "img": "/images/aliexpress-tile-variation.webp",
    "alt": "Product variation image showing available options",
    "title": "Variation imagery"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "Sports & fitness range"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and capacity graphics that prevent returns",
    "Specification and what's-in-the-box visuals",
    "Lifestyle context for home and lifestyle lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Black Friday and peak-season campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led products"
  ]
];

const journeyLabels = [
  "Search",
  "Specification check",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Brazilian ranges",
      "Range architecture, core products beside promotional heroes",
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
      "Ratings and responsive local-language customer care",
      "Delivery promises kept, region by region",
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
  "Entity & catalogue",
  "Catalogue ready",
  "Season launch",
  "Black Friday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazilian Retail Calendar",
    "items": [
      "Black Friday, Dia do Consumidor, Dia das Mães, Natal and back-to-school planned ahead",
      "Ranges built around seasonal demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by product, not blanket cuts",
      "Price monitoring across Brazilian channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-product support inside event traffic"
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
    "body": "Onboarding readiness, entity and tax setup, range fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Portuguese keyword research, competitor range analysis, plus a margin model with fees, delivery and taxes in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Brazilian retail calendar, with named owners and target metrics."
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
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Brazilian channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — entity, tax, range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Submarino SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and the wider calendar."
  },
  {
    "goal": "Protect ratings",
    "fit": "Portuguese customer care, delivery discipline and service promises kept."
  },
  {
    "goal": "Clear end-of-line products",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Brazil",
    "fit": "Multi-channel strategy across Submarino, Americanas, Mercado Livre and Amazon.com.br on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Brazilian Retail Focus",
    "body": "Submarino shoppers weigh coupon and instalment terms, freight cost and delivery time, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Acceptance",
    "body": "Acceptance sits with Submarino and local entity and tax setup comes first; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Black Friday, Dia do Consumidor, Dia das Mães, Natal and back-to-school planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery, returns and taxes — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Submarino alongside Americanas, Mercado Livre and Amazon.com.br, with catalogue and pricing kept in harmony."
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
    "name": "Página Viva",
    "sub": "Submarino — books & media accessories",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "Página Viva catalogue rebuild",
    "challenge": "Thin listings with no edition, format or compatibility detail, invisible beside established Brazilian sellers.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Portuguese with complete attributes and retail-grade imagery, then plan Dia do Consumidor and Black Friday stock ahead.",
    "result": "Conversion and peak sell-through up, with returns down on core products.",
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
    "name": "Beleza Pura",
    "sub": "Submarino — beauty & personal care",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "Beleza Pura coupon strategy",
    "challenge": "Sales only when coupons ran, because full-price listings never earned search visibility.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Portuguese keyword rebuild, attribute completion and coupon depth modelled against net margin instead of headline revenue.",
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
    "name": "Moda Sul",
    "sub": "Submarino — fashion basics",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Moda Sul seasonal range edit",
    "challenge": "Size and colour variants poorly structured, returns climbing and seasonal drops arriving late.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Variant architecture rebuilt the way Brazilian shoppers filter, size guidance in Portuguese, and seasonal ranges planned a quarter out.",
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
    <div className="sub-card-head">
      <span className="sub-tile sub-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sub-list-card">
      <div className="sub-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SubmarinoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sub-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Submarino Seller Management</Pill>
              <h1>Submarino Seller Management for Brands Selling in Brazil</h1>
              <p className="lead">Submarino is a long-standing Brazilian e-commerce name — books, media, games, electronics and a broad general range — trading within the Americanas group. Its shoppers are promotion-savvy, coupon-aware and quick to compare against every other Brazilian marketplace. Standing out takes Portuguese catalogue content built for Brazilian search, pricing that holds up after tax and freight, and campaign timing that matches how Brazil actually shops. That is the work we do.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sub-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Submarino audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sub-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper browsing electronics in a brightly lit store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sub-hero-stats">
                {heroStats.map((s) => (
                  <div className="sub-hero-stat" key={s.label}>
                    <span className="sub-hero-stat-icon">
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
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Submarino seller challenges we solve</h2>
            <p className="lead">Submarino rewards brands that fit its books, media, games, electronics and general merchandise architecture and can match local service expectations in Brazil. Most stalled sellers have an entity, tax, catalogue or delivery problem long before price is the issue.</p>
          </div>
          <div className="sub-prob-grid">
            {problems.map((pr) => (
              <article className="sub-prob-card" key={pr.title}>
                <span className="sub-tile sub-tile-orange sub-tile-lg">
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
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Submarino services</h2>
            <p className="lead">Eight services covering the whole Brazilian operation. On Submarino, acceptance, local setup, specification depth and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="sub-services-grid">
            {services.map((sv) => (
              <article className="sub-service-card" key={sv.num}>
                <p className="sub-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sub-closing">Selling in Brazil elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Brazilian picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery reliability, region by region, are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sub-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Submarino.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because acceptance and specification-led comparison in Portuguese both judge the listing before the shopper does.</p>
          </div>
          <div className="sub-ops-grid">
            {catalogCards.map((c) => (
              <article className="sub-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sub-closing">On the last few Brazilian brands we took on, most listings had no delivery, warranty or full specification information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Submarino search &amp; organic visibility</h2>
            <p className="lead">Submarino discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sub-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Submarino advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Submarino centre on Black Friday, deal events and sponsored visibility where eligible. Timing them to the Brazilian retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sub-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Brazilian retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sub-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sub-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sub-bullets-card">
            <div className="sub-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sub-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sub-page sub-navy">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Submarino, specification clarity, total cost and delivery do much of the selling.</p>
          </div>
          <div className="sub-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sub-journey-item">
                <h4 className="sub-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sub-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sub-conv-grid">
            {conversionCards.map((c) => (
              <article className="sub-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sub-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sub-closing sub-closing-navy">A brand that only trades during Black Friday quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance, tax and invoicing accuracy and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Brazilian retail calendar concentrates around Black Friday, Dia do Consumidor, Dia das Mães, Natal and back-to-school. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="sub-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sub-timeline-item">
                <h4 className="sub-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sub-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sub-ops-grid">
            {campaignCards.map((c) => (
              <article className="sub-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sub-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Submarino growth process</h2>
            <p className="lead">Six steps. Entity and tax setup, acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="sub-steps-grid">
            {steps.map((st) => (
              <article className="sub-step-card" key={st.num}>
                <p className="sub-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sub-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Submarino services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="sub-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sub-compare-row${i % 2 === 1 ? " sub-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Submarino</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sub-why-grid">
            {whyUs.map((w) => (
              <article className="sub-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Submarino results &amp; case studies</h2>
            <p className="lead">Three brands in Brazil with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sub-case-grid">
            {cases.map((c) => (
              <article className="sub-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sub-case-sub">{c.sub}</p>
                <Image className="sub-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sub-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sub-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sub-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sub-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sub-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sub-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sub-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sub-case-btns">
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
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Submarino FAQs</h2>
            <p className="lead">Eight questions that come up in most Submarino conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sub-page final-cta-blue sub-cta">
        <div className="container">
          <h2>Find out what your brand could do on Submarino</h2>
          <p className="lead">Book a Submarino audit. We will review entity and tax readiness, onboarding, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sub-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Submarino audit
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
